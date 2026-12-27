'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type RevealState = 'ready' | 'hidden' | 'visible'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<RevealState>('ready')

  useEffect(() => {
    const node = ref.current
    if (!node || state === 'visible') return

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return
    }

    if (state === 'ready') {
      if (node.getBoundingClientRect().top > window.innerHeight) {
        setState('hidden')
      }
      return
    }

    let done = false
    const show = () => {
      if (done) return
      done = true
      setState('visible')
    }

    const checkPosition = () => {
      if (node.getBoundingClientRect().top <= window.innerHeight) {
        show()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            show()
            return
          }
        }
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0 },
    )

    observer.observe(node)
    window.addEventListener('scroll', checkPosition, { passive: true })
    window.addEventListener('resize', checkPosition, { passive: true })
    checkPosition()

    return () => {
      done = true
      observer.disconnect()
      window.removeEventListener('scroll', checkPosition)
      window.removeEventListener('resize', checkPosition)
    }
  }, [state])

  return (
    <div
      ref={ref}
      data-reveal={state === 'ready' ? undefined : state}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn('reveal', className)}
    >
      {children}
    </div>
  )
}
