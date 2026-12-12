import { FaWhatsapp, FaInstagram, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import instagramQr from '../assets/qr_codes/instagram-qr.webp';

// "Connect With Me": two QR cards, laid out like the author's "Order your copy" flyer.
// Each card can also be tapped, because a visitor on a phone cannot scan their own screen.
//
// WhatsApp QR: save the QR from the WhatsApp app (Settings, then the QR icon beside the name) as
// src/assets/qr_codes/whatsapp-qr.webp (or .png/.jpg). It is picked up automatically; until it exists,
// the card shows a WhatsApp tile instead of a code.
const whatsappQrFiles = import.meta.glob('../assets/qr_codes/whatsapp-qr.{webp,png,jpg,jpeg}', {
  eager: true,
  import: 'default'
});
const whatsappQr = Object.values(whatsappQrFiles)[0];

const WHATSAPP_ORDER_LINK =
  'https://wa.me/917002974378?text=Hello%2C%20I%20would%20like%20to%20order%20a%20copy%20of%20your%20book.';
const INSTAGRAM_LINK = 'https://www.instagram.com/mystic_mithi25';

const CARDS = [
  {
    id: 'whatsapp',
    action: 'Order',
    service: 'WhatsApp',
    Icon: FaWhatsapp,
    qr: whatsappQr,
    qrAlt: 'QR code to order a book from Madhushree Das on WhatsApp',
    href: WHATSAPP_ORDER_LINK,
    cta: 'Chat on WhatsApp',
    ctaShort: 'Chat now'
  },
  {
    id: 'instagram',
    action: 'Connect',
    service: 'Instagram',
    Icon: FaInstagram,
    qr: instagramQr,
    qrAlt: 'Instagram QR code for @mystic_mithi25',
    href: INSTAGRAM_LINK,
    cta: 'Open Instagram',
    ctaShort: 'Follow'
  }
];

export default function ConnectQR() {
  return (
    <section className="mm-connect" aria-labelledby="mm-connect-title">
      <h2 id="mm-connect-title" className="mm-script mm-section-script">Connect With Me</h2>
      <p className="mm-connect-lead">Scan with your phone camera, or tap a button to open the app.</p>

      <div className="mm-connect-grid">
        {CARDS.map(({ id, action, service, Icon, qr, qrAlt, href, cta, ctaShort }) => (
          <article key={id} className={`mm-connect-card is-${id}`}>
            <h3 className="mm-connect-title">
              <span className="mm-connect-title-lead">Scan to</span> {action}
            </h3>
            <span className="mm-connect-service">
              <Icon size={16} aria-hidden="true" />
              {service}
            </span>

            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mm-connect-code"
              aria-label={`${cta} (opens in a new tab)`}
            >
              {qr ? (
                <img src={qr} alt={qrAlt} width="716" height="934" loading="lazy" decoding="async" />
              ) : (
                <span className="mm-connect-tile" aria-hidden="true">
                  <Icon />
                </span>
              )}
            </a>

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
