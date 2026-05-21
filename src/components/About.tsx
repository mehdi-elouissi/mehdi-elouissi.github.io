import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { experiences, education } from '../data/user-data'
import ToolBoxSection from './Toolbox'

const sectionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(6px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

function TimelineCard({
  item,
  index,
  accentColor = '#818CF8',
}: {
  item: { date: string; company: string; companyIcon: string; role: string; details: string[] }
  index: number
  accentColor?: string
}) {
  return (
    <motion.div variants={cardVariants} style={{ display: 'flex', gap: '20px', paddingBottom: '32px' }}>
      {/* Left: dot + line */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: `rgba(${accentColor === '#22D3EE' ? '34,211,238' : '99,102,241'}, 0.1)`,
            border: `1px solid ${accentColor}30`,
            flexShrink: 0,
            zIndex: 1,
          }}
        >
          <img
            src={item.companyIcon}
            alt={item.company}
            style={{
              width: '20px',
              height: '20px',
              objectFit: 'contain',
              filter: 'invert(0.5) brightness(1.5)',
            }}
            onError={e => {
              const t = e.currentTarget
              t.style.display = 'none'
              const parent = t.parentElement
              if (parent) {
                parent.style.fontSize = '1rem'
                parent.style.fontWeight = '700'
                parent.style.color = accentColor
                parent.textContent = item.company[0]
              }
            }}
          />
        </div>
        {index < 1 && (
          <div
            style={{
              width: '1px',
              flex: 1,
              marginTop: '8px',
              background: 'linear-gradient(to bottom, rgba(99,102,241,0.3), transparent)',
              minHeight: '40px',
            }}
          />
        )}
      </div>

      {/* Right: card content */}
      <div
        className="glass-card"
        style={{
          flex: 1,
          borderRadius: '14px',
          padding: '20px 24px',
          marginBottom: '4px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap', marginBottom: '6px' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#E2E8F0' }}>{item.company}</h3>
            <p style={{ margin: '3px 0 0', fontSize: '0.825rem', fontWeight: 500, color: accentColor }}>{item.role}</p>
          </div>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.68rem',
              color: '#475569',
              background: 'rgba(71,85,105,0.15)',
              border: '1px solid rgba(71,85,105,0.25)',
              borderRadius: '6px',
              padding: '3px 10px',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {item.date}
          </span>
        </div>

        <ul style={{ margin: '12px 0 0', padding: '0 0 0 16px', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '7px' }}>
          {item.details.map((d, i) => (
            <li key={i} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.85rem', color: '#64748B', lineHeight: 1.55 }}>
              <span style={{ color: accentColor, marginTop: '4px', flexShrink: 0, fontSize: '0.5rem' }}>◆</span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function About() {
  const [panelSelected, setSelectedPanel] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" style={{ padding: '100px 24px', maxWidth: '1100px', margin: '0 auto' }}>
      <motion.div
        ref={ref}
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {/* Section label */}
        <motion.div variants={cardVariants} style={{ marginBottom: '12px' }}>
          <span className="section-label">Background</span>
        </motion.div>

        {/* Section title */}
        <motion.h2
          variants={cardVariants}
          style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, margin: '0 0 40px', color: '#E2E8F0' }}
        >
          Where I've been
        </motion.h2>

        {/* Tab switcher */}
        <motion.div
          variants={cardVariants}
          style={{
            display: 'inline-flex',
            background: 'rgba(13,17,23,0.8)',
            border: '1px solid rgba(129,140,248,0.15)',
            borderRadius: '12px',
            padding: '4px',
            marginBottom: '40px',
            gap: '4px',
          }}
        >
          {['Work', 'Education'].map((label, i) => (
            <button
              key={label}
              onClick={() => setSelectedPanel(i)}
              style={{
                padding: '8px 24px',
                borderRadius: '9px',
                fontSize: '0.875rem',
                fontWeight: 600,
                cursor: 'pointer',
                border: 'none',
                transition: 'all 0.25s ease',
                background: panelSelected === i
                  ? 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(34,211,238,0.12))'
                  : 'transparent',
                color: panelSelected === i ? '#818CF8' : '#475569',
                boxShadow: panelSelected === i ? 'inset 0 1px 0 rgba(255,255,255,0.06)' : 'none',
              }}
            >
              {label}
            </button>
          ))}
        </motion.div>

        {/* Timeline */}
        <motion.div
          key={panelSelected}
          variants={sectionVariants}
          initial="hidden"
          animate="visible"
        >
          {panelSelected === 0
            ? experiences.map((exp, i) => (
                <TimelineCard
                  key={i}
                  item={exp}
                  index={i}
                  accentColor={i === 0 ? '#22D3EE' : '#818CF8'}
                />
              ))
            : education.map((edu, i) => (
                <TimelineCard
                  key={i}
                  item={edu}
                  index={i}
                  accentColor={i === 0 ? '#818CF8' : '#C4B5FD'}
                />
              ))}
        </motion.div>
      </motion.div>

      <ToolBoxSection />
    </section>
  )
}
