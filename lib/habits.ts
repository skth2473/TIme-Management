import { createClient } from '@/lib/supabase/server'

export async function getUserHabits() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching habits:', error)
    return []
  }

  return data || []
}

export async function createHabit(habitData: {
  name: string
  description?: string
  frequency?: string
  target_count?: number
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) throw new Error('User not authenticated')

  const { data, error } = await supabase
    .from('habits')
    .insert({
      user_id: user.id,
      ...habitData,
    })
    .select()

  if (error) throw error
  return data
}

export async function logHabit(habitId: string, date: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) throw new Error('User not authenticated')

  const { data, error } = await supabase
    .from('habit_logs')
    .insert({
      habit_id: habitId,
      user_id: user.id,
      logged_date: date,
      completed_count: 1,
    })
    .select()

  if (error) throw error
  return data
}

export async function getHabitStreak(habitId: string) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('habit_logs')
    .select('logged_date')
    .eq('habit_id', habitId)
    .order('logged_date', { ascending: false })

  if (error) {
    console.error('Error fetching habit logs:', error)
    return 0
  }

  if (!data || data.length === 0) return 0

  let streak = 0
  let currentDate = new Date()

  for (const log of data) {
    const logDate = new Date(log.logged_date)
    const expectedDate = new Date(currentDate)
    expectedDate.setDate(expectedDate.getDate() - streak)

    if (
      logDate.toDateString() === expectedDate.toDateString()
    ) {
      streak++
    } else {
      break
    }
  }

  return streak
}
