import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { FaXmark, FaInstagram, FaFacebookF, FaLinkedinIn, FaWhatsapp, FaEnvelope } from 'react-icons/fa6'
import { SiSubstack } from 'react-icons/si'
import YourQuoteIcon from './YourQuoteIcon'
import { AUTHOR_LINKS } from '../data/portfolio'
import { useCart } from '../cart/useCart'
import { FiMenu, FiShoppingBag, FiChevronDown } from 'react-icons/fi'
import { NAV_LEFT, NAV_RIGHT } from '../data/navigation'
import mobileViewCorner from '../assets/mobile_view_corner.jpg'

const linkClass = (base) => ({ isActive }) => (isActive ? `${base} active` : base);

// Desktop dropdown: opens on hover, or on click/keyboard via the toggle button.
function NavGroup({ group }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const active = group.items.some((item) => pathname.startsWith(item.to));

  return (
    <li
      className={`mm-nav-group ${open ? 'is-open' : ''}`}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false);
      }}
    >
      <button
        type="button"
        className={`nav-link mm-nav-group-btn ${active ? 'active' : ''}`}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {group.label} <FiChevronDown size={13} />
      </button>
      <ul className="mm-nav-menu">
        {group.items.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} className={linkClass('mm-nav-menu-link')} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

function DesktopNav({ items, className }) {
  return (
    <ul className={`nav-links desktop-nav ${className}`}>
      {items.map((item) =>
        item.items ? (
          <NavGroup key={item.label} group={item} />
        ) : (
          <li key={item.to}>
            <NavLink to={item.to} className={linkClass(item.cta ? 'nav-link mm-nav-support' : 'nav-link')} end={item.end}>
              {item.label}
            </NavLink>
          </li>
        )
      )}
    </ul>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { count, openDrawer } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else if (window.scrollY < 10) {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and add class when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.classList.add('drawer-open');
    } else {
      document.body.classList.remove('drawer-open');
    }
    return () => {
      document.body.classList.remove('drawer-open');
    };
  }, [mobileMenuOpen]);

  // Close mobile drawer whenever location/route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="cureo-header-wrapper">
      {/* Announcement Bar */}
      <div className="mm-topbar">
        <div className="mm-topbar-inner">
          <div className="mm-topbar-marquee">
            <div className="mm-topbar-track">
              <span>Signed copies now available - order directly from the author</span>
              <span aria-hidden="true">Signed copies now available - order directly from the author</span>
            </div>
          </div>
          <div className="mm-topbar-social">
            <a href="https://wa.me/917002974378" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="Chat on WhatsApp" className="is-whatsapp"><FaWhatsapp size={13} /></a>
            <a href="https://www.instagram.com/mystic_mithi25" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram" className="is-instagram"><FaInstagram size={13} /></a>
            <a href={AUTHOR_LINKS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook" className="is-facebook"><FaFacebookF size={11} /></a>
            <a href={AUTHOR_LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn" className="is-linkedin"><FaLinkedinIn size={11} /></a>
            <a href={AUTHOR_LINKS.substack} target="_blank" rel="noopener noreferrer" aria-label="Substack" title="Substack" className="is-substack"><SiSubstack size={11} /></a>
            <a href={AUTHOR_LINKS.yourquote} target="_blank" rel="noopener noreferrer" aria-label="YourQuote" title="YourQuote" className="is-yourquote"><YourQuoteIcon size={18} /></a>
            <a href="mailto:mystic.mithi25@gmail.com" aria-label="Email the Author" title="Email the Author" className="is-email"><FaEnvelope size={11} /></a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`cureo-navbar mm-navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="header-content mm-header">
          <DesktopNav items={NAV_LEFT} className="mm-nav-left" />

          <Link to="/" className="mm-logo" aria-label="Madhushree Das home">
            <span className="mm-logo-script">Madhushree Das</span>
          </Link>

          <DesktopNav items={NAV_RIGHT} className="mm-nav-right" />

          <button type="button" className="mm-cart-btn" onClick={openDrawer} aria-label={`Open cart, ${count} items`}>
            <FiShoppingBag size={21} strokeWidth={1.8} />
            {count > 0 && <span className="mm-cart-badge">{count}</span>}
          </button>

          {/* Mobile Hamburger Toggle Button */}
          <button
            className="mobile-hamburger-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <FiMenu size={26} />
          </button>
        </div>
      </nav>

      {/* Mobile menu backdrop: tinted page beside the panel; a tap closes the menu */}
      <div
        className={`mobile-drawer-overlay ${mobileMenuOpen ? 'open' : ''}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile menu panel, slides in from the left */}
      <aside
        className={`mobile-nav-drawer ${mobileMenuOpen ? 'open' : ''}`}
        aria-label="Mobile Navigation"
      >
        <div className="drawer-header">
          <Link to="/" className="brand-wrapper" style={{ textDecoration: 'none' }} onClick={() => setMobileMenuOpen(false)}>
            <span className="mm-logo-script mm-logo-drawer">Madhushree Das</span>
          </Link>

          <button
            className="drawer-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <FaXmark size={20} />
          </button>
        </div>

        <div className="drawer-body" data-lenis-prevent>
          <nav className="drawer-links-list">
            {[...NAV_LEFT, ...NAV_RIGHT].map((item) =>
              item.items ? (
                <div key={item.label} className="mm-drawer-group">
                  <span className="mm-drawer-group-label"><span>{item.label}</span></span>
                  <div className="mm-drawer-sublinks">
                    {item.items.map((sub) => (
                      <NavLink key={sub.to} to={sub.to} className={linkClass('drawer-link')}>
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to} className={linkClass('drawer-link')} end={item.end}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>
        </div>

        <img
          src={mobileViewCorner}
          alt=""
          aria-hidden="true"
          className="mm-drawer-corner"
        />
      </aside>
    </header>
  )
}
