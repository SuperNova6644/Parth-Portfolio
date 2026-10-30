import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Ruler from '../components/Ruler'
import LetsTalk from '../components/LetsTalk'
import { FadeLetters, SelectionFrame, Appear, CursorTag } from '../components/Primitives'
import { GearIcon, StoryIcon, WorkIcon, BoltIcon, FlowerIcon, HandArrow } from '../components/Icons'
import { Polaroid } from '../components/home/AboutIntro'
import { img, AVATAR } from '../data/site'
import Evade from '../components/Evade'

const SECTIONS = [
  { id: 'mainbio', label: 'Bio', Icon: GearIcon },
  { id: 'my-story', label: 'Story', Icon: StoryIcon },
  { id: 'work', label: 'Work', Icon: WorkIcon },
]

// Floating sticky sub-navigation that highlights the section in view
function SideNav() {
  const [active, setActive] = useState('mainbio')
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])

  return (
    <div className="sticky top-[150px] z-10 w-[88px] max-lg:hidden">
      <nav className="flex flex-col gap-6 rounded-2xl bg-white p-4 shadow-[0_0.3px_0.9px_-0.8px_rgba(0,0,0,0.13),0_1.1px_3.4px_-1.7px_rgba(0,0,0,0.13),0_5px_15px_-2.5px_rgba(0,0,0,0.11)]">
        {SECTIONS.map(({ id, label, Icon }) => {
          const on = active === id
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              className={`t-mono ty-m14 flex h-[62px] w-14 flex-col items-center justify-center gap-[6px] rounded-lg transition-colors duration-300 ${
                on ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-chip'
              }`}
            >
              <Icon className="h-6 w-6" />
              {label}
            </a>
          )
        })}
      </nav>
    </div>
  )
}

function Label({ children, bg, fg = '#111212', className = '' }) {
  return (
    <span className={`t-mono ty-m14 inline-block px-1 py-1 ${className}`} style={{ background: bg, color: fg }}>
      {children}
    </span>
  )
}

const Inline = ({ src, className = '' }) => <img src={src} alt="" className={`inline-block align-baseline ${className}`} />

function Bio() {
  return (
    <section id="mainbio" className="scroll-mt-[150px]">
      <Label bg="#ecb22e" className="ml-6 max-md:ml-0">Main bio</Label>
      <SelectionFrame color="#ecb22e" border={1} handle={16} handleFill="var(--color-white)" className="mt-4 bg-white">
        <div className="relative p-14 max-md:p-4">
          <Appear as="p" className="t-display text-[40px] leading-[44px] tracking-[-0.03em] max-md:text-[28px] max-md:leading-[1.1]">
            ‎‎I'm Parth <Inline src={img('pb/portrait.jpg')} className="-mb-1 h-10 w-10 object-cover max-md:h-7 max-md:w-7" /> a multidisciplinary
            designer in Mumbai who gets excited <Inline src={img('FZxylYfrf6MjQ4LPhIBR4t1H5s.png')} className="-mb-1 h-10 w-7 max-md:h-7 max-md:w-5" /> about
            turning ideas into meaningful visual experiences <Inline src={img('c3dZgxHqG5LPDkUqNkbQbZSjBk.png')} className="-mb-1 h-10 w-7 max-md:h-7 max-md:w-5" />.
          </Appear>
          <Appear className="ty-p16 t-display mt-8 space-y-4">
            <p>
              I'm a multidisciplinary designer focused on crafting intuitive digital experiences, distinctive brand identities, and compelling
              visual designs. From UI/UX and web design to graphic design, branding, packaging, merchandise, and promotional creatives, I enjoy
              exploring different mediums to bring ideas to life. I've worked on digital products ranging from an attendance system and a Mumbai
              Metro app to a hackathon platform and a therapy &amp; wellness app.
            </p>
            <p>
              I blend design thinking with visual storytelling, using Figma and Framer for digital experiences, and Canva and Adobe Photoshop for
              graphics and visual assets. I'm also exploring 3D design, experimenting with form, materials, and visual composition. Whether I'm
              designing an interface, creating a brand identity, or working on graphics for T-shirts, hoodies, banners, and packaging, I believe
              every detail should have a purpose and every design should have its own character.
            </p>
          </Appear>

          <div className="relative mt-4 flex items-start justify-between max-md:flex-col max-md:gap-8">
            <Appear className="ty-p16 t-display w-[400px] bg-cream p-4 max-md:w-full">
              Currently, I'm a designer at CSI-ACE, creating digital interfaces and visual assets for student-led technical events, spanning
              websites, posters, standees, banners, T-shirts, and ID cards.
            </Appear>
            <Polaroid src={AVATAR} caption="it's me" rotate={6} className="mt-[-7px] mr-[48px] max-md:mx-auto" imgClass="h-[157px] w-[156px]" />
          </div>
          <Appear className="ty-p16 t-display relative mt-[-6px] ml-[166px] w-[355px] rotate-[5deg] bg-cream p-[18px] max-md:mt-6 max-md:ml-0 max-md:w-full max-md:rotate-2">
            I'm studying Computer Engineering at Atharva College of Engineering (Mumbai University), which helps me approach design with both
            creative curiosity and a technical perspective.
          </Appear>

          <CursorTag label="Parth" bg="#ecb22e" className="top-[610px] -right-[36px] max-lg:right-2 max-md:hidden" rotate={[5, -3]} />
        </div>
      </SelectionFrame>
    </section>
  )
}

