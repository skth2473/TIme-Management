import { Card } from '@/components/ui/card'
import {
  CheckCircle2,
  ListTodo,
  Flame,
  TrendingUp,
} from 'lucide-react'

interface QuickStatsProps {
  tasksCount: number
  tasksCompleted: number
  habitsCount: number
}

export default function QuickStats({
  tasksCount,
  tasksCompleted,
  habitsCount,
}: QuickStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Card className="p-4 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <CheckCircle2 className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Completed</p>
            <p className="text-lg font-bold text-foreground">{tasksCompleted}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-secondary/10 to-secondary/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-secondary/20 rounded-lg">
            <ListTodo className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Today</p>
            <p className="text-lg font-bold text-foreground">{tasksCount}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-accent/10 to-accent/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent/20 rounded-lg">
            <Flame className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Habits</p>
            <p className="text-lg font-bold text-foreground">{habitsCount}</p>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-to-br from-emerald-100/50 to-emerald-50/30 dark:from-emerald-900/20 dark:to-emerald-900/10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-100 dark:bg-emerald-900/40 rounded-lg">
            <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Streak</p>
            <p className="text-lg font-bold text-foreground">0 days</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
