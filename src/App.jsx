import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import { IntroContext } from './components/Intro'
import Home from './pages/Home'
import About from './pages/About'
import CaseStudies from './pages/CaseStudies'
import CaseStudy from './pages/CaseStudy'
import Services from './pages/Services'
import Journal from './pages/Journal'
import JournalPost from './pages/JournalPost'
import Playground from './pages/Playground'
import Contact from './pages/Contact'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  const [introDone, setIntroDone] = useState(false)

  return (
    <IntroContext.Provider value={introDone}>
      <ScrollToTop />
      <Cursor />
      <Navbar />
      {!introDone && <Loader onDone={() => setIntroDone(true)} />}
      <main className="paper-grid relative min-h-screen pt-12">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/case-study" element={<CaseStudies />} />
          <Route path="/case-study/:slug" element={<CaseStudy />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Journal />} />
          <Route path="/blog/:slug" element={<JournalPost />} />
          <Route path="/play-ground" element={<Playground />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </IntroContext.Provider>
  )
}
