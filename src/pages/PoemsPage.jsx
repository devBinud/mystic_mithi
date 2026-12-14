import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import PageHeader from '../components/PageHeader';
import Lightbox from '../components/Lightbox';
import { publishedPoems } from '../data/portfolio';
import { pagePhotos } from '../data/photos';

export default function PoemsPage() {
  const [open, setOpen] = useState(-1);

  return (
    <div className="insp-page-wrapper mm-section-page mm-sky-page">
      <div className="insp-container">
        <PageHeader eyebrow="IN PRINT" title="Published Poems.">
          Individual poems by Madhushree Das (Mystic Mithi) that have found a home in literary magazines and journals.
        </PageHeader>

        <div className="mm-poem-list">
          {publishedPoems.map((poem) => (
            <article key={poem.id} className="mm-poem">
              <span className="mm-poem-meta">
                {poem.publication}
                {poem.date && ` · ${poem.date}`}
              </span>
              <h2 className="mm-poem-title mm-script">{poem.title}</h2>
              {poem.excerpt && <blockquote className="mm-poem-excerpt">{poem.excerpt}</blockquote>}
              {poem.link && (
                <a href={poem.link} target="_blank" rel="noopener noreferrer" className="mm-text-link">
                  Read the poem <FaArrowUpRightFromSquare size={11} />
                </a>
              )}
            </article>
          ))}
        </div>

        {pagePhotos.length > 0 && (
          <section className="mm-pages-section" aria-labelledby="mm-pages-title">
            <div className="mm-divider"><span id="mm-pages-title">From the pages of her books</span></div>
            <p className="mm-pages-intro">
              A few poems from her two collections, photographed on the page. Tap any page to read it in full.
            </p>
            <div className="mm-pages-grid">
              {pagePhotos.map((page, i) => (
                <button key={page.id} type="button" className="mm-page-photo" onClick={() => setOpen(i)}>
                  <span className="mm-page-photo-media">
                    <img
                      src={page.thumb}
                      alt={page.alt}
                      loading="lazy"
                      decoding="async"
                      style={page.position ? { objectPosition: page.position } : undefined}
                    />
                  </span>
                  <span className="mm-page-photo-title mm-script">{page.caption}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        <div className="mm-page-cta">
          <p>Looking for more of her verse?</p>
          <Link to="/books" className="btn-insp-primary">
            Explore the Collections <FaArrowRight size={12} />
          </Link>
        </div>
      </div>

      <Lightbox photos={pagePhotos} index={open} onChange={setOpen} />
    </div>
  );
}
