import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { profile } from '../data/user-data'
import { scrollToId } from '../lib/scroll'
import MobileMenu, { type MenuItem } from './MobileMenu'
import { track } from '../lib/track'

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

const menuItems: MenuItem[] = [...sections, { id: 'resume', label: 'Résumé', href: profile.resume }]

const MOBILE = '(max-width: 640px)'

export default function NavBar({ solid = false }: { solid?: boolean }) {
  const [pastHero, setPastHero] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  // Stays true through the close animation: the solid nav's backdrop-filter would clip the drawer.
  const [menuShown, setMenuShown] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onHome = pathname === '/'

  useEffect(() => {
    if (!onHome) return
    const hero = document.getElementById('top')
    const contact = document.getElementById('contact')
    const onScroll = () => {
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0
      const contactTop = contact ? contact.getBoundingClientRect().top : Infinity
      // Transparent over the blue hero and the blue contact block, solid in between.
      setPastHero(heroBottom < 64 && contactTop > 64)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [onHome])

  useEffect(() => {
    if (!onHome) return
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [onHome])

  // While the menu is open: lock page scroll, close on Escape or when the screen grows past mobile,
  // and keep Tab inside the nav (brand, close button, menu links).
  useEffect(() => {
    if (!open) return
    const toggle = toggleRef.current
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const mq = window.matchMedia(MOBILE)
    const onMq = () => !mq.matches && setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab' || !navRef.current) return
      const focusables = Array.from(
        navRef.current.querySelectorAll<HTMLElement>('button, a[href]'),
      ).filter(el => el.offsetParent !== null)
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    mq.addEventListener('change', onMq)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      mq.removeEventListener('change', onMq)
      window.removeEventListener('keydown', onKey)
      toggle?.focus({ preventScroll: true })
    }
  }, [open])

  const go = (id: string) => {
    if (onHome) scrollToId(id)
    else navigate('/', { state: { scrollTo: id } })
  }

  const select = (item: MenuItem) => {
    setOpen(false)
    if (item.href) track('resume-download')
    // Wait a frame for the scroll lock to lift before scrolling.
    if (!item.href) requestAnimationFrame(() => go(item.id))
  }

  const isSolid = (solid || pastHero) && !open && !menuShown

  return (
    <nav ref={navRef} className={`nav ${isSolid ? 'nav--solid' : ''} ${menuShown ? 'nav--open' : ''}`} aria-label="Main">
      <div className="wrap nav__inner">
        <button
          className="nav__brand"
          onClick={() => {
            setOpen(false)
            requestAnimationFrame(() => go('top'))
          }}
        >
          {profile.firstName} {profile.lastName}
        </button>
        <ul className="nav__links">
          {sections.map(s => (
            <li key={s.id}>
              <button className="nav__link" aria-current={active === s.id} onClick={() => go(s.id)}>
                {s.label}
              </button>
            </li>
          ))}
          <li>
            <a
              className="nav__resume"
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('resume-download')}
            >
              <span>Résumé</span>
            </a>
          </li>
        </ul>
        <button
          ref={toggleRef}
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => {
            setMenuShown(true)
            setOpen(o => !o)
          }}
        >
          <span className="nav__toggle-label">{open ? 'Close' : 'Menu'}</span>
          <span className="nav__toggle-icon" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <AnimatePresence onExitComplete={() => setMenuShown(false)}>
        {open && <MobileMenu items={menuItems} active={active} onSelect={select} />}
      </AnimatePresence>
    </nav>
  )
}
