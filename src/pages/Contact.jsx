import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Ruler from '../components/Ruler'
import { SelectionFrame, FadeLetters } from '../components/Primitives'
import { Scribble, HandArrow, LinkedinIcon, BehanceIcon, MailIcon, DribbbleIcon } from '../components/Icons'
import { Polaroid } from '../components/home/AboutIntro'
import { EMAIL, LINKS, img } from '../data/site'

const SOCIALS = [
  { label: 'Linkedin', href: LINKS.linkedin, Icon: LinkedinIcon },
  { label: 'Behance', href: LINKS.behance, Icon: BehanceIcon },
  { label: 'Dribbble', href: LINKS.dribbble, Icon: DribbbleIcon },
  { label: 'Email', href: `mailto:${EMAIL}`, Icon: MailIcon },
]

// Two-step "leave me a note" form on a sticky note
function NoteForm() {
  const [step, setStep] = useState(0)
  const [message, setMessage] = useState('')
  const [email, setEmail] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (step === 0) {
      if (message.trim()) setStep(1)
      return
    }
    if (!email.trim()) return
    const body = encodeURIComponent(`${message}\n\n— ${email}`)
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('New project note')}&body=${body}`
    setStep(2)
  }

  const fields = [
    { key: 'message', label: "What's on your mind?", placeholder: 'Tell me a story, or project idea...', value: message, set: setMessage, multiline: true },
    { key: 'email', label: 'Where to find you?', placeholder: 'your@email.com', value: email, set: setEmail },
  ]

  return (
    <form onSubmit={submit} className="relative h-[164px] w-[350px] max-md:w-full">
      <AnimatePresence mode="wait">
        {step < 2 ? (
          <motion.label
            key={step}
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -30, rotate: 2 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 flex flex-col bg-cream p-4"
          >
            <span className="t-mono ty-m16">{fields[step].label}</span>
            {fields[step].multiline ? (
              <textarea
                autoFocus
                value={fields[step].value}
                onChange={(e) => fields[step].set(e.target.value)}
                placeholder={fields[step].placeholder}
                className="t-display mt-3 flex-1 resize-none bg-transparent text-[14px] leading-[1.4] outline-none placeholder:text-ink/70"
              />
            ) : (
              <input
                autoFocus
                type="email"
                required
                value={fields[step].value}
                onChange={(e) => fields[step].set(e.target.value)}
                placeholder={fields[step].placeholder}
                className="t-display mt-3 bg-transparent text-[14px] outline-none placeholder:text-ink/70"
              />
            )}
            <div className="mt-auto flex gap-2">
              {step === 1 && (
                <button type="button" onClick={() => setStep(0)} className="t-mono ty-m14 h-[30px] border border-ink px-2 transition-colors hover:bg-ink hover:text-white">
                  Back
                </button>
              )}
              <button type="submit" className="t-mono ty-m14 flex h-[30px] items-center gap-2 bg-ink px-2 text-white transition-colors hover:bg-cyan hover:text-onaccent">
                {step === 0 ? 'Next' : 'Send'} <span>({step + 1}/2)</span>
              </button>
            </div>
          </motion.label>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-mint p-4 text-center"
          >
            <span className="t-hand text-[32px] leading-none">thank you!</span>
            <button type="button" onClick={() => { setStep(0); setMessage(''); setEmail('') }} className="t-mono ty-m14 underline">
              Send another note
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  )
}

export default function Contact() {
  return (
    <>
      <Ruler />
      <section className="relative mx-auto flex min-h-[812px] max-w-[1440px] flex-col items-center overflow-hidden px-4 pt-[145px] pb-10 max-md:pt-14">
        <motion.div
          className="-rotate-3"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="t-hand text-[32px] leading-[1.2] tracking-[-0.03em]">leave me a note</h1>
          <Scribble className="mx-auto h-[14px] w-[74px]" />
        </motion.div>

        <motion.div
          className="relative z-[1] mt-1"
          initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 3 }}
          transition={{ type: 'spring', stiffness: 200, damping: 16 }}
        >
          <SelectionFrame color="var(--color-ink)" handleFill="#36c5f0" handleBorder="#111212" handle={17} border={2} data-cursor="select" className="bg-white/0 px-4 py-[14px] max-md:px-2">
            <FadeLetters as="h2" text="Contact" className="t-flux ty-hero block" delay={0.2} />
          </SelectionFrame>
        </motion.div>

        <div className="relative z-[2] -mt-[1px] max-md:mt-6 max-md:w-full">
          <NoteForm />
        </div>

        <motion.div
          className="mt-[56px] flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <HandArrow className="h-[35px] w-[71px]" />
          <a href={LINKS.call} target="_blank" rel="noreferrer" className="t-hand text-[32px] leading-[1.2] tracking-[-0.03em] underline decoration-1 underline-offset-4 hover:text-cyan max-md:text-[24px]">I'm available — book a free call!</a>
        </motion.div>

        <motion.nav
          className="mt-[69px] flex gap-6 rounded-2xl bg-white p-4 shadow-[0_0.3px_0.9px_-0.8px_rgba(0,0,0,0.13),0_1.1px_3.4px_-1.7px_rgba(0,0,0,0.13),0_5px_15px_-2.5px_rgba(0,0,0,0.11)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
        >
          {SOCIALS.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="t-mono ty-m14 flex h-[62px] flex-col items-center justify-center gap-2 rounded-lg px-2 transition-colors duration-200 hover:bg-ink hover:text-white"
            >
              <Icon className="h-5 w-5" />
              {label}
            </a>
          ))}
        </motion.nav>

        {/* Polaroids on either side */}
        <motion.div
          className="absolute top-[250px] left-[calc(50%-670px)] max-lg:left-4 max-md:hidden"
          initial={{ opacity: 0, x: -80, rotate: 0 }}
          animate={{ opacity: 1, x: 0, rotate: -20 }}
          transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.3 }}
        >
          <Polaroid src={img('wxpAecGN18uH8LxIHrSmqj7J5s.png')} caption="random shot" imgClass="h-[270px] w-[264px] max-lg:h-[180px] max-lg:w-[176px]" />
        </motion.div>
        <motion.div
          className="absolute top-[240px] right-[calc(50%-680px)] max-lg:right-4 max-md:hidden"
          initial={{ opacity: 0, x: 80, rotate: 0 }}
          animate={{ opacity: 1, x: 0, rotate: 27 }}
          transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.4 }}
        >
          <Polaroid src={img('BpemFTgeHqmOEbavaTetbkDYBn0.png')} caption="tiny moment!" imgClass="h-[304px] w-[289px] max-lg:h-[190px] max-lg:w-[180px]" />
        </motion.div>
      </section>
    </>
  )
}
