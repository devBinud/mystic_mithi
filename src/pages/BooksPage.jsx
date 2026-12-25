import { useState } from 'react';
import { getBooks } from '../admin/adminStore';
import BookCard from '../components/BookCard';
import SupportBand from '../components/SupportBand';
import PhotoSections from '../components/PhotoSections';
import { bookPhotoGroups } from '../data/photos';

export default function BooksPage() {
  const [books] = useState(getBooks);
  const [selectedGenre, setSelectedGenre] = useState('All');

  const genres = ['All', ...new Set(books.map((b) => b.genre))];

  const filteredBooks = selectedGenre === 'All'
    ? books
    : books.filter((b) => b.genre === selectedGenre);

  return (
    <div className="insp-page-wrapper mm-paper" style={{ paddingTop: '2.5rem' }}>
      <div className="insp-container" style={{ paddingBottom: '6rem' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span className="insp-eyebrow">PUBLISHED WORKS & MASTERPIECES</span>
          <h1 className="insp-section-title" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)' }}>
            EXPLORE THE BOOKS.
          </h1>
          <p className="insp-section-subtitle" style={{ margin: '0 auto', maxWidth: '650px' }}>
            Immerse yourself in soul-stirring poetry, philosophical narratives, and reflective prose written by Madhushree Das (Mystic Mithi), published under her pen name _Inkling Ink. Order your paperback or hardcover copy directly.
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '3rem' }}>
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              style={{
                padding: '0.55rem 1.25rem',
                borderRadius: '30px',
                border: '1px solid',
                borderColor: selectedGenre === genre ? 'var(--primary)' : 'var(--border-ui)',
                background: selectedGenre === genre ? 'var(--primary)' : 'var(--butter-cream)',
                color: selectedGenre === genre ? '#FFFFFF' : 'var(--text-heading)',
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        <div className="insp-product-grid">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>

        {/* Excerpt & Sample Poems */}
        <section className="mm-samples-section" aria-labelledby="mm-samples-heading">
          <div className="mm-samples-head">
            <h2 id="mm-samples-heading" className="mm-script mm-section-script mm-samples-title">
              Excerpt &amp; Sample Poems
            </h2>
            <div className="mm-samples-rule" aria-hidden="true" />
          </div>

          <div className="mm-samples-grid">
            {/* Excerpt 1: When the Mystic Meets a Starfish */}
            <article className="mm-sample-card is-excerpt is-starfish">
              <span className="mm-sample-kicker">Excerpt From The Book</span>
              <h3 className="mm-sample-book">When the Mystic Meets a Starfish</h3>
              <span className="mm-sample-quote-mark" aria-hidden="true">&ldquo;</span>
              <blockquote className="mm-sample-verse">
                And I am,<br />
                I am a deaf man.<br />
                We embraced in such a symphony,<br />
                That&rsquo;s all the galaxies in the universe,<br />
                Aligned with celestial euphony.
              </blockquote>
              <footer className="mm-sample-footer">
                <span>Book Title:</span> When the Mystic Meets a Starfish
              </footer>
            </article>

            {/* Excerpt 2: Caravan to the Cosmos */}
            <article className="mm-sample-card is-excerpt is-caravan">
              <span className="mm-sample-kicker">Excerpt From The Book</span>
              <h3 className="mm-sample-book">Caravan to the Cosmos</h3>
              <span className="mm-sample-quote-mark" aria-hidden="true">&ldquo;</span>
              <blockquote className="mm-sample-verse">
                When we collide<br />
                in a current of<br />
                the colossal tide,<br />
                Even the cosmos divide<br />
                Far an empyrean abide.
              </blockquote>
              <footer className="mm-sample-footer">
                <span>Book Title:</span> Caravan to the Cosmos
              </footer>
            </article>

            {/* Sample Poem 1: Seasons */}
            <article className="mm-sample-card is-poem is-seasons">
              <span className="mm-sample-kicker">SAMPLE POEM &ndash; SEASONS</span>
              <span className="mm-sample-from">FROM THE BOOK</span>
              <h3 className="mm-sample-book is-caps">WHEN THE MYSTIC MEETS A STARFISH</h3>
              <div className="mm-sample-divider" aria-hidden="true" />
              <blockquote className="mm-sample-verse">
                While I fade ;<br />
                you dazzle .<br />
                <span className="mm-stanza-break" />
                All the while,<br />
                we were<br />
                beautiful seasons.
              </blockquote>
              <footer className="mm-sample-footer">
                <span>Author:</span> Madhushree Das
              </footer>
            </article>

            {/* Sample Poem 2: Story */}
            <article className="mm-sample-card is-poem is-story">
              <span className="mm-sample-kicker">SAMPLE POEM &ndash; STORY</span>
              <span className="mm-sample-from">FROM THE BOOK</span>
              <h3 className="mm-sample-book is-caps">CARAVAN TO THE COSMOS</h3>
              <div className="mm-sample-divider" aria-hidden="true" />
              <blockquote className="mm-sample-verse">
                She was poetry<br />
                And<br />
                He was prose.<br />
                A never-setting sun,<br />
                A never-ending moon.<br />
                A scarlet heart<br />
                In an<br />
                Emerald soul.
              </blockquote>
              <footer className="mm-sample-footer">
                <span>Author:</span> Madhushree Das
              </footer>
            </article>
          </div>
        </section>

        {/* Book Cover Art & Book Photography: the cover paintings, then the book photographs, each with its credit */}
        <div className="mm-books-photos">
          <PhotoSections groups={bookPhotoGroups} />
        </div>
      </div>

      <SupportBand lead="Want to support the poetry beyond buying a book? Contribute once, subscribe to my letters, or become a monthly patron." />
    </div>
  );
}
