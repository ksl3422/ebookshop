import Link from "next/link";
import BookCover from "./BookCover";
import { categoryName } from "../lib/books";
import { won, discountRate } from "../lib/format";

export default function BookCard({ book }) {
  return (
    <Link href={`/books/${book.id}`} className="card">
      <BookCover book={book} />
      <div className="card-body">
        <span className="muted small">{categoryName(book.category)}</span>
        <h3 className="card-title">{book.title}</h3>
        <p className="muted small">{book.author}</p>
        <p className="price">
          <span className="discount">{discountRate(book)}%</span>
          <strong>{won(book.salePrice)}</strong>
          <del className="muted small">{won(book.price)}</del>
        </p>
      </div>
    </Link>
  );
}
