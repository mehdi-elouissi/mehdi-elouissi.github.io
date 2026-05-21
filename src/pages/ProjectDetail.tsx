import { useParams, Link } from 'react-router-dom'
import ImageGallery from 'react-image-gallery'
import 'react-image-gallery/styles/image-gallery.css'
import {
  ArrowLeft,
  ArrowRight,
  CalendarRange,
  CodeXml,
  Layers,
  LayoutGrid,
  Clock,
  Monitor,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { projects } from '../data/user-data'

const infoCards = [
  { icon: Clock, key: 'durations' as const, label: 'Duration' },
  { icon: CodeXml, key: 'role' as const, label: 'Role' },
  { icon: Monitor, key: 'platforms' as const, label: 'Platform' },
  { icon: CalendarRange, key: 'year' as const, label: 'Year' },
]

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const project = projects[parseInt(id ?? '0')]

  if (!project) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#06080F' }}>
        <p style={{ color: '#475569' }}>Project not found.</p>
      </div>
    )
  }

  const images = project.screenshots.map(img => ({ original: img, thumbnail: img }))

  return (
    <main style={{ background: '#06080F', minHeight: '100vh', color: '#E2E8F0' }}>
      {/* ── Nav bar ── */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          padding: '16px 24px',
          background: 'rgba(6,8,15,0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(129,140,248,0.08)',
        }}
      >
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div
              className="btn-ghost"
              style={{ padding: '8px 16px', fontSize: '0.825rem', gap: '8px', display: 'inline-flex', alignItems: 'center' }}
            >
              <ArrowLeft size={14} />
              Back to Home
            </div>
          </Link>
          <span className="text-gradient" style={{ fontWeight: 700, fontSize: '1rem' }}>M.</span>
        </div>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 24px 100px' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Title block */}
          <div style={{ marginBottom: '40px' }}>
            <span className="section-label" style={{ display: 'block', marginBottom: '12px' }}>
              Case Study · {project.year}
            </span>
            <h1
              className="text-gradient-warm"
              style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 700, margin: '0 0 16px', lineHeight: 1.1 }}
            >
              {project.title}
            </h1>
            <p style={{ fontSize: '1.05rem', color: '#64748B', maxWidth: '680px', lineHeight: 1.7, margin: 0 }}>
              {project.description}
            </p>
          </div>

          {/* GitHub link */}
          {project.links[0] && (
            <div style={{ marginBottom: '48px' }}>
              <a
                href={project.links[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', gap: '8px' }}
              >
                <img
                  src={project.links[0].iconSrc}
                  alt={project.links[0].alt}
                  style={{ width: '16px', height: '16px', filter: 'invert(0.55)' }}
                />
                View on GitHub
              </a>
              {project.links[1] && (
                <a
                  href={project.links[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  style={{ display: 'inline-flex', gap: '8px', marginLeft: '10px' }}
                >
                  <img
                    src={project.links[1].iconSrc}
                    alt={project.links[1].alt}
                    style={{ width: '16px', height: '16px', filter: 'invert(0.55)' }}
                  />
                  Live Demo
                </a>
              )}
            </div>
          )}

          {/* Info cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
              gap: '12px',
              marginBottom: '56px',
            }}
          >
            {infoCards.map(({ icon: Icon, key, label }) => {
              const val = Array.isArray(project[key]) ? (project[key] as string[]).join(', ') : project[key] as string
              return (
                <div
                  key={key}
                  style={{
                    borderRadius: '14px',
                    padding: '18px 20px',
                    background: 'rgba(13,17,23,0.85)',
                    border: '1px solid rgba(129,140,248,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icon size={15} style={{ color: '#6366F1' }} />
                    <span style={{ fontSize: '0.72rem', fontFamily: "'JetBrains Mono', monospace", color: '#475569', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {label}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#94A3B8' }}>{val}</span>
                </div>
              )
            })}
          </div>

          {/* Gallery */}
          {images.length > 1 && (
            <div style={{ marginBottom: '60px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                <span style={{ fontWeight: 700, fontSize: '1.2rem', color: '#E2E8F0' }}>Screenshots</span>
                <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, rgba(99,102,241,0.3), transparent)' }} />
              </div>
              <div
                style={{
                  borderRadius: '18px',
                  overflow: 'hidden',
                  border: '1px solid rgba(129,140,248,0.1)',
                  background: 'rgba(13,17,23,0.8)',
                  padding: '24px',
                }}
              >
                <div style={{ maxWidth: '860px', margin: '0 auto' }}>
                  <ImageGallery
                    items={images}
                    showThumbnails={true}
                    showPlayButton={false}
                    showFullscreenButton={true}
                    showNav={true}
                    renderRightNav={(onClick, disabled) => (
                      <button
                        onClick={onClick}
                        disabled={disabled}
                        style={{
                          position: 'absolute', top: '50%', right: '-16px', transform: 'translateY(-50%)',
                          zIndex: 999, width: '38px', height: '38px', borderRadius: '50%',
                          background: 'rgba(13,17,23,0.95)', border: '1px solid rgba(129,140,248,0.3)',
                          cursor: disabled ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center',
                          justifyContent: 'center', color: '#818CF8', opacity: disabled ? 0.4 : 1,
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <ArrowRight size={16} />
                      </button>
                    )}
                    renderLeftNav={(onClick, disabled) => (
                      <button
                        onClick={onClick}
                        disabled={disabled}
                        style={{
                          position: 'absolute', top: '50%', left: '-16px', transform: 'translateY(-50%)',
                          zIndex: 999, width: '38px', height: '38px', borderRadius: '50%',
                          background: 'rgba(13,17,23,0.95)', border: '1px solid rgba(129,140,248,0.3)',
                          cursor: disabled ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center',
                          justifyContent: 'center', color: '#818CF8', opacity: disabled ? 0.4 : 1,
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <ArrowLeft size={16} />
                      </button>
                    )}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Details grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '20px',
            }}
          >
            {/* About */}
            <div
              style={{
                borderRadius: '18px',
                padding: '28px',
                background: 'rgba(13,17,23,0.85)',
                border: '1px solid rgba(129,140,248,0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <CodeXml size={18} style={{ color: '#6366F1' }} />
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#E2E8F0' }}>About the project</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748B', lineHeight: 1.75 }}>{project.about}</p>
            </div>

            {/* Key features */}
            <div
              style={{
                borderRadius: '18px',
                padding: '28px',
                background: 'rgba(13,17,23,0.85)',
                border: '1px solid rgba(129,140,248,0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <LayoutGrid size={18} style={{ color: '#6366F1' }} />
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#E2E8F0' }}>Key Features</span>
              </div>
              <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {project.keyFeatures.map((f, i) => (
                  <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '0.875rem', color: '#64748B' }}>
                    <span style={{ color: '#6366F1', fontSize: '0.45rem', flexShrink: 0 }}>◆</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies */}
            <div
              style={{
                borderRadius: '18px',
                padding: '28px',
                background: 'rgba(13,17,23,0.85)',
                border: '1px solid rgba(129,140,248,0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <Layers size={18} style={{ color: '#6366F1' }} />
                <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#E2E8F0' }}>Technologies</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {project.topTechnologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div
              style={{
                borderRadius: '18px',
                padding: '28px',
                background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(34,211,238,0.06))',
                border: '1px solid rgba(129,140,248,0.25)',
              }}
            >
              <p style={{ margin: '0 0 8px', fontWeight: 700, fontSize: '1rem', color: '#E2E8F0' }}>
                Interested in this project?
              </p>
              <p style={{ margin: '0 0 20px', fontSize: '0.875rem', color: '#64748B', lineHeight: 1.6 }}>
                Let's talk about how I can build something similar for you.
              </p>
              <a
                href="mailto:elmehdimokhtarelouissi@gmail.com"
                className="btn-solid"
                style={{ display: 'inline-flex', fontSize: '0.825rem', padding: '9px 20px' }}
              >
                Get in touch
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
