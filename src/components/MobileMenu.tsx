import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useIsPresent } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/user-data'
import { useFitText, useKineticPointer } from '../lib/kinetic'
import { usePrefersReducedMotion } from '../lib/motion'
import { track } from '../lib/track'

export interface MenuItem {
  id: string
  label: string
  href?: string
}

const EASE = [0.22, 1, 0.36, 1] as const
const LETTER_STEP = 32
const WORD_STEP = 110
const OPEN_DELAY = 260

/**
 * Full-screen menu that drops from the top. Each word is fitted to the screen width and unfolds
 * letter by letter like the hero name, then folds under the finger.
 */
export default function MobileMenu({
  items,
  active,
  onSelect,
}: {
  items: MenuItem[]
  active: string
  onSelect: (item: MenuItem) => void
}) {
  const listRef = useRef<HTMLUListElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()
  const isPresent = useIsPresent()
  const [unfolded, setUnfolded] = useState(reduce)
  const [live, setLive] = useState(false)
  const [labels] = useState(() => items.map(i => i.label))

  useFitText(listRef, measureRef, labels, true)
  const surface = useCallback(() => panelRef.current, [])
  useKineticPointer(listRef, live && isPresent && !reduce, { radius: 140, surface })

  useEffect(() => {
    if (reduce) return
    const longest = Math.max(...labels.map(l => l.length))
    const unfold = window.setTimeout(() => setUnfolded(true), OPEN_DELAY)
    const goLive = window.setTimeout(
      () => setLive(true),
      OPEN_DELAY + 900 + (labels.length - 1) * WORD_STEP + longest * LETTER_STEP,
    )
    return () => {
      clearTimeout(unfold)
      clearTimeout(goLive)
    }
  }, [reduce, labels])

  useEffect(() => {
    // Focus the dialog itself so screen readers enter it without drawing a ring on a tapped link.
    panelRef.current?.focus({ preventScroll: true })
  }, [])

  const folded = !unfolded || !isPresent
  const stateClass = `${folded ? 'is-folded' : ''} ${!isPresent ? 'is-closing' : ''} ${live && isPresent ? 'is-live' : ''}`

  return (
    <motion.div
      id="mobile-menu"
      ref={panelRef}
      className="drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      tabIndex={-1}
      initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
      animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
      exit={
        reduce
          ? { opacity: 0 }
          : { clipPath: 'inset(0 0 100% 0)', transition: { duration: 0.5, delay: 0.18, ease: EASE } }
      }
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="wrap drawer__inner">
        <span ref={measureRef} className="kinetic__measure drawer__measure" aria-hidden="true" />
        <ul ref={listRef} className={`drawer__links ${stateClass}`}>
          {items.map((item, k) => {
            const letters = [...item.label].map((ch, i) => (
              <span
                key={i}
                className="kinetic__letter"
                aria-hidden="true"
                style={{ transitionDelay: `${k * WORD_STEP + i * LETTER_STEP}ms` }}
              >
                {ch}
              </span>
            ))
            const current = item.id === active
            return (
              <li key={item.id}>
                {item.href ? (
                  <a
                    className="drawer__link"
                    data-fit-line
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.label} (PDF, opens in a new tab)`}
                    onClick={() => onSelect(item)}
                  >
                    {letters}
                  </a>
                ) : (
                  <button
                    className="drawer__link"
                    data-fit-line
                    aria-label={item.label}
                    aria-current={current ? 'true' : undefined}
                    onClick={() => onSelect(item)}
                  >
                    {letters}
                  </button>
                )}
              </li>
            )
          })}
        </ul>

        <motion.div
          className="drawer__foot"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: reduce ? 0 : 0.7, duration: 0.5, ease: EASE } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <p className="hero__status">
            <span className="pulse" aria-hidden="true" />
            {profile.status}
          </p>
          <a className="drawer__mail" href={`mailto:${profile.email}`} onClick={() => track('email-click')}>
            {profile.email}
          </a>
          <div className="drawer__socials">
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" onClick={() => track('linkedin')}>
              LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" onClick={() => track('github')}>
              GitHub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp')}>
              WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
