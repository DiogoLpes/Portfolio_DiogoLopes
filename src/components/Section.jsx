import Reveal from './Reveal.jsx'

/** Shared layout for every content section: eyebrow, title, optional intro. */
export default function Section({ id, number, label, title, intro, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal as="header" className="section-head">
          <p className="eyebrow">
            <span>{number}</span> / {label}
          </p>
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
