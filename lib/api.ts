import { createClient } from '@/lib/supabase/server'

export async function getAnalyticsData(userId: string) {
  const supabase = createClient()

  try {
    const { data, error } = await supabase
      .from('analytics')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(30)

    if (error) throw error
    return data
  } catch (error) {
    console.error('[v0] Error fetching analytics:', error)
    return null
  }
}

export async function getTeamMembers(teamId: string) {
  const supabase = createClient()

  try {
    const { data, error } = await supabase
      .from('team_members')
      .select('*, profiles(*)')
      .eq('team_id', teamId)

    if (error) throw error
    return data
  } catch (error) {
    console.error('[v0] Error fetching team members:', error)
    return null
  }
}

export async function getSubscriptionData(userId: string) {
  const supabase = createClient()

  try {
    const { data, error } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (error) throw error
    return data
  } catch (error) {
    console.error('[v0] Error fetching subscription:', error)
    return null
  }
}

export async function addTeamMember(teamId: string, email: string, role: string) {
  const supabase = createClient()

  try {
    const { data, error } = await supabase.from('team_members').insert([
      {
        team_id: teamId,
        email,
        role,
        status: 'invited',
      },
    ])

    if (error) throw error
    return data
  } catch (error) {
    console.error('[v0] Error adding team member:', error)
    return null
  }
}

export async function updateUserProfile(userId: string, profile: Record<string, any>) {
  const supabase = createClient()

  try {
    const { data, error } = await supabase.from('profiles').update(profile).eq('id', userId).select()

    if (error) throw error
    return data
  } catch (error) {
    console.error('[v0] Error updating profile:', error)
    return null
  }
}
