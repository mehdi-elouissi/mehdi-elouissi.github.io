import { useState } from 'react'
import { usePrefersReducedMotion } from '../lib/motion'
import { motion } from 'framer-motion'

type NodeId = 'web' | 'mobile' | 'gateway' | 'auth' | 'services' | 'data' | 'kafka' | 'ai'

const W = 100
const H = 40

const nodes: { id: NodeId; label: string; x: number; y: number; tools: string; text: string }[] = [
  { id: 'web', label: 'Web', x: 64, y: 190, tools: 'React, TypeScript', text: 'Dashboards, admin panels and chat screens.' },
  { id: 'mobile', label: 'Mobile', x: 64, y: 310, tools: 'Flutter, Dart', text: 'Offline-first apps, two of them on Google Play.' },
  { id: 'gateway', label: 'Gateway', x: 200, y: 190, tools: 'Spring Cloud Gateway', text: 'One entry point that routes requests and checks tokens.' },
  { id: 'auth', label: 'Auth', x: 200, y: 70, tools: 'Keycloak, OAuth2 / OIDC, JWT', text: 'Central sign-in and roles shared by every service.' },
  { id: 'services', label: 'Services', x: 336, y: 190, tools: 'Spring Boot, Express', text: 'The business logic, split into services that each own their data.' },
  { id: 'data', label: 'Data', x: 336, y: 70, tools: 'PostgreSQL, MySQL, MongoDB, Oracle', text: 'One database per service, modelled before it is coded.' },
  { id: 'kafka', label: 'Kafka', x: 336, y: 310, tools: 'Apache Kafka, WebSocket / STOMP', text: 'Services talk through events instead of calling each other.' },
  { id: 'ai', label: 'AI', x: 472, y: 190, tools: 'FastAPI, LLMs, RAG', text: 'Image and video generation, voice, multi-agent chat.' },
]

const edges: { from: NodeId; to: NodeId; d: string; dur: number }[] = [
  { from: 'web', to: 'gateway', d: 'M114 190 H150', dur: 1.1 },
  { from: 'mobile', to: 'gateway', d: 'M114 310 H190 Q200 310 200 300 V210', dur: 1.8 },
  { from: 'gateway', to: 'auth', d: 'M200 170 V90', dur: 1.3 },
  { from: 'gateway', to: 'services', d: 'M250 190 H286', dur: 1.1 },
  { from: 'services', to: 'data', d: 'M336 170 V90', dur: 1.3 },
  { from: 'services', to: 'kafka', d: 'M336 210 V290', dur: 1.3 },
  { from: 'kafka', to: 'ai', d: 'M386 310 H462 Q472 310 472 300 V210', dur: 1.8 },
  { from: 'ai', to: 'services', d: 'M422 190 H386', dur: 1.1 },
]

export default function ArchitectureDiagram() {
  const [active, setActive] = useState<NodeId | null>(null)
  const reduce = usePrefersReducedMotion()
  const current = nodes.find(n => n.id === active)

  const linked = (e: (typeof edges)[number]) => active !== null && (e.from === active || e.to === active)

  return (
    <figure className="arch">
      <svg viewBox="0 30 536 320" role="img" aria-labelledby="arch-title">
        <title id="arch-title">
          How I usually build a product: web and mobile clients go through a gateway with Keycloak auth to
          Spring Boot or NestJS services, which store data per service and publish Kafka events consumed by AI services.
        </title>

        {edges.map((e, i) => (
          <motion.path
            key={e.d}
            d={e.d}
            className={`arch__edge ${linked(e) ? 'arch__edge--on' : ''}`}
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 1.2 + i * 0.08, ease: 'easeOut' }}
          />
        ))}

        {!reduce &&
          edges.map((e, i) => (
            <circle key={`p-${e.d}`} r={linked(e) ? 4 : 3} className="arch__packet" opacity={0}>
              <animateMotion dur={`${e.dur}s`} repeatCount="indefinite" path={e.d} begin={`${2 + i * 0.37}s`} />
              <set attributeName="opacity" to="1" begin={`${2 + i * 0.37}s`} />
            </circle>
          ))}

        {nodes.map((n, i) => (
          <motion.g
            key={n.id}
            className={`arch__node ${active === n.id ? 'arch__node--on' : ''}`}
            tabIndex={0}
            role="button"
            aria-label={`${n.label}: ${n.tools}`}
            aria-pressed={active === n.id}
            onMouseEnter={() => setActive(n.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(n.id)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(a => (a === n.id ? null : n.id))}
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.9 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: `${n.x}px ${n.y}px`, transformBox: 'view-box' }}
          >
            <rect x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx={6} />
            <text x={n.x} y={n.y}>{n.label}</text>
          </motion.g>
        ))}
      </svg>

      <figcaption className="arch__caption" aria-live="polite">
        {current ? (
          <>
            <strong>{current.label}</strong>
            <span>{current.text}</span>
            <span className="arch__tools">{current.tools}</span>
          </>
        ) : (
          <>
            <strong>Stack</strong>
            <span>This is how I usually wire a product. Hover or tap a box to see what I use there.</span>
          </>
        )}
      </figcaption>
    </figure>
  )
}
