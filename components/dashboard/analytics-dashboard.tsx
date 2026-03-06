'use client'

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart'

// Sample analytics data
const weeklyData = [
  { day: 'Mon', completed: 8, planned: 10 },
  { day: 'Tue', completed: 9, planned: 10 },
  { day: 'Wed', completed: 7, planned: 10 },
  { day: 'Thu', completed: 10, planned: 10 },
  { day: 'Fri', completed: 9, planned: 10 },
  { day: 'Sat', completed: 5, planned: 8 },
  { day: 'Sun', completed: 6, planned: 8 },
]

const categoryData = [
  { name: 'Work', value: 35 },
  { name: 'Learning', value: 25 },
  { name: 'Health', value: 20 },
  { name: 'Personal', value: 20 },
]

const productivityTrend = [
  { week: 'Week 1', score: 68 },
  { week: 'Week 2', score: 72 },
  { week: 'Week 3', score: 75 },
  { week: 'Week 4', score: 78 },
]

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
]

export default function AnalyticsDashboard() {
  const totalTasks = weeklyData.reduce((sum, day) => sum + day.planned, 0)
  const completedTasks = weeklyData.reduce((sum, day) => sum + day.completed, 0)
  const completionRate = Math.round((completedTasks / totalTasks) * 100)

  const totalFocusTime = 156 // hours
  const avgFocusPerDay = Math.round(totalFocusTime / 7)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Completion Rate</p>
          <p className="text-3xl font-bold text-foreground">{completionRate}%</p>
          <p className="text-xs text-muted-foreground mt-2">
            {completedTasks} of {totalTasks} tasks
          </p>
        </Card>

        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Focus Time</p>
          <p className="text-3xl font-bold text-foreground">{totalFocusTime}h</p>
          <p className="text-xs text-muted-foreground mt-2">
            {avgFocusPerDay}h per day avg
          </p>
        </Card>

        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Habits Completed</p>
          <p className="text-3xl font-bold text-foreground">18</p>
          <p className="text-xs text-muted-foreground mt-2">3.6 per day avg</p>
        </Card>

        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Weekly Streak</p>
          <p className="text-3xl font-bold text-foreground">7</p>
          <p className="text-xs text-muted-foreground mt-2">Days</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Task Completion</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                completed: {
                  label: 'Completed',
                  color: 'hsl(var(--chart-1))',
                },
                planned: {
                  label: 'Planned',
                  color: 'hsl(var(--chart-2))',
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend />
                  <Bar
                    dataKey="completed"
                    fill="var(--color-completed)"
                    name="Completed"
                  />
                  <Bar
                    dataKey="planned"
                    fill="var(--color-planned)"
                    name="Planned"
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Time by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                Work: { label: 'Work', color: 'hsl(var(--chart-1))' },
                Learning: { label: 'Learning', color: 'hsl(var(--chart-2))' },
                Health: { label: 'Health', color: 'hsl(var(--chart-3))' },
                Personal: { label: 'Personal', color: 'hsl(var(--chart-4))' },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Productivity Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              score: {
                label: 'Productivity Score',
                color: 'hsl(var(--chart-1))',
              },
            }}
            className="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={productivityTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis domain={[0, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="var(--color-score)"
                  name="Productivity Score"
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-score)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}
