import { useState, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaStar, FaArrowLeft, FaTruck, FaShieldHalved, FaAmazon, FaGoodreadsG, FaGoogle, FaBook } from 'react-icons/fa6';
import { getBookById, getBookPrice, bookTags } from '../admin/adminStore';
import { bookLinks } from '../data/portfolio';
import { bookPhotos } from '../data/photos';
import Lightbox from '../components/Lightbox';
import BookTitle from '../components/BookTitle';
import { useCart } from '../cart/useCart';
import { BOOK_FORMATS } from '../cart/cartContext';

const STORE_ICONS = { Amazon: FaAmazon, Goodreads: FaGoodreadsG, Google: FaGoogle };

export default function BookDetailPage() {
  const { id } = useParams();
  const book = useMemo(() => getBookById(id), [id]);
  const [selectedFormat, setSelectedFormat] = useState('Paperback');
  const [view, setView] = useState(0);
  const [zoom, setZoom] = useState(-1);
  const { addItem } = useCart();
  const navigate = useNavigate();

  if (!book) {
    return (
      <div className="insp-page-wrapper" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="insp-container">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem' }}>Book Not Found</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>The book you are looking for does not exist or has been removed.</p>
          <Link to="/books" className="btn-insp-primary">
            <FaArrowLeft size={12} /> Return to Books
          </Link>
        </div>
      </div>
    );
  }

  const price = getBookPrice(book, selectedFormat);
  // Front cover first (from the book record), then the back cover and photographs.
  const views = [
    { id: 'front', src: book.image, thumb: book.image, alt: book.title, caption: 'Front cover' },
    ...(bookPhotos[book.id] || [])
  ];
  const shown = views[Math.min(view, views.length - 1)];

  return (
    <div className={`insp-page-wrapper mm-paper mm-book-page mm-book-${book.id}`} style={{ paddingTop: '2.5rem', paddingBottom: '6rem' }}>
      <div className="insp-container">
        {/* Breadcrumb */}
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/books" className="insp-text-link" style={{ fontSize: '0.82rem', gap: '6px' }}>
            <FaArrowLeft size={11} /> Back to All Books
          </Link>
        </div>

        {/* 2-Column Book Grid */}
        <div className="mm-book-detail-grid">
          {/* Left Column: Cover & Quick Buy */}
          <div>
            <div className={`mm-detail-cover${shown.id === 'front' ? '' : ' is-photo'}`}>
              <div className="mm-detail-cover-stack">
                <button
                  type="button"
                  className="mm-detail-zoom"
                  onClick={() => setZoom(views.indexOf(shown))}
                  aria-label={`View larger: ${shown.alt}`}
                >
                  <img src={shown.src} alt={shown.alt} className="mm-cover-img" />
                </button>

                {/* Under the cover and in line with its left edge, as on sudhamurty.in */}
                <p className="mm-book-tags">
                  {bookTags(book).map((tag, i) => (
                    <span key={tag}>
                      {i > 0 && <span className="mm-book-tags-sep" aria-hidden="true">|</span>}
                      {tag}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            {views.length > 1 && (
              <div className="mm-detail-thumbs" role="group" aria-label="More views of this book">
                {views.map((v, i) => (
                  <button
                    key={v.id}
                    type="button"
                    className={v === shown ? 'is-active' : ''}
                    aria-pressed={v === shown}
                    aria-label={v.caption || v.alt}
                    title={v.caption || v.alt}
                    onClick={() => setView(i)}
                  >
                    <img src={v.thumb} alt="" loading="lazy" decoding="async" />
                  </button>
                ))}
              </div>
            )}

            {/* Guarantees Box */}
            <div className="mm-book-guarantees">
              <div className="mm-book-guarantee">
                <FaTruck size={18} color="var(--primary)" />
                <span className="mm-book-guarantee-text">Fast Doorstep Delivery</span>
              </div>
              <div className="mm-book-guarantee">
                <FaShieldHalved size={18} color="var(--primary)" />
                <span className="mm-book-guarantee-text">Signed Copy Available</span>
              </div>
            </div>
          </div>

          {/* Right Column: Book Details */}
          <div>
            <h1 className="mm-book-detail-title" style={{ fontFamily: 'var(--font-script)', fontSize: 'clamp(2.5rem, 4.5vw, 3.6rem)', fontWeight: 400, WebkitTextStroke: '0.025em currentColor', color: 'var(--primary)', margin: '0 0 0.5rem 0', textTransform: 'none', letterSpacing: '0.005em', lineHeight: 1.15 }}>
              <BookTitle book={book} />
            </h1>
            <p className="mm-book-subtitle" style={{ fontSize: '1.1rem', fontStyle: 'italic', margin: '0 0 1.25rem 0' }}>
              {book.subtitle}
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.75rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-ui)', flexWrap: 'wrap' }}>
              {book.rating ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--primary)', fontSize: '0.95rem' }}>
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={14} />
                  ))}
                  <strong style={{ color: 'var(--text-heading)', marginLeft: '4px' }}>{book.rating}</strong>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>({book.reviewsCount} reader reviews)</span>
                </div>
              ) : null}
              <div style={{ fontSize: '0.85rem', color: 'var(--text-body)' }}>
                By <strong style={{ color: 'var(--text-heading)' }}>{book.author}</strong>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#166534', background: '#e6f7ec', padding: '0.2rem 0.65rem', borderRadius: '4px', fontWeight: 700 }}>
                {book.inStock ? 'In Stock (Direct Dispatch)' : 'Out of Stock'}
              </div>
            </div>

            {/* Pricing Section */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '2rem' }}>
              <span style={{ fontFamily: 'var(--font-numbers)', fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.02em' }}>
                ₹{price}
              </span>
              {book.originalPrice && book.originalPrice > price && (
                <>
                  <span style={{ fontFamily: 'var(--font-numbers)', textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '1.25rem' }}>
                    ₹{book.originalPrice}
                  </span>
                  <span style={{ fontFamily: 'var(--font-numbers)', background: 'var(--accent-light)', color: 'var(--primary)', padding: '0.25rem 0.65rem', borderRadius: '4px', fontSize: '0.78rem', fontWeight: 800 }}>
                    Save {Math.round(((book.originalPrice - price) / book.originalPrice) * 100)}%
                  </span>
                </>
              )}
            </div>

            {/* Format Selector */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.65rem', color: 'var(--text-heading)' }}>
                Select Format:
              </label>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {(book.formats?.length ? book.formats : BOOK_FORMATS).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setSelectedFormat(fmt)}
                    style={{
                      padding: '0.65rem 1.25rem',
                      borderRadius: '6px',
                      border: '1px solid',
                      borderColor: selectedFormat === fmt ? 'var(--primary)' : 'var(--border-ui)',
                      background: selectedFormat === fmt ? '#FCEFCB' : 'var(--butter-cream)',
                      color: selectedFormat === fmt ? 'var(--primary)' : 'var(--text-heading)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      boxShadow: selectedFormat === fmt ? '0 4px 12px rgba(224,98,54,0.15)' : 'none'
                    }}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn-insp-primary"
                style={{ padding: '0.85rem 2.25rem', fontSize: '0.925rem' }}
                onClick={() => addItem(book, selectedFormat)}
              >
                Add to Cart
              </button>
              <button
                type="button"
                className="mm-btn-outline"
                onClick={() => {
                  addItem(book, selectedFormat, 1, { openDrawer: false });
                  navigate('/checkout');
                }}
              >
                Buy Now
              </button>
            </div>

            {/* Other stores */}
            {bookLinks[book.id]?.length > 0 && (
              <div className="mm-book-stores">
                <span>Also available on</span>
                <div>
                  {bookLinks[book.id].map(({ store, url }) => {
                    const Icon = STORE_ICONS[store] || FaBook;
                    return (
                      <a key={store} href={url} target="_blank" rel="noopener noreferrer">
                        <Icon size={14} /> {store}
                      </a>
                    );
                  })}
                </div>
                <p>Other stores set their own prices, so they may differ from the price here.</p>
              </div>
            )}

            {/* Synopsis */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-name)', fontSize: '1.4rem', fontWeight: 400, color: 'var(--primary)', marginBottom: '0.85rem', textTransform: 'uppercase' }}>
                Book Synopsis
              </h3>
              <p style={{ fontSize: '0.985rem', lineHeight: '1.8', color: 'var(--text-body)', whiteSpace: 'pre-line' }}>
                {book.description}
              </p>
            </div>

            {/* Book Specifications */}
            <div>
              <h4 style={{ fontFamily: 'var(--font-name)', fontSize: '1.15rem', fontWeight: 400, color: 'var(--primary)', margin: '0 0 1rem 0', textTransform: 'uppercase' }}>
                Publication Details
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', fontSize: '0.88rem' }}>
                {[
                  ['Author', book.author],
                  ['Publisher', book.publisher],
                  ['Pages', book.pages ? `${book.pages} Pages` : ''],
                  ['Language', book.language],
                  ['Format', book.format],
                  ['Published', book.publishedYear],
                  ['ISBN', book.isbn && book.isbn !== 'N/A' ? book.isbn : '']
                ]
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label}>
                      <span style={{ color: 'var(--text-muted)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>{label}</span>
                      <strong style={{ color: 'var(--text-heading)' }}>{value}</strong>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Lightbox photos={views} index={zoom} onChange={setZoom} />
    </div>
  );
}
