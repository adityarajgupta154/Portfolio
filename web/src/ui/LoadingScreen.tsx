import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'

// Fullscreen loading overlay: reads three LoadingManager progress (useProgress).
// Fades out and unmounts once assets finish loading (progress reaches 100%).
export default function LoadingScreen() {
  const progress = useProgress((state) => state.progress)
  const [removed, setRemoved] = useState(false)
  const peak = useRef(0)
  peak.current = Math.max(peak.current, Math.min(Math.max(progress, 0), 100))

  const hiding = peak.current >= 100
  useEffect(() => {
    if (!hiding) return
    const timer = setTimeout(() => setRemoved(true), 600)
    return () => clearTimeout(timer)
  }, [hiding])

  if (removed) return null

  const R = 34
  const C = 2 * Math.PI * R
  const offset = C * (1 - peak.current / 100)

  return (
    <div className={`loading-screen${hiding ? ' is-hidden' : ''}`} aria-hidden="true">
      <div className="loading-ring">
        <svg viewBox="0 0 80 80">
          <circle className="lr-track" cx="40" cy="40" r={R} />
          <circle
            className="lr-arc"
            cx="40"
            cy="40"
            r={R}
            style={{ strokeDasharray: C, strokeDashoffset: offset }}
          />
        </svg>
      </div>
    </div>
  )
}
