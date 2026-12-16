import './marquee.css'

const WORDS = ['Django', 'React', 'Python', 'Automation', 'Chrome extensions', 'Browser games', 'APIs']

// A slow scrolling strip of what you work with. Put <Marquee /> between Hero and About.
export default function Marquee() {
  return (
    <div className="mq" aria-hidden="true">
      <div className="mq-track">
        {[0, 1].map((k) => (
          <ul className="mq-row" key={k}>
            {WORDS.map((w) => <li key={w}>{w}</li>)}
          </ul>
        ))}
      </div>
    </div>
  )
}