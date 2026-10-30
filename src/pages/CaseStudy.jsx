import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Ruler from '../components/Ruler'
import LetsTalk from '../components/LetsTalk'
import { FadeLetters, SelectionFrame, Appear, RiseText } from '../components/Primitives'
import { FolderTag } from '../components/home/FeaturedWorks'
import { PROJECTS } from '../data/site'
import { caseContent } from '../data/caseContent'
import CaseOverview from '../components/CaseOverview'
import { FolderTab } from '../components/Cards'

const NOTES = [
  { label: 'Role', key: 'role', bg: 'var(--color-sky)', rotate: -4 },
  { label: 'Tools', key: 'tools', bg: 'var(--color-cream)', rotate: 4 },
  { label: 'Users', key: 'users', bg: 'var(--color-mint)', rotate: 3 },
  { label: 'Platform', key: 'platform', bg: 'var(--color-blush)', rotate: -1 },
]

function MetaNotes({ meta }) {
  return (
    <div className="grid w-[400px] grid-cols-2 gap-x-1 gap-y-1 max-md:w-full">
      {NOTES.map((n, i) => (
        <motion.div
          key={n.label}
          className="flex h-[82px] flex-col justify-center px-4"
          style={{ background: n.bg }}
          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: n.rotate }}
          whileHover={{ rotate: 0, scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.2 + i * 0.08 }}
        >
          <p className="t-mono ty-m16 font-bold">{n.label}</p>
          <p className="ty-p16 t-display mt-1">{meta[n.key]}</p>
        </motion.div>
      ))}
    </div>
  )
}

function Frame({ src, alt, className = '' }) {
  return (
    <SelectionFrame color="var(--color-ink)" handle={14} handleFill="var(--color-white)" border={1.5} className={className}>
      <div className="h-full overflow-hidden">
        <motion.img
          src={src}
          alt={alt}
          className="block h-full w-full object-cover"
          initial={{ scale: 1.08 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </SelectionFrame>
  )
}

function Body({ blocks, title }) {
  return blocks.map((b, i) => {
    const prev = blocks[i - 1]
    if (b.img)
      return (
        <Appear key={i} className="mt-20 mb-[100px] max-md:mt-10 max-md:mb-12">
          <Frame src={b.img} alt={title} className="aspect-[1240/720]" />
        </Appear>
      )
    const col = 'mx-auto w-[800px] max-lg:w-full'
    if (b.h)
      return (
        <Appear key={i} as="h4" y={20} className={`t-display ty-40 ${col} ${prev && !prev.img ? 'mt-16' : ''}`}>
          {b.h}
        </Appear>
      )
    if (b.list)
      return (
        <Appear key={i} as="ul" y={20} className={`${col} mt-4 space-y-[2px]`}>
          {b.list.map((li, j) => (
            <li key={j} className="ty-p16 t-display flex gap-2">
              <span className="mt-[9px] block h-[5px] w-[5px] shrink-0 rounded-full bg-ink" />
              <span dangerouslySetInnerHTML={{ __html: li }} />
            </li>
          ))}
        </Appear>
      )
    return (
      <Appear
        key={i}
        as="p"
        y={20}
        className={`ty-p16 t-display ${col} ${prev?.h ? 'mt-5' : 'mt-5'}`}
        dangerouslySetInnerHTML={{ __html: b.p }}
      />
    )
  })
}

function NextProject({ project }) {
  return (
    <section className="mx-auto max-w-[1240px] pt-[100px] max-xl:px-6 max-md:px-4">
      <Link to={`/case-study/${project.slug}`} className="group block" data-cursor="see">
        <FolderTab>
          <p className="t-mono ty-m16 flex items-center gap-4 whitespace-nowrap transition-colors duration-300 group-hover:text-white max-md:gap-3">
            <span className="block h-3 w-3 rounded-full bg-ink transition-colors duration-300 group-hover:bg-white" />
            Next project
          </p>
        </FolderTab>
        <div className="grid grid-cols-[576px_1fr] items-center rounded-[18px] rounded-tl-none bg-chip p-4 transition-colors duration-300 group-hover:bg-ink max-lg:grid-cols-2 max-md:grid-cols-1">
          <div className="aspect-[576/432] overflow-hidden rounded-[10px]">
            <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="flex flex-col items-center px-6 py-10 text-center transition-colors duration-300 group-hover:text-white">
            <h4 className="t-display ty-40">{project.title}</h4>
            <p className="ty-p16 t-display mt-2 max-w-[300px]">{project.desc}</p>
            <div className="mt-6 flex gap-4">
              {project.tags.map((t) => (
                <FolderTag key={t} label={t} bg="var(--color-white)" fg="var(--color-ink)" />
              ))}
            </div>
          </div>
        </div>
      </Link>
    </section>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  if (index === -1) return <Navigate to="/case-study" replace />
  const project = PROJECTS[index]
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <>
      <Ruler />
      <section className="mx-auto max-w-[1240px] pt-[100px] max-xl:px-6 max-md:px-4 max-md:pt-14">
        <div className="flex items-start justify-between gap-10 max-lg:flex-col">
          <div className="max-w-[640px]">
            <p className="t-mono ty-m14 flex items-center gap-4">
              <span className="block h-3 w-3 rounded-full bg-ink" />
              {project.date}
            </p>
            <FadeLetters as="h1" text={project.title} className="t-flux ty-big mt-6 block" />
            <RiseText as="p" text={project.desc} className="ty-p16 t-display mt-2 block max-w-[300px]" delay={0.3} stagger={0.006} />
            <div className="mt-6 flex gap-2">
              {project.tags.map((t) => (
                <FolderTag key={t} label={t} bg="var(--color-chip)" fg="var(--color-ink)" />
              ))}
            </div>
            {project.figma && (
              <a
                href={project.figma}
                target="_blank"
                rel="noreferrer"
                className="t-mono ty-m14 mt-6 inline-flex h-10 items-center gap-2 bg-ink px-4 text-white transition-colors duration-300 hover:bg-cyan hover:text-onaccent"
              >
                View in Figma ↗
              </a>
            )}
          </div>
          <MetaNotes meta={project.meta} />
        </div>
        <Appear className="mt-14">
          <Frame src={project.image} alt={project.title} className="aspect-[1240/810]" />
        </Appear>
        <CaseOverview slug={slug} />
        <div className="mt-[100px] max-md:mt-14">
          <Body blocks={caseContent[slug]} title={project.title} />
        </div>
      </section>
      <NextProject project={next} />
      <LetsTalk />
    </>
  )
}
