import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { projects, type Project } from '../data/user-data'

function ProjectCard({ project, delay = 0 }: { project: Project; delay?: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rx = ((y - cy) / cy) * 6
    const ry = ((cx - x) / cx) * 6
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.015)`
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)'
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36, filter: 'blur(8px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={e => {
          handleMouseLeave(e)
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'rgba(129,140,248,0.1)'
          el.style.boxShadow = 'none'
        }}
        style={{
          borderRadius: '18px',
          overflow: 'hidden',
          background: 'rgba(13,17,23,0.85)',
          border: '1px solid rgba(129,140,248,0.1)',
          transition: 'transform 0.18s ease, border-color 0.3s ease, box-shadow 0.3s ease',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          willChange: 'transform',
          cursor: 'default',
        }}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLDivElement
          el.style.borderColor = 'rgba(129,140,248,0.35)'
          el.style.boxShadow = '0 0 50px rgba(99,102,241,0.12), 0 0 100px rgba(99,102,241,0.04)'
        }}
      >
        {/* Thumbnail */}
        <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden', flexShrink: 0 }}>
          <img
            src={project.thumbnail}
            alt={project.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)' }}
          />
          {/* Year badge */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              background: 'rgba(6,8,15,0.85)',
              border: '1px solid rgba(129,140,248,0.2)',
              borderRadius: '6px',
              padding: '3px 10px',
              fontSize: '0.7rem',
              fontFamily: "'JetBrains Mono', monospace",
              color: '#64748B',
              backdropFilter: 'blur(8px)',
            }}
          >
            {project.year}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '22px', flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#E2E8F0', lineHeight: 1.3 }}>
            {project.title}
          </h3>

          <p style={{ margin: 0, fontSize: '0.845rem', color: '#475569', lineHeight: 1.65, flex: 1 }}>
            {project.description}
          </p>

          {/* Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {project.topTechnologies.slice(0, 4).map((tech, i) => (
              <span key={i} className="tech-tag">{tech}</span>
            ))}
          </div>

          {/* Actions */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              paddingTop: '12px',
              borderTop: '1px solid rgba(129,140,248,0.08)',
              marginTop: 'auto',
            }}
          >
            <Link to={`/projects/${project.id}`} style={{ textDecoration: 'none' }}>
              <div
                className="btn-solid"
                style={{ padding: '8px 18px', fontSize: '0.8rem', borderRadius: '8px', gap: '6px' }}
              >
                View Project
                <ArrowUpRight size={13} />
              </div>
            </Link>

            {project.links.map((link, i) => (
              <a
                key={i}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ padding: '8px 12px', borderRadius: '8px' }}
                title={link.alt}
              >
                <img
                  src={link.iconSrc}
                  alt={link.alt}
                  style={{ width: '15px', height: '15px', filter: link.alt === 'GitHub' ? 'invert(0.55)' : 'none' }}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0 })
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll ? projects : projects.slice(0, 4)

  return (
    <section id="projects" style={{ padding: '100px 24px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Header */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        style={{ marginBottom: '56px' }}
      >
        <span className="section-label" style={{ display: 'block', marginBottom: '12px' }}>Portfolio</span>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
          <h2
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
              fontWeight: 700,
              margin: 0,
              color: '#E2E8F0',
            }}
          >
            Work I'm proud of
          </h2>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#475569', maxWidth: '360px', lineHeight: 1.6 }}>
            Selected projects — mobile apps, AI tools, and web applications built from scratch.
          </p>
        </div>
      </motion.div>

      {/* Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '20px',
        }}
      >
        <AnimatePresence>
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} delay={index * 0.06} />
          ))}
        </AnimatePresence>
      </div>

      {/* Toggle button */}
      {projects.length > 4 && (
        <motion.div layout style={{ marginTop: '40px', display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={() => setShowAll(!showAll)}
            className="btn-primary"
            style={{ padding: '12px 36px', fontSize: '0.9rem' }}
          >
            {showAll ? 'Show Less' : `View All ${projects.length} Projects`}
          </button>
        </motion.div>
      )}
    </section>
  )
}
