import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getTodayTasks } from '@/lib/tasks'
import { getUserHabits } from '@/lib/habits'
import DashboardClient from '@/components/dashboard/dashboard-client'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const tasks = await getTodayTasks()
  const habits = await getUserHabits()

  return (
    <DashboardClient
      initialTasks={tasks}
      initialHabits={habits}
      userName={user.email?.split('@')[0] || 'User'}
    />
  )
}
