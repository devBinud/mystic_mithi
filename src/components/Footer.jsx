import { Link } from 'react-router-dom'
import { FaWhatsapp, FaInstagram, FaFacebookF, FaEnvelope } from 'react-icons/fa6'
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
            <li><Link to="/poems">Published Poems</Link></li>
            <li><Link to="/interviews">Interviews</Link></li>
            <li><Link to="/global-footprint">Global Footprint</Link></li>
            <li><Link to="/awards">Awards</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/portfolio">Portfolio &amp; Print Designs</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/support">Support the Author</Link></li>
          </ul>

          <div className="mm-footer-social">
            <a href="https://wa.me/917002974378" target="_blank" rel="noopener noreferrer" title="Chat on WhatsApp" aria-label="Chat on WhatsApp" className="is-whatsapp">
              <FaWhatsapp size={21} />
            </a>
            <a href="https://www.instagram.com/mystic_mithi25" target="_blank" rel="noopener noreferrer" title="Instagram" aria-label="Instagram" className="is-instagram">
              <FaInstagram size={20} />
            </a>
            <a href="https://www.facebook.com/mysticmithi" target="_blank" rel="noopener noreferrer" title="Facebook" aria-label="Facebook" className="is-facebook">
              <FaFacebookF size={18} />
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
