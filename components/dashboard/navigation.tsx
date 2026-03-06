import { Button } from '@/components/ui/button'
import {
  Home,
  CheckSquare,
  Clock,
  Target,
  BarChart3,
} from 'lucide-react'

interface NavigationProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const navItems = [
  { id: 'overview', label: 'Overview', icon: Home },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare },
  { id: 'pomodoro', label: 'Pomodoro', icon: Clock },
  { id: 'habits', label: 'Habits', icon: Target },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

export default function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-1 h-14">
          {navItems.map(({ id, label, icon: Icon }) => (
            <Button
              key={id}
              onClick={() => setActiveTab(id)}
              variant={activeTab === id ? 'default' : 'ghost'}
              size="sm"
              className={`gap-2 ${
                activeTab === id
                  ? ''
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </Button>
          ))}
        </div>
      </div>
    </nav>
  )
}
