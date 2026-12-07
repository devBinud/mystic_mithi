import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaExpand } from 'react-icons/fa6';
import PageHeader, { EmptyNote } from '../components/PageHeader';
import Lightbox from '../components/Lightbox';
import { galleryGroups } from '../data/photos';

const photos = galleryGroups.flatMap((g) => g.photos);
// The gallery shows photos only, so the full-size view carries no caption either.
const viewerPhotos = photos.map((p) => ({ ...p, caption: undefined }));

function columnsFor(width) {
  if (width >= 1100) return 4;
  if (width >= 760) return 3;
  return 2;
}

function useColumnCount() {
  const [count, setCount] = useState(() => (typeof window === 'undefined' ? 4 : columnsFor(window.innerWidth)));
  useEffect(() => {
    const onResize = () => setCount(columnsFor(window.innerWidth));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return count;
}

// Masonry: each photo goes to the currently shortest column, so columns stay even
// and the order still reads roughly left to right (which keeps the lightbox in step).
function toColumns(photos, count) {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] }));
  photos.forEach((photo, index) => {
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a));
    shortest.items.push({ photo, index });
    shortest.height += photo.height / photo.width;
  });
  return columns.map((c) => c.items);
}

function Tile({ photo, onOpen }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      type="button"
      className={`mm-masonry-item${loaded ? ' is-loaded' : ''}`}
      onClick={onOpen}
      aria-label={`View larger: ${photo.alt}`}
      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      <img
        src={photo.thumb}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
      />
      <span className="mm-masonry-zoom" aria-hidden="true">
        <FaExpand size={13} />
      </span>
    </button>
  );
}

export default function GalleryPage() {
  const [open, setOpen] = useState(-1);
  const columnCount = useColumnCount();
  const columns = useMemo(() => toColumns(photos, columnCount), [columnCount]);

  return (
    <div className="insp-page-wrapper mm-section-page">
      <div className="insp-container">
        <PageHeader eyebrow="THROUGH THE LENS" title="Gallery.">
          A glimpse into my journey with words.
        </PageHeader>

        {photos.length === 0 ? (
          <EmptyNote>Photos will be added here soon.</EmptyNote>
        ) : (
          <>
            <div className="mm-masonry" style={{ '--cols': columnCount }}>
              {columns.map((items, c) => (
                <div key={c} className="mm-masonry-col">
                  {items.map(({ photo, index }) => (
                    <Tile key={photo.id} photo={photo} onOpen={() => setOpen(index)} />
                  ))}
                </div>
              ))}
            </div>
          </>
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
