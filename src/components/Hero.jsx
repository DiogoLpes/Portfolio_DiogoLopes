import { Fragment } from 'react'
import { heroCard, profile } from '../data/profile.js'
import { ArrowDownIcon, GitHubIcon, LinkedInIcon } from './icons.jsx'

const str = (value) => <span className="tok-str">{`"${value}"`}</span>

function list(items) {
  return (
    <>
      <span className="tok-punc">[</span>
      {items.map((item, index) => (
        <Fragment key={item}>
          {index > 0 && <span className="tok-punc">, </span>}
          {str(item)}
        </Fragment>
      ))}
      <span className="tok-punc">]</span>
      <span className="tok-punc">,</span>
    </>
  )
}

function Property({ name, children }) {
  return (
    <span className="code-line" style={{ '--indent': 1 }}>
      <span className="tok-key">{name}</span>
      <span className="tok-punc">: </span>
      {children}
    </span>
  )
}

function CodeCard() {
  return (
    <div className="code-card" aria-hidden="true">
      <div className="code-card-bar">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
        <span className="code-card-file">profile.js</span>
      </div>
      <pre className="code-card-body">
        <code>
          <span className="code-line">
            <span className="tok-kw">const</span> <span className="tok-var">diogo</span>{' '}
            <span className="tok-punc">= {'{'}</span>
          </span>
          <Property name="role">
            {str(profile.role)}
            <span className="tok-punc">,</span>
          </Property>
          <Property name="focus">{list(heroCard.focus)}</Property>
          <Property name="stack">{list(heroCard.stack)}</Property>
          <Property name="education">
            {str('ETIC Algarve')}
            <span className="tok-punc">,</span>
          </Property>
          <Property name="openTo">{list(heroCard.openTo)}</Property>
          <span className="code-line">
            <span className="tok-punc">{'};'}</span>
            <span className="caret" />
          </span>
        </code>
      </pre>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status rise" style={{ '--i': 0 }}>
            <span className="status-dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <p className="kicker rise" style={{ '--i': 1 }}>
            Hi, I’m
          </p>
          <h1 id="hero-title" className="rise" style={{ '--i': 2 }}>
            <span className="h1-name">{profile.name}</span>
            <span className="h1-role">{profile.role}</span>
          </h1>

          <p className="lead rise" style={{ '--i': 3 }}>
            {profile.headline}
          </p>
          <p className="intro rise" style={{ '--i': 4 }}>
            {profile.intro}
          </p>

          <div className="hero-actions rise" style={{ '--i': 5 }}>
            <a className="btn btn-primary" href="#projects">
              View projects
              <ArrowDownIcon />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
            <ul className="social-links" aria-label="Social profiles">
              {profile.github && (
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
                    <GitHubIcon />
                  </a>
                </li>
              )}
              {profile.linkedin && (
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
                    <LinkedInIcon />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="hero-visual rise" style={{ '--i': 3 }}>
          <img
            className="hero-photo"
            src={`${import.meta.env.BASE_URL}diogo.jpg`}
            alt="Portrait of Diogo Lopes"
            width="640"
            height="854"
          />
          <CodeCard />
        </div>
      </div>
    </section>
  )
}