const STORY = [
  {
    title: 'Requirements first, pixels second',
    body: 'Before I open Figma, I want to understand who the product is for and what they are trying to get done. Mapping user groups and workflows first means the screens solve the right problem.',
    note: 'listen first, draw later.',
    bg: 'var(--color-sky)',
  },
  {
    title: 'Structure before style',
    body: 'Visual hierarchy, typography, spacing and information structure do most of the work. I start with wireframes to get the grouping right, then move to high-fidelity screens once the flow makes sense.',
    note: 'hierarchy is everything!',
    bg: 'var(--color-cream)',
  },
  {
    title: 'Collaboration at every stage',
    body: 'At CSI-ACE I work with committee members and stakeholders through requirements gathering, concept review and final delivery. Good feedback early saves a lot of redesign later.',
    note: 'we, not me.',
    bg: 'var(--color-mint)',
  },
  {
    title: 'Systems that scale',
    body: 'Reusable templates, components and visual guidelines keep work consistent — whether it is an app, an event website or a set of posters and ID cards.',
    note: 'design once, reuse often.',
    bg: 'var(--color-blush)',
  },
]

function Story() {
  return (
    <section id="my-story" className="scroll-mt-[150px] lg:-mx-[100px]">
      <Label bg="#e01e5a" fg="#fff" className="ml-6 max-md:ml-0">How I like to work</Label>
      <SelectionFrame color="#e01e5a" border={1} handle={16} handleFill="var(--color-white)" className="mt-4 bg-white">
        <div className="relative flex flex-col gap-8 p-14 max-md:p-4">
          {STORY.map((s, i) => {
            const right = i % 2 === 1
            return (
              <div key={s.title} className={`relative flex items-center ${right ? 'flex-row-reverse' : ''}`}>
                <Appear className="w-[486px] p-8 max-lg:w-[60%] max-md:w-full max-md:p-5" style={{ background: s.bg }} y={40}>
                  <h4 className="t-display ty-40">{s.title}</h4>
                  <p className="ty-p16 t-display mt-2">{s.body}</p>
                </Appear>
                <div className={`flex items-center gap-4 max-md:hidden ${right ? 'flex-row-reverse pr-4' : 'pl-4'}`}>
                  <HandArrow className="h-[35px] w-[71px]" flip={right} />
                  <Evade preset="sticker">
                  <motion.p
                    className="t-hand max-w-[214px] text-[32px] leading-[1.2] tracking-[-0.03em]"
                    style={{ rotate: right ? 9 : -15 }}
                    initial={{ opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.2 }}
                  >
                    {s.note}
                  </motion.p>
                  </Evade>
                </div>
              </div>
            )
          })}
          <CursorTag label="My story" bg="#e01e5a" fg="#fff" className="top-[620px] -right-[64px] max-lg:right-4 max-md:hidden" rotate={[-11, -4]} />
        </div>
      </SelectionFrame>
    </section>
  )
}

