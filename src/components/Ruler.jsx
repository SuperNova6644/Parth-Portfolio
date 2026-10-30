import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// Design-tool style pixel ruler: a tick every 50px, labelled every 100px.
// It slides with the cursor and shows a marker at the pointer's x position.
const START = -600
const TICKS = Array.from({ length: 80 }, (_, i) => START + i * 50)
const SHIFT = 120 // max px the scale travels left/right

export default function Ruler({ className = '' }) {
  const ref = useRef(null)
  const pointerX = useMotionValue(-100)
  const ratio = useMotionValue(0.5)
  const offset = useSpring(
    useTransform(ratio, (r) => (0.5 - r) * SHIFT * 2),
    { stiffness: 120, damping: 20, mass: 0.6 },
  )
  const markerX = useSpring(pointerX, { stiffness: 500, damping: 40 })
  const label = useTransform([pointerX, offset], ([px, off]) => `${Math.round(px - off)}`)

  useEffect(() => {
    const move = (e) => {
      const w = window.innerWidth || 1
      ratio.set(e.clientX / w)
      pointerX.set(e.clientX)
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [ratio, pointerX])

  return (
    <div ref={ref} className={`relative h-10 w-full overflow-hidden border-b border-rule bg-white ${className}`}>
      <motion.div className="absolute inset-y-0 left-0" style={{ x: offset }}>
        {TICKS.map((x) => {
          const major = x % 100 === 0
          return (
            <div key={x} className="absolute top-0" style={{ left: x }}>
              <div className="w-px bg-tick" style={{ height: major ? 12 : 10 }} />
              {major && (
                <span className="absolute top-[18px] -translate-x-1/2 font-sans text-[10px] leading-none text-tick">{x}</span>
              )}
            </div>
          )
        })}
      </motion.div>

      {/* Cursor position marker (mouse devices only) */}
      <motion.div className="pointer-events-none absolute top-0 hidden [@media(pointer:fine)]:block" style={{ x: markerX }}>
        <div className="h-[14px] w-px bg-cyan" />
        <motion.span className="absolute top-[16px] -translate-x-1/2 rounded-[2px] bg-cyan px-[3px] py-px font-sans text-[10px] leading-none text-onaccent">
          {label}
        </motion.span>
      </motion.div>
    </div>
  )
}
