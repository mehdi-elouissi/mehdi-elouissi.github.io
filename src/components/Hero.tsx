import { useEffect, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../lib/motion'
import { useFitText, useKineticPointer } from '../lib/kinetic'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '../data/user-data'
import ArchitectureDiagram from './ArchitectureDiagram'
import { track } from '../lib/track'

const NAME = [profile.firstName, profile.lastName]
const heroSurface = () => document.getElementById('top')

/**
 * The name is set wide and light, then folds into heavy condensed letters near the pointer.
 * Font size is fitted so the longest line spans the container at rest.
 */
function KineticName({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const reduce = usePrefersReducedMotion()
  const [folded, setFolded] = useState(!reduce)
  const [live, setLive] = useState(false)

  useFitText(ref, measureRef, lines)
  useKineticPointer(ref, live && !reduce, { surface: heroSurface })

  useEffect(() => {
    if (reduce) return
    const unfold = window.setTimeout(() => setFolded(false), 30)
    const letterCount = lines.join('').length
    const goLive = window.setTimeout(() => setLive(true), 1200 + letterCount * 45)
    return () => {
      clearTimeout(unfold)
      clearTimeout(goLive)
    }
  }, [reduce, lines])

  let index = 0
  return (
    <h1
      ref={ref}
      className={`kinetic ${folded ? 'is-folded' : ''} ${live ? 'is-live' : ''}`}
      aria-label={lines.join(' ')}
    >
      <span ref={measureRef} className="kinetic__measure" aria-hidden="true" />
      {lines.map(line => (
        <span key={line} className="kinetic__line" aria-hidden="true">
          {[...line].map((ch, i) => {
            const delay = 120 + index++ * 45
            return (
              <span key={i} className="kinetic__letter" style={{ transitionDelay: `${delay}ms` }}>
                {ch}
              </span>
            )
          })}
        </span>
      ))}
    </h1>
  )
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
})

export default function Hero() {
  const reduce = usePrefersReducedMotion()
  const motionProps = (delay: number) => (reduce ? {} : fade(delay))

  return (
    <section id="top" className="hero">
      <div className="wrap">
        <KineticName lines={NAME} />

        <div className="hero__grid">
          <motion.div {...motionProps(0.8)}>
            <p className="hero__lede">
              Backend and full-stack developer in Lille. I build Spring Boot, Express services, the React
              screens on top of them, and the AI features in between.
            </p>
            <div className="hero__actions">
              <a className="btn btn--light" href={profile.resume} target="_blank" rel="noopener noreferrer" onClick={() => track('resume-download')}>
                Download résumé <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="btn btn--outline-light" href={`mailto:${profile.email}`} onClick={() => track('email-click')}>
                Email me
              </a>
            </div>
            <p className="hero__status">
              <span className="pulse" aria-hidden="true" />
              {profile.status}
            </p>
          </motion.div>

          <motion.div {...motionProps(0.6)}>
            <ArchitectureDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
