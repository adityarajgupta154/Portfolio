import { useEffect, useRef, useState } from 'react'
import { useProgress } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'

// The six glyphs have their own geometry so the intro never waits for a font.
const letters = [
  'M0 100 39 0H61L100 100H77L69 78H31L23 100ZM38 59H62L50 25Z',
  'M112 0H149C181 0 201 19 201 50S181 100 149 100H112ZM134 20V80H149C168 80 179 69 179 50S168 20 149 20Z',
  'M218 0H240V100H218Z',
  'M256 0H340V20H309V100H287V20H256Z',
  'M346 0H371L396 42L421 0H446L407 63V100H385V63Z',
  'M432 100 471 0H493L532 100H509L501 78H463L455 100ZM470 59H494L482 25Z',
]

export default function LoadingScreen() {
  const progress = useProgress((state) => state.progress)
  const reduced = useReducedMotion()
  const [assembled, setAssembled] = useState(false)
  const [removed, setRemoved] = useState(false)
  const peak = useRef(0)
  peak.current = Math.max(peak.current, Math.min(progress, 100))
  const hiding = peak.current >= 100 && (assembled || reduced)

  useEffect(() => {
    if (reduced) return
    // Allow time for the staggered entrance and a short hold, even on cache hits.
    const timer = window.setTimeout(() => setAssembled(true), 1550)
    return () => window.clearTimeout(timer)
  }, [reduced])

  useEffect(() => {
    if (!hiding) return
    const timer = window.setTimeout(() => setRemoved(true), reduced ? 0 : 550)
    return () => window.clearTimeout(timer)
  }, [hiding, reduced])

  if (removed) return null

  return (
    <div className={`loading-screen${hiding ? ' is-hidden' : ''}`} role="status" aria-label="Loading Aditya’s portfolio">
      <div className="intro-mark" aria-hidden="true">
        <svg viewBox="0 0 532 100" fill="currentColor" fillRule="evenodd">
          <title>ADITYA</title>
          {letters.map((path) => <path key={path} d={path} />)}
        </svg>
        <div className="intro-track">
          <div style={{ transform: `scaleX(${peak.current / 100})` }} />
        </div>
      </div>
    </div>
  )
}
