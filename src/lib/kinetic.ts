import { useEffect, useLayoutEffect, type RefObject } from 'react'

// Shared by the hero name and the mobile menu: letters rest wide and light, and fold into
// heavy condensed shapes on load and near the pointer.
export const REST = { wdth: 150, wght: 220 }
export const PULL = { wdth: 50, wght: 900 }

/**
 * Sizes text so it spans its container at rest. With `perLine`, every `[data-fit-line]` child
 * gets its own size (poster style); otherwise the container gets one size set by the longest line.
 */
export function useFitText(
  containerRef: RefObject<HTMLElement | null>,
  measureRef: RefObject<HTMLElement | null>,
  lines: string[],
  perLine = false,
) {
  useLayoutEffect(() => {
    const el = containerRef.current
    const measure = measureRef.current
    if (!el || !measure) return
    const fit = () => {
      const width = el.clientWidth
      // Letters render as separate inline-blocks (no kerning between them), so measure them the same way.
      const widths = lines.map(line => {
        measure.replaceChildren(
          ...[...line].map(ch => {
            const span = document.createElement('span')
            span.style.display = 'inline-block'
            span.textContent = ch
            return span
          }),
        )
        return measure.getBoundingClientRect().width
      })
      measure.textContent = ''
      if (perLine) {
        const targets = el.querySelectorAll<HTMLElement>('[data-fit-line]')
        targets.forEach((t, i) => {
          if (widths[i] > 0) t.style.fontSize = `${(99 * width) / widths[i]}px`
        })
      } else {
        const widest = Math.max(...widths)
        if (widest > 0) el.style.fontSize = `${(99 * width) / widest}px`
      }
    }
    fit()
    // Refit once the display face arrives; until then the fallback font has different proportions.
    document.fonts?.load(`${REST.wght} 100px Anybody`).then(fit, () => {})
    document.fonts?.addEventListener('loadingdone', fit)
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener('loadingdone', fit)
    }
  }, [containerRef, measureRef, lines, perLine])
}

/** Folds the letters inside `rootRef` toward the pointer while `enabled`, listening on `surface`. */
export function useKineticPointer(
  rootRef: RefObject<HTMLElement | null>,
  enabled: boolean,
  { radius = 240, surface }: { radius?: number; surface?: () => HTMLElement | null } = {},
) {
  useEffect(() => {
    const el = rootRef.current
    if (!el || !enabled) return
    const letters = Array.from(el.querySelectorAll<HTMLSpanElement>('.kinetic__letter'))
    const area = surface?.() ?? el
    let frame = 0
    let px = -1e4
    let py = -1e4

    const paint = () => {
      frame = 0
      for (const l of letters) {
        const r = l.getBoundingClientRect()
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2))
        const t = Math.max(0, 1 - d / radius) ** 1.6
        const wdth = REST.wdth + (PULL.wdth - REST.wdth) * t
        const wght = REST.wght + (PULL.wght - REST.wght) * t
        l.style.fontVariationSettings = `'wdth' ${wdth.toFixed(1)}, 'wght' ${wght.toFixed(0)}`
      }
    }
    const onMove = (e: PointerEvent) => {
      px = e.clientX
      py = e.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const onLeave = (e: PointerEvent) => {
      // A finger lifting ends the gesture; a mouse leaving the area does too.
      if (e.type === 'pointerup' && e.pointerType === 'mouse') return
      px = py = -1e4
      if (!frame) frame = requestAnimationFrame(paint)
    }
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerdown', onMove)
    area.addEventListener('pointerleave', onLeave)
    area.addEventListener('pointerup', onLeave)
    area.addEventListener('pointercancel', onLeave)
    return () => {
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerdown', onMove)
      area.removeEventListener('pointerleave', onLeave)
      area.removeEventListener('pointerup', onLeave)
      area.removeEventListener('pointercancel', onLeave)
      cancelAnimationFrame(frame)
      // Hand control back to the stylesheet so fold/unfold classes apply again.
      letters.forEach(l => (l.style.fontVariationSettings = ''))
    }
  }, [rootRef, enabled, radius, surface])
}
