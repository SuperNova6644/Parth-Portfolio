import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LogoIcon, HeartIcon, MenuIcon, CloseIcon } from './Icons'
import { NAV_LINKS, AVATAR, EMAIL, PHONE, RESUME } from '../data/site'
import ThemeToggle from './ThemeToggle'

function Tooltip({ label, show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          className="t-mono ty-m14 absolute top-[42px] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap"
        >
          <span className="absolute -top-[5px] left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-cyan" />
          <span className="relative block bg-cyan px-4 py-[14px] text-onaccent">{label}</span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// The EM / PH / avatar "collaborators" on the right of the bar
function Presence({ children, label, href, className = '' }) {
  const [hover, setHover] = useState(false)
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`relative flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-200 ${className} ${
        hover ? 'bg-cyan text-onaccent' : 'bg-chip'
      }`}
    >
      {children}
      <Tooltip label={label} show={hover} />
    </a>
  )
}

function RightCluster() {
  return (
    <div className="flex items-center gap-4">
      <Presence label={EMAIL} href={`mailto:${EMAIL}`}>
        <span className="t-mono ty-m14">EM</span>
      </Presence>
      <Presence label={PHONE} href={`tel:${PHONE}`}>
        <span className="t-mono ty-m14">PH</span>
      </Presence>
      <Presence label="Download resume" href={RESUME} className="!bg-transparent">
        <img src={AVATAR} alt="Parth Bhalala" className="h-8 w-8 rounded-full object-cover" />
      </Presence>
      <Link
        to="/contact"
        className="t-mono ty-m14 flex h-8 w-28 items-center justify-center gap-2 border border-ink bg-white text-ink transition-colors duration-200 hover:bg-ink hover:text-white"
      >
        <HeartIcon className="h-4 w-4" />
        Contact
      </Link>
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to))

  return (
    <header className="fixed inset-x-0 top-0 z-[100]">
      <nav className="relative flex h-12 items-stretch border-b border-rule bg-white">
        <Link to="/" aria-label="Home" className="group flex w-[66px] shrink-0 items-center justify-center border-r border-rule lg:border-r-0">
          <LogoIcon className="h-[17px] w-[34px] transition-transform duration-300 group-hover:scale-110" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-stretch lg:flex">
          {NAV_LINKS.map(({ to, label, Icon }) => (
            <li key={to} className="flex">
              <NavLink
                to={to}
                className={`t-mono ty-m14 flex items-center gap-3 px-4 transition-colors duration-200 ${
                  isActive(to) ? 'bg-cyan text-onaccent' : 'bg-white hover:bg-chip'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto hidden items-center gap-4 pr-4 lg:flex">
          <ThemeToggle />
          <RightCluster />
        </div>

        {/* Tablet + mobile toggle */}
        <div className="ml-auto flex items-center gap-3 pr-4 lg:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            className="t-mono ty-m14 flex h-[34px] items-center gap-2 border border-ink bg-white px-2"
            aria-expanded={open}
          >
            {open ? 'Close' : 'Menu'}
            {open ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-rule bg-white lg:hidden"
          >
            <ul>
              {NAV_LINKS.map(({ to, label, Icon }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    className={`t-mono ty-m14 flex h-[52px] items-center gap-3 px-4 ${isActive(to) ? 'bg-cyan text-onaccent' : 'hover:bg-chip'}`}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="flex justify-end px-4 pt-3 pb-4">
              <RightCluster />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
