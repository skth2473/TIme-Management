'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { CheckCircle2, Circle, Plus, Trash2, Loader2 } from 'lucide-react'

interface Task {
  id: string
  title: string
  description?: string
  priority: string
  status: string
  scheduled_time?: string
  estimated_duration_minutes?: number
}

interface TodaysTasksProps {
  tasks: Task[]
}

const priorityColors: Record<string, string> = {
  high: 'text-red-600 bg-red-50 dark:bg-red-900/20',
  medium: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20',
  low: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20',
}

export default function TodaysTasks({ tasks: initialTasks }: TodaysTasksProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [checkedTasks, setCheckedTasks] = useState<Set<string>>(
    new Set(initialTasks.filter((t) => t.status === 'completed').map((t) => t.id)),
  )
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [showAddTask, setShowAddTask] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleToggleTask = (taskId: string) => {
    const newChecked = new Set(checkedTasks)
    if (newChecked.has(taskId)) {
      newChecked.delete(taskId)
    } else {
      newChecked.add(taskId)
    }
    setCheckedTasks(newChecked)
  }

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/tasks/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTaskTitle.trim(),
          priority: 'medium',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to create task')
      }

      const newTask = await response.json()
      setTasks([newTask, ...tasks])
      setNewTaskTitle('')
      setShowAddTask(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create task')
      console.error('[v0] Error creating task:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const completionRate =
    tasks.length > 0 ? Math.round((checkedTasks.size / tasks.length) * 100) : 0

  return (
    <Card className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Today's Tasks
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
            </p>
          </div>
          <div className="flex gap-2">
            <span className="text-sm font-semibold text-primary">
              {completionRate}% Complete
            </span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowAddTask(!showAddTask)}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Task
            </Button>
          </div>
        </div>
        {showAddTask && (
          <div className="mb-4">
            <div className="flex gap-2 mb-2">
              <Input
                placeholder="What's your new task?"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleAddTask()}
                disabled={isLoading}
                autoFocus
              />
              <Button
                onClick={handleAddTask}
                size="sm"
                disabled={isLoading || !newTaskTitle.trim()}
                className="gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  'Create'
                )}
              </Button>
              <Button
                onClick={() => {
                  setShowAddTask(false)
                  setError(null)
                }}
                size="sm"
                variant="ghost"
                disabled={isLoading}
              >
                Cancel
              </Button>
            </div>
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
          </div>
        )}
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="text-center py-8">
            <Circle className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground mb-4">
              No tasks scheduled for today
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAddTask(true)}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Task
            </Button>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-start gap-3 p-4 rounded-lg border border-border hover:border-primary/50 transition-colors group"
            >
              <Checkbox
                checked={checkedTasks.has(task.id)}
                onCheckedChange={() => handleToggleTask(task.id)}
                className="mt-1"
              />
              <div className="flex-1 min-w-0">
                <p
                  className={`font-medium transition-all ${
                    checkedTasks.has(task.id)
                      ? 'text-muted-foreground line-through'
                      : 'text-foreground'
                  }`}
                >
                  {task.title}
                </p>
                {task.description && (
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {task.description}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-2">
                  {task.scheduled_time && (
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {task.scheduled_time}
                    </span>
                  )}
                  {task.estimated_duration_minutes && (
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {task.estimated_duration_minutes}m
                    </span>
                  )}
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      priorityColors[task.priority] || priorityColors.low
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}
