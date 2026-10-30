import { motion } from 'framer-motion'
import { HandLabel } from './Primitives'
import { UserIcon } from './Icons'
import { CASE_OVERVIEW } from '../data/caseOverview'

const TOOL_ICONS = {
  Figma: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
      <path d="M12 2H8.5a3.5 3.5 0 000 7H12V2zM12 9H8.5a3.5 3.5 0 000 7H12V9zM12 2h3.5a3.5 3.5 0 010 7H12V2zM12 16H8.5A3.5 3.5 0 1012 19.5V16zM15.5 9a3.5 3.5 0 110 7 3.5 3.5 0 010-7z" />
    </svg>
  ),
  FigJam: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
      <path d="M4 4h10l6 6v10H4z" />
      <path d="M14 4v6h6M8 14h8M8 17h5" />
    </svg>
  ),
  Framer: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
      <path d="M5 3h14v7h-7zM5 10h7l7 7H12v4l-7-7z" />
    </svg>
  ),
  Miro: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
      <path d="M6 20L10 4M11 20l4-16M16 20l3-12" />
    </svg>
  ),
}

const PLATFORM_ICONS = {
  mobile: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
      <rect x="7" y="2.5" width="10" height="19" rx="2" />
      <path d="M11.5 18h1" />
    </svg>
  ),
  desktop: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-7 w-7">
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M9 20h6M12 16v4" />
    </svg>
  ),
}

// Square tile used for tool / platform / role icons
function Tile({ children, rotate = 0 }) {
  return (
    <motion.span
      className="flex h-24 w-24 items-center justify-center border-2 border-ink bg-white max-md:h-20 max-md:w-20"
      style={{ rotate }}
      whileHover={{ rotate: 0, y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
    >
      {children}
    </motion.span>
  )
}

const HANDLES = ['-top-[7px] -left-[7px]', '-top-[7px] -right-[7px]', '-bottom-[7px] -left-[7px]', '-bottom-[7px] -right-[7px]']

// Pastel sticky-note card; shows Figma-style selection handles on hover
function Card({ label, bg, place = '', className = '', delay = 0, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative flex flex-col items-center justify-center gap-4 p-8 text-center max-md:min-h-[240px] ${place} ${className}`}
      style={{ background: bg }}
    >
      <span className="pointer-events-none absolute inset-0 border-2 border-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {HANDLES.map((h) => (
        <span
          key={h}
          className={`pointer-events-none absolute ${h} h-3 w-3 border border-ink bg-white opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
        />
      ))}
      <HandLabel>{label}</HandLabel>
      {children}
    </motion.div>
  )
}

export default function CaseOverview({ slug }) {
  const o = CASE_OVERVIEW[slug]
  if (!o) return null

  return (
    <section className="mt-[100px] max-md:mt-14">
      <span className="t-mono ty-m14 inline-block bg-ink px-1 py-1 text-white">Project snapshot</span>
      <div className="mt-4 grid grid-cols-3 grid-rows-[repeat(6,minmax(140px,auto))] gap-4 max-lg:grid-cols-2 max-lg:grid-rows-none max-md:grid-cols-1">
        <Card label="Tools Used" place="lg:col-start-1 lg:row-start-1" bg="var(--color-sky)" className="row-span-3 max-lg:row-span-1">
          <div className="flex flex-wrap justify-center gap-3">
            {o.tools.map((t, i) => (
              <Tile key={t} rotate={i % 2 ? 4 : -4}>
                {TOOL_ICONS[t]}
              </Tile>
            ))}
          </div>
          <p className="t-mono ty-m16">{o.tools.join(' + ')}</p>
        </Card>

        <Card label={o.stat.label} place="lg:col-start-2 lg:row-start-1" bg="var(--color-cream)" className="row-span-2 max-lg:row-span-1" delay={0.08}>
          <p className="t-flux text-[88px] leading-[0.9] tracking-[-0.025em] whitespace-nowrap max-lg:text-[72px] max-md:text-[56px]">{o.stat.value}</p>
        </Card>

        <Card label="Color Palette" place="lg:col-start-3 lg:row-start-1" bg="var(--color-white)" className="row-span-3 border border-chip max-lg:row-span-1" delay={0.16}>
          <div className="flex border-2 border-ink">
            {o.palette.map((c, i) => (
              <motion.span
                key={c + i}
                className="block h-16 w-14 max-md:h-12 max-md:w-11"
                style={{ background: c }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                title={c}
              />
            ))}
          </div>
          <div className="flex gap-2">
            {o.palette.map((c, i) => (
              <span key={c + i} className="t-mono w-14 text-[11px] text-muted max-md:w-11 max-md:text-[9px]">
                {c.replace('#', '')}
              </span>
            ))}
          </div>
          <p className="ty-p16 t-display max-w-[300px]">{o.paletteNote}</p>
        </Card>

        <Card label="My Role" place="lg:col-start-2 lg:row-start-3" bg="var(--color-mint)" className="row-span-2 max-lg:row-span-1" delay={0.12}>
          <div className="flex gap-3">
            <Tile rotate={-4}>
              <UserIcon className="h-7 w-7" />
            </Tile>
            {o.teamExtra && (
              <Tile rotate={4}>
                <span className="t-display text-[28px] tracking-[-0.03em]">+{o.teamExtra}</span>
              </Tile>
            )}
          </div>
          <p className="ty-p16 t-display">{o.role}</p>
        </Card>

        <Card label="Platform" place="lg:col-start-1 lg:row-start-4" bg="var(--color-blush)" className="row-span-3 max-lg:row-span-1" delay={0.2}>
          <div className="flex gap-3">
            {o.platforms.map((p, i) => (
              <Tile key={p} rotate={i % 2 ? 4 : -4}>
                {PLATFORM_ICONS[p]}
              </Tile>
            ))}
          </div>
          <p className="t-mono ty-m16">{o.platformLabel}</p>
        </Card>

        <Card label="Domains" place="lg:col-start-2 lg:row-start-5" bg="var(--color-white)" className="row-span-2 border border-chip max-lg:row-span-1" delay={0.24}>
          <div className="flex flex-wrap justify-center gap-3">
            {o.domains.map((d, i) => (
              <span key={d} className="relative pt-3">
                <svg className="absolute top-0 left-0 h-[13px] w-[46px]" viewBox="0 0 46 13">
                  <path d="M0 13V2C0 .9.9 0 2 0h28.5c.9 0 1.7.5 2.1 1.2L39 13Z" fill={['#36c5f0', '#ecb22e', '#e01e5a'][i % 3]} />
                </svg>
                <span
                  className="t-mono ty-m16 flex h-10 items-center px-3"
                  style={{ background: ['#36c5f0', '#ecb22e', '#e01e5a'][i % 3], color: i % 3 === 2 ? '#fff' : '#111212' }}
                >
                  {d}
                </span>
              </span>
            ))}
          </div>
        </Card>

        <Card label="Typography" place="lg:col-start-3 lg:row-start-4" bg="var(--color-ink)" className="row-span-3 text-white max-lg:row-span-1 [&_p.t-hand]:text-white [&_path]:stroke-white" delay={0.28}>
          <p className="t-display text-[96px] leading-none tracking-[-0.04em] max-md:text-[72px]">Aa</p>
          <p className="t-display text-[32px] leading-[1.1] tracking-[-0.03em]">{o.font}</p>
          <p className="t-mono ty-m14 max-w-[300px] leading-[1.6] break-all normal-case text-cyan">abcdefghijklmnopqrstuvwxyz 1234567890</p>
        </Card>
      </div>
    </section>
  )
}
