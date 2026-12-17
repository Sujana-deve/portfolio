import { useState } from 'react'
import { motion, useScroll } from 'framer-motion'

const links = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <a href="#" className="brand">Sujana Sharma</a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <div id="nav-links" className={`nav-links${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          {links.map((l) => (
            <a key={l.name} href={l.href}>{l.name}</a>
          ))}
          <a href="#contact" className="pill">Let’s talk</a>
        </div>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </nav>
  )
}