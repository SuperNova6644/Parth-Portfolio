import { useParams, Navigate } from 'react-router-dom'
import Ruler from '../components/Ruler'
import LetsTalk from '../components/LetsTalk'
import { SelectionFrame, HandLabel, Appear, RiseText } from '../components/Primitives'
import { JournalCard } from '../components/Cards'
import { CategoryIcon } from '../components/Icons'
import { POSTS, CATEGORY } from '../data/journal'

export default function JournalPost() {
  const { slug } = useParams()
  const index = POSTS.findIndex((p) => p.slug === slug)
  if (index === -1) return <Navigate to="/blog" replace />
  const post = POSTS[index]
  const cat = CATEGORY[post.category]
  const others = [1, 2, 3].map((n) => POSTS[(index + n) % POSTS.length])

  return (
    <>
      <Ruler />
      <article className="mx-auto flex max-w-[1240px] items-start justify-between gap-10 pt-[100px] max-xl:px-6 max-lg:flex-col max-md:px-4 max-md:pt-14">
        {/* Sticky meta column */}
        <aside className="sticky top-[140px] w-[400px] shrink-0 max-lg:static max-lg:w-full">
          <p className="t-mono ty-m14 flex items-center gap-4">
            <span className="block h-3 w-3 rounded-full bg-ink" />
            Mar 19, 2026
          </p>
          <p className="t-display mt-10 flex items-center gap-3 text-[24px] leading-[1.3] tracking-[-0.03em]">
            <span className="flex h-8 w-8 items-center justify-center" style={{ background: cat.color }}>
              <CategoryIcon type={cat.icon} className="h-6 w-6" />
            </span>
            {post.category}
          </p>
          <RiseText as="h1" text={post.title} className="t-display mt-4 block text-[52px] leading-[1.1] tracking-[-0.03em] max-md:text-[36px]" />
          <span className="t-mono ty-m14 mt-6 inline-block border border-ink px-[3px] py-[3px]">Summary</span>
          <p className="ty-p16 t-display mt-3 bg-sky p-6 text-[14px] leading-[1.6]">{post.summary}</p>
        </aside>

        {/* Article body */}
        <div className="w-[624px] bg-white p-6 max-lg:w-full max-md:p-4">
          <SelectionFrame color="var(--color-ink)" handle={10} handleFill="var(--color-white)" border={1}>
            <img src={post.image} alt={post.title} className="aspect-[576/324] w-full object-cover" />
          </SelectionFrame>
          <div className="mt-10">
            {post.body.map((b, i) =>
              b.h ? (
                <Appear key={i} as="h4" y={20} className="t-display ty-40 mt-16 first:mt-0">
                  {b.h}
                </Appear>
              ) : (
                <Appear key={i} as="p" y={20} className={`ty-p16 t-display text-[14px] leading-[1.6] ${post.body[i - 1]?.h ? 'mt-5' : 'mt-[52px] first:mt-0'}`}>
                  {b.p}
                </Appear>
              ),
            )}
          </div>
        </div>
      </article>

      <section className="mx-auto max-w-[1240px] pt-[120px] max-xl:px-6 max-md:px-4">
        <Appear y={10} className="flex justify-center">
          <HandLabel>other articles</HandLabel>
        </Appear>
        <div className="mt-12 grid grid-cols-3 gap-8 max-lg:grid-cols-2 max-md:grid-cols-1">
          {others.map((p, i) => (
            <JournalCard key={p.slug} post={p} index={i} />
          ))}
        </div>
      </section>
      <LetsTalk />
    </>
  )
}
