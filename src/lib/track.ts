type GoatCounter = { count?: (vars: { path: string; title?: string; event?: boolean }) => void }

export function track(name: string) {
  const gc = (window as unknown as { goatcounter?: GoatCounter }).goatcounter
  gc?.count?.({ path: name, title: name, event: true })
}
