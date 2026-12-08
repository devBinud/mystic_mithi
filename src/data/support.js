// "Support My Literary Journey": settings for the Support, Subscribe and Patron features.
//
// Payments go through hosted pages, so the site needs no server:
//   - ONE_TIME_URL: a Razorpay Payment Page or Payment Button link where the amount type is
//     "Customers Decide Amount" (Razorpay Dashboard > Payment Pages / Payment Button).
//   - PATRON_TIERS[].url: a Razorpay Subscription Button / Subscription Link for that monthly plan
//     (Razorpay Dashboard > Payment Button > Subscription Buttons), or the matching Patreon tier link.
//   - SUBSCRIBE_ENDPOINT: any form endpoint that accepts a JSON POST of { name, email }
//     (Formspree, Buttondown, Mailchimp embed, Google Apps Script...).
//
// Until a payment link is added here, Support Me and Be My Patron show a "coming soon" popup
// (the Razorpay gateway is still being set up). Subscribe falls back to a pre-filled email to the author.

import { FaHandHoldingHeart, FaEnvelopeOpenText, FaFeatherPointed } from 'react-icons/fa6';

// The three ways to support, in order. `id` is the anchor on the /support page.
export const SUPPORT_PATHS = [
  { id: 'support-me', icon: FaHandHoldingHeart, title: 'Support Me', caption: 'Make a one-time contribution' },
  { id: 'subscribe', icon: FaEnvelopeOpenText, title: 'Subscribe to Me', caption: 'Join my literary community' },
  { id: 'patron', icon: FaFeatherPointed, title: 'Be My Patron', caption: 'Become a monthly supporter' }
];

export const SUPPORT_EMAIL = 'mystic.mithi25@gmail.com';

export const ONE_TIME_URL = '';
export const SUBSCRIBE_ENDPOINT = '';
export const PATREON_URL = '';

export const ONE_TIME_AMOUNTS = [100, 250, 500, 1000];
export const ONE_TIME_DEFAULT = 250;
export const ONE_TIME_MIN = 50;

export const PATRON_TIERS = [
  {
    id: 'reader',
    name: 'Kindred Reader',
    price: 199,
    blurb: 'For readers who want to walk alongside the work.',
    perks: ['A monthly patron letter from Madhushree', 'First look at new poems before they are published'],
    url: ''
  },
  {
    id: 'muse',
    name: 'Muse',
    price: 499,
    blurb: 'For the ones who keep the ink flowing.',
    perks: [
      'Everything in Kindred Reader',
      'Behind-the-page notes on how each poem was written',
      'Your name in the patrons list on this website'
    ],
    url: '',
    featured: true
  },
  {
    id: 'patron',
    name: 'Patron of Verse',
    price: 999,
    blurb: 'For those who want to help bring the next book to life.',
    perks: [
      'Everything in Muse',
      'Your name in the acknowledgements of the next book',
      'A handwritten thank-you card'
    ],
    url: ''
  }
];

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

const openExternal = (url) => window.open(url, '_blank', 'noopener,noreferrer');

// Online payments are live once the Razorpay links above are filled in.
export const PAYMENTS_READY = Boolean(ONE_TIME_URL);
export const PATRON_PAYMENTS_READY = Boolean(PATREON_URL) || PATRON_TIERS.some((t) => t.url);

// One-time contribution. Returns 'gateway' (payment page opened) or 'unavailable' (not set up yet).
export function startOneTimeSupport() {
  if (!ONE_TIME_URL) return 'unavailable';
  openExternal(ONE_TIME_URL);
  return 'gateway';
}

// Monthly patronage at the given tier. Same results as above.
export function startPatronage(tier) {
  const url = tier.url || PATREON_URL;
  if (!url) return 'unavailable';
  openExternal(url);
  return 'gateway';
}

// Sign a reader up for the letters. Resolves to 'sent' or 'email'.
export async function subscribeReader({ name, email }) {
  if (SUBSCRIBE_ENDPOINT) {
    const res = await fetch(SUBSCRIBE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, source: 'website' })
    });
    if (!res.ok) throw new Error('Subscription failed');
    return 'sent';
  }
  const subject = 'Subscribe me to Letters from Mithi';
  const body = `Hello Madhushree,\n\nPlease add me to your reader letters.\n\nName: ${name || '-'}\nEmail: ${email}\n`;
  window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return 'email';
}
