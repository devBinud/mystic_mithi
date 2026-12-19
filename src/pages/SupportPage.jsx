import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  FaHandHoldingHeart,
  FaEnvelopeOpenText,
  FaFeatherPointed,
  FaArrowRight,
  FaCheck,
  FaLock,
  FaEnvelope,
  FaXmark,
  FaShieldHeart
} from 'react-icons/fa6';
import portrait from '../assets/mam_image_new.jpg';
import {
  ONE_TIME_AMOUNTS,
  ONE_TIME_DEFAULT,
  ONE_TIME_MIN,
  PATRON_TIERS,
  SUPPORT_PATHS,
  PAYMENTS_READY,
  PATRON_PAYMENTS_READY,
  SUBSCRIBE_ENDPOINT,
  formatINR,
  startOneTimeSupport,
  startPatronage,
  subscribeReader
} from '../data/support';
import { scrollToElement } from '../smoothScroll';

function SupportMe({ onUnavailable }) {
  const [amount, setAmount] = useState(ONE_TIME_DEFAULT);
  const [custom, setCustom] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const value = custom ? Number(custom) : amount;

  const pick = (n) => {
    setAmount(n);
    setCustom('');
    setError('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!value || value < ONE_TIME_MIN) {
      setError(`Please enter at least ${formatINR(ONE_TIME_MIN)}.`);
      return;
    }
    if (startOneTimeSupport() === 'unavailable') {
      onUnavailable();
      return;
    }
    setSent(true);
  };

  return (
    <section id="support-me" className="mm-support-block">
      <div className="insp-container mm-support-block-grid">
        <div className="mm-support-copy">
          <span className="mm-support-icon is-rose"><FaHandHoldingHeart size={26} /></span>
          <span className="mm-support-step">01</span>
          <h2 className="mm-support-title">Support Me</h2>
          <p>
            If a poem has ever stayed with you, you can say thank you with a one-time contribution. Every gift goes
            straight into writing, printing and sharing new work.
          </p>
          <span className="mm-support-pill">One-time contribution</span>
        </div>

        <div className="mm-checkout-card mm-support-card">
          {sent ? (
            <div className="mm-support-done">
              <span><FaCheck size={18} /></span>
              <h3 className="mm-script">Thank you</h3>
              <p>The secure payment page has opened in a new tab. Your kindness means the world.</p>
              <button type="button" className="mm-text-link" onClick={() => setSent(false)}>
                Make another contribution
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="mm-support-form">
              <h3 className="mm-support-card-title">Choose an amount</h3>
              <div className="mm-amounts" role="group" aria-label="Contribution amount">
                {ONE_TIME_AMOUNTS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`mm-amount ${!custom && amount === n ? 'is-active' : ''}`}
                    aria-pressed={!custom && amount === n}
                    onClick={() => pick(n)}
                  >
                    {formatINR(n)}
                  </button>
                ))}
              </div>

              <label className="mm-field mm-amount-custom">
                <span>Or enter your own amount</span>
                <div className={`mm-amount-input ${custom ? 'is-active' : ''}`}>
                  <b>₹</b>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={ONE_TIME_MIN}
                    step="1"
                    placeholder="Any amount"
                    value={custom}
                    onChange={(e) => {
                      setCustom(e.target.value.replace(/[^\d]/g, ''));
                      setError('');
                    }}
                  />
                </div>
              </label>

              <div className="mm-support-row">
                <label className="mm-field">
                  <span>Your name <small>(optional)</small></span>
                  <input type="text" placeholder="How should she thank you?" value={name} onChange={(e) => setName(e.target.value)} />
                </label>
                <label className="mm-field">
                  <span>A note <small>(optional)</small></span>
                  <input type="text" placeholder="A word for the poet" value={note} onChange={(e) => setNote(e.target.value)} />
                </label>
              </div>

              {error && <p className="mm-support-error" role="alert">{error}</p>}

              <button type="submit" className="btn-insp-primary mm-support-submit">
                Support with {value ? formatINR(value) : 'any amount'} <FaArrowRight size={12} />
              </button>
              <p className="mm-support-fine">
                <FaLock size={11} />
                {PAYMENTS_READY
                  ? 'Secure payment by Razorpay: UPI, cards and netbanking'
                  : 'Secure online payment by Razorpay, coming soon'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Subscribe() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | email | error

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email) return;
    setStatus('sending');
    try {
      const result = await subscribeReader({ name: form.name.trim(), email: form.email.trim() });
      setStatus(result);
      setForm({ name: '', email: '' });
    } catch {
      setStatus('error');
    }
  };

  const done = status === 'sent' || status === 'email';

  return (
    <section id="subscribe" className="mm-support-block mm-paper">
      <div className="insp-container mm-support-block-grid is-flipped">
        <div className="mm-support-copy">
          <span className="mm-support-icon is-gold"><FaEnvelopeOpenText size={24} /></span>
          <span className="mm-support-step">02</span>
          <h2 className="mm-support-title">Subscribe to Me</h2>
          <p>
            Join <em>Letters from Mithi</em>, a quiet note in your inbox with fresh poems, literary updates and first
            word on new books, readings and events.
          </p>
          <ul className="mm-support-perks">
            <li><FaCheck size={12} /> Exclusive poems shared with subscribers first</li>
            <li><FaCheck size={12} /> New-book announcements and signed-copy releases</li>
            <li><FaCheck size={12} /> Invitations to readings and literary events</li>
          </ul>
          <span className="mm-support-pill">Free reader letters</span>
        </div>

        <div className="mm-support-letter">
          {done ? (
            <div className="mm-support-done is-light">
              <span><FaCheck size={18} /></span>
              <h3 className="mm-script">You&rsquo;re on the list</h3>
              <p>
                {status === 'sent'
                  ? 'Welcome to the circle. The next letter will find its way to your inbox.'
                  : 'Your email app has opened with the request. Press send and you are in.'}
              </p>
              <button type="button" className="mm-text-link" onClick={() => setStatus('idle')}>
                Subscribe another email
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="mm-support-form">
              <span className="mm-script mm-support-letter-script">Letters from Mithi</span>
              <p className="mm-support-letter-lead">Poetry, delivered gently. No noise, unsubscribe any time.</p>
              <label className="mm-field">
                <span>Your name</span>
                <input
                  type="text"
                  placeholder="First name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label className="mm-field">
                <span>Email address *</span>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              {status === 'error' && (
                <p className="mm-support-error" role="alert">That did not go through. Please try again.</p>
              )}
              <button type="submit" className="btn-insp-primary mm-support-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Subscribing...' : 'Subscribe'} <FaEnvelope size={12} />
              </button>
              <p className="mm-support-fine">
                {SUBSCRIBE_ENDPOINT
                  ? 'Your email is used only for these letters and never shared.'
                  : 'Opens your email app with the request ready to send.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Patron({ onUnavailable }) {
  const [chosen, setChosen] = useState(null);

  const join = (tier) => {
    if (startPatronage(tier) === 'unavailable') {
      onUnavailable();
      return;
    }
    setChosen(tier.id);
  };

  return (
    <section id="patron" className="mm-support-block mm-support-patron">
      <div className="insp-container">
        <div className="mm-support-patron-head">
          <span className="mm-support-icon is-plum"><FaFeatherPointed size={24} /></span>
          <span className="mm-support-step">03</span>
          <h2 className="mm-support-title">Be My Patron</h2>
          <p>
            Patrons make the long, slow work of a poetry collection possible. Choose a monthly tier and walk with
            the next book from first draft to final page.
          </p>
          <span className="mm-support-pill">Monthly patronage</span>
        </div>

        <div className="mm-tiers">
          {PATRON_TIERS.map((tier) => (
            <article key={tier.id} className={`mm-tier ${tier.featured ? 'is-featured' : ''}`}>
              {tier.featured && <span className="mm-tier-flag">Most loved</span>}
              <h3 className="mm-tier-name">{tier.name}</h3>
              <p className="mm-tier-price">
                <strong>{formatINR(tier.price)}</strong>
                <span>/ month</span>
              </p>
              <p className="mm-tier-blurb">{tier.blurb}</p>
              <ul className="mm-tier-perks">
                {tier.perks.map((perk) => (
                  <li key={perk}><FaCheck size={11} /> {perk}</li>
                ))}
              </ul>
              <button
                type="button"
                className={`btn-insp-primary mm-tier-btn ${tier.featured ? '' : 'mm-btn-plum'}`}
                onClick={() => join(tier)}
              >
                {chosen === tier.id ? 'Thank you' : `Join for ${formatINR(tier.price)} / month`}
              </button>
            </article>
          ))}
        </div>

        <p className="mm-support-fine mm-tiers-fine">
          <FaLock size={11} />
          {PATRON_PAYMENTS_READY
            ? 'Monthly billing is handled securely. Cancel any time.'
            : 'Secure monthly billing by Razorpay, coming soon'}
        </p>
      </div>
    </section>
  );
}

// Shown while the Razorpay gateway is not connected yet.
function ComingSoonModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    document.body.classList.add('drawer-open');
    dialogRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.classList.remove('drawer-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="mm-soon-overlay" onClick={onClose}>
      <div
        className="mm-soon"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mm-soon-title"
        ref={dialogRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="mm-soon-close" onClick={onClose} aria-label="Close">
          <FaXmark size={16} />
        </button>
        <span className="mm-soon-icon"><FaShieldHeart size={26} /></span>
        <h2 id="mm-soon-title" className="mm-soon-title">Coming soon</h2>
        <p>Online payments via Razorpay will be available shortly.</p>
        <button type="button" className="btn-insp-primary mm-soon-ok" onClick={onClose}>
          Okay
        </button>
      </div>
    </div>
  );
}

export default function SupportPage() {
  const { hash } = useLocation();
  const ready = useRef(false);
  const [soonOpen, setSoonOpen] = useState(false);
  const openSoon = useCallback(() => setSoonOpen(true), []);
  const closeSoon = useCallback(() => setSoonOpen(false), []);

  // Arriving from a "Support" button elsewhere (e.g. /support#patron): glide to that block.
  useEffect(() => {
    if (!hash) return undefined;
    const go = (immediate) => scrollToElement(document.getElementById(hash.slice(1)), { offset: -112, immediate });
    const first = setTimeout(() => {
      go(!ready.current);
      ready.current = true;
    }, 120);
    // Photos and reveal animations above can shift the block slightly while the page settles
    const settle = setTimeout(() => go(false), 900);
    return () => {
      clearTimeout(first);
      clearTimeout(settle);
    };
  }, [hash]);

  return (
    <div className="insp-page-wrapper mm-support-page">
      <section className="mm-support-hero">
        <div className="insp-container mm-support-hero-grid">
          <div className="mm-support-hero-copy">
            <span className="insp-eyebrow">SUPPORT THE AUTHOR</span>
            <h1 className="mm-support-hero-title">
              Support My
              <span className="mm-script">Literary Journey</span>
            </h1>
            <p className="mm-support-hero-lead">
              Your love and encouragement inspire me to keep writing, creating and sharing poetry. Choose the way
              that feels right for you.
            </p>

            <div className="mm-support-paths">
              {SUPPORT_PATHS.map(({ id, icon: Icon, title, caption }) => (
                <button
                  key={id}
                  type="button"
                  className={`mm-support-path is-${id}`}
                  onClick={() => scrollToElement(document.getElementById(id))}
                >
                  <span className="mm-support-path-icon"><Icon size={20} /></span>
                  <span className="mm-support-path-text">
                    <strong>{title}</strong>
                    <small>{caption}</small>
                  </span>
                  <FaArrowRight size={13} className="mm-support-path-arrow" />
                </button>
              ))}
            </div>
          </div>

          <figure className="mm-support-hero-photo">
            <span className="mm-support-hero-frame">
              <img src={portrait} alt="Madhushree Das framed by yellow blossoms" loading="eager" decoding="async" />
            </span>
            <figcaption>
              &ldquo;I hope that my words become companions to readers.&rdquo;
            </figcaption>
          </figure>
        </div>
      </section>

      <SupportMe onUnavailable={openSoon} />
      <Subscribe />
      <Patron onUnavailable={openSoon} />

      <section className="mm-support-thanks">
        <div className="insp-container">
          <span className="mm-script">Thank you</span>
          <p>for supporting independent poetry.</p>
        </div>
      </section>

      <ComingSoonModal open={soonOpen} onClose={closeSoon} />
    </div>
  );
}
