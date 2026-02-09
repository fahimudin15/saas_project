'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts'
import { DollarSign, CreditCard, TrendingUp, Download } from 'lucide-react'

const revenueData = [
  { name: 'Basic', value: 2400, percentage: 30 },
  { name: 'Pro', value: 5600, percentage: 45 },
  { name: 'Enterprise', value: 2100, percentage: 25 },
]

const subscriptionData = [
  { month: 'Jan', revenue: 12000 },
  { month: 'Feb', revenue: 14500 },
  { month: 'Mar', revenue: 16200 },
  { month: 'Apr', revenue: 18900 },
  { month: 'May', revenue: 21200 },
  { month: 'Jun', revenue: 24500 },
]

const COLORS = ['#3b82f6', '#10b981', '#f59e0b']

export function RevenueMetrics() {
  const [totalRevenue, setTotalRevenue] = useState(92200)
  const [mrr, setMrr] = useState(24500)
  const [churnRate, setChurnRate] = useState(2.3)

  const handleExport = () => {
    const csvContent = `Month,Revenue\n${subscriptionData.map((d) => `${d.month},${d.revenue}`).join('\n')}`
    const element = document.createElement('a')
    element.setAttribute('href', `data:text/csv;charset=utf-8,${encodeURIComponent(csvContent)}`)
    element.setAttribute('download', 'revenue-report.csv')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-6">
      {/* Revenue Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">Total Revenue</p>
              <p className="text-2xl font-bold mt-2">${totalRevenue.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <DollarSign className="text-green-600 dark:text-green-400" size={24} />
            </div>
          </div>
          <p className="text-xs text-green-600 dark:text-green-400 mt-4 flex items-center gap-1">
            <TrendingUp size={14} /> +15.3% YoY growth
          </p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm">MRR</p>
              <p className="text-2xl font-bold mt-2">${mrr.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <CreditCard className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4">Monthly recurring revenue</p>
        </Card>
      </div>

      {/* Charts */}
      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-4">Revenue Trend (6 Months)</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={subscriptionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${value}`} />
            <Bar dataKey="revenue" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4">
          <Button onClick={handleExport} variant="outline" size="sm" className="gap-2 bg-transparent">
            <Download size={16} />
            Export Report
          </Button>
        </div>
      </Card>

      {/* Subscription Breakdown */}
      <Card className="p-6">
        <h3 className="font-semibold text-lg mb-4">Subscription Breakdown</h3>
        <div className="flex items-center justify-between">
          <ResponsiveContainer width="40%" height={200}>
            <PieChart>
              <Pie data={revenueData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={5} dataKey="value">
                {revenueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-3">
            {revenueData.map((item, index) => (
              <div key={item.name} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground">${item.value.toLocaleString()}</p>
                </div>
                <span className="text-sm font-semibold">{item.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  )
}
