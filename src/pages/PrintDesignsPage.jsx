import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import PageHeader from '../components/PageHeader';
import Lightbox from '../components/Lightbox';
import { FLYERS, COLLAGES } from '../data/photos';
import cardProfile from '../assets/visiting_card/vcard1.jpg';
import cardMysticMithi from '../assets/visiting_card/vcard2.jpg';
import cardLiterary from '../assets/visiting_card/vcard3.jpg';
import bgCollage from '../assets/bg_collage.jpg';
import collageBgTopMobile from '../assets/collage_bg_top_for_mobileView.jpeg';
import collageBgBottomMobile from '../assets/collage_bg_bottom_for_mobileView.jpeg';

// The client's own card files, served exactly as supplied: no conversion, no overlay.
// Two of them are CMYK with an embedded profile, which browsers colour-manage correctly;
// converting them would shift the colours.
const VISITING_CARDS = [
  {
    src: cardProfile,
    width: 900,
    height: 600,
    alt: 'Visiting card of Madhushree Das: enchanter, poet, author and empath, pen name _Inkling Ink, poetic name Mystic Mithi, with her email, Instagram and telephone'
  },
  {
    src: cardMysticMithi,
    width: 1280,
    height: 853,
    alt: 'Visiting card of Mystic Mithi, poet, author, alchemist and wordsmith, with her two books, QR codes to buy them, her quote and contact details'
  },
  {
    src: cardLiterary,
    width: 900,
    height: 604,
    alt: 'Card listing her literary creations, When the Mystic Meets a Starfish and Caravan to the Cosmos, both available on Amazon'
  }
];

const ALL_PRINT_PIECES = [...FLYERS, ...COLLAGES];

// Portfolio & Print Designs: visiting cards (shown as-is, not clickable), flyers, and collages (open full size).
export default function PrintDesignsPage() {
  const [openIndex, setOpenIndex] = useState(-1);

  return (
    <div className="insp-page-wrapper mm-section-page mm-sky-page">
      <div className="insp-container">
        <PageHeader eyebrow="CARDS, FLYERS & COLLAGES" title="Portfolio & Print Designs.">
          Visiting cards, flyers and poem collages made for her books and poems.
        </PageHeader>

        <section className="mm-print-section" aria-label="Visiting cards">
          <div className="mm-divider"><span>Visiting Cards</span></div>
          <div className="mm-print-cards-grid">
            {VISITING_CARDS.map((card) => (
              <img
                key={card.src}
                src={card.src}
                alt={card.alt}
                width={card.width}
                height={card.height}
                loading="lazy"
                decoding="async"
                draggable={false}
                onContextMenu={(e) => e.preventDefault()}
              />
            ))}
          </div>
        </section>

        <section className="mm-print-section" aria-label="Flyers">
          <div className="mm-divider"><span>Flyers</span></div>
          <div className="mm-print-flyers">
            {FLYERS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className="mm-print-flyer"
                style={{ '--ar': item.width / item.height }}
                onClick={() => setOpenIndex(i)}
                aria-label={`View larger: ${item.alt}`}
              >
                <img
                  src={item.thumb}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </section>

        <section className="mm-print-section mm-print-collages-section" aria-label="Collages">
          <div className="mm-divider"><span>Collages</span></div>
          <div
            className="mm-print-collages"
            style={{
              '--collage-bg': `url(${bgCollage})`,
              '--collage-bg-top': `url(${collageBgTopMobile})`,
              '--collage-bg-bottom': `url(${collageBgBottomMobile})`
            }}
          >
            {COLLAGES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={`mm-print-flyer mm-print-collage-card${i === 2 ? ' is-featured' : ''}`}
                style={{ '--ar': item.width / item.height }}
                onClick={() => setOpenIndex(FLYERS.length + i)}
                aria-label={`View larger: ${item.alt}`}
              >
                <img
                  src={item.thumb}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            ))}
          </div>
        </section>

        <div className="mm-page-cta">
          <p>Would you like a signed copy of her books?</p>
          <div className="mm-page-cta-actions">
            <Link to="/books" className="btn-insp-primary">
              Explore the Books <FaArrowRight size={12} />
            </Link>
            <Link to="/contact" className="btn-insp-secondary">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      <Lightbox photos={ALL_PRINT_PIECES} index={openIndex} onChange={setOpenIndex} />
    </div>
  );
}
