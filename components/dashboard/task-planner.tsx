'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Calendar, Clock, Plus, X, Filter } from 'lucide-react'

interface Task {
  id: string
  title: string
  description?: string
  priority: string
  status: string
  scheduled_date?: string
  scheduled_time?: string
  estimated_duration_minutes?: number
}

interface TaskPlannerProps {
  tasks: Task[]
}

const priorityColors: Record<string, string> = {
  high: 'border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20',
  medium: 'border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-900/20',
  low: 'border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-900/20',
}

const priorityBadgeColors: Record<string, string> = {
  high: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
  medium: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400',
  low: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400',
}

export default function TaskPlanner({ tasks }: TaskPlannerProps) {
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    scheduled_date: '',
    scheduled_time: '',
    estimated_duration_minutes: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement task creation
    console.log('Creating task:', formData)
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      scheduled_date: '',
      scheduled_time: '',
      estimated_duration_minutes: '',
    })
    setShowForm(false)
  }

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.status === 'completed'
    if (filter === 'pending') return task.status !== 'completed'
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-foreground">All Tasks</h1>
        <Button onClick={() => setShowForm(!showForm)} className="gap-2">
          <Plus className="w-4 h-4" />
          New Task
        </Button>
      </div>

      {showForm && (
        <Card className="p-6 border-primary/50 bg-primary/5">
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title" className="text-foreground">
                  Task Title
                </Label>
                <Input
                  id="title"
                  placeholder="What do you need to do?"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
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
                  placeholder="Add more details (optional)"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="priority" className="text-foreground">
                    Priority
                  </Label>
                  <select
                    id="priority"
                    value={formData.priority}
                    onChange={(e) =>
                      setFormData({ ...formData, priority: e.target.value })
                    }
                    className="w-full mt-1 px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="duration" className="text-foreground">
                    Duration (minutes)
                  </Label>
                  <Input
                    id="duration"
                    type="number"
                    placeholder="30"
                    value={formData.estimated_duration_minutes}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        estimated_duration_minutes: e.target.value,
                      })
                    }
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date" className="text-foreground">
                    Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.scheduled_date}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        scheduled_date: e.target.value,
                      })
                    }
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="time" className="text-foreground">
                    Time
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.scheduled_time}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        scheduled_time: e.target.value,
                      })
                    }
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Create Task</Button>
              </div>
            </div>
          </form>
        </Card>
      )}

      <Card className="p-4">
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'completed'].map((f) => (
            <Button
              key={f}
              onClick={() => setFilter(f)}
              variant={filter === f ? 'default' : 'outline'}
              size="sm"
              className="gap-1"
            >
              <Filter className="w-3 h-3" />
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Button>
          ))}
          <span className="text-sm text-muted-foreground ml-auto flex items-center">
            {filteredTasks.length} tasks
          </span>
        </div>
      </Card>

      {filteredTasks.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground mb-4">No tasks found</p>
          {filter !== 'all' && (
            <Button
              variant="outline"
              onClick={() => setFilter('all')}
            >
              Show All Tasks
            </Button>
          )}
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <Card
              key={task.id}
              className={`p-4 border-l-4 ${
                priorityColors[task.priority] || priorityColors.low
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">
                    {task.title}
                  </h3>
                  {task.description && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {task.description}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span
                      className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        priorityBadgeColors[task.priority] ||
                        priorityBadgeColors.low
                      }`}
                    >
                      {task.priority}
                    </span>
                    {task.scheduled_date && (
                      <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {task.scheduled_date}
                      </span>
                    )}
                    {task.scheduled_time && (
                      <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {task.scheduled_time}
                      </span>
                    )}
                    {task.estimated_duration_minutes && (
                      <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        {task.estimated_duration_minutes}m
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
