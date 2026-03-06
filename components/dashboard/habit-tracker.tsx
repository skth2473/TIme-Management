'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Circle, Plus } from 'lucide-react'
import { useState } from 'react'

interface Habit {
  id: string
  name: string
  frequency: string
  created_at: string
}

interface HabitTrackerProps {
  habits: Habit[]
}

export default function HabitTracker({ habits }: HabitTrackerProps) {
  const [checkedHabits, setCheckedHabits] = useState<Set<string>>(new Set())

  const handleToggleHabit = (habitId: string) => {
    const newChecked = new Set(checkedHabits)
    if (newChecked.has(habitId)) {
      newChecked.delete(habitId)
    } else {
      newChecked.add(habitId)
    }
    setCheckedHabits(newChecked)
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">
        Daily Habits
      </h3>

      {habits.length === 0 ? (
        <div className="text-center py-8">
          <Circle className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
          <p className="text-sm text-muted-foreground mb-4">
            No habits yet
          </p>
          <Button size="sm" className="gap-2">
            <Plus className="w-4 h-4" />
            Add Habit
          </Button>
        </div>
      ) : (
        <div className="space-y-2">
          {habits.slice(0, 5).map((habit) => (
            <button
              key={habit.id}
              onClick={() => handleToggleHabit(habit.id)}
              className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all text-left group"
            >
              <div>
                {checkedHabits.has(habit.id) ? (
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                ) : (
                  <Circle className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                )}
              </div>
              <div className="flex-1">
                <p
                  className={`text-sm font-medium transition-all ${
                    checkedHabits.has(habit.id)
                      ? 'text-muted-foreground line-through'
                      : 'text-foreground'
                  }`}
                >
                  {habit.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {habit.frequency}
                </p>
              </div>
            </button>
          ))}

          {habits.length > 5 && (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
            >
              View All {habits.length} Habits
            </Button>
          )}
        </div>
      )}
    </Card>
  )
}
