import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Ruler from '../components/Ruler'
import LetsTalk from '../components/LetsTalk'
import { FadeLetters, SelectionFrame, ContactMeButton, HandLabel, Appear } from '../components/Primitives'
import { FolderTag } from '../components/home/FeaturedWorks'
import { CaseIcon, FlowerIcon, PointerIcon, UserIcon } from '../components/Icons'
import { AVATAR, img } from '../data/site'
import Evade from '../components/Evade'

/* ------------------------------------------------------------------ hero */

function PinwheelIcon(p) {
  return (
    <svg viewBox="0 0 357 357" fill="currentColor" {...p}>
      <path d="M4.57764e-05 356.35C98.4032 356.35 178.175 276.578 178.175 178.175H4.57764e-05V356.35Z" />
      <path d="M178.175 178.175C178.175 79.7716 257.946 3.48693e-06 356.35 7.78827e-06L356.35 178.175L178.175 178.175Z" />
      <path d="M178.175 178.175C79.7716 178.175 1.39477e-05 98.4032 3.11531e-05 4.57764e-05L178.175 7.69294e-05L178.175 178.175Z" />
      <path d="M356.349 356.35C356.349 257.946 276.578 178.175 178.175 178.175L178.175 356.35L356.349 356.35Z" />
    </svg>
  )
}

function Hero() {
  return (
    <section className="relative flex flex-col items-center px-4 pt-[84px] pb-0 max-md:pt-12">
      <Evade preset="tag">
        <motion.div
          className="flex items-center gap-[6px] rounded-[56px_56px_56px_0] bg-brown py-[9px] pr-4 pl-[9px]"
          initial={{ opacity: 0, y: -20, rotate: 0 }}
          animate={{ opacity: 1, y: 0, rotate: 4 }}
          transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.2 }}
        >
          <img src={AVATAR} alt="" className="h-[34px] w-[34px] rounded-full object-cover" />
          <span className="t-mono ty-m14 text-[#fff]">Open to internships & freelance</span>
        </motion.div>
      </Evade>

      <FadeLetters as="h1" text="What" className="t-flux ty-hero mt-6 block" />
      <SelectionFrame color="var(--color-sky)" handle={16} handleBorder="#111212" border={0} className="mt-[0px] bg-sky">
        <div className="flex h-[140px] items-center gap-4 px-4 max-md:h-[96px] max-md:gap-3 max-md:px-2">
          <CaseIcon className="animate-spin-slow h-[100px] w-[100px] text-cyan max-md:h-10 max-md:w-10" style={{ animationDuration: "10s" }} />
          <FadeLetters text="I Do" className="t-flux ty-hero block pt-3" delay={0.25} />
          <PinwheelIcon className="animate-spin-slow h-[100px] w-[100px] text-cyan max-md:h-10 max-md:w-10" style={{ animationDuration: '8s', animationDirection: 'reverse' }} />
        </div>
      </SelectionFrame>

      <Appear as="p" className="ty-p16 t-display mt-10 max-w-[400px] text-center">
        I'm most energized by projects where I can dig into complex problems, collaborate with smart people, and ship things that genuinely
        improve someone's day.
      </Appear>
      <Appear className="mt-6" delay={0.1}>
        <ContactMeButton />
      </Appear>
      <Appear className="mt-[100px] mb-[19px] max-md:mt-16" y={10}>
        <HandLabel>my services</HandLabel>
      </Appear>
    </section>
  )
}

/* -------------------------------------------------------------- services */

// Each band's top edge is a zig-zag that slowly breathes up and down
const ZIG_X = [0, 14, 33, 58, 78, 100]
const ZIG_Y = [100, 14, 91, 26, 87, 0]

