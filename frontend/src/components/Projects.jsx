import './projects.css'
import { useContent } from '../lib/useContent'

/*
  EDIT THIS LIST. Each card gets a mock screen drawn in code ("art").
  When you have a real screenshot, put it in /public/projects/ and set
  image: '/projects/bookify.png'. It replaces the drawing.
  Fill in live / code with real URLs; empty ones are hidden.
  Check each description and stack line. I wrote them from the project names.
  visual = the 3D picture for the card. image = a real screenshot; when set, it shows in a
  browser frame instead. With neither, the card shows a typographic cover.
*/
const FALLBACK = [
  { name: 'Bookify', kind: 'Web app', blurb: 'Browse books and keep a reading list.', stack: ['React', 'Django'], theme: 'mocha', live: '', code: '', image: '', visual: '/projects/bookify.jpg' },
  { name: 'FashionHub', kind: 'Web app', blurb: 'Online clothing store with a catalog and cart.', stack: ['React', 'Django'], theme: 'rose', live: '', code: '', image: '', visual: '/projects/fashionhub.jpg' },
  { name: 'QuickBites', kind: 'Web app', blurb: 'Food ordering app with a menu, cart and checkout.', stack: ['React', 'Django'], theme: 'sky', live: '', code: '', image: '', visual: '/projects/quickbites.jpg' },
  { name: 'Lead Scoring Tool', kind: 'Automation', blurb: 'Scores incoming leads so the best ones get a reply first.', stack: ['Python'], theme: 'lav', live: '', code: '', image: '', visual: '/projects/lead-scoring.jpg' },
  { name: 'SMS Campaign Engine', kind: 'Automation', blurb: 'Send SMS campaigns to contact lists and track the results.', stack: ['Python', 'Django'], theme: 'sky', live: '', code: '', image: '', visual: '/projects/sms-engine.jpg' },
  { name: 'Blogging App', kind: 'Web app', blurb: 'Write, publish and read posts.', stack: ['React', 'Django'], theme: 'mocha', live: '', code: '', image: '', visual: '/projects/blog.jpg' },
  { name: 'LinkedIn Comment Bot', kind: 'Chrome extension', blurb: 'Helps draft comments on LinkedIn posts, right in the feed.', stack: ['JavaScript'], theme: 'rose', live: '', code: '', image: '', visual: '/projects/linkedin-bot.jpg' },
  { name: 'Highway Rally', kind: 'Game for GamePix', blurb: 'Browser racing game. Dodge traffic and keep your speed up.', stack: ['JavaScript', 'HTML5'], theme: 'night', live: '', code: '', image: '', visual: '/projects/highway-rally.jpg' },
  { name: 'Skyslab', kind: 'Game for GamePix', blurb: 'Stack skyscrapers at night. Build higher as the wind picks up.', stack: ['JavaScript', 'HTML5'], theme: 'night', live: '', code: '', image: '', visual: '/projects/skyslab.jpg' },
]

const THEMES = {
  mocha: { bg: '#6F4E37', a: '#E8B27D', b: '#3E2A1D', tx: '#E6E0F0' },
  lav: { bg: '#E6E0F0', a: '#B79CE8', b: '#F7F5FA', tx: '#4a3626' },
  night: { bg: '#1D1A2E', a: '#6B4FA3', b: '#0d0b18', tx: '#E5E4E2' },
  rose: { bg: '#E9C3C9', a: '#F6DDE0', b: '#B5485F', tx: '#4d1d2b' },
  sky: { bg: '#B9D3DC', a: '#E3EFF2', b: '#2C4A57', tx: '#1f3a46' },
}

// An API project (from the Django admin) -> the shape the cards use
const toCard = (p) => ({
  name: p.name,
  kind: p.kind,
  blurb: p.blurb,
  stack: (p.stack || '').split(',').map((x) => x.trim()).filter(Boolean),
  theme: p.theme,
  live: p.live_url,
  code: p.code_url,
  image: p.screenshot,
  visual: p.visual,
})

function Art({ project }) {
  const t = THEMES[project.theme] || THEMES.mocha
  const style = { '--bg': t.bg, '--a': t.a, '--b': t.b, '--tx': t.tx }
  const hasRender = project.visual && !project.image
  return (
    <div className={`pj-art${hasRender ? ' has-render' : ''}`} style={style}>
      <span className="pj-kind">{project.kind}</span>
      {project.image ? (
        <div className="pj-shot">
          <div className="pj-bar"><i /><i /><i /></div>
          <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" />
        </div>
      ) : project.visual ? (
        <img className="pj-render" src={project.visual} alt={`${project.name} preview`} loading="lazy" />
      ) : (
        <span className="pj-cover" aria-hidden="true">{project.name}</span>
      )}
    </div>
  )
}

export default function Projects() {
  const { projects } = useContent()
  const list = projects.length ? projects.map(toCard) : FALLBACK
  return (
    <section className="pj" id="projects">
      <div className="pj-wrap">
        <h2 className="pj-title">Projects</h2>
        <p className="pj-lead">Web apps, automation tools, a Chrome extension and two browser games.</p>
        <ul className="pj-grid">
          {list.map((p) => (
            <li key={p.name} className="pj-card">
              <Art project={p} />
              <div className="pj-body">
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <p className="pj-stack">{p.stack.join(', ')}</p>
                {(p.live || p.code) && (
                  <div className="pj-links">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
                    {p.code && <a href={p.code} target="_blank" rel="noreferrer">Source code</a>}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}