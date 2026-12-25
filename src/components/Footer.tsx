import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <img src={logo} alt="Sideline" />
          <p>Independent Iowa high school sports media.</p>
        </div>

        <nav className="footer-links">
          <Link to="/rankings">Rankings</Link>
          <Link to="/coverage">Coverage</Link>
          <Link to="/team">Media Team</Link>
          <a
            href="https://www.instagram.com/sidelineiowa/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </nav>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Sideline. Photography rights belong to their respective creators.
      </div>
    </footer>
  )
}

export default Footer