function ZigZag({ fill }) {
  const [ys, setYs] = useState(ZIG_Y)
  useEffect(() => {
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const t = (now - t0) / 1000
      setYs(ZIG_Y.map((y, i) => Math.min(100, Math.max(0, y + Math.sin(t * 0.9 + i * 1.7) * 6))))
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  const pts = ZIG_X.map((x, i) => `${x},${ys[i]}`).join(' ')
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-20 max-md:h-12">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <polygon points={`0,0 ${pts} 100,0`} style={{ fill }} />
        <polyline points={pts} fill="none" stroke="var(--color-ink)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {ZIG_X.map((x, i) => (
        <span key={i} className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 bg-ink" style={{ left: `${x}%`, top: `${ys[i]}%` }} />
      ))}
    </div>
  )
}

const ProductShape = (p) => (
  <svg viewBox="0 0 200 200" fill="currentColor" {...p}>
    <path fillRule="evenodd" d="M124.899 4.91713L105.8 85.9981L149.627 15.16C150.985 12.9661 154.033 12.6119 155.857 14.4361L185.564 44.1427C187.388 45.9669 187.034 49.0153 184.84 50.3727L114.002 94.2004L195.083 75.101C197.594 74.5095 200 76.4147 200 78.9945V121.006C200 123.586 197.594 125.491 195.083 124.899L114.002 105.8L184.84 149.628C187.034 150.985 187.388 154.033 185.564 155.858L155.857 185.564C154.033 187.388 150.985 187.034 149.627 184.84L105.8 114.002L124.899 195.083C125.491 197.594 123.585 200 121.006 200H78.9943C76.4145 200 74.5094 197.594 75.1009 195.083L94.2003 114.002L50.3726 184.84C49.0153 187.034 45.9668 187.388 44.1426 185.564L14.4361 155.857C12.6119 154.033 12.9661 150.985 15.16 149.627L85.9975 105.8L4.91714 124.899C2.40606 125.491 0 123.586 0 121.006V78.9944C1.94914e-06 76.4146 2.40605 74.5095 4.91714 75.101L85.998 94.2003L15.16 50.3728C12.9661 49.0154 12.6119 45.9669 14.4361 44.1427L44.1426 14.4362C45.9668 12.612 49.0153 12.9662 50.3726 15.1601L94.2003 85.9983L75.1009 4.91714C74.5094 2.40606 76.4145 3.89828e-06 78.9943 3.67275e-06L121.006 0C123.586 0 125.491 2.40605 124.899 4.91713ZM100 111.429C106.312 111.429 111.429 106.312 111.429 100C111.429 93.6882 106.312 88.5714 100 88.5714C93.6882 88.5714 88.5714 93.6882 88.5714 100C88.5714 106.312 93.6882 111.429 100 111.429Z" />
  </svg>
)
const WebShape = (p) => (
  <svg viewBox="0 0 200 200" fill="currentColor" {...p}>
    <path fillRule="evenodd" d="M107.143 0H92.8571V82.7556L34.3401 24.2385L24.2386 34.3401L82.7556 92.8571H0V107.143H82.7555L24.2386 165.66L34.3401 175.761L92.8571 117.244V200H107.143V117.244L165.66 175.761L175.761 165.66L117.244 107.143H200V92.8571H117.244L175.761 34.34L165.66 24.2385L107.143 82.7555V0Z" />
  </svg>
)
const CreativeShape = (p) => (
  <svg viewBox="-20 -20 240 240" fill="currentColor" {...p}>
    <path d="M100.019 138.694C14.5644 254.761 -54.7168 185.48 61.3282 99.9966C-54.77 14.5263 14.5112 -54.7279 100.019 61.3122C185.473 -54.7678 254.754 14.5263 138.709 99.9966C254.701 185.48 185.42 254.761 100.019 138.694Z" />
  </svg>
)

