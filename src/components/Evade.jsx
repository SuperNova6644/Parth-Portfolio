import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { registerEvader, EVADE_PRESETS } from '../lib/evade'

const SPRING = { stiffness: 260, damping: 16, mass: 0.7 }

// Hook: makes `ref`'s element dodge the cursor. Returns motion styles to spread on it.
export function useEvade(ref, preset = 'tag') {
  const tx = useMotionValue(0)
  const ty = useMotionValue(0)
  const tr = useMotionValue(0)
  const x = useSpring(tx, SPRING)
  const y = useSpring(ty, SPRING)
  const rotate = useSpring(tr, { stiffness: 180, damping: 12 })

  useEffect(() => {
    if (!ref.current) return
    const cfg = typeof preset === 'string' ? EVADE_PRESETS[preset] : { ...EVADE_PRESETS.tag, ...preset }
    return registerEvader(ref.current, cfg, { tx, ty, tr, x, y })
  }, [ref, preset, tx, ty, tr, x, y])

  return { x, y, rotate }
}

// Wrapper for decorative elements. It takes over the wrapped element's positioning classes
// (pass them via className) and never intercepts clicks meant for real content.
export default function Evade({ children, preset = 'tag', className = '', style, as = 'div' }) {
  const ref = useRef(null)
  const motionStyle = useEvade(ref, preset)
  const M = motion[as]
  return (
    <M ref={ref} className={`pointer-events-none select-none ${className}`} style={{ ...style, ...motionStyle }}>
      {children}
    </M>
  )
}
