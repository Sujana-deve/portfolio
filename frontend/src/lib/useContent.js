import { useEffect, useState } from 'react'

// Loads the texts and images you edit in the Django admin.
// If the API is down or empty, every component falls back to its built-in content, so the site never breaks.
const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const EMPTY = { site: {}, projects: [], certifications: [] }
const abs = (u) => (!u ? '' : u.startsWith('http') ? u : API + u)

let cache = null
function load() {
  if (!cache) {
    cache = fetch(`${API}/api/content/`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then((d) => ({
        site: { ...d.site, photo_punk: abs(d.site?.photo_punk), photo_original: abs(d.site?.photo_original) },
        projects: (d.projects || []).map((p) => ({ ...p, visual: abs(p.visual), screenshot: abs(p.screenshot) })),
        certifications: (d.certifications || []).map((c) => ({ ...c, image: abs(c.image) })),
      }))
      .catch(() => EMPTY)
  }
  return cache
}

export function useContent() {
  const [data, setData] = useState(EMPTY)
  useEffect(() => {
    let alive = true
    load().then((d) => alive && setData(d))
    return () => { alive = false }
  }, [])
  return data
}