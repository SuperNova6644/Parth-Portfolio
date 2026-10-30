import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// Typing sequence: type "Hey there!", erase it, type "Welcome!", then fade out
function buildFrames() {
  const frames = []
  const type = (word, speed) => {
    for (let i = 1; i <= word.length; i++) frames.push([word.slice(0, i), speed])
  }
  frames.push(['', 350])
  type('Hey there!', 90)
  frames.push(['Hey there!', 650])
  for (let i = 'Hey there!'.length - 1; i >= 0; i--) frames.push(['Hey there!'.slice(0, i), 40])
  frames.push(['', 200])
  type('Welcome!', 90)
  frames.push(['Welcome!', 700])
  return frames
}

export default function Loader({ onDone }) {
  const [text, setText] = useState('')
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const frames = buildFrames()
    let i = 0
    let t
    const tick = () => {
      if (i >= frames.length) {
        setVisible(false)
        return
      }
      const [value, wait] = frames[i++]
      setText(value)
      t = setTimeout(tick, wait)
    }
    tick()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      document.documentElement.style.overflow = ''
    }
  }, [])

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = ''
        onDone?.()
      }}
    >
      {visible && (
        <motion.div
          className="paper-grid-80 fixed inset-0 z-[90] flex items-center justify-center bg-white"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <motion.div
            layout
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 380, damping: 26, layout: { duration: 0.12 } }}
            className="t-display flex h-20 items-center rounded-[0_16px_16px_16px] border-2 border-onaccent bg-cyan text-onaccent px-[16px] text-[40px] leading-[44px] tracking-[-0.0005em] max-md:h-16 max-md:text-[32px]"
          >
            <span className="whitespace-pre">{text}</span>
            <span className="animate-caret ml-[2px] block h-[34px] w-[3px] bg-onaccent max-md:h-7" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