const SERVICES = [
  {
    title: 'Product Design',
    desc: 'Designing intuitive and user-centered digital experiences with clear layouts, strong visual hierarchy, and seamless interactions.',
    tags: ['UI / UX Design', 'User Flows', 'Wireframing', 'Prototyping', 'Interaction Design'],
    bg: 'var(--color-sky)',
    accent: '#36c5f0',
    tagFg: '#111212',
    Shape: ProductShape,
    size: 'w-[875px]',
  },
  {
    title: 'App Design',
    desc: 'Creating modern, responsive websites and mobile app interfaces that deliver consistent and engaging user experiences across devices.',
    tags: ['Mobile App Design', 'Web Design', 'Responsive Design', 'Information Architecture', 'Accessibility'],
    bg: 'var(--color-cream)',
    accent: '#ecb22e',
    tagFg: '#111212',
    Shape: WebShape,
    size: 'w-[738px]',
  },
  {
    title: 'Prototyping',
    desc: 'Building interactive prototypes in Figma to visualize product functionality, test user flows, and refine the experience before development.',
    tags: ['Prototyping', 'Interaction Design', 'User Flows', 'Wireframing', 'Mockup Design'],
    bg: 'var(--color-blush)',
    accent: '#e01e5a',
    tagFg: '#ffffff',
    Shape: FlowerIcon,
    size: 'w-[738px]',
  },
  {
    title: 'Framer Websites',
    desc: 'Transforming design concepts into fast, responsive, and interactive live websites using Framer.',
    tags: ['Framer Development', 'Brand Landing Pages', 'Design Systems', 'Social Media', 'Icons'],
    bg: 'var(--color-mint)',
    accent: '#2fbc81',
    tagFg: '#111212',
    Shape: CreativeShape,
    size: 'w-[763px]',
  },
]

function ServiceBand({ s, i, prevBg }) {
  const { Shape } = s
  return (
    <section className="relative h-[757px] overflow-hidden max-md:h-auto max-md:pb-16" style={{ background: s.bg }}>
      <ZigZag fill={prevBg} />
      <div className="pointer-events-none absolute top-[-120px] left-1/2 -translate-x-1/2 opacity-20 max-md:top-0">
        <Shape className={`animate-spin-slow h-auto max-md:w-[420px] ${s.size}`} style={{ color: s.accent, animationDuration: '40s' }} />
      </div>
      <div className="relative z-[2] mx-auto flex max-w-[1240px] flex-col items-center pt-[124px] max-xl:px-6 max-md:px-4 max-md:pt-20">
        <span className="t-mono ty-m14 flex h-12 w-12 items-center justify-center rounded-full border border-ink">({String(i + 1).padStart(2, '0')})</span>
        <h2 className="t-flux ty-big mt-[44px] text-center" aria-label={s.title}>
          {s.title.split(' ').map((w, k) => (
            <FadeLetters key={w} text={w} className="block" delay={k * 0.25} />
          ))}
        </h2>
        <Appear as="p" className="ty-p16 t-display mt-3 max-w-[300px] text-center">
          {s.desc}
        </Appear>
        <div className="mt-[57px] grid w-full grid-cols-3 gap-x-4 gap-y-4 max-md:mt-10 max-md:grid-cols-1 max-md:gap-y-2">
          {s.tags.map((t, j) => (
            <Appear key={t} y={20} delay={j * 0.05}>
              <FolderTagWide label={t} bg={s.accent} fg={s.tagFg} />
            </Appear>
          ))}
        </div>
      </div>
    </section>
  )
}

function FolderTagWide({ label, bg, fg }) {
  return (
    <div className="relative pt-3">
      <svg className="absolute top-0 left-0 h-[13px] w-[46px]" viewBox="0 0 46 13">
        <path d="M0 13V2C0 .9.9 0 2 0h28.5c.9 0 1.7.5 2.1 1.2L39 13Z" fill={bg} />
      </svg>
      <p className="t-mono ty-m16 flex h-12 items-center px-4" style={{ background: bg, color: fg }}>
        {label}
      </p>
    </div>
  )
}

/* ----------------------------------------------------------- how I work */

