import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import NavBar from '../components/NavBar'
import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Contact from '../components/Contact'
import { scrollToId } from '../lib/scroll'

export default function Home() {
  const location = useLocation()
  const target = (location.state as { scrollTo?: string } | null)?.scrollTo

  useEffect(() => {
    if (target) requestAnimationFrame(() => scrollToId(target))
    else window.scrollTo(0, 0)
  }, [target])

  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </>
  )
}
