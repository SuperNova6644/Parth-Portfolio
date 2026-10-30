import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Ruler from '../Ruler'
import { SelectionFrame, ContactMeButton, HandLabel } from '../Primitives'
import { PointerIcon } from '../Icons'
import { useIntroDone } from '../Intro'
import { AVATAR, img } from '../../data/site'
import Evade from '../Evade'

function Clock() {
  const fmt = () => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true })
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return <p className="font-mono text-[14px] leading-[1.2] font-medium tracking-[-0.02em]">{time}</p>
}

// Another "collaborator" avatar drifting around the canvas
function FloatingAvatar({ style, path, duration = 14 }) {
  return (
    <motion.div
      className="absolute z-[3] max-md:hidden"
      style={style}
      animate={{ x: path.x, y: path.y }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    >
      <Evade preset="sticker">
        <div className="flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[56px_56px_56px_0] bg-sky max-lg:h-11 max-lg:w-11">
          <img src={AVATAR} alt="" className="h-10 w-10 rounded-full object-cover max-lg:h-8 max-lg:w-8" />
        </div>
      </Evade>
    </motion.div>
  )
}

// Coloured name tag with a pointer, like another person's cursor in a design file
function CursorTag({ label, bg, fg, radius, pointer, pointerFill, style, rotate, start, delay }) {
  return (
    <motion.div
      className="absolute z-[3] max-md:hidden"
      style={style}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={start ? { opacity: 1, scale: 1 } : {}}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
    >
      <Evade preset="tag">
      <motion.div
        className="relative -translate-x-1/2 -translate-y-1/2"
        animate={{ rotate }}
        transition={{ duration: 3.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <div
          className="t-mono ty-m16 border-2 border-ink px-5 py-[18px] whitespace-nowrap max-lg:px-4 max-lg:py-3"
          style={{ background: bg, color: fg, borderRadius: radius }}
        >
          {label}
        </div>
        <PointerIcon fill={pointerFill} className={`absolute h-8 w-8 ${pointer}`} />
      </motion.div>
      </Evade>
    </motion.div>
  )
}

// Name letters drop in one by one after the loader
function NameLetters({ start }) {
  return (
    <h1 className="t-flux ty-hero flex whitespace-nowrap" aria-label="Parth">
      {'Parth'.split('').map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block"
          initial={{ opacity: 0, y: 40 }}
          animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          {ch}
        </motion.span>
      ))}
    </h1>
  )
}

function Typed({ text, start, delay = 0.6 }) {
  return (
    <p className="t-mono ty-m16 whitespace-nowrap max-md:text-[14px]">
      {text.split('').map((ch, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={start ? { opacity: 1 } : {}}
          transition={{ duration: 0.01, delay: delay + i * 0.035 }}
        >
          {ch}
        </motion.span>
      ))}
    </p>
  )
}

const Spin = ({ src, className = '', reverse }) => (
  <img
    src={src}
    alt=""
    className={`animate-spin-slow inline-block align-middle ${className}`}
    style={reverse ? { animationDirection: 'reverse' } : undefined}
  />
)

export default function Hero() {
  const start = useIntroDone()
  const pop = (delay) => ({
    initial: { opacity: 0, scale: 0.6 },
    animate: start ? { opacity: 1, scale: 1 } : {},
    transition: { type: 'spring', stiffness: 260, damping: 18, delay },
  })

  return (
    <section className="relative overflow-hidden [--k:1] max-lg:[--k:0.68]">
      <Ruler />
      <div className="relative flex flex-col items-center pt-4 pb-20 max-lg:pb-14 max-md:pb-10">
        <Clock />

        {/* Name block */}
        <div className="relative mt-[135px] flex flex-col items-center max-lg:mt-[90px] max-md:mt-4">
          <motion.div {...pop(0.1)}>
            <HandLabel size="text-[40px] max-md:text-[28px]">my name is</HandLabel>
          </motion.div>

          <div className="relative mt-[29px] max-md:mt-4">
            <motion.div
              className="absolute -top-[58px] -left-[150px] z-[2] max-lg:-top-[62px] max-lg:-left-[120px] max-md:hidden"
              initial={{ opacity: 0, rotate: 30, scale: 0.6 }}
              animate={start ? { opacity: 1, rotate: 14, scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.5 }}
            >
              <Evade preset="note"><p className="ty-p16 t-display bg-mint p-4 whitespace-nowrap max-lg:p-3 max-lg:text-[14px]">Currently at CSI-ACE</p></Evade>
            </motion.div>
            <motion.div
              className="absolute -top-[50px] -right-[165px] z-[2] max-lg:-top-[54px] max-lg:-right-[130px] max-md:hidden"
              initial={{ opacity: 0, rotate: -30, scale: 0.6 }}
              animate={start ? { opacity: 1, rotate: -8, scale: 1 } : {}}
              transition={{ type: 'spring', stiffness: 200, damping: 16, delay: 0.6 }}
            >
              <Evade preset="note"><p className="ty-p16 t-display bg-cream p-4 whitespace-nowrap max-lg:p-3 max-lg:text-[14px]">Studying at Atharva College</p></Evade>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={start ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <SelectionFrame handleBorder="#111212" data-cursor="select" className="px-[30px] pt-[30px] pb-0 max-lg:px-5 max-lg:pt-6 max-md:px-[6px] max-md:pt-[10px] max-md:pb-[2px]" handle={16}>
                <NameLetters start={start} />
              </SelectionFrame>
            </motion.div>
          </div>

          <div className="mt-[22px] flex items-center gap-2 max-md:mt-4">
            <motion.span
              className="block h-[15px] w-[15px] rounded-full bg-cyan"
              initial={{ scale: 0 }}
              animate={start ? { scale: [0, 1.3, 1] } : {}}
              transition={{ delay: 0.5, duration: 0.4 }}
            />
            <Typed text="Open to internships & freelance" start={start} />
          </div>
        </div>

        {/* Tagline */}
        <motion.div
          className="t-display mt-[168px] w-[400px] text-center text-[40px] leading-[44px] tracking-[-0.03em] max-lg:mt-[120px] max-md:mt-[40px] max-md:w-[300px] max-md:text-[28px] max-md:leading-[30.8px]"
          initial={{ opacity: 0, y: 30 }}
          animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          I design <Spin src={img('DxEColy2Zkko0WyVGe1jwbs7BpI.png')} className="-mt-1 h-[38px] w-[38px] max-md:h-[26px] max-md:w-[26px]" /> outstanding
          digital products{' '}
          <Spin src={img('15tDC3W56wHALGPkamhrMtnrjjw.svg')} reverse className="-mt-1 h-[36px] w-[36px] max-md:h-[26px] max-md:w-[26px]" />.
        </motion.div>

        <motion.div
          className="mt-[27px] max-md:mt-[23px]"
          initial={{ opacity: 0, y: 20 }}
          animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <ContactMeButton />
        </motion.div>

        {/* Floating collaborators + stickers (desktop & tablet only) */}
        <FloatingAvatar
          style={{ left: 'calc(50% - 576px * var(--k))', top: 374 }}
          path={{ x: [0, 40, 10, 0], y: [0, -30, 40, 0] }}
          duration={13}
        />
        <FloatingAvatar
          style={{ left: 'calc(50% + 576px * var(--k))', top: 502 }}
          path={{ x: [0, -50, -10, 0], y: [0, 30, -40, 0] }}
          duration={16}
        />
          <CursorTag
            label="UI/UX designer"
            bg="#ecb22e"
            fg="#111212"
            radius="24px 0 24px 24px"
            pointerFill="#ecb22e"
            pointer="-top-6 -right-9 -scale-x-100"
            rotate={[14, -2]}
            start={start}
            delay={1.0}
            style={{ left: 'calc(50% - 528px * var(--k))', top: 'calc(690px * var(--k) + 40px * (1 - var(--k)))' }}
          />
          <CursorTag
            label="Mumbai, IN"
            bg="#e01e5a"
            fg="#ffffff"
            radius="0 24px 24px 24px"
            pointerFill="#e01e5a"
            pointer="-top-7 -left-7"
            rotate={[-12, 2]}
            start={start}
            delay={1.15}
            style={{ left: 'calc(50% + 332px * var(--k))', top: 'calc(604px * var(--k) + 40px * (1 - var(--k)))' }}
          />
      </div>
    </section>
  )
}
