'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import TodaysTasks from './todays-tasks'
import HabitTracker from './habit-tracker'
import QuickStats from './quick-stats'
import Navigation from './navigation'
import TaskPlanner from './task-planner'
import PomodoroTimer from './pomodoro-timer'
import HabitTrackerDetailed from './habit-tracker-detailed'
import AnalyticsDashboard from './analytics-dashboard'
import { LogOut } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface DashboardClientProps {
  initialTasks: any[]
  initialHabits: any[]
  userName: string
}

export default function DashboardClient({
  initialTasks,
  initialHabits,
  userName,
}: DashboardClientProps) {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('overview')
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const tasksCompleted = initialTasks.filter(
    (t) => t.status === 'completed',
  ).length

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, {userName}!
            </h1>
            {isMounted && (
              <p className="text-muted-foreground mt-1">
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            )}
          </div>
          <Button
            onClick={handleSignOut}
            variant="outline"
            size="sm"
            className="gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>

        {activeTab === 'overview' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <TodaysTasks tasks={initialTasks} />
            </div>
            <div className="space-y-6">
              <QuickStats
                tasksCount={initialTasks.length}
                tasksCompleted={tasksCompleted}
                habitsCount={initialHabits.length}
              />
              <HabitTracker habits={initialHabits} />
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <TaskPlanner tasks={initialTasks} />
        )}

        {activeTab === 'pomodoro' && <PomodoroTimer />}

        {activeTab === 'habits' && (
          <HabitTrackerDetailed habits={initialHabits} />
        )}

        {activeTab === 'analytics' && <AnalyticsDashboard />}
      </main>
    </div>
  )
}
