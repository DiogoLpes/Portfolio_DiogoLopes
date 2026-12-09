import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import { useActiveSection } from './hooks/useActiveSection.js'
import { useTheme } from './hooks/useTheme.js'

// Order matters: the last id is highlighted when the page is scrolled to the bottom.
const SECTION_IDS = ['top', 'about', 'skills', 'projects', 'contact']

export default function App() {
  const [theme, toggleTheme] = useTheme()
  const active = useActiveSection(SECTION_IDS)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header active={active} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
