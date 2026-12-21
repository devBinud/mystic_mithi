import { FaGooglePay, FaInstagram, FaArrowUpRightFromSquare, FaMobileScreenButton } from 'react-icons/fa6';
import gpayQr from '../assets/qr_codes/gpay-qr.jpg';
import instagramQr from '../assets/qr_codes/instagram-qr.webp';

// "Connect With Me": two QR cards — GPay (for scanning to pay) and Instagram (follow/connect).
const INSTAGRAM_LINK = 'https://www.instagram.com/mystic_mithi25';

const CARDS = [
  {
    id: 'gpay',
    action: 'Order',
    service: 'GPay',
    Icon: FaGooglePay,
    iconSize: 22,
    qr: gpayQr,
    qrAlt: 'Google Pay (GPay) QR code to order a book from Madhushree Das',
    qrCaption: 'ANY UPI APP',
    href: null,
    note: 'Pay Now'
  },
  {
    id: 'instagram',
    action: 'Connect',
    service: 'Instagram',
    Icon: FaInstagram,
    iconSize: 16,
    qr: instagramQr,
    qrAlt: 'Instagram QR code for @mystic_mithi25',
    qrCaption: null,
    href: INSTAGRAM_LINK,
    cta: 'Open Instagram',
    ctaShort: 'Follow'
  }
];

export default function ConnectQR() {
  return (
    <section className="mm-connect" aria-labelledby="mm-connect-title">
      <h2 id="mm-connect-title" className="mm-script mm-section-script">Connect With Me</h2>
      <p className="mm-connect-lead">Scan with your phone camera, or tap Instagram below.</p>

      <div className="mm-connect-grid">
        {CARDS.map(({ id, action, service, Icon, iconSize, qr, qrAlt, qrCaption, href, cta, ctaShort, note }) => (
          <article key={id} className={`mm-connect-card is-${id}`}>
            <h3 className="mm-connect-title">
              <span className="mm-connect-title-lead">Scan to</span> {action}
            </h3>
            <span className="mm-connect-service">
              <Icon size={iconSize} aria-hidden="true" />
              {service}
            </span>

            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="mm-connect-code"
                aria-label={`${cta} (opens in a new tab)`}
              >
                <img src={qr} alt={qrAlt} width="716" height="934" loading="lazy" decoding="async" />
              </a>
            ) : (
              <div className="mm-connect-code">
                <img src={qr} alt={qrAlt} width="1024" height="1024" loading="lazy" decoding="async" />
                {qrCaption && <span className="mm-connect-qr-caption">{qrCaption}</span>}
              </div>
            )}

            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" className="mm-connect-btn" aria-label={cta}>
                <span className="mm-connect-cta-long">{cta}</span>
                <span className="mm-connect-cta-short" aria-hidden="true">{ctaShort}</span>
                <FaArrowUpRightFromSquare size={11} aria-hidden="true" />
              </a>
            ) : (
              <div className="mm-connect-note">
                <FaMobileScreenButton size={12} aria-hidden="true" />
                <span>{note}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
