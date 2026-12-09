import { profile } from '../data/profile.js'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {YEAR} {profile.name}. Built with React &amp; Vite.
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
