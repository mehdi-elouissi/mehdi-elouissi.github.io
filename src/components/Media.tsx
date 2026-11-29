import type { ReactNode } from 'react'
import type { Project } from '../data/user-data'

export function BrowserFrame({ url, children }: { url?: string; children: ReactNode }) {
  return (
    <div className="browser">
      <div className="browser__bar" aria-hidden="true">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        {url && <span className="browser__url">{url}</span>}
      </div>
      <div className="browser__view">{children}</div>
    </div>
  )
}

/** Stand-in artwork for projects that have no screenshots yet. */
export function Poster({ project }: { project: Project }) {
  return (
    <div className="poster-host" style={{ width: '100%', height: '100%' }}>
      <div className="poster" role="img" aria-label={`${project.title}, no screenshots yet`}>
        <span className="poster__title">{project.title}</span>
        <span className="poster__stack">{project.topTechnologies.slice(0, 4).join(', ')}</span>
      </div>
    </div>
  )
}
