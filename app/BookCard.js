import { categoryName } from "../lib/books";

const won = (n) => n.toLocaleString("ko-KR") + "원";

export default function BookCard({ book }) {
  const discount = Math.round((1 - book.salePrice / book.price) * 100);
  return (
    <article className="card">
      <div
        className="cover"
        style={{ background: `linear-gradient(135deg, ${book.colors[0]}, ${book.colors[1]})` }}
      >
        {book.badge && <span className="badge">{book.badge}</span>}
        <span className="cover-title">{book.title}</span>
        <span className="cover-author">{book.author}</span>
      </div>
      <div className="card-body">
        <span className="muted small">{categoryName(book.category)}</span>
        <h3 className="card-title">{book.title}</h3>
        <p className="muted small">{book.author}</p>
        <p className="price">
          <span className="discount">{discount}%</span>
          <strong>{won(book.salePrice)}</strong>
          <del className="muted small">{won(book.price)}</del>
        </p>
      </div>
    </article>
  );
}
