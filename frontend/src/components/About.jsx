import SectionHeading from './SectionHeading'
import { useContent } from '../lib/useContent'

// Shown until you fill these in from the admin panel (or if the API is unreachable).
const DEFAULT_LEAD =
  'I build web apps with Django and React, and I’m most comfortable on the backend: databases, APIs and Python scripts that automate repetitive work.'
const DEFAULT_TEXT =
  'My projects include web apps like Bookify, FashionHub and QuickBites, an SMS campaign engine, a lead-scoring tool and a blogging app. I also build Chrome extensions, such as a LinkedIn comment bot, and browser games. Highway Rally and Skyslab are both made for GamePix.'

export default function About() {
  const { site } = useContent()
  return (
    <section id="about">
      <div className="wrap split">
        <SectionHeading>About</SectionHeading>
        <div>
          <p className="big">{site.about_lead || DEFAULT_LEAD}</p>
          <p className="muted">{site.about_text || DEFAULT_TEXT}</p>
        </div>
      </div>
    </section>
  )
}