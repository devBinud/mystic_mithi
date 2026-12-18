import { FaGooglePay, FaInstagram, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import gpayQr from '../assets/qr_codes/gpay-qr.jpg';
import instagramQr from '../assets/qr_codes/instagram-qr.webp';

// "Connect With Me": two QR cards, laid out like the author's "Order your copy" flyer.
// Scan GPay to pay & order, or tap the button to confirm/order via WhatsApp on mobile.
const WHATSAPP_ORDER_LINK =
  'https://wa.me/917002974378?text=Hello%2C%20I%20would%20like%20to%20order%20a%20copy%20of%20your%20book.';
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
    qrLinksToApp: false,
    href: WHATSAPP_ORDER_LINK,
    cta: 'Order via WhatsApp',
    ctaShort: 'Order now'
  },
  {
    id: 'instagram',
    action: 'Connect',
    service: 'Instagram',
    Icon: FaInstagram,
    iconSize: 16,
    qr: instagramQr,
    qrAlt: 'Instagram QR code for @mystic_mithi25',
    qrLinksToApp: true,
    href: INSTAGRAM_LINK,
    cta: 'Open Instagram',
    ctaShort: 'Follow'
  }
];

export default function ConnectQR() {
  return (
    <section className="mm-connect" aria-labelledby="mm-connect-title">
      <h2 id="mm-connect-title" className="mm-script mm-section-script">Connect With Me</h2>
      <p className="mm-connect-lead">Scan with your phone camera, or tap a button below.</p>

      <div className="mm-connect-grid">
        {CARDS.map(({ id, action, service, Icon, iconSize, qr, qrAlt, qrLinksToApp, href, cta, ctaShort }) => (
          <article key={id} className={`mm-connect-card is-${id}`}>
            <h3 className="mm-connect-title">
              <span className="mm-connect-title-lead">Scan to</span> {action}
            </h3>
            <span className="mm-connect-service">
              <Icon size={iconSize} aria-hidden="true" />
              {service}
            </span>

            {qrLinksToApp ? (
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
              </div>
            )}

            <a href={href} target="_blank" rel="noopener noreferrer" className="mm-connect-btn" aria-label={cta}>
              <span className="mm-connect-cta-long">{cta}</span>
              <span className="mm-connect-cta-short" aria-hidden="true">{ctaShort}</span>
              <FaArrowUpRightFromSquare size={11} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
