import { useEffect, useState } from 'react'

const query = '(prefers-reduced-motion: reduce)'

/** Read synchronously on first render so nothing starts hidden waiting for an animation that won't run. */
export function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setReduce(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return reduce
}
