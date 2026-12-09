import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaExpand } from 'react-icons/fa6';
import PageHeader, { EmptyNote } from '../components/PageHeader';
import Lightbox from '../components/Lightbox';
import { galleryGroups } from '../data/photos';

// Each section remembers where its photos start in the flat list the lightbox steps through.
let offset = 0;
const sections = galleryGroups
  .filter((g) => g.photos.length > 0)
  .map((g) => {
    const section = { ...g, start: offset };
    offset += g.photos.length;
    return section;
  });

const photos = sections.flatMap((s) => s.photos);
// The gallery shows photos only, so the full-size view carries no caption either.
const viewerPhotos = photos.map((p) => ({ ...p, caption: undefined }));

function Tile({ photo, uncropped, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  const ratio = photo.width / photo.height;
  return (
    <button
      type="button"
      className={`mm-gal-tile${loaded ? ' is-loaded' : ''}`}
      onClick={onOpen}
      aria-label={`View larger: ${photo.alt}`}
      style={uncropped ? { '--ar': ratio, aspectRatio: `${photo.width} / ${photo.height}` } : undefined}
    >
      <img
        src={photo.thumb}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        style={!uncropped && photo.position ? { objectPosition: photo.position } : undefined}
      />
      <span className="mm-gal-zoom" aria-hidden="true">
        <FaExpand size={13} />
      </span>
    </button>
  );
}

export default function GalleryPage() {
  const [open, setOpen] = useState(-1);

  return (
    <div className="insp-page-wrapper mm-section-page">
      <div className="insp-container">
        <PageHeader eyebrow="THROUGH THE LENS" title="Gallery.">
          A glimpse into my journey with words.
        </PageHeader>

        {photos.length === 0 ? (
          <EmptyNote>Photos will be added here soon.</EmptyNote>
        ) : (
          sections.map((section) => (
            <section key={section.id} className="mm-gal-section" aria-labelledby={`mm-gal-${section.id}`}>
              <div className="mm-divider">
                <span id={`mm-gal-${section.id}`}>{section.label}</span>
              </div>
              <div className={section.uncropped ? 'mm-gal-row' : `mm-gal-set${section.threeAcross ? ' is-three' : ''}`}>
                {section.photos.map((photo, i) => (
                  <Tile
                    key={photo.id}
                    photo={photo}
                    uncropped={section.uncropped}
                    onOpen={() => setOpen(section.start + i)}
                  />
                ))}
              </div>
            </section>
          ))
        )}

        <div className="mm-page-cta">
          <p>Want to read what&rsquo;s inside the pages?</p>
          <div className="mm-page-cta-actions">
            <Link to="/poems" className="btn-insp-primary">
              Read a Poem <FaArrowRight size={12} />
            </Link>
            <Link to="/books" className="btn-insp-secondary">
              Explore the Books
            </Link>
          </div>
        </div>
      </div>

      <Lightbox photos={viewerPhotos} index={open} onChange={setOpen} />
    </div>
  );
}
