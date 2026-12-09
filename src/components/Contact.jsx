import { useEffect, useRef, useState } from 'react'
import { contact, profile } from '../data/profile.js'
import { CheckIcon, CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from './icons.jsx'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard can be blocked; the mailto link above still works.
    }
  }

  return (
    <Section id="contact" number="04" label="Contact" title={contact.heading} intro={contact.text}>
      <Reveal className="card contact-card">
        <div className="contact-main">
          <a className="btn btn-primary btn-lg" href={`mailto:${profile.email}`}>
            <MailIcon />
            {profile.email}
          </a>
          <button type="button" className="btn btn-ghost btn-lg" onClick={copyEmail}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? 'Copied!' : 'Copy email'}
          </button>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? 'Email address copied to clipboard' : ''}
          </span>
        </div>

        <ul className="contact-links">
          {profile.github && (
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <GitHubIcon />
                GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          )}
          {profile.linkedin && (
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <LinkedInIcon />
                LinkedIn
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      </Reveal>
    </Section>
  )
}
