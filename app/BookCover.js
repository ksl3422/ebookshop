export default function BookCover({ book, large = false }) {
  return (
    <div
      className={large ? "cover cover-large" : "cover"}
      style={{ background: `linear-gradient(135deg, ${book.colors[0]}, ${book.colors[1]})` }}
    >
      {book.badge && <span className="badge">{book.badge}</span>}
      <span className="cover-title">{book.title}</span>
      <span className="cover-author">{book.author}</span>
    </div>
  );
}
