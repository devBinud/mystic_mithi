import { useState } from 'react';
import { FaExpand, FaInstagram } from 'react-icons/fa6';
import Lightbox from './Lightbox';

// Photo groups (see src/data/photos.js) as tiled sections that open full size in one shared viewer.
// A group may have a `label` (shown as a script heading), `coverArt` ({ photos, credits }, shown whole
// above the tiles; a credit is plain text, or a profile { role, name, place, handle, href }), `threeAcross`,
// and `uncropped` (keep each image whole instead of 3:4 tiles).

// A credit under a pair of images: a plain line, or a creator's profile with their Instagram and a
// button to their page.
function Credit({ credit }) {
  if (typeof credit === 'string') return <span className="mm-gal-credit-line">{credit}</span>;
  const { role, name, place, handle, href } = credit;
  return (
    <span className="mm-gal-profile">
      <span className="mm-gal-profile-role">{role}</span>
      <span className="mm-gal-profile-title">
        <span className="mm-gal-profile-name">{name}</span>
        {place && <span className="mm-gal-profile-place">({place})</span>}
      </span>
      {(handle || href) && (
        <span className="mm-gal-profile-links">
          {handle && (
            <span className="mm-gal-profile-handle">
              <FaInstagram size={17} aria-hidden="true" />
              {handle}
            </span>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="mm-gal-profile-btn"
              aria-label={`View ${name}'s Instagram profile (opens in a new tab)`}
            >
              View Profile
            </a>
          )}
        </span>
      )}
    </span>
  );
}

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
              <figcaption>
                {section.coverArt.credits.map((credit) => (
                  <Credit key={typeof credit === 'string' ? credit : credit.name} credit={credit} />
                ))}
              </figcaption>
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
