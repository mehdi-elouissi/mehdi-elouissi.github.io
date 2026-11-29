import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data/user-data'

const links = [
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'GitHub', href: profile.links.github },
  { label: 'WhatsApp', href: profile.links.whatsapp },
  { label: 'Résumé (PDF)', href: profile.resume },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="contact__title">Let’s talk</h2>
        <p className="contact__lede">
          Hiring for a backend or full-stack role, or building something that needs a solid API? Email is the
          fastest way to reach me.
        </p>

        <div className="contact__mail">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button className="copy-btn" onClick={copy} data-copied={copied}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
          </button>
        </div>

        <ul className="contact__links">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <footer className="footer">
          <p>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</p>
          <p>{profile.location}</p>
        </footer>
      </div>
    </section>
  )
}
