import { motion, type Variants } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail } from 'lucide-react'

const contactLinks = [
  {
    icon: '/icons/whatsapp.svg',
    label: 'WhatsApp',
    sub: '+213 664 817 414',
    href: 'https://wa.me/213664817414?text=Hi%20Mehdi,%20I%20saw%20your%20portfolio!',
    accent: '#25D366',
    accentRgb: '37,211,102',
  },
  {
    icon: '/icons/linkedin-black.svg',
    label: 'LinkedIn',
    sub: 'dadixcod',
    href: 'https://www.linkedin.com/in/dadixcod/',
    accent: '#0A66C2',
    accentRgb: '10,102,194',
    invertIcon: false,
  },
  {
    icon: '/icons/email.png',
    label: 'Email',
    sub: 'elmehdimokhtarelouissi@gmail.com',
    href: 'mailto:elmehdimokhtarelouissi@gmail.com',
    accent: '#818CF8',
    accentRgb: '99,102,241',
  },
]

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '100px 24px 80px',
        borderTop: '1px solid rgba(129,140,248,0.08)',
      }}
    >
      {/* Background orb */}
      <div
        style={{
          position: 'absolute',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          bottom: '-200px',
          left: '50%',
          transform: 'translateX(-50%)',
          pointerEvents: 'none',
          filter: 'blur(40px)',
        }}
      />

      <div style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
        <motion.div
          ref={ref}
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Label */}
          <motion.span variants={item} className="section-label" style={{ display: 'block', marginBottom: '12px' }}>
            Contact
          </motion.span>

          {/* Heading */}
          <motion.h2
            variants={item}
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 700,
              margin: '0 0 16px',
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: '#E2E8F0' }}>Let's build something</span>
            <br />
            <span className="text-gradient-warm">remarkable.</span>
          </motion.h2>

          <motion.p
            variants={item}
            style={{ fontSize: '1rem', color: '#475569', maxWidth: '460px', lineHeight: 1.7, marginBottom: '56px' }}
          >
            Have a project in mind, a role to fill, or just want to say hello?
            I'm always open to interesting conversations.
          </motion.p>

          {/* Contact cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: '16px',
              maxWidth: '900px',
            }}
          >
            {contactLinks.map((link, i) => (
              <motion.a
                key={i}
                variants={item}
                href={link.href}
                target={link.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  padding: '20px',
                  borderRadius: '16px',
                  background: 'rgba(13,17,23,0.85)',
                  border: `1px solid rgba(${link.accentRgb},0.12)`,
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                }}
                whileHover={{ scale: 1.02, y: -2 }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = `rgba(${link.accentRgb},0.4)`
                  el.style.boxShadow = `0 0 35px rgba(${link.accentRgb},0.12)`
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLAnchorElement
                  el.style.borderColor = `rgba(${link.accentRgb},0.12)`
                  el.style.boxShadow = 'none'
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: `rgba(${link.accentRgb},0.1)`,
                    border: `1px solid rgba(${link.accentRgb},0.2)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <img
                    src={link.icon}
                    alt={link.label}
                    style={{ width: '22px', height: '22px', objectFit: 'contain' }}
                  />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ margin: 0, fontWeight: 600, fontSize: '0.925rem', color: '#E2E8F0' }}>{link.label}</p>
                  <p
                    style={{
                      margin: '3px 0 0',
                      fontSize: '0.75rem',
                      color: '#475569',
                      fontFamily: "'JetBrains Mono', monospace",
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {link.sub}
                  </p>
                </div>
                <div style={{ marginLeft: 'auto', flexShrink: 0 }}>
                  <Mail size={14} style={{ color: `rgba(${link.accentRgb},0.5)` }} />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Footer note */}
          <motion.p
            variants={item}
            style={{
              marginTop: '64px',
              fontSize: '0.8rem',
              color: '#1E293B',
              fontFamily: "'JetBrains Mono', monospace",
              textAlign: 'center',
            }}
          >
            Designed & built by Mehdi Elouissi · {new Date().getFullYear()}
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
