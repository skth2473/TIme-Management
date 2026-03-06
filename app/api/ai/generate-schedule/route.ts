import { generateText } from 'ai'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const requestSchema = z.object({
  tasks: z.array(
    z.object({
      title: z.string(),
      description: z.string().optional(),
      estimatedDuration: z.number(),
      priority: z.enum(['low', 'medium', 'high']),
    }),
  ),
  workStartTime: z.string().default('09:00'),
  workEndTime: z.string().default('17:00'),
  breakDuration: z.number().default(15),
})

const scheduleSchema = z.object({
  schedule: z.array(
    z.object({
      taskTitle: z.string(),
      startTime: z.string(),
      endTime: z.string(),
      priority: z.string(),
    }),
  ),
  notes: z.string(),
})

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { tasks, workStartTime, workEndTime, breakDuration } =
      requestSchema.parse(body)

    // Create prompt for AI to generate schedule
    const prompt = `You are a productivity expert. Create an optimized daily schedule for the following tasks.

Work hours: ${workStartTime} to ${workEndTime}
Break duration: ${breakDuration} minutes

Tasks to schedule:
${tasks.map((t) => `- ${t.title} (${t.estimatedDuration}m, Priority: ${t.priority})${t.description ? ` - ${t.description}` : ''}`).join('\n')}

Generate a realistic schedule that:
1. Groups similar tasks together
2. Places high-priority tasks during peak focus times (usually mid-morning)
3. Includes short breaks between intense tasks
4. Respects the work hours specified
5. Balances work-rest ratio

Return the schedule in this JSON format:
{
  "schedule": [
    {"taskTitle": "Task name", "startTime": "HH:MM", "endTime": "HH:MM", "priority": "high|medium|low"}
  ],
  "notes": "Brief explanation of the scheduling rationale"
}

Only return valid JSON, no additional text.`

    const result = await generateText({
      model: 'openai/gpt-4-turbo',
      prompt,
      temperature: 0.7,
      maxTokens: 1000,
    })

    // Parse the AI response
    let schedule
    try {
      const jsonMatch = result.text.match(/\{[\s\S]*\}/)
      if (!jsonMatch) throw new Error('No JSON found in response')
      schedule = scheduleSchema.parse(JSON.parse(jsonMatch[0]))
    } catch (parseError) {
      console.error('Failed to parse schedule response:', result.text)
      return Response.json(
        { error: 'Failed to generate valid schedule' },
        { status: 500 },
      )
    }

    // Save schedule to database
    const scheduleDate = new Date().toISOString().split('T')[0]
    const { error: dbError } = await supabase
      .from('ai_schedules')
      .insert({
        user_id: user.id,
        schedule_date: scheduleDate,
        schedule_data: schedule,
      })

    if (dbError) {
      console.error('Database error:', dbError)
      return Response.json(
        { error: 'Failed to save schedule' },
        { status: 500 },
      )
    }

    return Response.json({
      success: true,
      schedule: schedule.schedule,
      notes: schedule.notes,
    })
  } catch (error) {
    console.error('Schedule generation error:', error)
    return Response.json(
      { error: 'Failed to generate schedule' },
      { status: 500 },
    )
  }
}
