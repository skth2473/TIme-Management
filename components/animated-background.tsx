'use client'

import { useEffect, useRef } from 'react'
import anime from 'animejs'

export default function AnimatedBackground() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    
    // Create animated circles/orbs
    for (let i = 0; i < 6; i++) {
      const circle = document.createElement('div')
      circle.className = 'absolute rounded-full blur-3xl opacity-20'
      
      const size = Math.random() * 200 + 150
      circle.style.width = `${size}px`
      circle.style.height = `${size}px`
      circle.style.backgroundColor = i % 2 === 0 ? '#8B3A3A' : '#6B2828' // Wine red shades
      circle.style.left = `${Math.random() * 100}%`
      circle.style.top = `${Math.random() * 100}%`
      
      container.appendChild(circle)

      // Animate each circle
      anime({
        targets: circle,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        duration: anime.random(8000, 15000),
        easing: 'easeInOutQuad',
        loop: true,
        direction: 'alternate',
      })
    }

    // Create animated background particles
    const particleCount = 20
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div')
      particle.className = 'absolute rounded-full'
      
      const size = Math.random() * 3 + 1
      particle.style.width = `${size}px`
      particle.style.height = `${size}px`
      particle.style.backgroundColor = '#8B3A3A'
      particle.style.opacity = `${Math.random() * 0.5 + 0.2}`
      particle.style.left = `${Math.random() * 100}%`
      particle.style.top = `${Math.random() * 100}%`
      
      container.appendChild(particle)

      // Float animation for particles
      anime({
        targets: particle,
        translateY: [0, -window.innerHeight],
        duration: anime.random(5000, 12000),
        easing: 'linear',
        loop: true,
        opacity: [
          { value: Math.random() * 0.5 + 0.2, duration: 1000 },
          { value: 0, duration: 1000 },
        ],
      })
    }

    // Add gradient glow effect
    const gradient = document.createElement('div')
    gradient.className = 'absolute inset-0 pointer-events-none'
    gradient.style.background = `
      radial-gradient(circle at 20% 50%, rgba(139, 58, 58, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(107, 40, 40, 0.15) 0%, transparent 50%),
      radial-gradient(circle at 40% 20%, rgba(155, 65, 65, 0.1) 0%, transparent 50%)
    `
    container.appendChild(gradient)

    return () => {
      // Cleanup animations
      anime.set(container.querySelectorAll('div'), { opacity: 0 })
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-background pointer-events-none overflow-hidden -z-10"
      aria-hidden="true"
    />
  )
}
