import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCheck,
  FaArrowRight,
  FaPaperPlane,
  FaEnvelope,
  FaInstagram,
  FaLinkedinIn
} from 'react-icons/fa6';
import { SiSubstack } from 'react-icons/si';


import heroPhoto from '../assets/mam-hero.webp';
import heroPhotoSm from '../assets/mam-hero-sm.webp';
import { getBooks, getBookById } from '../admin/adminStore';
import BookCard from '../components/BookCard';
import BookTags from '../components/BookTags';
import { reviews, interviews, publishedPoems, awards, libraryFootprint, libraryCount, footprintMarkers, AUTHOR_LINKS } from '../data/portfolio';
import YourQuoteIcon from '../components/YourQuoteIcon';
import FootprintGlobe from '../components/FootprintGlobe';
import VideoTestimonial from '../components/VideoTestimonial';
import SupportBand from '../components/SupportBand';
import { homeMoments, homeFeatures, pagesBackdrop } from '../data/photos';

// Lines taken from the author's own notes on her books.
const excerpts = [
  {
    text: 'Words can solve the puzzle of restless hearts, and magically enlighten our hearts with a new light.',
    book: 'When the Mystic Meets a Starfish',
    piece: "author's note"
  },
  {
    text: 'For getting a pearl, you have to dive into the deep ocean.',
    book: 'When the Mystic Meets a Starfish',
    piece: "author's note"
  },
  {
    text: 'Traverse through the infinite darkness and feel the mystical light till eternity.',
    book: 'When the Mystic Meets a Starfish',
    piece: "author's note"
  },
  {
    text: 'A panacea for all the aching hearts who lost their hope in divinity.',
    book: 'When the Mystic Meets a Starfish',
    piece: "author's note"
  },
  {
    text: 'It feels as if you are travelling through the ocean crust and experiencing outer space.',
    book: 'Caravan to the Cosmos',
    piece: 'about the book'
  },
  {
    text: 'A mélange of melodic poems rendering the philosophy of the cosmos and its harmony.',
    book: 'Caravan to the Cosmos',
    piece: 'about the book'
  }
];

// Once a published poem has an approved excerpt (data/portfolio.js), it leads "From Her Pages".
const featuredPoem = publishedPoems.find((poem) => poem.excerpt);
const pageExcerpts = featuredPoem
  ? [{ text: featuredPoem.excerpt, book: featuredPoem.title, piece: featuredPoem.publication }, ...excerpts.slice(0, 5)]
  : excerpts;

