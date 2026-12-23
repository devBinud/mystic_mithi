import { Link } from 'react-router-dom';
import {
  FaTruckFast,
  FaClock,
  FaMapLocationDot,
  FaEarthAmericas,
  FaBoxOpen,
  FaTriangleExclamation,
  FaHouseCircleExclamation,
  FaArrowRight,
  FaEnvelope,
  FaWhatsapp
} from 'react-icons/fa6';
import PageHeader from '../components/PageHeader';

const POLICY_SECTIONS = [
  {
    id: 'shipping-charges',
    icon: FaTruckFast,
    title: 'Shipping Charges',
    body: [
      'Domestic courier charges across India are automatically calculated at checkout based on the number of books in your order:',
    ],
    highlights: [
      { label: 'Single Book (1 copy)', value: '₹100' },
      { label: 'Two or More Books (2+ copies)', value: '₹160' },
      { label: 'Bulk / Gift Orders', value: 'Custom quote' }
    ],
    note: 'For book clubs, weddings, schools, or literary event bulk orders, please contact us for tailored volume shipping rates.'
  },
  {
    id: 'delivery-timelines',
    icon: FaClock,
    title: 'Order Processing & Dispatch Timelines',
    body: [
      'All orders placed through this website are carefully packed and dispatched within 24–48 business hours (Monday to Saturday, excluding public holidays).',
      'If you have requested a personally signed copy or handwritten inscription from Madhushree Das (Mystic Mithi), please allow up to 1 extra business day for signing and thoughtful packaging before dispatch.'
    ]
  },
  {
    id: 'domestic-shipping',
    icon: FaMapLocationDot,
    title: 'Domestic Shipping Across India',
    body: [
      'Standard delivery across most Indian cities and metro locations takes 3 to 6 business days from the date of dispatch.',
      'Deliveries to remote towns, hill stations, North-East regions, and island pin codes may take 6 to 9 business days depending on courier connectivity.'
    ]
  },
  {
    id: 'international-shipping',
    icon: FaEarthAmericas,
    title: 'International Shipping',
    body: [
      'Yes, we happily ship signed poetry books to readers outside India upon request. Because international postage and customs rules vary by destination, international orders are quoted individually.',
      'Please reach out via the contact form, email (mystic.mithi25@gmail.com), or WhatsApp (+91 70029 74378) with your country, postal code, and desired book titles so we can share exact postage charges and estimated transit timelines. Please note that any import duties or local taxes charged by the destination country are the responsibility of the recipient.'
    ]
  },
  {
    id: 'courier-tracking',
    icon: FaBoxOpen,
    title: 'Courier & Tracking Details',
    body: [
      'Orders are dispatched through reliable, tracked domestic courier partners (and postal/air courier services for international parcels).',
      'Once your order leaves our desk, your tracking number and live tracking link will be shared via SMS, WhatsApp, or email so you can follow your book right to your doorstep.'
    ]
  },
  {
    id: 'delayed-lost',
    icon: FaTriangleExclamation,
    title: 'Delayed or Lost Parcels',
    body: [
      'While we work closely with courier partners to deliver on time, occasional delays can happen due to severe weather, festive season rushes, or local transit disruptions beyond our control.',
      'If your tracking status has not updated for more than 48–72 hours or your parcel exceeds the estimated delivery window, please message us with your Order ID. We will promptly follow up with the courier partner and ensure your order is resolved.'
    ]
  },
  {
    id: 'incorrect-address',
    icon: FaHouseCircleExclamation,
    title: 'Incorrect or Incomplete Delivery Addresses',
    body: [
      'Please double-check your full name, street address, city, state, pin code, and phone number before completing checkout.',
      'If you notice a mistake, contact us immediately—we can update the address before the parcel is dispatched. Once dispatched, address changes may not always be possible. If a parcel is returned to us due to an incorrect/incomplete address or repeated failed delivery attempts, re-shipping charges will apply to send it again.'
    ]
  }
];

export default function ShippingPolicyPage() {
  return (
    <div className="insp-page-wrapper mm-section-page mm-sky-page">
      <div className="insp-container">
        <PageHeader eyebrow="ORDERS & DELIVERY" title="Shipping Policy.">
          Everything you need to know about courier charges, dispatch timelines, tracking, and domestic or international delivery.
        </PageHeader>

        <div className="mm-policy-meta">
          <span>Last updated: {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</span>
          <span className="mm-policy-dot" aria-hidden="true">·</span>
          <Link to="/faq">View Quick FAQ</Link>
        </div>

        <div className="mm-policy-list">
          {POLICY_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <article key={section.id} id={section.id} className="mm-policy-card">
                <div className="mm-policy-card-head">
                  <span className="mm-policy-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h2 className="mm-policy-title">{section.title}</h2>
                </div>

                <div className="mm-policy-body">
                  {section.body.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}

                  {section.highlights && (
                    <div className="mm-policy-rates">
                      {section.highlights.map((item) => (
                        <div key={item.label} className="mm-policy-rate">
                          <span className="mm-policy-rate-label">{item.label}</span>
                          <strong className="mm-policy-rate-val">{item.value}</strong>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.note && <p className="mm-policy-note">{section.note}</p>}
                </div>
              </article>
            );
          })}
        </div>

        <section className="mm-policy-help" aria-label="Need help with an order">
          <h2>Have a question about your delivery?</h2>
          <p>
            Share your Order ID or shipping pin code and we will be happy to assist you personally.
          </p>
          <div className="mm-policy-help-links">
            <a href="mailto:mystic.mithi25@gmail.com" className="btn-insp-secondary">
              <FaEnvelope size={14} /> mystic.mithi25@gmail.com
            </a>
            <a
              href="https://wa.me/917002974378"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-insp-primary"
            >
              <FaWhatsapp size={15} /> WhatsApp Support
            </a>
          </div>
        </section>

        <div className="mm-page-cta">
          <p>Ready to explore signed editions of her poetry?</p>
          <div className="mm-page-cta-actions">
            <Link to="/books" className="btn-insp-primary">
              Explore the Books <FaArrowRight size={12} />
            </Link>
            <Link to="/faq" className="btn-insp-secondary">
              Read FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
