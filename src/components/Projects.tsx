import { useRef, useState, type CSSProperties } from 'react'
import { usePrefersReducedMotion } from '../lib/motion'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projects, liveLink, type Project } from '../data/user-data'
import { BrowserFrame, Poster } from './Media'
import { track } from '../lib/track'

function Featured({ project, flip }: { project: Project; flip: boolean }) {
  const [shot, setShot] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)
  const reduce = usePrefersReducedMotion()
  const live = liveLink(project)
  const p = project.palette!

  // The frame tilts back as it enters and lies flat by the time it reaches the middle of the screen.
  const { scrollYProgress } = useScroll({ target: stageRef, offset: ['start end', 'center center'] })
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1])
  const y = useTransform(scrollYProgress, [0, 1], [80, 0])

  const vars = {
    '--f-bg': p.bg,
    '--f-fg': p.fg,
    '--f-muted': p.muted,
    '--f-accent': p.accent,
    '--f-line': p.line,
  } as CSSProperties

  return (
    <article className={`feature ${flip ? 'feature--flip' : ''}`} style={vars} aria-labelledby={`feature-${project.id}`}>
      <div className="wrap">
        <div className="feature__top">
          <h3 id={`feature-${project.id}`} className="feature__title">{project.title}</h3>
          <p className="feature__tagline">{project.tagline}</p>
        </div>

        <div className="feature__grid">
          <div className="feature__stage" ref={stageRef}>
            <motion.div style={reduce ? undefined : { rotateX, scale, y, transformOrigin: '50% 100%' }}>
              <BrowserFrame url={live?.label}>
                <AnimatePresence initial={false}>
                  <motion.img
                    key={project.screenshots[shot]}
                    src={project.screenshots[shot]}
                    alt={project.captions?.[shot] ?? `${project.title} screenshot`}
                    loading="lazy"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                  />
                </AnimatePresence>
              </BrowserFrame>
            </motion.div>
            <div className="thumbs" role="group" aria-label={`${project.title} screenshots`}>
              {project.screenshots.map((src, i) => (
                <button
                  key={src}
                  className="thumb"
                  aria-pressed={i === shot}
                  aria-label={project.captions?.[i] ?? `Screenshot ${i + 1}`}
                  onClick={() => setShot(i)}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
            <p className="shot-caption" aria-live="polite">{project.captions?.[shot]}</p>
          </div>

          <div>
            <p className="feature__desc">{project.description}</p>
            {project.highlights && (
              <ul className="feature__points">
                {project.highlights.map(h => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}
            <p className="feature__stack">
              Built for <b>{project.company}</b> with {project.topTechnologies.join(', ')}.
            </p>
            <div className="feature__actions">
              <Link className="btn btn--accent" to={`/projects/${project.id}`}>
                Read the case study
              </Link>
              {live && (
                <a
                  className="btn btn--ghost"
                  href={live.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track(`visit-${live.label}`)}
                >
                  Visit {live.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectIndex({ items }: { items: Project[] }) {
  const [hovered, setHovered] = useState<Project | null>(null)
  const reduce = usePrefersReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 300, damping: 30 })
  const sy = useSpring(y, { stiffness: 300, damping: 30 })

  return (
    <div
      className="index"
      onPointerMove={e => {
        x.set(e.clientX + 24)
        y.set(e.clientY - 110)
      }}
    >
      <div className="wrap">
        <h3 className="index__title">More projects</h3>
        <ul className="index__list">
          {items.map(p => (
            <li key={p.id}>
              <Link
                className="row"
                to={`/projects/${p.id}`}
                onPointerEnter={e => {
                  if (e.pointerType === 'mouse') setHovered(p)
                }}
                onPointerLeave={() => setHovered(null)}
              >
                <span className="row__year">{p.year}</span>
                <span className="row__title">{p.title}</span>
                <span className="row__desc">{p.tagline}</span>
                <span className="row__status">{p.status ?? p.topTechnologies.slice(0, 2).join(', ')}</span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {hovered && (
          <motion.div
            key="peek"
            className="peek"
            aria-hidden="true"
            style={{ x: reduce ? x : sx, y: reduce ? y : sy }}
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
          >
            {hovered.thumbnail ? <img src={hovered.thumbnail} alt="" /> : <Poster project={hovered} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Projects() {
  const featured = projects.filter(p => p.featured)
  const others = projects.filter(p => !p.featured)

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="wrap">
        <h2 id="work-title" className="section-title">Selected work</h2>
      </div>
      {featured.map((p, i) => (
        <Featured key={p.id} project={p} flip={i % 2 === 1} />
      ))}
      <ProjectIndex items={others} />
    </section>
  )
}
