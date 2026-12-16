import { useEffect, useRef, useState } from 'react'

// Photos live in the /public folder. If you rename them or use .png, change the paths here.
const PHOTOS = {
  original: '/me-original.jpg',
  punk: '/me-punk.jpg',
}
const AUTO_MS = 4000 // switches by itself every 4 seconds while the mouse is NOT on it

export default function PhotoSwitcher() {
  const [punk, setPunk] = useState(true) // starts on the punk collage
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(true)
  const [punkMissing, setPunkMissing] = useState(false)
  const [origMissing, setOrigMissing] = useState(false)
  const ref = useRef(null)
  const lastPointer = useRef('mouse')

  const flip = () => setPunk((p) => !p)

  // Auto switch: only when the mouse is away and the photo is on screen.
  // Restarts after every change, so a hover or tap never causes a double switch.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (hovered || !visible || reduce) return
    const id = setTimeout(flip, AUTO_MS)
    return () => clearTimeout(id)
  }, [punk, hovered, visible])

  // Stop the timer while the photo is scrolled out of view.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  // Mouse: every time the pointer enters the photo, it switches to the other one.
  const onPointerEnter = (e) => {
    lastPointer.current = e.pointerType
    if (e.pointerType === 'mouse') { setHovered(true); flip() }
  }
  const onPointerLeave = (e) => { if (e.pointerType === 'mouse') setHovered(false) }
  const onPointerDown = (e) => { lastPointer.current = e.pointerType }
  // Touch screens have no hover, so a tap switches. Keyboard (Enter/Space) works too.
  const onClick = (e) => {
    if (lastPointer.current !== 'mouse' || e.detail === 0) flip()
  }

  // If the punk file isn't found, the original gets a CSS punk look instead.
  const punkSrc = punkMissing ? PHOTOS.original : PHOTOS.punk

  return (
    <button
      ref={ref}
      type="button"
      className={`ps${punk ? ' is-punk' : ''}`}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onPointerDown={onPointerDown}
      onClick={onClick}
      aria-label={punk ? 'Showing the punk collage photo. Switch to the original photo' : 'Showing the original photo. Switch to the punk collage photo'}
    >
      <span className="ps-layer ps-orig">
        {!origMissing && (
          <img src={PHOTOS.original} alt="Sujana Sharma" onError={() => setOrigMissing(true)} />
        )}
      </span>
      <span className={`ps-layer ps-punk${punkMissing ? ' fx' : ''}`} aria-hidden="true">
        <img src={punkSrc} alt="" onError={() => setPunkMissing(true)} />
      </span>
      <span className="ps-dots" aria-hidden="true">
        <i className={punk ? 'on' : ''} />
        <i className={punk ? '' : 'on'} />
      </span>
    </button>
  )
}