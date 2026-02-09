'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashboardLayout } from '@/components/dashboard/layout'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle, XCircle, RefreshCw, Database, Users, Settings, Eye } from 'lucide-react'

interface SystemStatus {
  name: string
  status: 'healthy' | 'warning' | 'critical'
  lastCheck: string
  message: string
}

const systemStatuses: SystemStatus[] = [
  {
    name: 'Database Connection',
    status: 'healthy',
    lastCheck: '2 minutes ago',
    message: 'All systems operational',
  },
  {
    name: 'API Server',
    status: 'healthy',
    lastCheck: '1 minute ago',
    message: 'Response time: 120ms',
  },
  {
    name: 'Authentication Service',
    status: 'healthy',
    lastCheck: '5 seconds ago',
    message: 'No errors detected',
  },
  {
    name: 'Email Service',
    status: 'warning',
    lastCheck: '3 minutes ago',
    message: 'High queue - 45 emails pending',
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'healthy':
      return <CheckCircle className="text-green-600" size={20} />
    case 'warning':
      return <AlertCircle className="text-yellow-600" size={20} />
    case 'critical':
      return <XCircle className="text-red-600" size={20} />
    default:
      return null
  }
}

export default function AdminPage() {
  const router = useRouter()
  const supabase = createClient()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser()

      if (error || !user) {
        router.push('/auth/login')
        return
      }

      // Check if user is admin
      const { data: profile } = await supabase
        .from('profiles')
        .select('is_admin')
        .eq('id', user.id)
        .single()

      if (!profile?.is_admin) {
        router.push('/dashboard')
        return
      }

      setUser(user)
      setLoading(false)
    }

    checkAuth()
  }, [router, supabase])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
          <p className="text-muted-foreground">System management and monitoring</p>
        </div>

        {/* System Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6">
            <Database className="text-blue-600 mb-2" size={24} />
            <p className="text-muted-foreground text-sm">Total Users</p>
            <p className="text-2xl font-bold mt-2">1,250</p>
          </Card>
          <Card className="p-6">
            <Users className="text-green-600 mb-2" size={24} />
            <p className="text-muted-foreground text-sm">Active Teams</p>
            <p className="text-2xl font-bold mt-2">128</p>
          </Card>
          <Card className="p-6">
            <Settings className="text-purple-600 mb-2" size={24} />
            <p className="text-muted-foreground text-sm">API Calls</p>
            <p className="text-2xl font-bold mt-2">245K</p>
          </Card>
          <Card className="p-6">
            <AlertCircle className="text-orange-600 mb-2" size={24} />
            <p className="text-muted-foreground text-sm">Alerts</p>
            <p className="text-2xl font-bold mt-2">3</p>
          </Card>
        </div>

        {/* System Status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-semibold text-lg">System Status</h2>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <RefreshCw size={16} />
              Refresh
            </Button>
          </div>

          <div className="space-y-4">
            {systemStatuses.map((service) => (
              <div key={service.name} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-secondary/50 transition-colors">
                <div className="flex items-center gap-4 flex-1">
                  {getStatusIcon(service.status)}
                  <div>
                    <p className="font-medium">{service.name}</p>
                    <p className="text-xs text-muted-foreground">{service.message}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge
                    variant={
                      service.status === 'healthy'
                        ? 'secondary'
                        : service.status === 'warning'
                          ? 'outline'
                          : 'destructive'
                    }
                    className="capitalize"
                  >
                    {service.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{service.lastCheck}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Admin Actions */}
        <Card className="p-6">
          <h2 className="font-semibold text-lg mb-4">Admin Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button variant="outline" className="justify-start gap-2 h-auto py-3 bg-transparent">
              <Eye size={16} />
              <div className="text-left">
                <p className="font-medium">View Logs</p>
                <p className="text-xs text-muted-foreground">System and audit logs</p>
              </div>
            </Button>
            <Button variant="outline" className="justify-start gap-2 h-auto py-3 bg-transparent">
              <Database size={16} />
              <div className="text-left">
                <p className="font-medium">Database Backup</p>
                <p className="text-xs text-muted-foreground">Manage backups</p>
              </div>
            </Button>
            <Button variant="outline" className="justify-start gap-2 h-auto py-3 bg-transparent">
              <Users size={16} />
              <div className="text-left">
                <p className="font-medium">User Management</p>
                <p className="text-xs text-muted-foreground">Manage all users</p>
              </div>
            </Button>
            <Button variant="outline" className="justify-start gap-2 h-auto py-3 bg-transparent">
              <Settings size={16} />
              <div className="text-left">
                <p className="font-medium">System Settings</p>
                <p className="text-xs text-muted-foreground">Configuration</p>
              </div>
            </Button>
          </div>
        </Card>

        {/* Recent Admin Activities */}
        <Card className="p-6">
          <h2 className="font-semibold text-lg mb-4">Recent Admin Activities</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-3 border-b border-border">
              <div>
                <p className="font-medium">User suspension: john@example.com</p>
                <p className="text-xs text-muted-foreground">2 hours ago by Admin</p>
              </div>
              <Badge>Completed</Badge>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-border">
              <div>
                <p className="font-medium">Database optimization completed</p>
                <p className="text-xs text-muted-foreground">5 hours ago - System</p>
              </div>
              <Badge>Completed</Badge>
            </div>
            <div className="flex justify-between items-center py-3">
              <div>
                <p className="font-medium">Security patch applied</p>
                <p className="text-xs text-muted-foreground">1 day ago by Admin</p>
              </div>
              <Badge>Completed</Badge>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
