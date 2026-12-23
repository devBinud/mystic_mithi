import { Link } from 'react-router-dom'
import { FaWhatsapp, FaInstagram, FaFacebookF, FaLinkedinIn, FaEnvelope } from 'react-icons/fa6'
import { SiSubstack } from 'react-icons/si'
import YourQuoteIcon from './YourQuoteIcon'
import { AUTHOR_LINKS } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="insp-footer mm-footer">
      <div className="insp-container">
        <div className="mm-footer-main">
          <span className="mm-logo-script mm-footer-logo">Madhushree Das</span>

          <ul className="mm-footer-links">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/books">Books</Link></li>
            <li><Link to="/poems">Poems</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/shipping-policy">Shipping Policy</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>

          <div className="mm-footer-social">
            <a href="https://wa.me/917002974378" target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp" aria-label="Chat on WhatsApp" className="is-whatsapp">
              <FaWhatsapp size={21} />
            </a>
            <a href="https://www.instagram.com/mystic_mithi25" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram" className="is-instagram">
              <FaInstagram size={20} />
            </a>
            <a href={AUTHOR_LINKS.facebook} target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook" className="is-facebook">
              <FaFacebookF size={18} />
            </a>
            <a href={AUTHOR_LINKS.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn" className="is-linkedin">
              <FaLinkedinIn size={18} />
            </a>
            <a href={AUTHOR_LINKS.substack} target="_blank" rel="noopener noreferrer" title="Substack" aria-label="Substack" className="is-substack">
              <SiSubstack size={16} />
            </a>
            <a href={AUTHOR_LINKS.yourquote} target="_blank" rel="noopener noreferrer" title="YourQuote" aria-label="YourQuote" className="is-yourquote">
              <YourQuoteIcon size={34} />
            </a>
            <a href="mailto:mystic.mithi25@gmail.com" title="Email the Author" aria-label="Email the Author" className="is-email">
              <FaEnvelope size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="mm-footer-bottom">
        <span>© {new Date().getFullYear()} Madhushree Das · Mystic Mithi · _Inkling Ink</span>
        <span>
          Designed &amp; Developed by{' '}
          <a href="https://www.binudsoftwaresolutions.in" target="_blank" rel="noopener noreferrer">
            Binud Software Solutions
          </a>
        </span>
      </div>
    </footer>
  )
}
