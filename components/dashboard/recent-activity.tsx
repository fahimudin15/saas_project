'use client'

import React from "react"

import { Card } from '@/components/ui/card'
import { UserPlus, FileText, Settings, TrendingUp, MessageSquare } from 'lucide-react'

interface Activity {
  id: string
  type: 'user' | 'report' | 'settings' | 'growth' | 'comment'
  title: string
  description: string
  timestamp: string
  icon: React.ReactNode
  color: string
}

const activities: Activity[] = [
  {
    id: '1',
    type: 'user',
    title: 'New team member added',
    description: 'Sarah Johnson joined the team',
    timestamp: '2 hours ago',
    icon: <UserPlus size={20} />,
    color: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  },
  {
    id: '2',
    type: 'report',
    title: 'Monthly report generated',
    description: 'Revenue report for May 2024',
    timestamp: '5 hours ago',
    icon: <FileText size={20} />,
    color: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  },
  {
    id: '3',
    type: 'settings',
    title: 'Settings updated',
    description: 'Billing settings have been modified',
    timestamp: '1 day ago',
    icon: <Settings size={20} />,
    color: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  },
  {
    id: '4',
    type: 'growth',
    title: 'Growth milestone reached',
    description: 'Revenue surpassed $100,000',
    timestamp: '3 days ago',
    icon: <TrendingUp size={20} />,
    color: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  },
  {
    id: '5',
    type: 'comment',
    title: 'New feedback received',
    description: 'Customer feedback on Q2 performance',
    timestamp: '1 week ago',
    icon: <MessageSquare size={20} />,
    color: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
  },
]

export function RecentActivity() {
  return (
    <Card className="p-6">
      <h3 className="font-semibold text-lg mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex gap-4 pb-4 border-b border-border last:border-b-0">
            <div className={`flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${activity.color}`}>
              {activity.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{activity.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{activity.description}</p>
              <p className="text-xs text-muted-foreground mt-2">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
