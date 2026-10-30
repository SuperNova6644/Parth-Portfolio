import { motion } from 'framer-motion'
import Ruler from '../components/Ruler'
import LetsTalk from '../components/LetsTalk'
import { FadeLetters, HandLabel, Appear } from '../components/Primitives'
import { CaseFolderCard } from '../components/Cards'
import { PROJECTS, MORE_WORK } from '../data/site'

// Smaller cards for side projects that link out to Figma / Behance
function MoreWorkCard({ work, index }) {
  return (
    <motion.a
      href={work.href}
      target="_blank"
      rel="noreferrer"
      data-cursor="see"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group block border border-rule bg-white"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img src={work.image} alt={work.title} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      </div>
      <div className="flex items-start justify-between gap-4 p-4 transition-colors duration-300 group-hover:bg-chip">
        <div>
          <p className="t-mono ty-m14 text-muted">{work.tag}</p>
          <h4 className="t-display mt-2 text-[28px] leading-[1.1] tracking-[-0.03em]">{work.title}</h4>
          <p className="ty-p16 t-display mt-1 max-w-[420px]">{work.desc}</p>
        </div>
        <span className="t-mono ty-m14 mt-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
      </div>
    </motion.a>
  )
}

export default function CaseStudies() {
  return (
    <>
      <Ruler />
      <section className="mx-auto max-w-[1240px] pt-[100px] max-xl:px-6 max-md:px-4 max-md:pt-14">
        <FadeLetters as="h1" text="Case Studies" className="t-flux ty-hero block" />
        <div className="mt-14 grid grid-cols-2 gap-x-14 gap-y-14 max-md:mt-10 max-md:grid-cols-1 max-md:gap-y-12">
          {PROJECTS.map((p, i) => (
            <CaseFolderCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] pt-[160px] max-xl:px-6 max-md:px-4 max-md:pt-24">
        <Appear y={10} className="flex flex-col items-center">
          <HandLabel>more work</HandLabel>
        </Appear>
        <FadeLetters as="h2" text="Side Projects" className="t-flux ty-big mt-2 block text-center" />
        <div className="mt-12 grid grid-cols-2 gap-8 max-md:grid-cols-1">
          {MORE_WORK.map((w, i) => (
            <MoreWorkCard key={w.title} work={w} index={i} />
          ))}
        </div>
      </section>
      <LetsTalk />
    </>
  )
}
