import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { technologies } from '../data/user-data'

const stats = [
  { value: '5+', label: 'Years coding' },
  { value: '10+', label: 'Apps shipped' },
  { value: '3+', label: 'Companies' },
]

export default function ToolBoxSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  // Double the array for seamless loop
  const track = [...technologies, ...technologies]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ marginTop: '80px' }}
    >
      {/* Header */}
      <div style={{ marginBottom: '48px' }}>
        <span className="section-label" style={{ display: 'block', marginBottom: '12px' }}>Skills</span>
        <h2
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
            fontWeight: 700,
            color: '#E2E8F0',
            margin: '0 0 32px',
          }}
        >
          My toolbelt
        </h2>

        {/* Stats row */}
        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.6 }}
            >
              <p style={{ margin: 0, fontSize: '1.8rem', fontWeight: 700, color: '#818CF8', lineHeight: 1 }}>{s.value}</p>
              <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#475569', fontFamily: "'JetBrains Mono', monospace" }}>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Marquee container */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '16px',
          border: '1px solid rgba(129,140,248,0.1)',
          background: 'rgba(13,17,23,0.6)',
          padding: '24px 0',
        }}
      >
        {/* Left fade */}
        <div
          style={{
            position: 'absolute', top: 0, left: 0, bottom: 0, width: '80px', zIndex: 2,
            background: 'linear-gradient(to right, rgba(6,8,15,0.95), transparent)',
            pointerEvents: 'none',
          }}
        />
        {/* Right fade */}
        <div
          style={{
            position: 'absolute', top: 0, right: 0, bottom: 0, width: '80px', zIndex: 2,
            background: 'linear-gradient(to left, rgba(6,8,15,0.95), transparent)',
            pointerEvents: 'none',
          }}
        />

        {/* Row 1 — forward */}
        <div style={{ overflow: 'hidden', marginBottom: '20px' }}>
          <div className="marquee-track">
            {track.map((tech, i) => (
              <TechIcon key={i} tech={tech} />
            ))}
          </div>
        </div>

        {/* Row 2 — reverse */}
        <div style={{ overflow: 'hidden' }}>
          <div className="marquee-track-reverse">
            {[...track].reverse().map((tech, i) => (
              <TechIcon key={i} tech={tech} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function TechIcon({ tech }: { tech: { icon: string; name: string } }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        minWidth: '64px',
        cursor: 'default',
        transition: 'transform 0.2s ease',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(-4px)'
        const img = el.querySelector('img') as HTMLImageElement
        if (img) img.style.filter = 'drop-shadow(0 0 8px rgba(129,140,248,0.8))'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLDivElement
        el.style.transform = 'translateY(0)'
        const img = el.querySelector('img') as HTMLImageElement
        if (img) img.style.filter = 'none'
      }}
    >
      <img
        src={tech.icon}
        alt={tech.name}
        style={{ width: '36px', height: '36px', objectFit: 'contain', transition: 'filter 0.2s ease' }}
      />
      <span
        style={{
          fontSize: '0.65rem',
          fontWeight: 500,
          color: '#475569',
          fontFamily: "'JetBrains Mono', monospace",
          whiteSpace: 'nowrap',
        }}
      >
        {tech.name}
      </span>
    </div>
  )
}
