import Ruler from '../components/Ruler'
import LetsTalk from '../components/LetsTalk'
import { FadeLetters } from '../components/Primitives'
import { JournalCard } from '../components/Cards'
import { POSTS } from '../data/journal'

export default function Journal() {
  return (
    <>
      <Ruler />
      <section className="mx-auto max-w-[1240px] pt-[100px] max-xl:px-6 max-md:px-4 max-md:pt-14">
        <FadeLetters as="h1" text="Journal" className="t-flux ty-hero block" />
        <div className="mt-14 grid grid-cols-3 gap-x-8 gap-y-8 max-lg:grid-cols-2 max-md:mt-10 max-md:grid-cols-1">
          {POSTS.map((p, i) => (
            <JournalCard key={p.slug} post={p} index={i} />
          ))}
        </div>
      </section>
      <LetsTalk />
    </>
  )
}
