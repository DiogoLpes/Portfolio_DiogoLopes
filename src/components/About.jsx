import { about } from '../data/profile.js'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function About() {
  return (
    <Section id="about" number="01" label="About" title="A frontend mindset with full-stack foundations.">
      <div className="about-grid">
        <Reveal className="about-copy">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <h3 className="list-title">What I do</h3>
          <ul className="check-list">
            {about.doing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3 className="list-title">What I’m looking for</h3>
          <ul className="check-list">
            {about.goals.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>

        <div className="fact-stack">
          {about.facts.map((fact, index) => (
            <Reveal key={fact.label} delay={index * 90} className="card fact">
              <p className="fact-label">{fact.label}</p>
              <p className="fact-value">{fact.value}</p>
              <p className="fact-detail">{fact.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
