import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FadeLetters, RiseText, HandLabel, Appear, SelectionFrame } from '../Primitives'
import { StairsIcon, ArrowIcon, JpgIcon } from '../Icons'
import { PROJECTS } from '../../data/site'
import Evade from '../Evade'

// Folder tab silhouette. `w` = flat top width, `s` = slant width, `h` = height.
function tabPath({ w, s, h, left }) {
  const r = Math.min(10, s / 4)
  const start = left ? `M0,${h} C${r},${h} ${r * 1.6},${h - 2} ${r * 2.4},${h - r}` : `M0,${h} L0,0`
  const leftEdge = left ? `L${s - r * 1.2},${r * 0.8} C${s - r * 0.6},${r * 0.2} ${s - r * 0.2},0 ${s + r * 0.4},0` : ''
  const x0 = left ? s : 0
  const xr = x0 + w
  return `${start} ${leftEdge} L${xr - r * 0.4},0 C${xr + r * 0.2},0 ${xr + r * 0.6},${r * 0.2} ${xr + r * 1.2},${r * 0.8} L${xr + s - r * 2.4},${h - r} C${xr + s - r * 1.6},${h - 2} ${xr + s - r},${h} ${xr + s},${h} Z`
}

function FolderTab({ index, num, bg, fg, size }) {
  const { w, s, h } = size
  const left = index > 0
  const total = w + s + (left ? s : 0)
  return (
    <div className="relative" style={{ width: total, height: h + 1 }}>
      <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${total} ${h + 1}`} preserveAspectRatio="none">
        <path d={tabPath({ w, s, h: h + 1, left })} fill={bg} />
      </svg>
      <div
        className="t-mono ty-m16 absolute top-0 flex items-center justify-center gap-2 max-lg:justify-start max-lg:pl-4"
        style={{ left: left ? s : 0, width: w, height: h, color: fg }}
      >
        <StairsIcon className="h-4 w-4 max-lg:hidden" />
        Project {num}
      </div>
    </div>
  )
}

// Small folder-shaped tag ("HEALTHCARE", "SAAS", ...)
export function FolderTag({ label, bg, fg, className = '' }) {
  return (
    <div className={`relative pt-3 ${className}`}>
      <svg className="absolute top-0 left-0 h-[13px] w-[46px]" viewBox="0 0 46 13">
        <path d="M0 13V2C0 .9.9 0 2 0h28.5c.9 0 1.7.5 2.1 1.2L39 13Z" fill={bg} />
      </svg>
      <p className="t-mono ty-m16 flex h-8 items-center px-2" style={{ background: bg, color: fg }}>
        {label}
      </p>
    </div>
  )
}

export function ViewProjectLink({ to, color }) {
  return (
    <Link to={to} className="group t-mono ty-m14 inline-flex h-8 items-center gap-1 border-b pr-0 transition-[padding] duration-300 hover:pr-4" style={{ color, borderColor: color }}>
      View Project
      <ArrowIcon className="h-[23px] w-[23px] -rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-0" />
    </Link>
  )
}

function ProjectCard({ project, index }) {
  const { theme } = project
  return (
    <div
      className="sticky top-0 h-[900px] pt-20 max-lg:h-[740px] max-lg:pt-[72px] max-md:relative max-md:h-auto max-md:pt-0"
      style={{ zIndex: index + 1 }}
    >
      {/* Tab — shifts right for every card so the stack reads like a file folder */}
      <div className="-mb-px max-md:hidden" style={{ marginLeft: `calc(var(--step) * ${index} - ${index > 0 ? 'var(--slant)' : '0px'})` }}>
        <div className="max-lg:hidden">
          <FolderTab index={index} num={project.num} bg={theme.bg} fg={theme.fg} size={{ w: 186, s: 81, h: 72 }} />
        </div>
        <div className="hidden max-lg:block">
          <FolderTab index={index} num={project.num} bg={theme.bg} fg={theme.fg} size={{ w: 160, s: 45, h: 40 }} />
        </div>
      </div>
      <div className="-mb-px hidden max-md:block">
        <FolderTab index={0} num={project.num} bg={theme.bg} fg={theme.fg} size={{ w: 155, s: 45, h: 40 }} />
      </div>

      <div
        className="relative grid h-[715px] grid-cols-2 max-lg:h-[560px] max-md:h-auto max-md:grid-cols-1"
        style={{ background: theme.bg, color: theme.fg }}
      >
        <div className="flex flex-col justify-between p-4 pt-[49px] max-md:pt-4">
          <div>
            <p className="t-mono ty-m14 flex items-center gap-4 max-md:gap-2">
              <span className="block h-3 w-3 rounded-full" style={{ background: theme.fg }} />
              {project.date}
            </p>
            <RiseText as="h3" text={project.title} className="t-display ty-68 mt-2 block" />
            <RiseText as="p" text={project.desc} className="ty-p16 t-display mt-2 block max-w-[300px] max-md:max-w-none" delay={0.15} stagger={0.004} />
            <div className="mt-6 max-md:mt-4">
              <ViewProjectLink to={`/case-study/${project.slug}`} color={theme.fg} />
            </div>
          </div>
          <div className="flex gap-4 max-md:mt-6">
            {project.tags.map((t) => (
              <FolderTag key={t} label={t} bg={theme.tagBg} fg={theme.tagFg} />
            ))}
          </div>
        </div>

        <div className="relative p-4 pl-0 max-md:pt-2 max-md:pl-4">
          <SelectionFrame color={theme.frame} handleFill={theme.bg} handle={16} className="h-full max-md:aspect-[326/400] max-md:h-auto">
            <Link to={`/case-study/${project.slug}`} className="block h-full overflow-hidden">
              <motion.img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover"
                initial={{ scale: 1.15 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </Link>
            <div
              className="t-mono ty-m16 absolute top-4 right-4 flex h-10 items-center gap-2 px-2"
              style={{ background: theme.tagBg, color: theme.tagFg }}
            >
              <JpgIcon className="h-6 w-6" />
              Image.jpg
            </div>
          </SelectionFrame>
        </div>
      </div>
    </div>
  )
}

export default function FeaturedWorks() {
  return (
    <section className="relative pt-[242px] max-lg:pt-[160px] max-md:pt-[100px]">
      <div className="flex flex-col items-center px-4">
        <Appear y={10}>
          <HandLabel>explore my work!</HandLabel>
        </Appear>
        <div className="mt-2 text-center">
          <FadeLetters as="h2" text="Featured" className="t-flux ty-big block" />
          <FadeLetters as="h2" text="Works" className="t-flux ty-big block" delay={0.35} />
        </div>
        <Appear y={20} className="mt-[63px] max-md:mt-6">
          <Evade preset="note">
            <p className="ty-p16 t-display w-[304px] -rotate-3 bg-cream p-4 max-md:w-[300px]">
              This is a showcase of what happens when curiosity drives the process.
            </p>
          </Evade>
        </Appear>
      </div>

      <div className="mx-auto mt-[38px] max-w-[1240px] [--slant:81px] [--step:298px] max-xl:mx-6 max-lg:[--slant:45px] max-lg:[--step:150px] max-md:mx-4 max-md:mt-10 max-md:flex max-md:flex-col max-md:gap-10">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
