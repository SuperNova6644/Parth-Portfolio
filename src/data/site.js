import { HomeIcon, AboutIcon, CaseIcon, ServicesIcon, JournalIcon, StairsIcon } from '../components/Icons'

export const img = (name) => `/images/${name}`

// Personal details (from the resume)
export const NAME = 'Parth'
export const FULL_NAME = 'Parth Bhalala'
export const ROLE = 'UI/UX Designer'
export const LOCATION = 'Mumbai, IN'
export const AVATAR = img('pb/portrait.jpg')
export const EMAIL = 'parthbhalala2101@gmail.com'
export const PHONE = '+91 9321436957'
export const RESUME = '/resume.pdf' // drop your resume at public/resume.pdf
export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/parth-bhalala',
  behance: 'https://www.behance.net/2101bhalala',
  dribbble: 'https://dribbble.com/2101-bhalala-parth',
  portfolio: 'https://parthbhalala06.framer.website',
  call: 'https://cal.com/parth-bhalala06',
}

export const NAV_LINKS = [
  { to: '/', label: 'Home', Icon: HomeIcon },
  { to: '/about', label: 'About', Icon: AboutIcon },
  { to: '/case-study', label: 'Case study', Icon: CaseIcon },
  { to: '/services', label: 'Services', Icon: ServicesIcon },
  { to: '/blog', label: 'Journal', Icon: JournalIcon },
  { to: '/play-ground', label: 'Playground', Icon: StairsIcon },
]

// Card palette: background, text, tag background, tag text, image frame/badge colours.
// `date` is the small mono line above the title; `meta` feeds the sticky notes on the case study page.
export const PROJECTS = [
  {
    slug: 'qr-attendance',
    num: '01',
    date: 'UI/UX Design · Figma',
    title: 'QR Attendance',
    desc: 'Check-in, check-out and work-hour tracking for teachers, with clear oversight for administrators.',
    tags: ['Education', 'Workflow Design'],
    image: img('pb/qr-attendance.jpg'),
    theme: { bg: '#36c5f0', fg: '#111212', tagBg: '#111212', tagFg: '#36c5f0', frame: '#111212' },
    meta: { role: 'UI/UX Designer', tools: 'Figma', users: 'Teachers & admins', platform: 'Mobile & Web' },
  },
  {
    slug: 'metroflow',
    num: '02',
    date: 'Product Design · Figma',
    title: 'MetroFlow',
    desc: 'A Mumbai Metro app concept for booking tickets, recharging cards and planning routes.',
    tags: ['Transport', 'Mobile App'],
    image: img('pb/metroflow.jpg'),
    figma: 'https://www.figma.com/design/lcyH5CrHW1j9dmcNBQbMLE/6-7?m=auto&t=yk0KOVMk2Q8sFFvn-6',
    theme: { bg: 'var(--card-ink)', fg: '#ffffff', tagBg: '#ffffff', tagFg: '#111212', frame: '#ffffff' },
    meta: { role: 'Product Designer', tools: 'Figma', users: 'Daily commuters', platform: 'Mobile' },
  },
  {
    slug: 'hackathon-platform',
    num: '03',
    date: 'Web Design · Figma',
    title: 'Hackathon Platform',
    desc: 'Registration, team management and event coordination — plus the event website that goes with it.',
    tags: ['Events', 'Web Design'],
    image: img('pb/codecraft.jpg'),
    figma: 'https://www.figma.com/design/nUox6TQtzGqUJdmDaInlGM/flex?m=auto&t=yk0KOVMk2Q8sFFvn-6',
    theme: { bg: '#ecb22e', fg: '#111212', tagBg: '#111212', tagFg: '#ecb22e', frame: '#111212' },
    meta: { role: 'UI/UX Designer', tools: 'Figma', users: 'Participants & organizers', platform: 'Web' },
  },
  {
    slug: 'ayur-sutra',
    num: '04',
    date: 'Mobile App · Figma',
    title: 'Ayur Sutra',
    desc: 'A calm therapy & wellness app with simple navigation and clear, readable content.',
    tags: ['Wellness', 'Mobile App'],
    image: img('77vnsoqQ0X6oMVSzYgh7nMkdh0.jpg'), // placeholder — add your Ayur Sutra mockup
    theme: { bg: '#e01e5a', fg: '#ffffff', tagBg: '#ffffff', tagFg: '#e01e5a', frame: '#ffffff' },
    meta: { role: 'UI/UX Designer', tools: 'Figma', users: 'Wellness seekers', platform: 'Mobile' },
  },
]

// Other work shown on parthbhalala06.framer.website (cards link out to Figma / Behance)
export const MORE_WORK = [
  {
    title: 'Netflix Shop',
    desc: "A UX case study introducing Netflix's online e-commerce store into their mobile app.",
    tag: 'UX Case Study',
    image: img('pb/netflix.jpg'),
    href: 'https://www.figma.com/design/qX2xixF5Z5TAHLynUJMSpd/Nairobi?m=auto&t=yk0KOVMk2Q8sFFvn-6',
  },
  {
    title: 'Campus Resolve',
    desc: 'The digital chancellor — a grievance and submissions dashboard for campus administrators.',
    tag: 'Dashboard',
    image: img('pb/campus-resolve.jpg'),
    href: 'https://www.figma.com/design/tXjZDkzYQCjJqIEKNdV3U3/CMS?t=yk0KOVMk2Q8sFFvn-0',
  },
  {
    title: 'WeCare',
    desc: 'A medical admin dashboard with a companion mobile app for patients and doctors.',
    tag: 'Healthcare',
    image: img('pb/wecare.jpg'),
    href: 'https://www.behance.net/2101bhalala',
  },
  {
    title: 'CSI-ACE Bootcamp',
    desc: 'Connect. Code. Create. — the event website for the CSI-ACE bootcamp.',
    tag: 'Event Website',
    image: img('pb/csi-bootcamp.jpg'),
    href: 'https://www.behance.net/2101bhalala',
  },
]
