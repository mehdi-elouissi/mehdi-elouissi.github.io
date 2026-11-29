// HashRouter owns the URL hash, so in-page links scroll by element id instead of using #anchors.
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const top = el.getBoundingClientRect().top + window.scrollY - (id === 'top' ? 0 : 64)
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
}
