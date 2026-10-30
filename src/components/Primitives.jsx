import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronsIcon, SparkIcon, Scribble, PointerIcon } from './Icons'
import Evade from './Evade'

// Figma-like selection outline with square handles in each corner
export function SelectionFrame({ children, className = '', color = '#36c5f0', handle = 16, handleFill, handleBorder, border = 2, ...rest }) {
  const corners = [
    { top: 0, left: 0 },
    { top: 0, right: 0 },
    { bottom: 0, left: 0 },
    { bottom: 0, right: 0 },
  ]
  const off = -handle / 2 - border / 2
  return (
    <div className={`relative ${className}`} style={{ border: `${border}px solid ${color}` }} {...rest}>
      {children}
      {corners.map((c, i) => (
        <span
          key={i}
          className="pointer-events-none absolute z-[2] border"
          style={{
            width: handle,
            height: handle,
            borderColor: handleBorder || (handleFill ? color : 'var(--color-ink)'),
            background: handleFill || color,
            ...Object.fromEntries(Object.keys(c).map((k) => [k, off])),
          }}
        />
      ))}
    </div>
  )
}

// Letters fade in one after another (used for Flux headings)
export function FadeLetters({ text, as: Tag = 'span', className = '', delay = 0, stagger = 0.045, once = true }) {
  const words = text.split(' ')
  let index = 0
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden>
          {word.split('').map((ch) => {
            const i = index++
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once, amount: 0.4 }}
                transition={{ duration: 0.35, delay: delay + i * stagger, ease: 'easeOut' }}
              >
                {ch}
              </motion.span>
            )
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}

// Text that slides up and fades in, letter by letter (project titles, descriptions)
export function RiseText({ text, as: Tag = 'span', className = '', delay = 0, stagger = 0.012 }) {
  const words = text.split(' ')
  let index = 0
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap" aria-hidden>
          {word.split('').map((ch) => {
            const i = index++
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: delay + i * stagger, ease: [0.22, 1, 0.36, 1] }}
              >
                {ch}
              </motion.span>
            )
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}

// Generic scroll-in block
export function Appear({ children, className = '', delay = 0, y = 30, as = 'div', ...rest }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </M>
  )
}

export function HandLabel({ children, className = '', size = 'text-[32px] max-md:text-[24px]' }) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <p className={`t-hand ${size} leading-[1.2] tracking-[-0.03em]`}>{children}</p>
      <Scribble className="-mt-0.5 h-[14px] w-[74px]" />
    </div>
  )
}

// Square icon with four pink stars clipped at its corners (looks like a soft circle)
function StarCornersIcon({ size = 40 }) {
  const s = size
  return (
    <span className="relative block shrink-0 overflow-hidden bg-cyan" style={{ width: s, height: s }}>
      {[
        [0, 0],
        [s, 0],
        [0, s],
        [s, s],
      ].map(([l, t], i) => (
        <SparkIcon
          key={i}
          className="absolute text-pink"
          style={{ width: s, height: s, left: l - s / 2, top: t - s / 2 }}
        />
      ))}
      <span className="absolute inset-0 flex items-center justify-center">
        <ChevronsIcon className="h-4 w-4 text-onaccent" />
      </span>
    </span>
  )
}

const DOTS = ['top-0 left-0', 'bottom-0 left-0', 'bottom-0 right-0', 'top-0 right-0']

// The small black "CONTACT ME" button with the selection-handle hover state
export function ContactMeButton({ className = '' }) {
  return (
    <Link
      to="/contact"
      className={`group relative inline-flex h-14 items-center gap-2 bg-ink pr-2 pl-2 text-white transition-colors duration-300 hover:bg-white hover:text-ink max-md:h-[52px] ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 border border-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {DOTS.map((d) => (
        <span
          key={d}
          className={`pointer-events-none absolute ${d} h-2 w-2 border border-ink bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
          style={{ margin: -4 }}
        />
      ))}
      <StarCornersIcon />
      <span className="t-mono ty-m16 pr-1">Contact me</span>
    </Link>
  )
}

// Black square with pink diamonds in the corners and sliding yellow chevrons
function DiamondChevronIcon({ size = 80, chevron = 32 }) {
  return (
    <span className="relative block shrink-0 overflow-hidden bg-onaccent" style={{ width: size, height: size }}>
      {[
        [0, 0],
        [size, 0],
        [0, size],
        [size, size],
      ].map(([l, t], i) => (
        <span
          key={i}
          className="absolute rotate-45 bg-pink"
          style={{ width: size * 0.68, height: size * 0.68, left: l - size * 0.34, top: t - size * 0.34 }}
        />
      ))}
      <span className="absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="relative block overflow-hidden" style={{ width: chevron, height: chevron }}>
          <span className="absolute inset-0 flex" style={{ animation: 'chevron-slide 1.1s linear infinite' }}>
            <ChevronsIcon className="shrink-0 text-yellow" style={{ width: chevron, height: chevron }} />
            <ChevronsIcon className="shrink-0 text-yellow" style={{ width: chevron, height: chevron }} />
          </span>
        </span>
      </span>
    </span>
  )
}

// The big cyan "CONTACT" button that sits inside the brown CTA block
export function BigContactButton() {
  return (
    <Link
      to="/contact"
      className="group relative flex items-center gap-4 border-[3px] border-onaccent bg-cyan p-[13px] text-onaccent transition-colors duration-300 hover:border-[#fff] hover:bg-onaccent hover:text-cyan max-md:gap-2 max-md:p-2"
    >
      {['-top-[6px] -left-[6px]', '-bottom-[6px] -left-[6px]', '-bottom-[6px] -right-[6px]', '-top-[6px] -right-[6px]'].map((d) => (
        <span
          key={d}
          className={`pointer-events-none absolute ${d} h-[10px] w-[10px] border border-ink bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />
      ))}
      <span className="max-md:hidden">
        <DiamondChevronIcon />
      </span>
      <span className="t-flux ty-big px-1 pt-1 max-md:px-2">Contact</span>
      <span className="max-md:hidden">
        <DiamondChevronIcon />
      </span>
    </Link>
  )
}

// Coloured name tag with a pointer, like another person's cursor in a design file
export function CursorTag({ label, bg, fg = '#111212', pointerFill, className = '', rotate = [6, -4], delay = 0 }) {
  return (
    <motion.div
      className={`absolute z-[3] ${className}`}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, delay }}
    >
      <Evade preset="tag">
      <motion.div
        className="relative"
        animate={{ rotate, x: [0, 6, 0], y: [0, -6, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <PointerIcon fill={pointerFill || bg} className="absolute -top-[22px] -left-[22px] h-7 w-7" />
        <div className="t-mono ty-m16 rounded-[0_24px_24px_24px] border-2 border-ink px-5 py-4 whitespace-nowrap" style={{ background: bg, color: fg }}>
          {label}
        </div>
      </motion.div>
      </Evade>
    </motion.div>
  )
}
