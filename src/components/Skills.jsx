import { skills } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function Skills() {
  return (
    <Section
      id="skills"
      number="02"
      label="Skills"
      title="The tools I work with."
      intro="From the interface to the database and the deployment pipeline."
    >
      <div className="skills-grid">
        {skills.map((group, index) => (
          <Reveal key={group.title} delay={index * 90} className="card skill-card">
            <h3>{group.title}</h3>
            <ul className="chips">
              {group.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
