'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react'

type SessionType = 'work' | 'break'

interface PomodoroState {
  isActive: boolean
  isBreak: boolean
  timeLeft: number
  sessionsCompleted: number
  soundEnabled: boolean
}

export default function PomodoroTimer() {
  const WORK_DURATION = 25 * 60
  const BREAK_DURATION = 5 * 60
  const LONG_BREAK_DURATION = 15 * 60

  const [state, setState] = useState<PomodoroState>({
    isActive: false,
    isBreak: false,
    timeLeft: WORK_DURATION,
    sessionsCompleted: 0,
    soundEnabled: true,
  })

  useEffect(() => {
    let interval: NodeJS.Timeout

    if (state.isActive && state.timeLeft > 0) {
      interval = setInterval(() => {
        setState((prev) => ({
          ...prev,
          timeLeft: prev.timeLeft - 1,
        }))
      }, 1000)
    } else if (state.isActive && state.timeLeft === 0) {
      // Session completed
      if (state.soundEnabled) {
        playNotificationSound()
      }

      if (state.isBreak) {
        // After break, start new work session
        setState((prev) => ({
          ...prev,
          isBreak: false,
          timeLeft: WORK_DURATION,
        }))
      } else {
        // After work, start break
        const isLongBreak = state.sessionsCompleted % 4 === 3
        setState((prev) => ({
          ...prev,
          isBreak: true,
          timeLeft: isLongBreak ? LONG_BREAK_DURATION : BREAK_DURATION,
          sessionsCompleted: prev.sessionsCompleted + 1,
        }))
      }
    }

    return () => clearInterval(interval)
  }, [state.isActive, state.timeLeft, state.isBreak, state.soundEnabled, state.sessionsCompleted])

  const playNotificationSound = () => {
    // Simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    const oscillator = audioContext.createOscillator()
    const gainNode = audioContext.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(audioContext.destination)

    oscillator.frequency.value = 800
    oscillator.type = 'sine'

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
    gainNode.gain.exponentialRampToValueAtTime(
      0.01,
      audioContext.currentTime + 0.5,
    )

    oscillator.start(audioContext.currentTime)
    oscillator.stop(audioContext.currentTime + 0.5)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleToggle = () => {
    setState((prev) => ({
      ...prev,
      isActive: !prev.isActive,
    }))
  }

  const handleReset = () => {
    setState({
      isActive: false,
      isBreak: false,
      timeLeft: WORK_DURATION,
      sessionsCompleted: 0,
      soundEnabled: state.soundEnabled,
    })
  }

  const toggleSound = () => {
    setState((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }))
  }

  const isWorkSession = !state.isBreak
  const circumference = 2 * Math.PI * 45
  const strokeDashoffset =
    circumference -
    ((state.isBreak ? BREAK_DURATION : WORK_DURATION) - state.timeLeft) /
      (state.isBreak ? BREAK_DURATION : WORK_DURATION) *
      circumference

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="p-8 text-center">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {state.isBreak ? 'Break Time' : 'Focus Session'}
          </h1>
          <p className="text-muted-foreground">
            {state.isBreak
              ? 'Take a moment to rest and recharge'
              : 'Stay focused and eliminate distractions'}
          </p>
        </div>

        <div className="relative w-64 h-64 mx-auto mb-8 flex items-center justify-center">
          <svg className="absolute inset-0 transform -rotate-90" width="256" height="256">
            <circle
              cx="128"
              cy="128"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-muted opacity-20"
            />
            <circle
              cx="128"
              cy="128"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className={
                isWorkSession
                  ? 'text-primary transition-all duration-1000'
                  : 'text-emerald-500 transition-all duration-1000'
              }
            />
          </svg>

          <div className="text-center">
            <div className="text-6xl font-bold text-foreground font-mono">
              {formatTime(state.timeLeft)}
            </div>
            <p className="text-muted-foreground mt-2">
              Sessions: {state.sessionsCompleted}
            </p>
          </div>
        </div>

        <div className="flex gap-4 justify-center mb-6">
          <Button
            onClick={handleToggle}
            size="lg"
            className="gap-2 w-32"
            variant={state.isActive ? 'default' : 'outline'}
          >
            {state.isActive ? (
              <>
                <Pause className="w-5 h-5" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Start
              </>
            )}
          </Button>

          <Button
            onClick={handleReset}
            size="lg"
            variant="outline"
            className="gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Reset
          </Button>

          <Button
            onClick={toggleSound}
            size="lg"
            variant="outline"
            className="gap-2"
          >
            {state.soundEnabled ? (
              <>
                <Volume2 className="w-5 h-5" />
                Sound
              </>
            ) : (
              <>
                <VolumeX className="w-5 h-5" />
                Muted
              </>
            )}
          </Button>
        </div>

        <Card className="p-4 bg-muted/50">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-muted-foreground text-sm">Work Duration</p>
              <p className="text-lg font-semibold text-foreground">25 min</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Break Duration</p>
              <p className="text-lg font-semibold text-foreground">5 min</p>
            </div>
            <div>
              <p className="text-muted-foreground text-sm">Completed Today</p>
              <p className="text-lg font-semibold text-foreground">
                {state.sessionsCompleted}
              </p>
            </div>
          </div>
        </Card>
      </Card>
    </div>
  )
}
