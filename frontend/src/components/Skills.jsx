import SectionHeading from './SectionHeading'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap split">
        <SectionHeading>Skills</SectionHeading>
        <dl className="rows skills">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <dt>{category}</dt>
              <dd>
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}