# InnovativeFlow - Productivity & Time Management App

A comprehensive Next.js-based productivity application with AI-powered scheduling, pomodoro timer, habit tracking, and analytics.

## Features

### Core Features
- **Dashboard**: Quick overview of today's tasks, habits, and productivity stats
- **Task Planner**: Create, organize, and track tasks with priorities and time estimates
- **Pomodoro Timer**: Focus sessions with 25-minute work / 5-minute break cycles
- **Habit Tracker**: Daily habit tracking with streak counting and progress visualization
- **Analytics Dashboard**: Weekly task completion metrics and productivity trends

### AI Features
- **AI Scheduler**: Automatically generate optimized daily schedules from your tasks
- **Productivity Coach**: Daily AI-generated reports with insights and recommendations

### Authentication & Security
- Multi-user support with Supabase Authentication
- Secure password-based login/registration
- Row Level Security (RLS) for data protection

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI/LLM**: Vercel AI SDK with OpenAI GPT-4 Turbo
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- Supabase account and project
- OpenAI API key (for AI features)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up environment variables in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   ```

4. Start the development server:
   ```bash
   pnpm dev
   ```

5. Open http://localhost:3000 and sign up to get started

## Project Structure

```
app/
├── auth/                          # Authentication pages
│   ├── login/
│   ├── sign-up/
│   └── error/
├── dashboard/                     # Main dashboard
├── api/
│   └── ai/                       # AI APIs
│       ├── generate-schedule/
│       └── generate-report/
└── layout.tsx, page.tsx

components/
├── ui/                           # shadcn/ui components
└── dashboard/                    # Dashboard components
    ├── dashboard-client.tsx      # Main dashboard container
    ├── navigation.tsx            # Tab navigation
    ├── todays-tasks.tsx          # Today's task display
    ├── task-planner.tsx          # Task creation and management
    ├── habit-tracker.tsx         # Mini habit tracker
    ├── habit-tracker-detailed.tsx # Full habit tracker page
    ├── quick-stats.tsx           # Key metrics display
    ├── pomodoro-timer.tsx        # Focus timer
    └── analytics-dashboard.tsx   # Analytics and charts

lib/
├── supabase/                     # Supabase client setup
│   ├── client.ts
│   ├── server.ts
│   └── proxy.ts
├── tasks.ts                      # Task utilities
├── habits.ts                     # Habit utilities
└── utils.ts                      # General utilities

scripts/
├── 001_create_schema.sql        # Database schema creation
└── 002_create_profile_trigger.sql # Auto-create profiles on signup
```

## Database Schema

The app uses 8 main tables:
- **profiles**: User profiles
- **tasks**: User tasks with scheduling info
- **habits**: Habit definitions
- **habit_logs**: Daily habit completion tracking
- **pomodoro_sessions**: Focus session records
- **task_categories**: User-defined task categories
- **ai_schedules**: AI-generated schedules
- **daily_reports**: AI-generated daily reports

All tables have Row Level Security enabled to ensure users can only access their own data.

## Key Features Explained

### Dashboard
The main hub showing:
- Today's task list with completion progress
- Daily habit checklist
- Quick stats (tasks, completion rate, streaks)
- Navigation to other sections

### Task Management
- Create tasks with title, description, priority, and time estimates
- Schedule tasks for specific dates and times
- Categorize tasks for better organization
- Filter by completion status

### Pomodoro Timer
- 25-minute focused work sessions
- 5-minute breaks (15 minutes after 4 sessions)
- Sound notifications
- Session tracking and statistics

### Habit Tracking
- Create daily/weekly habits
- Track completion streaks
- Visual progress indicators
- Weekly completion breakdown

### Analytics
- Weekly task completion trends
- Time breakdown by category (pie chart)
- Productivity score tracking
- Completion rate statistics

### AI Integration
**Schedule Generator**: 
- Takes your tasks and generates an optimized daily schedule
- Considers priorities and task duration
- Groups related tasks together
- Saves schedules to database

**Productivity Coach**:
- Analyzes your daily performance
- Provides personalized insights
- Highlights achievements
- Suggests improvements
- Gives tips for tomorrow

## Authentication Flow

1. Users sign up with email/password
2. Supabase trigger automatically creates a profile
3. Email confirmation (if enabled)
4. After login, users can access their dashboard
5. Middleware ensures protected routes are only accessible to authenticated users

## API Routes

### AI Routes
- `POST /api/ai/generate-schedule` - Generate AI schedule from tasks
- `POST /api/ai/generate-report` - Generate daily productivity report

Request and response examples are available in the component usage.

## Customization

### Color Scheme
Edit `/app/globals.css` to customize the color palette:
- Primary: Brand color (blue-ish)
- Secondary: Accent color (orange-ish)
- Accent: Highlight color
- Chart colors for analytics

### Pomodoro Durations
Edit durations in `/components/dashboard/pomodoro-timer.tsx`:
```typescript
const WORK_DURATION = 25 * 60      // 25 minutes
const BREAK_DURATION = 5 * 60      // 5 minutes
const LONG_BREAK_DURATION = 15 * 60 // 15 minutes
```

### AI Models
Change the model in API routes:
```typescript
model: 'openai/gpt-4-turbo'  // Change to your preferred model
```

## Deployment

This app is ready to deploy on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

The app supports streaming responses and server-side AI operations, making it ideal for Vercel's infrastructure.

## Future Enhancements

- Team collaboration features
- Task templates and recurring tasks
- Advanced productivity insights
- Integration with calendar apps
- Mobile app
- Export reports as PDF
- Customizable themes
- Email digests

## Troubleshooting

**Database Tables Not Found**
- Ensure migration scripts have been executed in Supabase
- Check the SQL editor in Supabase dashboard

**Auth Issues**
- Verify Supabase credentials in environment variables
- Check that redirect URLs are configured correctly

**AI API Errors**
- Ensure OpenAI API key is set (handled by Vercel AI Gateway)
- Check API rate limits
- Verify request format matches the schema

## Support

For issues or questions:
1. Check the Supabase dashboard for database errors
2. Review browser console for client-side errors
3. Check server logs for API errors
4. Refer to the documentation in the code comments

## License

MIT - Feel free to use this project for personal or commercial use.
