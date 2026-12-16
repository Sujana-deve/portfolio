// Fades and lifts things into view as you scroll. Called once from App.jsx.
const TARGETS = [
  'section:not(.hx):not(#home) h2',
  'section:not(.hx):not(#home) .big',
  'section:not(.hx):not(#home) .muted',
  'section:not(.hx):not(#home) .pull',
  'section:not(.hx):not(#home) dl > div',
  'section:not(.hx):not(#home) li',
  '#certifications img',
  '.pj-card',
]

export function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  // Skip anything Framer Motion already animates (it sets inline opacity/transform),
  // so the two systems never fight over the same element.
  const animatedByMotion = (el) => !!el.closest('[style*="opacity"], [style*="transform"]')

  const els = [...new Set(TARGETS.flatMap((q) => [...document.querySelectorAll(q)]))].filter(
    (el) => !animatedByMotion(el),
  )

  const seen = new Map() // parent -> siblings staggered so far
  els.forEach((el) => {
    const n = seen.get(el.parentElement) || 0
    seen.set(el.parentElement, n + 1)
    el.style.setProperty('--d', `${Math.min(n, 6) * 90}ms`)
    el.setAttribute('data-reveal', '')
  })

  const timers = []
  const clear = (el) => {
    el.removeAttribute('data-reveal')
    el.removeAttribute('data-in')
    el.style.removeProperty('--d')
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        const el = e.target
        el.setAttribute('data-in', '')
        io.unobserve(el)
        // once visible, hand the element back to its normal styles (hover effects etc.)
        timers.push(setTimeout(() => clear(el), 1600))
      })
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  )
  els.forEach((el) => io.observe(el))

  return () => {
    io.disconnect()
    timers.forEach(clearTimeout)
    els.forEach(clear) // leave nothing hidden if React re-runs the effect
  }
}