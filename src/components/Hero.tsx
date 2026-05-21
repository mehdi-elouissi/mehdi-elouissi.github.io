import { motion, type Variants } from 'framer-motion'
import { FileUser, Mail, ArrowDown } from 'lucide-react'

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.25 },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
}

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── Animated background orbs ── */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div
          className="orb"
          style={{
            width: 720,
            height: 720,
            background: 'radial-gradient(circle, rgba(99,102,241,0.22) 0%, transparent 68%)',
            top: '-220px',
            right: '-180px',
            '--orb-duration': '11s',
            '--orb-opacity': '0.22',
          } as React.CSSProperties}
        />
        <div
          className="orb"
          style={{
            width: 520,
            height: 520,
            background: 'radial-gradient(circle, rgba(34,211,238,0.16) 0%, transparent 68%)',
            bottom: '-100px',
            left: '-120px',
            '--orb-duration': '14s',
            '--orb-delay': '2.5s',
            '--orb-opacity': '0.16',
            animationDirection: 'reverse',
          } as React.CSSProperties}
        />
        <div
          className="orb"
          style={{
            width: 340,
            height: 340,
            background: 'radial-gradient(circle, rgba(167,139,250,0.18) 0%, transparent 68%)',
            top: '45%',
            left: '42%',
            '--orb-duration': '17s',
            '--orb-delay': '5s',
            '--orb-opacity': '0.18',
          } as React.CSSProperties}
        />
      </div>

      {/* ── Dot grid ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.035,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.75) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          pointerEvents: 'none',
        }}
      />

      {/* ── Content ── */}
      <div
        style={{
          position: 'relative',
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '120px 24px 80px',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '56px',
          }}
          className="md:flex-row md:items-center"
        >
          {/* Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            style={{ flex: 1, textAlign: 'center' }}
            className="md:text-left"
          >
            {/* Status badge */}
            <motion.div variants={item} style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center' }} className="md:justify-start">
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '5px 14px',
                  borderRadius: '9999px',
                  background: 'rgba(34,197,94,0.08)',
                  border: '1px solid rgba(34,197,94,0.2)',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                  color: '#4ADE80',
                  fontFamily: "'JetBrains Mono', monospace",
                  letterSpacing: '0.05em',
                }}
              >
                <span
                  style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: '#4ADE80',
                    boxShadow: '0 0 8px #4ADE80',
                    animation: 'blink 2s ease-in-out infinite',
                  }}
                />
                Available · Lead Dev @ EVIAS
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={item}
              style={{
                fontSize: 'clamp(2.6rem, 7vw, 5rem)',
                fontWeight: 700,
                lineHeight: 1.06,
                margin: '0 0 12px',
              }}
            >
              <span style={{ color: '#E2E8F0' }}>Hi, I'm </span>
              <span className="text-gradient-warm">Mehdi</span>
              <span style={{ fontSize: '0.7em', marginLeft: '12px' }}>👋</span>
            </motion.h1>

            {/* Role line */}
            <motion.p
              variants={item}
              style={{
                fontSize: '1.15rem',
                fontWeight: 400,
                color: '#94A3B8',
                margin: '0 0 8px',
              }}
            >
              Full Stack · Mobile · AI Developer
            </motion.p>

            {/* Bio */}
            <motion.p
              variants={item}
              style={{
                fontSize: '0.95rem',
                color: '#475569',
                maxWidth: '420px',
                margin: '0 auto 36px',
                lineHeight: 1.7,
              }}
              className="md:mx-0"
            >
              Building deep, performance-first applications from Algeria.
              I turn complex ideas into polished products — mobile, web, and AI.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={item}
              style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}
              className="md:justify-start"
            >
              <a href="/Cv.pdf" target="_blank" rel="noopener noreferrer" className="btn-solid">
                <FileUser size={15} />
                Resume
              </a>
              <a href="#contact" className="btn-primary">
                <Mail size={15} />
                Get in touch
              </a>
              <a
                href="https://github.com/dadixcod"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ padding: '10px 14px' }}
                title="GitHub"
              >
                <img src="/icons/github.svg" alt="GitHub" style={{ width: '18px', height: '18px', filter: 'invert(0.6)' }} />
              </a>
              <a
                href="https://linkedin.com/in/dadixcod"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
                style={{ padding: '10px 14px' }}
                title="LinkedIn"
              >
                <img src="/icons/linkedin.svg" alt="LinkedIn" style={{ width: '18px', height: '18px' }} />
              </a>
            </motion.div>
          </motion.div>

          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ flexShrink: 0 }}
          >
            <div style={{ position: 'relative' }}>
              {/* Glow blur */}
              <div
                className="shimmer-bg"
                style={{
                  position: 'absolute',
                  inset: '-4px',
                  borderRadius: '20px',
                  zIndex: 0,
                  filter: 'blur(12px)',
                  opacity: 0.55,
                }}
              />
              {/* Gradient border */}
              <div
                className="shimmer-bg"
                style={{
                  position: 'absolute',
                  inset: '-2px',
                  borderRadius: '20px',
                  zIndex: 1,
                }}
              />
              {/* Image */}
              <div
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: '240px',
                  height: '280px',
                  borderRadius: '18px',
                  overflow: 'hidden',
                }}
                className="md:w-72 md:h-80"
              >
                <img
                  src="/images/profile-pic.jpg"
                  alt="Mehdi Elouissi"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Floating stat cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                style={{
                  position: 'absolute',
                  bottom: '-16px',
                  left: '-24px',
                  zIndex: 10,
                  background: 'rgba(13,17,23,0.95)',
                  border: '1px solid rgba(129,140,248,0.2)',
                  borderRadius: '12px',
                  padding: '10px 16px',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: 700, color: '#818CF8', lineHeight: 1 }}>5+</p>
                <p style={{ margin: '2px 0 0', fontSize: '0.65rem', color: '#64748B', fontFamily: "'JetBrains Mono', monospace" }}>Projects Built</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '-24px',
                  zIndex: 10,
                  background: 'rgba(13,17,23,0.95)',
                  border: '1px solid rgba(34,211,238,0.2)',
                  borderRadius: '12px',
                  padding: '10px 16px',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <p style={{ margin: 0, fontSize: '1.3rem', fontWeight: 700, color: '#22D3EE', lineHeight: 1 }}>2+</p>
                <p style={{ margin: '2px 0 0', fontSize: '0.65rem', color: '#64748B', fontFamily: "'JetBrains Mono', monospace" }}>Years Coding</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            marginTop: '64px',
            color: '#334155',
          }}
        >
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '0.65rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
            }}
          >
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          >
            <ArrowDown size={13} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
