import { useState } from 'react'
import SectionHeading from './SectionHeading'
import { profile } from '../data/content'

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
const emptyForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      const response = await fetch(`${API}/api/contact/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await response.json()

      if (response.ok) {
        setStatus({ type: 'success', message: data.detail || 'Message sent successfully!' })
        setFormData(emptyForm)
      } else {
        // Field errors come from the Django serializer.
        const first = data.message?.[0] || data.name?.[0] || data.email?.[0]
        setStatus({ type: 'error', message: first || 'Failed to send message. Please try again later.' })
      }
    } catch (error) {
      console.error('Submission error:', error)
      setStatus({ type: 'error', message: 'Network error. Please try again later.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact">
      <div className="wrap split">
        <div>
          <SectionHeading>Let’s connect</SectionHeading>
          <p className="muted" style={{ marginTop: 24, maxWidth: '40ch' }}>
            Drop a line if you want to talk about a project build, ask about one of my repositories, or just get in touch.
          </p>
          <ul className="contact-links">
            <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><span>LinkedIn</span><a href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin.replace('https://www.', '').replace(/\/$/, '')}</a></li>
            <li><span>GitHub</span><a href={profile.github} target="_blank" rel="noreferrer">{profile.github.replace('https://', '')}</a></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="field">
            <label htmlFor="name">Your name</label>
            <input id="name" type="text" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="email">Your email</label>
            <input id="email" type="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? 'Sending…' : 'Send message'}
          </button>

          {status.message && (
            <p role="status" className={`status ${status.type}`}>{status.message}</p>
          )}
        </form>
      </div>
    </section>
  )
}