const TIMELINE = [
  {
    company: 'CSI / CSI-ACE',
    title: 'UI/UX Designer',
    icon: img('aWwxH6dqmUu5jCNRFneN4Z8gLE0.svg'),
    body: 'Designing UI and visual assets for student-led technical events across digital interfaces and physical materials — posters, standees, banners, T-shirts and ID cards. I turn website and event requirements into layouts and maintain reusable templates and visual guidelines.',
    dates: '2025 - Present',
    current: true,
  },
  {
    company: 'Atharva College of Engineering',
    title: 'B.E. Computer Engineering · Mumbai University',
    icon: img('oCWnU4BxvjGfHzEiZF1rhnFs.svg'),
    body: 'Bachelor of Engineering in Computer Engineering, currently with a CGPA of 8.14. Engineering keeps my designs grounded in how things are actually built.',
    dates: '2024 - 2028',
  },
  {
    company: 'Sardar Vallabhbhai Patel Vidyalaya',
    title: 'Science (HSC) · Junior College',
    icon: img('c8llj7bjZDasXPotcD32uirJjwU.svg'),
    body: 'Higher secondary education in Science.',
    dates: '2022 - 2024',
  },
]

function Work() {
  return (
    <section id="work" className="scroll-mt-[150px]">
      <Label bg="#36c5f0" className="ml-6 max-md:ml-0">Experience &amp; education</Label>
      <SelectionFrame color="#36c5f0" border={1} handle={16} handleFill="var(--color-white)" className="mt-4 bg-white">
        <div className="relative p-14 max-md:p-4">
          <h5 className="t-display text-[24px] leading-[1.3] tracking-[-0.03em] text-muted">Timeline</h5>
          <div className="mt-6 mb-1 h-px bg-rule" />
          {TIMELINE.map((t, i) => (
            <Appear key={t.company} y={30}>
              <div className="flex gap-4 pt-6">
                <img src={t.icon} alt="" className="h-10 w-10 shrink-0 object-contain max-md:h-8 max-md:w-8" />
                <div>
                  <h4 className="t-display ty-40">{t.company}</h4>
                  {t.title && <p className="t-mono ty-m14 mt-1 text-muted">{t.title}</p>}
                  <p className="ty-p16 t-display mt-1">{t.body}</p>
                  <span
                    className={`mt-[15px] inline-flex h-[34px] items-center gap-2 rounded-[4px] px-2 ${
                      t.current ? 'bg-sky' : 'border border-ink bg-white'
                    }`}
                  >
                    {t.current ? <BoltIcon className="h-[18px] w-[18px]" /> : <FlowerIcon className="h-[18px] w-[18px]" />}
                    <span className="t-mono ty-m16">{t.dates}</span>
                  </span>
                </div>
              </div>
              {i < TIMELINE.length - 1 && <div className="mt-14 h-px bg-rule" />}
            </Appear>
          ))}
          <CursorTag label="My work" bg="#36c5f0" className="top-[628px] right-[-10px] max-lg:right-4 max-md:hidden" rotate={[-11, -3]} />
        </div>
      </SelectionFrame>
    </section>
  )
}

export default function About() {
  return (
    <>
      <Ruler />
      <div className="relative mx-auto max-w-[1240px] px-0 pt-[100px] max-xl:px-6 max-md:px-4 max-md:pt-14">
        <div className="absolute top-[100px] bottom-0 left-0 max-xl:left-6">
          <SideNav />
        </div>
        <div className="ml-[264px] w-[800px] max-xl:ml-auto max-xl:mr-auto max-lg:w-auto">
          <FadeLetters as="h1" text="About" className="t-flux ty-hero block" />
          <div className="mt-14 flex flex-col gap-[100px] max-md:mt-10 max-md:gap-16">
            <Bio />
            <Story />
            <Work />
          </div>
        </div>
      </div>
      <LetsTalk />
    </>
  )
}
