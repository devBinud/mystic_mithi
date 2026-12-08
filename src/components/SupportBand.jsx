import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import { SUPPORT_PATHS } from '../data/support';

// Compact "Support My Literary Journey" band with the three ways to support.
// Each button opens the matching block on the /support page.
export default function SupportBand({ eyebrow = 'SUPPORT THE AUTHOR', lead }) {
  return (
    <section className="mm-support-band">
      <div className="insp-container mm-support-band-grid">
        <div className="mm-support-band-copy">
          <span className="insp-eyebrow">{eyebrow}</span>
          <h2 className="mm-support-band-title">
            Support My <span className="mm-script">Literary Journey</span>
          </h2>
          <p>
            {lead ||
              'Your love and encouragement inspire me to keep writing, creating and sharing poetry.'}
          </p>
        </div>

        <div className="mm-support-paths">
          {SUPPORT_PATHS.map(({ id, icon: Icon, title, caption }) => (
            <Link key={id} to={`/support#${id}`} className={`mm-support-path is-${id}`}>
              <span className="mm-support-path-icon"><Icon size={20} /></span>
              <span className="mm-support-path-text">
                <strong>{title}</strong>
                <small>{caption}</small>
              </span>
              <FaArrowRight size={13} className="mm-support-path-arrow" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
