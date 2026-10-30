import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'

// Figma-style "YOU" cursor. It inverts what it passes over (mix-blend difference)
// and grows into a big selection square over elements marked data-cursor="select".
export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [mode, setMode] = useState('default')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 900, damping: 60, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 900, damping: 60, mass: 0.4 })

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const target = e.target.closest?.('[data-cursor]')
      setMode(target ? target.dataset.cursor : 'default')
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null
  const big = mode === 'select'
  const see = mode === 'see'

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9999] mix-blend-difference"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="absolute bg-white"
        initial={false}
        animate={
          big
            ? { width: 336, height: 336, x: -168, y: -168, borderRadius: 0 }
            : see
              ? { width: 72, height: 72, x: -36, y: -36, borderRadius: 72 }
              : { width: 16, height: 16, x: -8, y: -8, borderRadius: 16 }
        }
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      >
        <AnimatePresence>
          {see && (
            <motion.span
              key="see"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="t-display absolute inset-0 flex items-center justify-center text-[22px] tracking-[-0.03em] text-black"
            >
              See
            </motion.span>
          )}
          {big &&
            ['-top-1.5 -left-1.5', '-top-1.5 -right-1.5', '-bottom-1.5 -left-1.5', '-bottom-1.5 -right-1.5'].map((pos) => (
              <motion.span
                key={pos}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`absolute ${pos} h-3 w-3 border border-black bg-white`}
              />
            ))}
        </AnimatePresence>
      </motion.div>
      <motion.div
        className="t-mono ty-m16 absolute flex h-6 items-center rounded-[0_24px_24px_24px] bg-white px-[7px] text-ink"
        initial={false}
        animate={big ? { x: 176, y: 176 } : see ? { x: 30, y: 30 } : { x: 8, y: 8 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
      >
        You
      </motion.div>
    </motion.div>
  )
}
