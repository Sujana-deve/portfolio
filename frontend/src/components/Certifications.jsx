import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { certifications } from '../data/content'
import { EASE } from '../lib/motion'

export default function Certifications() {
  const [index, setIndex] = useState(0)
  const cert = certifications[index]

  return (
    <section id="certifications">
      <div className="wrap">
        <SectionHeading>Certifications</SectionHeading>
        <div className="certs">
          <ul className="cert-list">
            {certifications.map((c, i) => (
              <li key={c.title}>
                <button
                  type="button"
                  className={i === index ? 'on' : ''}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                >
                  <span>{c.title}</span>
                  <small>{c.issuer}, {c.date}</small>
                </button>
              </li>
            ))}
          </ul>

          <div>
            <div className="cert-frame">
              <AnimatePresence mode="wait">
                <motion.img
                  key={cert.image}
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  loading="lazy"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                />
              </AnimatePresence>
            </div>
            <p className="cert-blurb">{cert.blurb}</p>
            <div className="cert-links">
              <a className="link" href={cert.image} target="_blank" rel="noreferrer">View certificate</a>
              {cert.verifyUrl && (
                <a className="link" href={cert.verifyUrl} target="_blank" rel="noreferrer">Verify online</a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}