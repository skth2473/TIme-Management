import { createClient } from '@/lib/supabase/server'

export async function getTodayTasks() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const today = new Date().toISOString().split('T')[0]

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .eq('scheduled_date', today)
    .order('scheduled_time', { ascending: true, nullsFirst: true })

  if (error) {
    console.error('Error fetching today tasks:', error)
    return []
  }

  return data || []
}

export async function getAllTasks() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .order('scheduled_date', { ascending: false })
    .order('scheduled_time', { ascending: true })

  if (error) {
    console.error('Error fetching tasks:', error)
    return []
  }

  return data || []
}

export async function createTask(taskData: {
  title: string
  description?: string
  category?: string
  priority?: string
  scheduled_date?: string
  scheduled_time?: string
  estimated_duration_minutes?: number
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) throw new Error('User not authenticated')

  const { data, error } = await supabase
    .from('tasks')
    .insert({
      user_id: user.id,
      ...taskData,
    })
    .select()

  if (error) throw error
  return data
}

export async function updateTask(
  taskId: string,
  updates: Record<string, any>,
) {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('tasks')
    .update(updates)
    .eq('id', taskId)
    .select()

  if (error) throw error
  return data
}

export async function deleteTask(taskId: string) {
  const supabase = await createClient()

  const { error } = await supabase.from('tasks').delete().eq('id', taskId)

  if (error) throw error
}
