'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashboardLayout } from '@/components/dashboard/layout'
import { TeamManagement } from '@/components/dashboard/team-management'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, FileText, Mail, Download } from 'lucide-react'

export default function TeamPage() {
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

  const handleExportTeam = () => {
    const csvContent = `Name,Email,Role,Status,Joined\nSarah Johnson,sarah@example.com,Admin,Active,2024-01-15\nMike Chen,mike@example.com,Member,Active,2024-02-20`
    const element = document.createElement('a')
    element.setAttribute('href', `data:text/csv;charset=utf-8,${encodeURIComponent(csvContent)}`)
    element.setAttribute('download', 'team-members.csv')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Team Management</h1>
          <p className="text-muted-foreground">Manage team members, roles, and permissions</p>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <Users className="text-blue-600 mb-2" size={24} />
            <p className="text-muted-foreground text-sm">Total Members</p>
            <p className="text-2xl font-bold mt-2">4</p>
          </Card>
          <Card className="p-6">
            <FileText className="text-green-600 mb-2" size={24} />
            <p className="text-muted-foreground text-sm">Active Members</p>
            <p className="text-2xl font-bold mt-2">3</p>
          </Card>
          <Card className="p-6">
            <Mail className="text-purple-600 mb-2" size={24} />
            <p className="text-muted-foreground text-sm">Pending Invites</p>
            <p className="text-2xl font-bold mt-2">1</p>
          </Card>
        </div>

        {/* Team Management Component */}
        <TeamManagement />

        {/* Export Options */}
        <Card className="p-6">
          <h2 className="font-semibold text-lg mb-4">Export & Reports</h2>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button onClick={handleExportTeam} variant="outline" className="gap-2 bg-transparent">
              <Download size={16} />
              Export Team CSV
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <FileText size={16} />
              Generate Report
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
