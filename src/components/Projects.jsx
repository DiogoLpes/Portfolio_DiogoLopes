import { profile, projects } from '../data/profile.js'
import { ArrowUpRightIcon, GitHubIcon } from './icons.jsx'
import Reveal from './Reveal.jsx'
import Section from './Section.jsx'

function NewTabHint() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

function ProjectCard({ project, index }) {
  return (
    <Reveal as="article" delay={(index % 2) * 90} className="card project-card">
      <div className="project-top">
        <span className="project-index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <p className="project-kind">{project.kind}</p>
      </div>

      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>

      <ul className="project-points">
        {project.highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      <ul className="chips chips-small" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag} className="chip">
            {tag}
          </li>
        ))}
      </ul>

      <div className="project-links">
        {project.live && (
          <a className="btn btn-primary btn-sm" href={project.live} target="_blank" rel="noopener noreferrer">
            Live demo
            <ArrowUpRightIcon />
            <NewTabHint />
          </a>
        )}
        {project.code && (
          <a className="btn btn-ghost btn-sm" href={project.code} target="_blank" rel="noopener noreferrer">
            <GitHubIcon />
            Source code
            <NewTabHint />
          </a>
        )}
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <Section
      id="projects"
      number="03"
      label="Projects"
      title="Selected work."
      intro="A mix of frontend, full-stack and cloud projects from my studies."
    >
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>

      {profile.github && (
        <Reveal className="more-projects">
          <a className="link-arrow" href={profile.github} target="_blank" rel="noopener noreferrer">
            See more on GitHub
            <ArrowUpRightIcon />
            <NewTabHint />
          </a>
        </Reveal>
      )}
    </Section>
  )
}
