import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import NavBar from '../components/NavBar'
import { BrowserFrame, Poster } from '../components/Media'
import { projects, type Project } from '../data/user-data'
import { track } from '../lib/track'

function Gallery({ project }: { project: Project }) {
  const [i, setI] = useState(0)
  const count = project.screenshots.length
  const step = useCallback((d: number) => setI(v => (v + d + count) % count), [count])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea')) return
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [step])

  if (count === 0) {
    return (
      <div className="gallery">
        <div className="gallery__frame gallery__plain">
          <Poster project={project} />
        </div>
        <div className="gallery__controls">
          <p>Screenshots coming soon.</p>
        </div>
      </div>
    )
  }

  const src = project.screenshots[i]
  const caption = project.captions?.[i] ?? `${project.title}, image ${i + 1}`
  const image = (
    <AnimatePresence initial={false}>
      <motion.img
        key={src}
        src={src}
        alt={caption}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      />
    </AnimatePresence>
  )
  const live = project.links.find(l => l.kind === 'live')

  return (
    <div className="gallery">
      {project.kind === 'web' ? (
        <BrowserFrame url={live?.label}>{image}</BrowserFrame>
      ) : (
        <div className="gallery__frame gallery__plain">{image}</div>
      )}

      <div className="gallery__controls">
        <p aria-live="polite">
          {i + 1} of {count}, {caption}
        </p>
        {count > 1 && (
          <div className="gallery__arrows">
            <button className="icon-btn" onClick={() => step(-1)} aria-label="Previous image">
              <ArrowLeft size={18} />
            </button>
            <button className="icon-btn" onClick={() => step(1)} aria-label="Next image">
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      {count > 1 && (
        <div className="thumbs" role="group" aria-label="All images">
          {project.screenshots.map((s, n) => (
            <button
              key={s}
              className="thumb"
              aria-pressed={n === i}
              aria-label={project.captions?.[n] ?? `Image ${n + 1}`}
              onClick={() => setI(n)}
            >
              <img src={s} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const index = projects.findIndex(p => p.id === Number(id))
  const project = projects[index]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <div className="not-found">
        <h1 className="display" style={{ fontSize: 'var(--fs-2xl)' }}>This project doesn’t exist.</h1>
        <Link className="btn btn--ink" to="/">
          Back to the homepage
        </Link>
      </div>
    )
  }

  const next = projects[(index + 1) % projects.length]
  const meta = [
    ['Role', project.role],
    ['Year', project.year],
    ['Timeline', project.durations],
    ['Platform', project.platforms.join(', ')],
    ...(project.company ? [['Client', project.company]] : []),
    ...(project.status ? [['Status', project.status]] : []),
  ]

  return (
    <>
      <NavBar solid />
      <main className="detail">
        <div className="wrap">
          <button className="back" onClick={() => navigate('/', { state: { scrollTo: 'work' } })}>
            <ArrowLeft size={16} aria-hidden="true" /> All projects
          </button>

          <h1 className="detail__title">{project.title}</h1>

          <div className="detail__intro">
            <div>
              <p className="detail__desc">{project.description}</p>
              {project.links.length > 0 && (
                <div className="detail__links">
                  {project.links.map((l, n) => (
                    <a
                      key={l.url}
                      className={`btn ${n === 0 ? 'btn--ink' : 'btn--outline'}`}
                      href={l.url}
                      onClick={() => track(l.kind === 'live' ? `visit-${l.label}` : `${l.kind}-${project.title}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {l.kind === 'live' ? `Visit ${l.label}` : l.kind === 'store' ? 'Get it on Google Play' : 'Source on GitHub'}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
            <dl className="meta">
              {meta.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <Gallery key={project.id} project={project} />

          <div className="detail__body">
            <div>
              <h2 className="detail__h2">About the project</h2>
              <p className="detail__about">{project.about}</p>
            </div>
            <div>
              <h2 className="detail__h2">What it does</h2>
              <ul className="features">
                {project.keyFeatures.map(f => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <h2 className="detail__h2">Built with</h2>
              <ul className="stack">
                {project.topTechnologies.map(t => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <Link className="next" to={`/projects/${next.id}`}>
          <div className="wrap">
            <p className="next__label">Next project</p>
            <p className="next__title">
              {next.title} <ArrowRight aria-hidden="true" />
            </p>
          </div>
        </Link>
      </main>
    </>
  )
}