const STEPS = [
  { title: 'Vision', desc: "We start with a free discovery call to define your goals, your users and the right plan for the project.", bg: 'var(--color-sky)', tag: '#36c5f0', icon: img('dhLvgQfaVHNjIJCa3LYFUFu6GNQ.svg') },
  { title: 'Request', desc: "You share your requirements and I map the user flows and structure so your vision is understood and refined.", bg: 'var(--color-cream)', tag: '#ecb22e', icon: img('P6agqZTUhxicWGVWs8gEa9pc.svg') },
  { title: 'Design', desc: "I move from wireframes to high-fidelity screens and Figma prototypes, refining them with your feedback.", bg: 'var(--color-blush)', tag: '#e01e5a', icon: img('Er0t6NWTX3JkFTyIrBtWF2WcIUA.svg') },
  { title: 'Delivery', desc: "Your project is delivered with precision and on time — polished designs, prototypes or a live Framer site.", bg: 'var(--color-mint)', tag: '#2fbc81', icon: img('n01G6bLlelzVM22Y4cp0Ju0Tg.svg') },
]

function Phone({ step, i }) {
  return (
    <motion.div
      className="relative h-[596px] w-[375px] rounded-[98px] border-4 border-ink max-lg:h-[480px] max-lg:w-[300px] max-lg:rounded-[78px] max-md:h-[460px] max-md:w-[290px]"
      style={{ background: step.bg }}
      initial={{ scale: 0.5, rotate: i % 2 ? 5 : -5, opacity: 0.6 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ amount: 0.3 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
    >
      <span className="absolute top-0 left-1/2 h-[38px] w-[168px] -translate-x-1/2 rounded-b-[48px] bg-onaccent max-lg:w-[130px]" />
      <div className="flex h-full flex-col items-center justify-center px-12 pb-16 text-center max-lg:px-8">
        <img src={step.icon} alt="" className="h-[66px] w-[90px]" />
        <h4 className="t-display ty-40 mt-3">{step.title}</h4>
        <p className="t-display mt-2 text-[14px] leading-[1.4]">{step.desc}</p>
      </div>
      <img src={img('OG9x9REKqx329MyJeX3abbVWBc.svg')} alt="" className="absolute right-[40px] bottom-[56px] h-[60px] w-[60px] rounded-full max-lg:h-12 max-lg:w-12" />
      <motion.div
        className="absolute top-[56%] right-[-40px] max-lg:right-[-20px]"
        animate={{ rotate: [-11, -6], x: [0, 4] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
      >
        <PointerIcon fill={step.tag} className="absolute -top-5 -left-5 h-6 w-6" />
        <span className="t-mono ty-m14 block rounded-[0_24px_24px_24px] border-2 border-ink px-3 py-2 whitespace-nowrap" style={{ background: step.tag, color: step.tag === '#e01e5a' ? '#fff' : '#111212' }}>
          Step {String(i + 1).padStart(2, '0')}
        </span>
      </motion.div>
    </motion.div>
  )
}

// Pinned section: vertical scroll drives the row of phones sideways
function HowIWork() {
  const ref = useRef(null)
  const row = useRef(null)
  const [shift, setShift] = useState(1240)
  useEffect(() => {
    // Slide until the last phone's column lines up with the right edge of the content area
    const measure = () => {
      if (!row.current) return
      const left = Math.max(24, (window.innerWidth - 1240) / 2)
      setShift(Math.max(0, row.current.scrollWidth - (window.innerWidth - left * 2)))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -shift])

  return (
    <>
      <section ref={ref} className="relative h-[1800px] max-md:hidden">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div
            ref={row}
            style={{ x, marginLeft: 'max(24px, calc(50vw - 620px))' }}
            className="flex shrink-0 items-center"
          >
            <div className="w-[620px] shrink-0 max-lg:w-[440px]">
              <FadeLetters as="h2" text="How I" className="t-flux ty-big block" />
              <FadeLetters as="h2" text="Work" className="t-flux ty-big block" delay={0.25} />
            </div>
            {STEPS.map((s, i) => (
              <div key={s.title} className="flex w-[465px] shrink-0 justify-center max-lg:w-[380px]">
                <Phone step={s} i={i} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mobile: simple vertical stack */}
      <section className="hidden px-4 pt-20 max-md:block">
        <FadeLetters as="h2" text="How I Work" className="t-flux ty-big block" />
        <div className="mt-10 flex flex-col items-center gap-10">
          {STEPS.map((s, i) => (
            <Phone key={s.title} step={s} i={i} />
          ))}
        </div>
      </section>
    </>
  )
}

/* ------------------------------------------------------ core capabilities */

// Positions are relative to a 1240 × 1000 board (percent based so it scales)
const QUADRANTS = [
  {
    label: 'UX',
    color: '#2fbc81',
    note: 'var(--color-mint)',
    fg: '#111212',
    notes: [
      ['User Flows', 8, 19, -6],
      ['Wireframing', 12.6, 27.5, 2],
      ['Usability', 26.4, 10, -9],
      ['Accessibility', 31.7, 23, -9],
      ['Information Architecture', 21.9, 35.6, 6],
    ],
  },
  {
    label: 'UI',
    color: '#36c5f0',
    note: 'var(--color-sky)',
    fg: '#111212',
    notes: [
      ['Visual Design', 61.8, 18.5, 7],
      ['Interaction Design', 60, 29, 2],
      ['UI Design', 76.3, 11.9, -12],
      ['Mobile App Design', 81.8, 22, -9],
      ['Web Design', 80, 35.7, 6],
    ],
  },
  {
    label: 'Systems',
    color: '#ecb22e',
    note: 'var(--color-cream)',
    fg: '#111212',
    notes: [
      ['Design Systems', 8.4, 71.7, -6],
      ['Style Guides', 9, 82.7, 2],
      ['UI Components', 27.2, 64, 10],
      ['Typography', 29.4, 88, -9],
    ],
  },
  {
    label: 'Tools',
    color: '#e01e5a',
    note: 'var(--color-blush)',
    fg: '#ffffff',
    notes: [
      ['Figma', 60.6, 71.6, 9],
      ['Adobe Photoshop', 60.5, 87.2, 2],
      ['Canva', 79.3, 67.1, -9],
      ['Framer', 79.1, 79.3, -9],
    ],
  },
]

function Capabilities() {
  const board = useRef(null)
  return (
    <section className="mx-auto max-w-[1240px] pt-[250px] max-xl:px-6 max-md:px-4 max-md:pt-24">
      <div className="text-center">
        <FadeLetters as="h2" text="Core" className="t-flux ty-big block" />
        <FadeLetters as="h2" text="Capabilities" className="t-flux ty-big block" delay={0.2} />
      </div>
      <div ref={board} className="relative mt-[80px] h-[1060px] max-md:h-[1300px]">
        <span className="absolute top-0 bottom-0 left-1/2 w-px bg-ink max-md:hidden" />
        <span className="absolute top-1/2 right-0 left-0 h-px bg-ink max-md:hidden" />
        {QUADRANTS.map((q, qi) => (
          <div
            key={q.label}
            className="absolute"
            style={{ left: qi % 2 ? 'calc(50% + 56px)' : 56, top: qi < 2 ? 33 : 'calc(50% + 33px)' }}
          >
            <FolderTag label={q.label} bg={q.color} fg={q.fg} />
          </div>
        ))}
        {QUADRANTS.flatMap((q) =>
          q.notes.map(([text, x, y, r], i) => (
            <motion.div
              key={q.label + text}
              drag
              dragConstraints={board}
              dragElastic={0.15}
              whileDrag={{ scale: 1.08, rotate: 0, zIndex: 20, boxShadow: '0 12px 30px rgba(0,0,0,0.15)' }}
              initial={{ opacity: 0, scale: 0.6, rotate: 0 }}
              whileInView={{ opacity: 1, scale: 1, rotate: r }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ type: 'spring', stiffness: 220, damping: 15, delay: i * 0.06 }}
              className="t-display absolute max-w-[170px] cursor-grab px-[18px] py-[17px] text-[14px] leading-[1.4] active:cursor-grabbing max-md:max-w-[140px] max-md:px-3 max-md:py-3"
              style={{ left: `${x}%`, top: `${(y * 1000) / 1060}%`, background: q.note }}
            >
              {text}
            </motion.div>
          )),
        )}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ FAQ */

const ThumbIcon = (p) => (
  <svg viewBox="0 0 16 16" fill="currentColor" {...p}>
    <path d="M13.8422 8.33905C14.1047 7.99217 14.25 7.56717 14.25 7.12499C14.25 6.42342 13.8578 5.75936 13.2266 5.38905C13.0641 5.29373 12.879 5.24356 12.6906 5.24374H8.94375L9.0375 3.32342C9.05938 2.85936 8.89531 2.41874 8.57656 2.0828C8.42013 1.91722 8.23141 1.78548 8.02206 1.69571C7.8127 1.60595 7.58716 1.56008 7.35938 1.56092C6.54688 1.56092 5.82813 2.1078 5.6125 2.89061L4.27031 7.74999H4.26562V14.4375H11.6453C11.7891 14.4375 11.9297 14.4094 12.0594 14.3531C12.8031 14.0359 13.2828 13.3094 13.2828 12.5031C13.2828 12.3062 13.2547 12.1125 13.1984 11.925C13.4609 11.5781 13.6062 11.1531 13.6062 10.7109C13.6062 10.514 13.5781 10.3203 13.5219 10.1328C13.7844 9.78592 13.9297 9.36092 13.9297 8.91874C13.9266 8.72186 13.8984 8.52655 13.8422 8.33905ZM1.75 8.24999V13.9375C1.75 14.214 1.97344 14.4375 2.25 14.4375H3.26562V7.74999H2.25C1.97344 7.74999 1.75 7.97342 1.75 8.24999Z" />
  </svg>
)
const SmileIcon = (p) => (
  <svg viewBox="0 0 28 28" fill="currentColor" {...p}>
    <path fillRule="evenodd" d="M14 2a12 12 0 110 24 12 12 0 010-24zm-3.5 8a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm7 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-8.4 7.2a.75.75 0 00-.1 1c.1.1 1.8 2.8 5 2.8s4.9-2.7 5-2.8a.75.75 0 10-1.2-.9S17 19.5 14 19.5s-3.8-2.2-3.8-2.2a.75.75 0 00-1.1-.1z" />
  </svg>
)
const RainbowIcon = (p) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" {...p}>
    <path d="M3 11.5v-1a5 5 0 0110 0v1M5 11.5v-1a3 3 0 016 0v1M1 11.5v-1a7 7 0 0114 0v1" />
  </svg>
)
const HelpDiamondIcon = (p) => (
  <svg viewBox="0 0 28 28" fill="currentColor" {...p}>
    <path fillRule="evenodd" d="M11.5 25.9c1.5 1.5 3.6 1.5 5 0l9.4-9.3c1.5-1.5 1.5-3.6 0-5L16.5 2.1c-1.5-1.5-3.6-1.4-5 0L2.2 11.5c-1.5 1.5-1.5 3.5 0 5l9.3 9.4zm2.1-8.8c-.6 0-1-.3-1-1V16c0-1.2.7-1.9 1.6-2.5 1-.7 1.6-1.2 1.6-2 0-.9-.8-1.6-1.9-1.6-.8 0-1.4.4-1.8 1.1-.4.5-.5.8-1.2.8-.4 0-.8-.3-.8-.8 0-.2 0-.4.1-.6.3-1.1 1.7-2.1 3.8-2.1 2.1 0 3.9 1.1 3.9 3.1 0 1.5-.8 2.2-2 3-.9.6-1.3 1-1.3 1.7v.2c0 .4-.4.8-1 .8zm.1 3.6c-.7 0-1.3-.5-1.3-1.3 0-.7.6-1.3 1.3-1.3.7 0 1.3.5 1.3 1.3 0 .7-.6 1.3-1.3 1.3z" />
  </svg>
)

const FAQS = [
  {
    q: 'How do I start working with Parth?',
    a: "It starts with a free discovery call — you'll discuss your goals, vision, and how he can bring your ideas to life. Book one from the Contact page.",
    color: '#36c5f0',
    soft: 'var(--color-sky)',
    Icon: ThumbIcon,
    pos: 'left-0 top-0 w-[513px]',
  },
  {
    q: 'How long does a project take?',
    a: "Timelines vary with scope, but most designs take 2–4 weeks. You'll get a clear timeline after the first call.",
    color: '#2fbc81',
    soft: 'var(--color-mint)',
    Icon: SmileIcon,
    pos: 'left-[670px] top-[100px] w-[570px]',
  },
  {
    q: 'Does he offer development services?',
    a: "Yes — Framer development, taking designs to live websites with smooth interactions and animations.",
    color: '#ecb22e',
    soft: 'var(--color-cream)',
    Icon: RainbowIcon,
    pos: 'left-0 top-[441px] w-[570px]',
  },
  {
    q: 'Which tools does he use?',
    a: "Figma, Framer and Adobe tools for UI/UX, prototypes and live sites, plus Canva for event and social graphics.",
    color: '#e01e5a',
    soft: '#e01e5a',
    Icon: HelpDiamondIcon,
    pos: 'left-[727px] top-[564px] w-[513px]',
  },
]

function FaqCard({ f, i }) {
  const { Icon } = f
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: (i % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl bg-white p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] lg:absolute ${f.pos} max-lg:w-full`}
    >
      <p className="ty-p16 t-display text-muted">Question</p>
      <div className="mt-3 h-px bg-chip" />
      <div className="mt-3 flex gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full" style={{ background: f.soft }}>
          <UserIcon className={`h-6 w-6 ${f.soft === '#e01e5a' ? 'text-white' : 'text-ink'}`} />
        </span>
        <div>
          <p className="ty-p16 t-display text-muted">User</p>
          <h5 className="t-display text-[24px] leading-[1.3] tracking-[-0.03em] max-md:text-[20px]">{f.q}</h5>
          <span className="mt-2 inline-flex h-[34px] items-center gap-2 rounded-[4px] border px-2" style={{ borderColor: f.color, background: `${f.color}26` }}>
            <Icon className="h-[18px] w-[18px]" style={{ color: f.color }} />
            <span className="t-mono ty-m16">1</span>
          </span>
        </div>
      </div>
      <div className="mt-8 flex gap-4">
        <img src={AVATAR} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
        <p className="ty-p16 t-display rounded-2xl bg-chip p-4">{f.a}</p>
      </div>
    </motion.div>
  )
}

function Faq() {
  return (
    <section className="mx-auto max-w-[1240px] pt-[226px] max-xl:px-6 max-md:px-4 max-md:pt-24">
      <FadeLetters as="h2" text="FAQ" className="t-flux ty-big block text-center" />
      <div className="relative mt-14 h-[897px] max-lg:flex max-lg:h-auto max-lg:flex-col max-lg:gap-6">
        {FAQS.map((f, i) => (
          <FaqCard key={f.q} f={f} i={i} />
        ))}
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <Ruler />
      <Hero />
      {SERVICES.map((s, i) => (
        <ServiceBand key={s.title} s={s} i={i} prevBg={i === 0 ? 'var(--color-white)' : SERVICES[i - 1].bg} />
      ))}
      <div className="relative h-20 max-md:h-12">
        <ZigZag fill={SERVICES[3].bg} />
      </div>
      <HowIWork />
      <Capabilities />
      <Faq />
      <LetsTalk />
    </>
  )
}