function usePerView() {
  const get = () => {
    if (typeof window === 'undefined') return 3;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 700) return 2;
    return 1;
  };
  const [perView, setPerView] = useState(get);
  useEffect(() => {
    const onResize = () => setPerView(get());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return perView;
}

function ReviewSlider({ reviews }) {
  const perView = usePerView();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const pages = Math.max(reviews.length - perView + 1, 1);
  const current = Math.min(index, pages - 1);

  const go = (i) => setIndex((i + pages) % pages);

  useEffect(() => {
    if (paused || pages < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (Math.min(i, pages - 1) + 1) % pages), 5000);
    return () => clearInterval(id);
  }, [paused, pages]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) go(current + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <div
      className="insp-rslider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(current - 1);
        if (e.key === 'ArrowRight') go(current + 1);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Reader reviews"
      tabIndex={0}
    >
      <div className="insp-rslider-viewport">
        <div
          className="insp-rslider-track"
          style={{ transform: `translateX(-${(current * 100) / perView}%)` }}
        >
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="insp-rslider-slide"
              style={{ flexBasis: `${100 / perView}%` }}
              aria-hidden={i < current || i >= current + perView}
            >
              <figure className="insp-rslider-card">
                <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption>
                  <span className="insp-rslider-avatar">{r.name.charAt(0)}</span>
                  <span>
                    <strong>{r.name}</strong>
                    <small>{r.city}</small>
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      {pages > 1 && (
        <div className="insp-rslider-dots">
          {Array.from({ length: pages }, (_, i) => (
            <button
              key={i}
              type="button"
              className={i === current ? 'is-active' : ''}
              onClick={() => go(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function HomePage() {
  const [featuredBooks] = useState(() => getBooks().filter((b) => b.featured).slice(0, 3));
  const [contactForm, setContactForm] = useState({ name: '', email: '', topic: 'Book order', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (contactForm.name && contactForm.email) {
      setContactSubmitted(true);
      setTimeout(() => setContactSubmitted(false), 5000);
      setContactForm({ name: '', email: '', topic: 'Book order', message: '' });
    }
  };

  return (
    <div className="insp-page-wrapper">
      {/* 1. HERO SECTION */}
      {/* Poster-style hero: framed photo, then the name and roles beneath it. No text over or beside it. */}
      <section className="mm-hero-poster">
        <div className="mm-hero-poster-media">
          <img
            src={heroPhoto}
            srcSet={`${heroPhotoSm} 720w, ${heroPhoto} 1080w`}
            sizes="(max-width: 600px) 100vw, 450px"
            alt="Madhushree Das holding When the Mystic Meets a Starfish in front of a wall of blue paper flowers"
            width={1080}
            height={1440}
            fetchpriority="high"
          />
        </div>
        <div className="mm-hero-name">
          {/* The opening name animation (src/opening.js) lands on this heading */}
          <h1>Madhushree Das</h1>
          <p>Poet &middot; Author &middot; Literary Creator</p>
        </div>
      </section>

      {/* 4. ABOUT INTRO */}
      <section className="mm-hello">
        <div className="mm-hello-body">
          <p className="mm-hello-bio">
            I&rsquo;m <strong>Madhushree Das</strong>, known to my readers as <strong>Mystic Mithi</strong>, an Indian poet writing under the pen name <strong>_Inkling Ink</strong>. An engineer by
            degree, I found my true voice in poetry. My books, <em>When the Mystic Meets a Starfish</em> and
            <em> Caravan to the Cosmos</em>, are now held in libraries across {libraryFootprint.length} countries.
          </p>
          <blockquote className="mm-hello-statement">
            <span className="mm-hello-quote-mark" aria-hidden="true">&ldquo;</span>
            Poetry allows us to witness both the silence within and the vastness beyond. I hope that my words become
            companions to readers &mdash; offering comfort during uncertainty, courage during transformation, and wonder
            throughout life&rsquo;s journey.
          </blockquote>
          <Link to="/about" className="mm-hello-link">
            <span>Read my story</span>
            <FaArrowRight size={12} />
          </Link>
        </div>
      </section>

      {/* 6. FEATURED BOOKS SHOWCASE */}
      <section className="insp-journey-section mm-books mm-paper">
        <div className="insp-container">
          <div className="mm-divider"><span>Explore the Books</span></div>

          <div className="insp-product-grid">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. MY LATEST BOOK */}
      <section className="insp-walkaway-section mm-paper">
        <div className="insp-container">
          <h2 className="mm-script mm-section-script">My Latest Poetry Publication</h2>
          <div className="insp-walkaway-grid">
            <div className="insp-walkaway-visual">
              <div className="insp-book-mockup-wrapper">
                <Link to="/books/caravan-to-the-cosmos">
                  <img
                    src={homeFeatures.caravan.thumb}
                    srcSet={`${homeFeatures.caravan.thumb} ${homeFeatures.caravan.width}w, ${homeFeatures.caravan.src} ${Math.round(homeFeatures.caravan.width * 1600 / 720)}w`}
                    sizes="(max-width: 992px) 280px, 340px"
                    width={homeFeatures.caravan.width}
                    height={homeFeatures.caravan.height}
                    alt={homeFeatures.caravan.alt}
                    loading="lazy"
                    decoding="async"
                    className="insp-book-mockup-img mm-feature-photo"
                  />
                </Link>
                <BookTags book={getBookById('caravan-to-the-cosmos') || {}} className="mm-book-tags--feature" />
              </div>
            </div>

            <div className="insp-walkaway-right">
              <h3 className="mm-book-title">
                Caravan to the <span className="mm-book-title-green">Cosmos</span>
              </h3>
              <p className="insp-section-subtitle">
                A mélange of melodic poems rendering the philosophy of the cosmos and its harmony, a stroll that
                feels like travelling through the ocean crust and out into space.
              </p>

              <ul className="insp-checklist">
                <li className="insp-checklist-item">
                  <FaCheck className="insp-check-icon" size={16} />
                  <div>
                    <strong>Cosmic philosophy:</strong> Poems on the harmony
                    of the universe, set against the panorama of the galaxies.
                  </div>
                </li>

                <li className="insp-checklist-item">
                  <FaCheck className="insp-check-icon" size={16} />
                  <div>
                    <strong>Many worlds in one book:</strong> Rooted in
                    theology, science, psychology, mythology, history, art and renaissance discovery.
                  </div>
                </li>

                <li className="insp-checklist-item">
                  <FaCheck className="insp-check-icon" size={16} />
                  <div>
                    <strong>Melodic verse:</strong> Rhapsodies written to be
                    read slowly, and returned to again and again.
                  </div>
                </li>
              </ul>

              <Link to="/books/caravan-to-the-cosmos" className="btn-insp-primary">
                Get the Book
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MY DEBUT BOOK */}
      <section className="insp-walkaway-section mm-paper mm-debut-section">
        <div className="insp-container">
          <h2 className="mm-script mm-section-script">My Debut Poetry Publication</h2>
          <div className="insp-walkaway-grid mm-debut-grid">
            <div className="insp-walkaway-visual">
              <div className="insp-book-mockup-wrapper">
                <Link to="/books/when-the-mystic-meets-a-starfish">
                  <img
                    src={homeFeatures.starfish.thumb}
                    srcSet={`${homeFeatures.starfish.thumb} ${homeFeatures.starfish.width}w, ${homeFeatures.starfish.src} ${Math.round(homeFeatures.starfish.width * 1600 / 720)}w`}
                    sizes="(max-width: 992px) 280px, 340px"
                    width={homeFeatures.starfish.width}
                    height={homeFeatures.starfish.height}
                    alt={homeFeatures.starfish.alt}
                    loading="lazy"
                    decoding="async"
                    className="insp-book-mockup-img mm-feature-photo"
                  />
                </Link>
                <BookTags book={getBookById('when-the-mystic-meets-a-starfish') || {}} className="mm-book-tags--feature" />
              </div>
            </div>

            <div className="insp-walkaway-right">
              <h3 className="mm-book-title">
                When the Mystic <span className="mm-book-title-green">Meets a Starfish</span>
              </h3>
              <p className="insp-section-subtitle">
                A collection of stirring, enchanting poems of mystical love, life and inspiration, written under
                the pen name _Inkling Ink as a panacea for every aching heart that has lost its hope in divinity.
              </p>

              <ul className="insp-checklist">
                <li className="insp-checklist-item">
                  <FaCheck className="insp-check-icon" size={16} />
                  <div>
                    <strong>Inspired by Rumi:</strong> Poems carrying the
                    grace and magic of Jalāl ad-Dīn Rūmī&rsquo;s mystical verse.
                  </div>
                </li>

                <li className="insp-checklist-item">
                  <FaCheck className="insp-check-icon" size={16} />
                  <div>
                    <strong>The Deepness:</strong> An invitation to dive deep
                    - for getting a pearl, you have to dive into the deep ocean.
                  </div>
                </li>

                <li className="insp-checklist-item">
                  <FaCheck className="insp-check-icon" size={16} />
                  <div>
                    <strong>Mystical light:</strong> Verses that traverse the
                    infinite darkness toward a light that lasts till eternity.
                  </div>
                </li>
              </ul>

              <Link to="/books/when-the-mystic-meets-a-starfish" className="btn-insp-primary">
                Get the Book
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MOMENTS: photo strip leading to the gallery */}
      <section className="mm-moments mm-paper">
        <div className="insp-container">
          <div className="mm-divider"><span>Moments with the books</span></div>
          <div className="mm-moments-strip">
            {homeMoments.map((photo) => (
              <Link key={photo.id} to="/gallery" className="mm-moments-item" aria-label={`${photo.alt}. Open the gallery`}>
                <img
                  src={photo.thumb}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                />
              </Link>
            ))}
          </div>
          <div className="mm-moments-link">
            <Link to="/gallery" className="mm-text-link">
              See the full gallery <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. STATS BAR */}
      <section className="mm-stats">
        <div className="insp-container">
          <div className="mm-divider mm-divider-light"><span>The poet in numbers</span></div>
          <div className="mm-stats-grid">
            <div>
              <strong>2</strong>
              <span>Published poetry collections</span>
            </div>
            <div>
              <strong>{libraryCount}</strong>
              <span>Libraries holding her books</span>
            </div>
            <div>
              <strong>{libraryFootprint.length}</strong>
              <span>Countries, five continents</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FROM HER PAGES (EXCERPTS) */}
      <section className="insp-excerpts-section" style={{ backgroundImage: `url(${pagesBackdrop})` }}>
        <div className="insp-container">
          <div className="insp-excerpts-panel">
            <div className="insp-excerpts-col">
              <h2 className="insp-excerpts-title">From Her Pages</h2>
              <span className="insp-excerpts-rule" />
              {pageExcerpts.slice(0, 3).map((ex) => (
                <figure key={ex.text} className="insp-excerpt">
                  <blockquote>‘{ex.text}’</blockquote>
                  <figcaption>
                    <em>{ex.book}</em>{ex.piece && `, ${ex.piece}`}
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="insp-excerpts-col">
              {pageExcerpts.slice(3).map((ex) => (
                <figure key={ex.text} className="insp-excerpt">
                  <blockquote>‘{ex.text}’</blockquote>
                  <figcaption>
                    <em>{ex.book}</em>{ex.piece && `, ${ex.piece}`}
                  </figcaption>
                </figure>
              ))}
              <Link to="/books" className="insp-text-link">
                Read the full collections <FaArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* IN THE PRESS & IN PRINT */}
      <section className="mm-press">
        <div className="insp-container">
          <div className="mm-divider"><span>In the press &amp; in print</span></div>
          <div className="mm-press-grid">
            <Link to="/interviews" className="mm-press-feature">
              <span className="mm-press-kind">{interviews[0].kind} &middot; {interviews[0].outlet}</span>
              <blockquote>&ldquo;{interviews[0].quotes[0]}&rdquo;</blockquote>
              <span className="mm-text-link">
                Read the interview <FaArrowRight size={11} />
              </span>
            </Link>

            <div className="mm-press-side">
              <Link to="/poems" className="mm-press-item">
                <span className="mm-press-kind">Published poem &middot; {publishedPoems[0].publication}</span>
                <strong className="mm-script">{publishedPoems[0].title}</strong>
              </Link>
              <Link to="/awards" className="mm-press-item">
                <span className="mm-press-kind">Award &middot; {awards[0].presenter}, {awards[0].year}</span>
                <strong>{awards[0].title}</strong>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* GLOBAL LITERARY FOOTPRINT */}
      <section className="mm-footprint-band">
        <div className="insp-container mm-footprint-band-grid">
          <div className="mm-footprint-band-copy">
            <span className="insp-eyebrow">GLOBAL LITERARY FOOTPRINT</span>
            <h2 className="mm-script">Words travel farther than oceans.</h2>
            <p>
              Her poetry now rests on the shelves of {libraryCount} libraries in {libraryFootprint.length} countries,
              from Harvard and Oxford&rsquo;s Bodleian to the Bibliotheca Alexandrina, Singapore and Taiwan.
            </p>
            <Link to="/global-footprint" className="btn-insp-primary">
              Explore the Journey <FaArrowRight size={12} />
            </Link>
          </div>
          <FootprintGlobe markers={footprintMarkers} interactive={false} />
        </div>
      </section>

      {/* 5. READER REVIEWS */}
      <section className="insp-reviews-section">
        <div className="insp-container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="insp-eyebrow">READER EXPERIENCES</span>
            <h2 className="insp-section-title">THESE BOOKS TOUCHED SOULS.</h2>
            <p className="insp-section-subtitle" style={{ margin: '0 auto' }}>
              Hear from readers who found solace, beauty, and quiet healing in Madhushree Das’s published pages.
            </p>
          </div>

          <VideoTestimonial />

          <ReviewSlider reviews={reviews} />

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/reviews" className="mm-text-link">
              Read all reviews <FaArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      {/* SUPPORT MY LITERARY JOURNEY */}
      <SupportBand />

      {/* 13. AUTHOR INQUIRY / CONTACT */}
      <section className="insp-letter-section">
        <div className="insp-container">
          <div className="insp-letter-grid">
            <div className="insp-letter-intro">
              <span className="insp-eyebrow">GET IN TOUCH</span>
              <h2 className="insp-letter-heading">Contact Madhushree Das</h2>
              <p className="insp-letter-lead">
                For book orders, events, interviews, or a note about her work. Every message is read and answered
                personally.
              </p>

              <div className="insp-letter-contacts">
                <a href="mailto:mystic.mithi25@gmail.com">
                  <span className="insp-letter-icon is-email"><FaEnvelope size={20} /></span>
                  <span>
                    <small>Email</small>
                    mystic.mithi25@gmail.com
                  </span>
                </a>
                <a href="https://www.instagram.com/mystic_mithi25" target="_blank" rel="noopener noreferrer">
                  <span className="insp-letter-icon is-instagram"><FaInstagram size={21} /></span>
                  <span>
                    <small>Instagram</small>
                    @mystic_mithi25
                  </span>
                </a>
                <a href={AUTHOR_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  <span className="insp-letter-icon is-linkedin"><FaLinkedinIn size={20} /></span>
                  <span>
                    <small>LinkedIn</small>
                    Madhushree Das
                  </span>
                </a>
                <a href={AUTHOR_LINKS.substack} target="_blank" rel="noopener noreferrer">
                  <span className="insp-letter-icon is-substack"><SiSubstack size={18} /></span>
                  <span>
                    <small>Substack</small>
                    @mysticmithi
                  </span>
                </a>
                <a href={AUTHOR_LINKS.yourquote} target="_blank" rel="noopener noreferrer">
                  <span className="insp-letter-icon is-yourquote"><YourQuoteIcon size={20} /></span>
                  <span>
                    <small>YourQuote</small>
                    Quotes and short poems
                  </span>
                </a>
              </div>
            </div>

            <div className="insp-letter-form-wrap">
              {contactSubmitted ? (
                <div className="insp-letter-sent">
                  <span><FaCheck size={16} /></span>
                  <h3>Message sent.</h3>
                  <p>Thank you for reaching out. You&rsquo;ll receive a reply by email soon.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="insp-letter-form">
                  <h3 className="insp-letter-form-title">Send a message</h3>
                  <label className="insp-letter-field">
                    <span>What&rsquo;s this about?</span>
                    <select
                      value={contactForm.topic}
                      onChange={(e) => setContactForm({ ...contactForm, topic: e.target.value })}
                    >
                      <option>Book order</option>
                      <option>Event or interview</option>
                      <option>Reader message</option>
                      <option>Something else</option>
                    </select>
                  </label>

                  <div className="insp-letter-row">
                    <label className="insp-letter-field">
                      <span>Name</span>
                      <input
                        type="text"
                        placeholder="Your full name"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </label>
                    <label className="insp-letter-field">
                      <span>Email</span>
                      <input
                        type="email"
                        placeholder="you@example.com"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      />
                    </label>
                  </div>
                  <label className="insp-letter-field">
                    <span>Message</span>
                    <textarea
                      rows={4}
                      placeholder="Tell us a little about what you need..."
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    />
                  </label>
                  <button type="submit" className="insp-letter-submit">
                    Send Message <FaPaperPlane size={12} />
                  </button>
                  <p className="insp-letter-note">Your details are never shared.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
