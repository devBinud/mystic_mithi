import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaExpand } from 'react-icons/fa6';
import PageHeader, { EmptyNote } from '../components/PageHeader';
import Lightbox from '../components/Lightbox';
import { galleryGroups } from '../data/photos';

const ALL = 'all';
const allPhotos = galleryGroups.flatMap((g) => g.photos);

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
  const [filter, setFilter] = useState(ALL);
  const [open, setOpen] = useState(-1);
  const columnCount = useColumnCount();

  const photos = useMemo(
    () => (filter === ALL ? allPhotos : galleryGroups.find((g) => g.id === filter).photos),
    [filter]
  );
  const columns = useMemo(() => toColumns(photos, columnCount), [photos, columnCount]);
  // The gallery shows photos only, so the full-size view carries no caption either.
  const viewerPhotos = useMemo(() => photos.map((p) => ({ ...p, caption: undefined })), [photos]);

  const tabs = [
    { id: ALL, label: 'All', count: allPhotos.length },
    ...galleryGroups.map((g) => ({ id: g.id, label: g.label, count: g.photos.length }))
  ];

  const choose = (id) => {
    setFilter(id);
    setOpen(-1);
  };

  return (
    <div className="insp-page-wrapper mm-section-page">
      <div className="insp-container">
        <PageHeader eyebrow="MOMENTS" title="Gallery.">
          The poet, her two collections, and the poems inside them, photographed among flowers, music and old walls.
        </PageHeader>

        {allPhotos.length === 0 ? (
          <EmptyNote>Photos will be added here soon.</EmptyNote>
        ) : (
          <>
            <div className="mm-gallery-tabs" role="group" aria-label="Filter photos">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={filter === t.id ? 'is-active' : ''}
                  aria-pressed={filter === t.id}
                  onClick={() => choose(t.id)}
                >
                  {t.label} <span>{t.count}</span>
                </button>
              ))}
            </div>

            <div className="mm-masonry" key={filter} style={{ '--cols': columnCount }}>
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
