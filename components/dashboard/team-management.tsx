'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Trash2, Edit2, Shield, User } from 'lucide-react'

interface TeamMember {
  id: string
  name: string
  email: string
  role: 'admin' | 'member' | 'viewer'
  status: 'active' | 'invited'
  joinedAt: string
}

const initialMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    role: 'admin',
    status: 'active',
    joinedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike@example.com',
    role: 'member',
    status: 'active',
    joinedAt: '2024-02-20',
  },
  {
    id: '3',
    name: 'Emma Rodriguez',
    email: 'emma@example.com',
    role: 'member',
    status: 'active',
    joinedAt: '2024-03-10',
  },
  {
    id: '4',
    name: 'Alex Kim',
    email: 'alex@example.com',
    role: 'viewer',
    status: 'invited',
    joinedAt: '2024-05-01',
  },
]

const getRoleBadgeVariant = (role: string) => {
  switch (role) {
    case 'admin':
      return 'default'
    case 'member':
      return 'secondary'
    case 'viewer':
      return 'outline'
    default:
      return 'default'
  }
}

const getStatusColor = (status: string) => {
  return status === 'active' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' : 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
}

export function TeamManagement() {
  const [members, setMembers] = useState<TeamMember[]>(initialMembers)
  const [showAddForm, setShowAddForm] = useState(false)

  const handleRemove = (id: string) => {
    setMembers(members.filter((m) => m.id !== id))
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg">Team Members</h3>
        <Button size="sm" onClick={() => setShowAddForm(!showAddForm)} className="gap-2">
          <Plus size={16} />
          Add Member
        </Button>
      </div>

      {showAddForm && (
        <div className="mb-6 p-4 bg-secondary/50 rounded-lg space-y-3">
          <input type="email" placeholder="Email address" className="w-full px-3 py-2 rounded border border-input text-sm" />
          <select className="w-full px-3 py-2 rounded border border-input text-sm">
            <option>Member</option>
            <option>Admin</option>
            <option>Viewer</option>
          </select>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
              Cancel
            </Button>
            <Button size="sm">Invite</Button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Name</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Role</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Status</th>
              <th className="text-left py-3 px-4 font-medium text-muted-foreground">Joined</th>
              <th className="text-right py-3 px-4 font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                      {member.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <Badge variant={getRoleBadgeVariant(member.role)} className="capitalize">
                    {member.role === 'admin' ? (
                      <Shield size={12} className="mr-1" />
                    ) : (
                      <User size={12} className="mr-1" />
                    )}
                    {member.role}
                  </Badge>
                </td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                    {member.status === 'active' ? 'Active' : 'Invited'}
                  </span>
                </td>
                <td className="py-3 px-4 text-muted-foreground">{new Date(member.joinedAt).toLocaleDateString()}</td>
                <td className="py-3 px-4">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm">
                      <Edit2 size={16} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemove(member.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
