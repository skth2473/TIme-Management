import { generateText } from 'ai'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const requestSchema = z.object({
  completedTasks: z.array(z.string()),
  uncompletedTasks: z.array(z.string()),
  habitsCompleted: z.number(),
  totalFocusTime: z.number(), // in minutes
  sleepQuality: z.enum(['poor', 'fair', 'good', 'excellent']).optional(),
  mood: z.enum(['stressed', 'normal', 'good', 'excellent']).optional(),
})

const reportSchema = z.object({
  title: z.string(),
  summary: z.string(),
  highlights: z.array(z.string()),
  improvements: z.array(z.string()),
  tomorrowTips: z.array(z.string()),
  productivityScore: z.number().min(0).max(100),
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
    const {
      completedTasks,
      uncompletedTasks,
      habitsCompleted,
      totalFocusTime,
      sleepQuality,
      mood,
    } = requestSchema.parse(body)

    const prompt = `You are a supportive productivity coach. Analyze today's productivity data and provide personalized insights and encouragement.

Today's Data:
- Completed Tasks: ${completedTasks.length > 0 ? completedTasks.join(', ') : 'None'}
- Uncompleted Tasks: ${uncompletedTasks.length > 0 ? uncompletedTasks.join(', ') : 'None'}
- Habits Completed: ${habitsCompleted}
- Total Focus Time: ${totalFocusTime} minutes
- Sleep Quality: ${sleepQuality || 'Not reported'}
- Mood: ${mood || 'Not reported'}

Provide a comprehensive daily report with:
1. A motivating title for today's reflection
2. A brief summary (2-3 sentences)
3. 2-3 specific highlights of what went well
4. 2-3 areas for improvement (constructive, not critical)
5. 3 actionable tips for tomorrow
6. A productivity score from 0-100

Be encouraging and realistic. Recognize effort even if goals weren't fully met.

Return ONLY this JSON format with no additional text:
{
  "title": "A motivating title",
  "summary": "Brief summary",
  "highlights": ["Highlight 1", "Highlight 2"],
  "improvements": ["Area 1", "Area 2"],
  "tomorrowTips": ["Tip 1", "Tip 2", "Tip 3"],
  "productivityScore": 75
}`

    const result = await generateText({
      model: 'openai/gpt-4-turbo',
      prompt,
      temperature: 0.7,
      maxTokens: 1000,
    })

    // Parse the AI response
    let report
    try {
      const jsonMatch = result.text.match(/\{[\s\S]*\}/)
      if (!jsonMatch) throw new Error('No JSON found in response')
      report = reportSchema.parse(JSON.parse(jsonMatch[0]))
    } catch (parseError) {
      console.error('Failed to parse report response:', result.text)
      return Response.json(
        { error: 'Failed to generate report' },
        { status: 500 },
      )
    }

    // Save report to database
    const reportDate = new Date().toISOString().split('T')[0]
    const { error: dbError } = await supabase
      .from('daily_reports')
      .insert({
        user_id: user.id,
        report_date: reportDate,
        report_content: JSON.stringify(report),
        productivity_score: report.productivityScore,
      })

    if (dbError) {
      console.error('Database error:', dbError)
      return Response.json(
        { error: 'Failed to save report' },
        { status: 500 },
      )
    }

    return Response.json({
      success: true,
      report,
    })
  } catch (error) {
    console.error('Report generation error:', error)
    return Response.json(
      { error: 'Failed to generate report' },
      { status: 500 },
    )
  }
}
