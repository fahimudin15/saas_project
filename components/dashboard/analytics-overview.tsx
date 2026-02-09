'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'
import { Users, Activity, TrendingUp, ArrowUp } from 'lucide-react'

const mockData = [
  { date: 'Mon', users: 400, active: 240 },
  { date: 'Tue', users: 520, active: 321 },
  { date: 'Wed', users: 480, active: 290 },
  { date: 'Thu', users: 620, active: 410 },
  { date: 'Fri', users: 700, active: 480 },
  { date: 'Sat', users: 750, active: 520 },
  { date: 'Sun', users: 680, active: 450 },
]

export function AnalyticsOverview() {
  const supabase = createClient()
  const [stats, setStats] = useState({
    totalUsers: 1250,
    activeUsers: 892,
    engagementRate: 71.4,
    growth: 12.5,
  })

  useEffect(() => {
    const fetchStats = async () => {
      // Placeholder for actual data fetching from Supabase
      console.log('[v0] Fetching analytics data')
    }

    fetchStats()
  }, [])

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Total Users</p>
              <p className="text-2xl font-bold mt-2">{stats.totalUsers.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg">
              <Users className="text-primary" size={24} />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-4 flex items-center gap-1">
            <ArrowUp size={14} /> +12.5% from last month
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Active Users</p>
              <p className="text-2xl font-bold mt-2">{stats.activeUsers.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-chart-2/10 rounded-lg">
              <Activity className="text-chart-2" size={24} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            {((stats.activeUsers / stats.totalUsers) * 100).toFixed(1)}% of total users
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Engagement Rate</p>
              <p className="text-2xl font-bold mt-2">{stats.engagementRate.toFixed(1)}%</p>
            </div>
            <div className="p-3 bg-chart-4/10 rounded-lg">
              <TrendingUp className="text-chart-4" size={24} />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-4 flex items-center gap-1">
            <ArrowUp size={14} /> +3.2% improvement
          </p>
        </Card>
      </div>

      {/* Chart */}
      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-4">User Activity (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={mockData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="active" stroke="#0ea5e9" strokeWidth={2} name="Active Users" />
            <Line type="monotone" dataKey="users" stroke="#8884d8" strokeWidth={2} name="Total Users" />
          </LineChart>
        </ResponsiveContainer>
      </Card>
    </div>
  )
}
