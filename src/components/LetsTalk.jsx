import { useState } from 'react'
import { motion } from 'framer-motion'
import { CloverPath, BoltIcon, HeartIcon, SparkIcon, FlowerIcon } from './Icons'
import { FadeLetters, BigContactButton } from './Primitives'
import { AVATAR, EMAIL, LINKS } from '../data/site'
import Ruler from './Ruler'
import Evade from './Evade'

// The green clover mascot: it tumbles in 45° steps and blinks between moves
export function Clover({ className = '' }) {
  return (
    <motion.div
      className={`relative aspect-square ${className}`}
      animate={{ rotate: [-8, -8, 37, 37, 82, 82, 37, 37, -8] }}
      transition={{ duration: 9, repeat: Infinity, ease: [0.65, 0, 0.35, 1], times: [0, 0.18, 0.25, 0.43, 0.5, 0.68, 0.75, 0.93, 1] }}
    >
      <svg viewBox="-2 -2 204 204" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={CloverPath} fill="#2fbc81" stroke="var(--color-ink)" strokeWidth="0.9" />
      </svg>
      <motion.div
        className="absolute top-[30%] left-[49%] flex gap-[4%]"
        style={{ width: '20%', height: '16%' }}
        animate={{ scaleY: [1, 1, 0.12, 1, 1, 1, 0.12, 1, 1] }}
        transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.4, 0.44, 0.48, 0.6, 0.85, 0.89, 0.93, 1] }}
      >
        <span className="block h-full flex-1 rounded-full bg-ink" />
        <span className="block h-full flex-1 -translate-y-[6%] rounded-full bg-ink" />
      </motion.div>
    </motion.div>
  )
}

// Reaction chip colours/icons for the comment cards
const REACTIONS = {
  bolt: { color: '#36c5f0', Icon: BoltIcon },
  heart: { color: '#e01e5a', Icon: HeartIcon },
  spark: { color: '#ecb22e', Icon: SparkIcon },
  flower: { color: '#2fbc81', Icon: FlowerIcon },
}

// Parth's availability note, followed by reviews from teammates (from parthbhalala06.framer.website)
const COMMENTS = [
  {
    name: 'Parth',
    text: 'Open to internships, freelance projects, and interesting conversations about design problems.',
    avatar: AVATAR,
    reaction: 'bolt',
    count: 1,
  },
  {
    name: 'Daksh Miyani',
    role: 'Full Stack Developer',
    text: 'Parth always brought positive energy and strong design thinking to the team. His ability to turn concepts into clear UI layouts helped the whole team stay aligned.',
    initials: 'DM',
    tint: 'var(--color-sky)',
    reaction: 'heart',
    count: 5,
  },
  {
    name: 'Shubham More',
    role: 'Front-end Developer',
    text: 'Working with Parth was a great experience. His attention to UI details and user experience helped shape intuitive products, and his designs translated effectively into development.',
    avatar: '/images/pb/shubham.jpg',
    reaction: 'spark',
    count: 5,
  },
  {
    name: 'Navneet Sarkaniya',
    role: 'UI/UX Developer',
    text: 'As a designer, Parth brings both creativity and a willingness to learn. He actively seeks feedback and continuously refines his work, which helped the team move toward more polished and user-centered solutions.',
    avatar: '/images/pb/navneet.jpg',
    reaction: 'flower',
    count: 5,
  },
  {
    name: 'Varun Chari',
    role: 'UI/UX Developer (Creative Head)',
    text: 'As a team member, Parth was reliable, collaborative, and passionate about design. His work played an important role in shaping the final user experience of the project.',
    avatar: '/images/pb/varun.jpg',
    reaction: 'bolt',
    count: 5,
  },
  {
    name: 'Abhinav Prakashan',
    role: 'UI/UX Developer',
    text: 'As a designer, Parth brought creativity and structure to the team. His ability to translate ideas into clean and functional interfaces made collaboration smooth for both designers and developers.',
    avatar: '/images/pb/abhinav.jpg',
    reaction: 'heart',
    count: 5,
  },
]

// Where each card is pinned around the CTA on desktop, like comments on a Figma frame
const DESKTOP_SPOTS = [
  { className: '-top-16 left-[100px]', rotate: 0 },
  { className: '-top-10 right-[90px]', rotate: 2 },
  { className: 'top-[290px] -left-[60px]', rotate: -3 },
  { className: '-bottom-14 left-[220px]', rotate: 2 },
  { className: 'top-[420px] -right-[36px]', rotate: -2 },
  { className: '-bottom-16 right-[260px]', rotate: -1 },
]

