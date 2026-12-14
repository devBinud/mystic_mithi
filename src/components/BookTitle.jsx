// A book title with its closing words ("Meets a Starfish", "Cosmos") in the
// sea green used on the home page. Books without a titleAccent show plainly.
export default function BookTitle({ book }) {
  const { title, titleAccent } = book;
  const at = titleAccent ? title.lastIndexOf(titleAccent) : -1;
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="mm-book-title-green">{titleAccent}</span>
      {title.slice(at + titleAccent.length)}
    </>
  );
}
