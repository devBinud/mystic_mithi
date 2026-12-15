import { bookTags } from '../admin/adminStore';

// "POETRY | FREE VERSE | ENGLISH": genre, form and language of a book.
export default function BookTags({ book, className = '' }) {
  const tags = bookTags(book);
  if (!tags.length) return null;

  return (
    <p className={`mm-book-tags ${className}`.trim()}>
      {tags.map((tag, i) => (
        <span key={tag}>
          {i > 0 && <span className="mm-book-tags-sep" aria-hidden="true">|</span>}
          {tag}
        </span>
      ))}
    </p>
  );
}
