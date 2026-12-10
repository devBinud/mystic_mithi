import { useState } from 'react';
import { FaExpand } from 'react-icons/fa6';
import Lightbox from './Lightbox';

// Photo groups (see src/data/photos.js) as tiled sections that open full size in one shared viewer.
// A group may have a `label` (shown as a script heading), `coverArt` ({ photos, credit }, shown whole
// above the tiles), `threeAcross`, and `uncropped` (keep each image whole instead of 3:4 tiles).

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

// Each section remembers where its images start in the flat list the viewer steps through:
// its cover paintings (if any) first, then its photos.
function layout(groups) {
  let offset = 0;
  const sections = groups
    .filter((g) => g.photos.length > 0 || g.coverArt?.photos.length > 0)
    .map((g) => {
      const art = g.coverArt?.photos ?? [];
      const section = { ...g, artStart: offset, start: offset + art.length };
      offset += art.length + g.photos.length;
      return section;
    });
  // The tiles carry no captions, so the full-size view doesn't either.
  const photos = sections
    .flatMap((s) => [...(s.coverArt?.photos ?? []), ...s.photos])
    .map((p) => ({ ...p, caption: undefined }));
  return { sections, photos };
}

export default function PhotoSections({ groups }) {
  const [open, setOpen] = useState(-1);
  const { sections, photos } = layout(groups);

  return (
    <>
      {sections.map((section) => (
        <section
          key={section.id}
          className="mm-gal-section"
          aria-labelledby={section.label ? `mm-gal-${section.id}` : undefined}
          aria-label={section.label ? undefined : section.ariaLabel}
        >
          {section.label && (
            <h2 id={`mm-gal-${section.id}`} className="mm-script mm-section-script">{section.label}</h2>
          )}
          {section.coverArt && (
            <figure className="mm-gal-art">
              <div className="mm-gal-row">
                {section.coverArt.photos.map((photo, i) => (
                  <Tile
                    key={photo.id}
                    photo={photo}
                    uncropped
                    onOpen={() => setOpen(section.artStart + i)}
                  />
                ))}
              </div>
              <figcaption>{section.coverArt.credit}</figcaption>
            </figure>
          )}
          {section.photos.length > 0 && (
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
          )}
        </section>
      ))}

      <Lightbox photos={photos} index={open} onChange={setOpen} />
    </>
  );
}
