import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CategoryIcon } from './Icons'
import { CATEGORY } from '../data/journal'

// Folder tab that sizes itself to its label: a flat part with a rounded top-left corner,
// then a fixed-width S-curved slope with a concave fillet flowing into the card body below.
const TAB_FILL = 'fill-chip transition-colors duration-300 group-hover:fill-ink'
export function FolderTab({ children }) {
  return (
    <div className="relative flex h-[72px] w-fit max-md:h-12">
      <div className="flex items-center rounded-tl-[18px] bg-chip pr-2 pl-[31px] transition-colors duration-300 group-hover:bg-ink max-md:rounded-tl-[14px] max-md:pl-4">
        {children}
      </div>
      <svg viewBox="0 0 104 73" preserveAspectRatio="none" className="-ml-px h-[calc(100%+1px)] w-[104px] shrink-0 max-md:w-[70px]" aria-hidden>
        <path d="M0 73V0C10.5 0 16.6 3.2 23.4 11.6L60.2 57.6C68 67.4 75.6 72 88 72.6C94 72.9 100 73 104 73Z" className={TAB_FILL} />
      </svg>
    </div>
  )
}

// Grey folder card used on the Case Studies page. Turns black on hover.
export function CaseFolderCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/case-study/${project.slug}`} className="group block" data-cursor="see">
        <FolderTab>
          <p className="t-mono ty-m16 flex items-center gap-4 whitespace-nowrap transition-colors duration-300 group-hover:text-white max-md:gap-3">
            <span className="block h-3 w-3 rounded-full bg-ink transition-colors duration-300 group-hover:bg-white" />
            {project.date}
          </p>
        </FolderTab>
        <div className="rounded-[18px] rounded-tl-none bg-chip p-4 transition-colors duration-300 group-hover:bg-ink max-md:rounded-[14px] max-md:rounded-tl-none max-md:p-2">
          <div className="aspect-[560/405] overflow-hidden rounded-[10px] max-md:rounded-[8px]">
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </div>
        <div className="mt-6 flex flex-col items-center text-center">
          <h4 className="t-display ty-40">{project.title}</h4>
          <p className="ty-p16 t-display mt-1 max-w-[300px]">{project.desc}</p>
        </div>
      </Link>
    </motion.div>
  )
}

export function JournalCard({ post, index = 0 }) {
  const cat = CATEGORY[post.category]
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to={`/blog/${post.slug}`} className="group block border border-rule" data-cursor="see">
        <div className="aspect-[392/220] overflow-hidden">
          <img src={post.image} alt={post.title} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
        </div>
        <div className="flex h-[78px] items-center gap-3 bg-white px-4 transition-colors duration-300 group-hover:bg-chip">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center" style={{ background: cat.color }}>
            <CategoryIcon type={cat.icon} className="h-6 w-6" />
          </span>
          <div>
            <p className="t-display text-[16px] leading-[1.4]">{post.title}</p>
            <time className="t-display mt-[5px] block text-[14px] leading-[1.4] text-muted">{post.date}</time>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
