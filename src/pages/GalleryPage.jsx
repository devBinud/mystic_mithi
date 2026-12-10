import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import PageHeader, { EmptyNote } from '../components/PageHeader';
import PhotoSections from '../components/PhotoSections';
import { galleryGroups } from '../data/photos';

const hasPhotos = galleryGroups.some((g) => g.photos.length > 0);

export default function GalleryPage() {
  return (
    <div className="insp-page-wrapper mm-section-page">
      <div className="insp-container">
        <PageHeader eyebrow="THROUGH THE LENS" title="Gallery.">
          A glimpse into my journey with words.
        </PageHeader>

        {hasPhotos ? (
          <PhotoSections groups={galleryGroups} />
        ) : (
          <EmptyNote>Photos will be added here soon.</EmptyNote>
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
    </div>
  );
}
