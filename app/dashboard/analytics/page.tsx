'use client'

import { DashboardLayout } from '@/components/dashboard/layout'
import { Card } from '@/components/ui/card'
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

const chartData = [
  { date: 'Week 1', pageViews: 12000, sessions: 2400, bounce: 24 },
  { date: 'Week 2', pageViews: 14200, sessions: 2800, bounce: 22 },
  { date: 'Week 3', pageViews: 16800, sessions: 3200, bounce: 20 },
  { date: 'Week 4', pageViews: 18900, sessions: 3500, bounce: 19 },
]

export default function AnalyticsPage() {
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

  return (
    <DashboardLayout user={user}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Analytics</h1>
          <p className="text-muted-foreground">Detailed insights into user behavior and engagement</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Page Views</p>
            <p className="text-2xl font-bold mt-2">62,900</p>
            <p className="text-xs text-green-600 mt-2">+12.5% vs last month</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Sessions</p>
            <p className="text-2xl font-bold mt-2">11,900</p>
            <p className="text-xs text-green-600 mt-2">+8.2% vs last month</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Avg Session Duration</p>
            <p className="text-2xl font-bold mt-2">3m 42s</p>
            <p className="text-xs text-red-600 mt-2">-2.1% vs last month</p>
          </Card>
          <Card className="p-6">
            <p className="text-muted-foreground text-sm">Bounce Rate</p>
            <p className="text-2xl font-bold mt-2">21.3%</p>
            <p className="text-xs text-green-600 mt-2">-1.5% vs last month</p>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="font-semibold text-lg mb-4">Page Views & Sessions</h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="pageViews" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPageViews)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-lg mb-4">Bounce Rate Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip formatter={(value) => `${value}%`} />
                <Line type="monotone" dataKey="bounce" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Detailed Chart */}
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-4">Weekly Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="pageViews" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              <Bar dataKey="sessions" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </DashboardLayout>
  )
}
