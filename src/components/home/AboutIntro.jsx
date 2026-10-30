import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { SelectionFrame, Appear } from '../Primitives'
import { EyeIcon } from '../Icons'
import { img, AVATAR } from '../../data/site'
import Evade from '../Evade'

// White instant-photo card. The photo "develops" (fades in from white) on scroll.
export function Polaroid({ src, caption, rotate = 0, className = '', imgClass = 'h-[174px] w-[174px]' }) {
  return (
    <Evade preset="card" className={className}>
    <motion.figure
      className="bg-white p-2 pb-0 shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
      style={{ rotate }}
    >
      <div className={`overflow-hidden bg-chip ${imgClass}`}>
        <motion.img
          src={src}
          alt=""
          className="h-full w-full object-cover"
          initial={{ opacity: 0, filter: 'brightness(1.8) saturate(0)' }}
          whileInView={{ opacity: 1, filter: 'brightness(1) saturate(1)' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
      </div>
      <figcaption className="t-hand flex h-[52px] items-center justify-center text-[24px] leading-[1.2] tracking-[-0.03em] max-md:h-[44px] max-md:text-[20px]">
        {caption}
      </figcaption>
    </motion.figure>
    </Evade>
  )
}

const Inline = ({ src, className }) => <img src={src} alt="" className={`inline-block align-baseline ${className}`} />

/* ---------- Skill icons (each one is animated like the reference) ---------- */

function GridIcon() {
  return (
    <div className="flex h-16 w-16 items-center justify-center border-2 border-dashed border-onaccent bg-yellow max-md:h-[47px] max-md:w-[47px]">
      <motion.div
        className="grid h-9 w-9 grid-cols-2 gap-1 max-md:h-[27px] max-md:w-[27px]"
        animate={{ rotate: [0, 0, 45, 45, 90] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', times: [0, 0.3, 0.5, 0.8, 1] }}
      >
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="block bg-onaccent" />
        ))}
      </motion.div>
    </div>
  )
}

function BurstIcon() {
  return (
    <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden bg-ink max-md:h-[47px] max-md:w-[47px]">
      <svg viewBox="-50 -50 100 100" className="animate-spin-slow absolute h-[139px] w-[139px]">
        {Array.from({ length: 12 }).map((_, i) => (
          <polygon key={i} points="-5,-8 5,-8 0,-50" fill="#2fbc81" transform={`rotate(${i * 30})`} />
        ))}
      </svg>
      <motion.span
        className="relative block h-7 w-7 rounded-full bg-pink max-md:h-5 max-md:w-5"
        animate={{ scale: [1, 1.25, 1] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function EyeSkillIcon() {
  return (
    <div className="relative flex h-16 w-16 items-center justify-center bg-pink max-md:h-12 max-md:w-12">
      <EyeIcon className="h-auto w-[64px] text-white max-md:w-12" />
      <motion.span
        className="absolute h-[21px] w-[21px] bg-yellow max-md:h-4 max-md:w-4"
        style={{ clipPath: 'polygon(50% 0, 63% 37%, 100% 50%, 63% 63%, 50% 100%, 37% 63%, 0 50%, 37% 37%)' }}
        animate={{ x: [0, 6, -6, 0], rotate: [0, 90, 180, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function DotsIcon() {
  return (
    <div className="relative h-16 w-16 bg-cyan max-md:h-[47px] max-md:w-[47px]">
      <span className="absolute top-[3px] left-[3px] h-[14px] w-[14px] rounded-full bg-pink max-md:h-[10px] max-md:w-[10px]" />
      <span className="absolute top-[11px] right-[4px] h-1 w-1 rounded-full bg-pink" />
      <span className="absolute bottom-[13px] left-[10px] h-1 w-1 rounded-full bg-pink" />
      <span className="absolute right-[1px] bottom-[1px] h-[11px] w-[11px] rounded-full bg-pink max-md:h-2 max-md:w-2" />
      <div className="absolute inset-0 flex items-center justify-center">
        {[
          [-6, -6, 6],
          [6, -5, 7],
          [-5, 7, 10],
          [7, 7, 10],
        ].map(([x, y, s], i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-onaccent"
            style={{ width: s, height: s, x, y }}
            animate={{ scale: [0.4, 1, 0.4] }}
            transition={{ duration: 1.8, repeat: Infinity, delay: i * 0.25, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  )
}

function SkillTag({ label, bg, fg = '#111212' }) {
  return (
    <motion.div
      className="t-display flex h-16 items-center px-4 text-[40px] leading-[48px] tracking-[-0.03em] max-md:h-[46px] max-md:text-[25px] max-md:leading-[30px]"
      style={{ background: bg, color: fg }}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      {label}
    </motion.div>
  )
}

const SKILLS = [
  { label: 'Interaction Design', bg: '#ecb22e', Icon: GridIcon },
  { label: 'Prototyping', bg: '#2fbc81', Icon: BurstIcon },
  { label: 'Wireframing', bg: '#e01e5a', fg: '#fff', Icon: EyeSkillIcon },
  { label: 'Visual Design', bg: '#36c5f0', Icon: DotsIcon },
]

function Skills() {
  return (
    <div className="mt-[69px] flex max-w-[720px] flex-wrap justify-center gap-2 max-md:mt-10 max-md:flex-col max-md:items-center">
      {SKILLS.map(({ label, bg, fg, Icon }, i) => (
        <Appear key={label} delay={i * 0.08} y={20} className="flex gap-2">
          <SkillTag label={label} bg={bg} fg={fg} />
          <Icon />
        </Appear>
      ))}
    </div>
  )
}

// Hand-drawn arc that draws itself as you scroll and "boils" like a stop-motion pencil line
function SketchArc() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 35%'] })
  const draw = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), { stiffness: 120, damping: 30 })
  const [seed, setSeed] = useState(2)

  // Swap the turbulence seed a few times a second for the sketchy jitter
  useEffect(() => {
    const id = setInterval(() => setSeed((s) => (s % 6) + 1), 160)
    return () => clearInterval(id)
  }, [])

  return (
    <div ref={ref} className="h-[145px] w-full max-lg:h-[110px] max-md:h-[60px]">
      <svg viewBox="0 0 930 89" preserveAspectRatio="xMidYMid slice" className="h-full w-full overflow-visible">
        <defs>
          <filter id="sketchy" x="-5%" y="-50%" width="110%" height="200%">
            <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="2" seed={seed} result="turbulence" />
            <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <motion.path
          d="M.137 87.97C188.026 34.573 636.955-49.818 929.555 39.797"
          fill="none"
          stroke="#7d7d7d"
          strokeWidth="0.9"
          strokeLinecap="round"
          filter="url(#sketchy)"
          style={{ pathLength: draw }}
        />
      </svg>
    </div>
  )
}

export default function AboutIntro() {
  return (
    <section className="relative">
      <SketchArc />
      <Evade preset="sticker" className="absolute top-[146px] left-[221px] max-lg:top-[60px] max-lg:left-[80px] max-md:top-[34px] max-md:left-[13px]">
      <motion.h2
        className="t-hand text-[32px] leading-[1.2] tracking-[-0.03em] max-md:text-[24px]"
        style={{ rotate: 14 }}
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 220, damping: 15 }}
      >
        about me!
      </motion.h2>
      </Evade>

      <div className="relative flex flex-col items-center px-4 pt-[96px] max-lg:pt-[30px] max-md:pt-[60px]">
        <Appear y={10}>
          <SelectionFrame color="var(--color-ink)" handle={12} handleFill="var(--color-white)" border={1.5} className="px-[13px] py-[6px] max-md:px-[6px] max-md:py-0">
            <h4 className="t-display ty-40 leading-[48px] max-md:leading-[30px]">what's up</h4>
          </SelectionFrame>
        </Appear>

        <div className="relative mt-[57px] w-full max-w-[1440px] max-md:mt-10">
          <Appear className="t-display ty-68 mx-auto max-w-[850px] text-center max-lg:max-w-[700px] max-md:max-w-[358px]">
            ‎‎I'm Parth <Inline src={img('pb/portrait.jpg')} className="-mb-1 h-[1em] w-[0.85em] rounded-[4px] object-cover" /> a UI/UX designer in
            Mumbai who gets excited <Inline src={img('FZxylYfrf6MjQ4LPhIBR4t1H5s.png')} className="-mb-1 h-[1em] w-auto" /> about making
            complicated things simple <Inline src={img('c3dZgxHqG5LPDkUqNkbQbZSjBk.png')} className="-mb-1 h-[1em] w-auto" />.
          </Appear>

          {/* Desktop: polaroids hang off the sides */}
          <Polaroid src={AVATAR} caption="2026" rotate={12} className="absolute top-[66px] left-[42px] max-lg:hidden" />
          <Polaroid
            src={img('jaipCY5FvgftEDz3qtilGNnLVk.png')}
            caption="my workspace"
            rotate={-14}
            className="absolute top-[64px] right-[34px] max-lg:hidden"
            imgClass="h-[178px] w-[177px]"
          />
        </div>

        {/* Tablet + mobile: polaroids sit under the paragraph */}
        <div className="mt-6 hidden justify-center max-lg:flex max-md:mt-8">
          <Polaroid src={AVATAR} caption="2026" rotate={12} className="relative z-[1] max-md:-mr-3" imgClass="h-[174px] w-[174px] max-md:h-[158px] max-md:w-[158px]" />
          <Polaroid
            src={img('jaipCY5FvgftEDz3qtilGNnLVk.png')}
            caption="my workspace"
            rotate={-14}
            className="-ml-1"
            imgClass="h-[178px] w-[177px] max-md:h-[160px] max-md:w-[160px]"
          />
        </div>

        <Skills />
      </div>
    </section>
  )
}