function CommentCard({ comment, className = '', rotate = 0, delay = 0, float = false }) {
  const { color, Icon } = REACTIONS[comment.reaction]
  const [liked, setLiked] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate }}
      viewport={{ once: true, amount: 0.4 }}
      whileHover={{ rotate: 0, scale: 1.03, zIndex: 10 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl bg-white p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.1)] ${className}`}
    >
      <motion.div
        animate={float ? { y: [0, -6, 0] } : undefined}
        transition={float ? { duration: 4 + delay * 4, repeat: Infinity, ease: 'easeInOut' } : undefined}
      >
        <p className="ty-p16 t-display pb-[9px] text-muted">Comment</p>
        <div className="mb-[10px] h-px bg-chip" />
        <div className="flex gap-4">
          {comment.avatar ? (
            <img src={comment.avatar} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
          ) : (
            <span className="t-mono ty-m16 flex h-12 w-12 shrink-0 items-center justify-center rounded-full" style={{ background: comment.tint }}>
              {comment.initials}
            </span>
          )}
          <div className="min-w-0">
            <p className="ty-p16 t-display">{comment.name}</p>
            {comment.role && <p className="t-display text-[13px] leading-[1.3] text-muted">{comment.role}</p>}
            <p className="ty-p16 t-display mt-[5px]">{comment.text}</p>
            {/* Reaction chip — click to add your own reaction */}
            <button
              type="button"
              onClick={() => setLiked((l) => !l)}
              aria-pressed={liked}
              className="mt-4 inline-flex h-[34px] items-center gap-2 rounded-[4px] border px-2 transition-transform active:scale-90"
              style={{ borderColor: color, background: `${color}${liked ? '55' : '26'}` }}
            >
              <Icon className="h-[18px] w-[18px]" style={{ color }} />
              <span className="t-mono ty-m16">{comment.count + (liked ? 1 : 0)}</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function ContactCTA() {
  return (
    <div className="relative mx-auto w-full max-w-[1240px]">
      <div className="relative h-[810px] overflow-hidden rounded-[32px] bg-brown max-lg:h-[640px] max-md:h-[700px]">
        <svg
          viewBox="0 0 4950 2960"
          className="absolute top-1/2 left-1/2 w-[170%] max-w-none -translate-x-1/2 -translate-y-[47%] max-md:w-[420%]"
          fill="none"
        >
          <path
            stroke="#ecb22e"
            strokeLinecap="round"
            strokeWidth="780.5"
            d="M327.577 2005.21C867.788 1350.28 2262.93 169.057 2618.43 336.348c444.36 209.114-1058.64 1638.062-692.69 2208.762 365.95 570.71 2474.51-1860.239 2696.7-2056.283"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center max-md:items-end max-md:pb-[76px]">
          <BigContactButton />
        </div>
        <CommentCard comment={COMMENTS[0]} className="absolute top-4 right-4 left-4 hidden max-md:block" />
      </div>

      {/* Desktop: comments pinned around the frame */}
      {COMMENTS.map((c, i) => (
        <CommentCard
          key={c.name}
          comment={c}
          float
          rotate={DESKTOP_SPOTS[i].rotate}
          delay={i * 0.12}
          className={`absolute z-[1] w-[350px] max-lg:hidden ${DESKTOP_SPOTS[i].className}`}
        />
      ))}

      {/* Tablet: availability note on the frame */}
      <div className="absolute -top-16 left-10 z-[1] hidden w-[350px] max-lg:block max-md:hidden">
        <CommentCard comment={COMMENTS[0]} />
      </div>

      {/* Tablet + mobile: swipeable row of testimonials */}
      <div className="-mx-6 mt-6 hidden snap-x snap-mandatory gap-4 overflow-x-auto px-6 pt-2 pb-6 max-lg:flex max-md:-mx-4 max-md:px-4">
        {COMMENTS.slice(1).map((c, i) => (
          <CommentCard key={c.name} comment={c} delay={i * 0.08} className="w-[320px] shrink-0 snap-start max-md:w-[85%]" />
        ))}
      </div>
    </div>
  )
}

export default function LetsTalk() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-[1240px] grid-cols-2 items-center gap-8 px-0 pt-[235px] pb-[134px] max-xl:px-6 max-md:grid-cols-1 max-md:gap-6 max-md:px-4 max-md:pt-20 max-md:pb-8">
        <div className="flex justify-center max-md:order-2">
          <Evade preset="mascot">
            <Clover className="w-[397px] max-lg:w-[300px] max-md:w-[260px]" />
          </Evade>
        </div>
        <div className="max-md:order-1">
          <FadeLetters as="h2" text="Let's Talk" className="t-flux ty-big block whitespace-nowrap" stagger={0.05} />
          <p className="ty-p16 t-display mt-4 max-w-[400px] max-md:max-w-none">
            Curious about what we can create together? Let's bring something extraordinary to life — I'm most energized by
            projects where I can dig into real problems and ship things that genuinely improve someone's day.
          </p>
        </div>
      </div>
      <div className="px-[100px] max-xl:px-6 max-md:px-4">
        <ContactCTA />
      </div>
      <footer className="mx-auto mt-[150px] flex max-w-[1240px] flex-wrap items-center justify-between gap-4 pb-6 max-xl:px-6 max-md:mt-20 max-md:px-4">
        <a href={`mailto:${EMAIL}`} className="t-mono ty-m14 hover:text-cyan">
          {EMAIL}
        </a>
        <div className="t-mono ty-m14 flex gap-5">
          <a href={LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan">LinkedIn</a>
          <a href={LINKS.behance} target="_blank" rel="noreferrer" className="hover:text-cyan">Behance</a>
          <a href={LINKS.dribbble} target="_blank" rel="noreferrer" className="hover:text-cyan">Dribbble</a>
        </div>
        <p className="t-mono ty-m14 text-muted">© {new Date().getFullYear()} Parth Bhalala</p>
      </footer>
      <Ruler className="border-t border-b-0" />
    </section>
  )
}
