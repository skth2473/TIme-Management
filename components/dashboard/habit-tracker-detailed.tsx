'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, X, Flame, Calendar } from 'lucide-react'
import { CheckCircle2, Circle } from 'lucide-react'

interface Habit {
  id: string
  name: string
  frequency: string
  description?: string
  created_at: string
}

interface HabitTrackerDetailedProps {
  habits: Habit[]
}

export default function HabitTrackerDetailed({
  habits,
}: HabitTrackerDetailedProps) {
  const [showForm, setShowForm] = useState(false)
  const [checkedHabits, setCheckedHabits] = useState<Set<string>>(new Set())
  const [formData, setFormData] = useState({
    name: '',
    frequency: 'daily',
    description: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement habit creation
    console.log('Creating habit:', formData)
    setFormData({
      name: '',
      frequency: 'daily',
      description: '',
    })
    setShowForm(false)
  }

  const handleToggleHabit = (habitId: string) => {
    const newChecked = new Set(checkedHabits)
    if (newChecked.has(habitId)) {
      newChecked.delete(habitId)
    } else {
      newChecked.add(habitId)
    }
    setCheckedHabits(newChecked)
  }

  const calculateStreak = (createdAt: string): number => {
    // Simple streak calculation based on days since creation
    const created = new Date(createdAt)
    const now = new Date()
    const daysDiff = Math.floor(
      (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24),
    )
    return Math.max(0, daysDiff)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">Daily Habits</h1>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="w-4 h-4" />
          New Habit
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 border-primary/50 bg-primary/5">
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-foreground">
                  Habit Name
                </Label>
                <Input
                  id="name"
                  placeholder="e.g., Read for 30 minutes"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-foreground">
                  Description
                </Label>
                <Input
                  id="description"
                  placeholder="Why is this habit important?"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="frequency" className="text-foreground">
                  Frequency
                </Label>
                <select
                  id="frequency"
                  value={formData.frequency}
                  onChange={(e) =>
                    setFormData({ ...formData, frequency: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="daily">Daily</option>
                  <option value="weekdays">Weekdays Only</option>
                  <option value="weekends">Weekends Only</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Create Habit</Button>
              </div>
            </div>
          </form>
        </Card>
      )}

      {habits.length === 0 ? (
        <Card className="p-12 text-center">
          <Circle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground mb-4">No habits yet</p>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Create Your First Habit
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {habits.map((habit) => {
            const streak = calculateStreak(habit.created_at)
            const isChecked = checkedHabits.has(habit.id)

            return (
              <Card
                key={habit.id}
                className="p-6 bg-gradient-to-br from-card to-card/80 border-2 border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300 rounded-xl"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-bold text-xl text-foreground">
                      {habit.name}
                    </h3>
                    {habit.description && (
                      <p className="text-sm text-muted-foreground mt-2 italic">
                        {habit.description}
                      </p>
                    )}
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex items-center gap-2 mb-5 flex-wrap">
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30">
                    <Flame className="w-5 h-5 text-orange-500" />
                    <span className="text-sm font-bold text-foreground">
                      {streak}-day streak
                    </span>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30">
                    <Calendar className="w-5 h-5 text-blue-500" />
                    <span className="text-sm font-semibold text-muted-foreground capitalize">
                      {habit.frequency}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleToggleHabit(habit.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-lg font-semibold text-base transition-all duration-200 ${
                    isChecked
                      ? 'bg-primary/20 border-2 border-primary text-foreground'
                      : 'bg-muted/50 border-2 border-muted hover:border-primary hover:bg-primary/10'
                  }`}
                >
                  <div>
                    {isChecked ? (
                      <CheckCircle2 className="w-6 h-6 text-primary animate-pulse" />
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>
                  <p className={`transition-all ${isChecked ? 'line-through opacity-70' : ''}`}>
                    {isChecked ? '✓ Completed today' : 'Mark as complete'}
                  </p>
                </button>

                <div className="mt-5 pt-5 border-t-2 border-border/50">
                  <div className="flex justify-between items-center">
                    <p className="text-xs font-semibold text-muted-foreground">
                      This week: 3/7 days
                    </p>
                    <div className="flex gap-1.5">
                      {Array.from({ length: 7 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-4 h-4 rounded-full transition-all ${
                            i < 3
                              ? 'bg-gradient-to-br from-primary to-accent scale-125'
                              : 'bg-muted'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
