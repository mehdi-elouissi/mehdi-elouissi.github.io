import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { href: '#home',     label: 'Home',     id: 'home' },
  { href: '#about',    label: 'Experience', id: 'about' },
  { href: '#projects', label: 'Projects', id: 'projects' },
  { href: '#contact',  label: 'Contact',  id: 'contact' },
]

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.35, rootMargin: '-80px 0px 0px 0px' }
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={scrolled ? {
        padding: '12px 0',
        background: 'rgba(6,8,15,0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(129,140,248,0.08)',
      } : {
        padding: '20px 0',
        background: 'transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-1 no-underline" style={{ textDecoration: 'none' }}>
          <span className="text-gradient font-bold text-xl tracking-tight">M.</span>
          <span style={{ color: '#64748B', fontWeight: 300, fontSize: '1.1rem' }}>Elouissi</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {navLinks.map(link => (
            <li key={link.href} style={{ position: 'relative' }}>
              <a
                href={link.href}
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '7px 16px',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  color: activeSection === link.id ? '#E2E8F0' : '#64748B',
                  transition: 'color 0.2s ease',
                  zIndex: 1,
                }}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="nav-pill"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      borderRadius: '8px',
                      background: 'rgba(99,102,241,0.1)',
                      border: '1px solid rgba(129,140,248,0.2)',
                      zIndex: -1,
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Right */}
        <div className="flex items-center gap-3">
          <a
            href="/Cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex btn-primary"
            style={{ padding: '7px 18px', fontSize: '0.8rem' }}
          >
            Resume
          </a>
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(true)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', display: 'flex' }}
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'fixed', inset: 0,
                background: 'rgba(0,0,0,0.65)',
                backdropFilter: 'blur(4px)',
                WebkitBackdropFilter: 'blur(4px)',
                zIndex: 40,
              }}
            />
            <motion.div
              key="drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              style={{
                position: 'fixed', top: 0, right: 0, bottom: 0, width: '280px',
                background: '#0D1117',
                borderLeft: '1px solid rgba(129,140,248,0.15)',
                zIndex: 50,
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <span className="text-gradient" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Menu</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748B', display: 'flex' }}
                >
                  <X size={22} />
                </button>
              </div>

              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: 'block',
                        padding: '12px 16px',
                        borderRadius: '10px',
                        fontSize: '1rem',
                        fontWeight: 500,
                        textDecoration: 'none',
                        color: activeSection === link.id ? '#818CF8' : '#94A3B8',
                        background: activeSection === link.id ? 'rgba(99,102,241,0.1)' : 'transparent',
                        border: activeSection === link.id ? '1px solid rgba(129,140,248,0.2)' : '1px solid transparent',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <a
                href="/Cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid"
                style={{ marginTop: 'auto', justifyContent: 'center' }}
              >
                Download Resume
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
