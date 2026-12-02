import Link from "next/link";
import { notFound } from "next/navigation";
import BookCard from "../../BookCard";
import BookCover from "../../BookCover";
import AddToCartButton from "../../cart/AddToCartButton";
import { books, getBook, categoryName, relatedBooks } from "../../../lib/books";
import { won, discountRate } from "../../../lib/format";

// 빌드 시 모든 책 페이지를 미리 생성 (DB 연결 전 정적 페이지)
export function generateStaticParams() {
  return books.map((b) => ({ id: String(b.id) }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const book = getBook(id);
  if (!book) return {};
  return {
    title: `${book.title} - ${book.author} | 북스토어`,
    description: book.description,
  };
}

export default async function BookDetail({ params }) {
  const { id } = await params;
  const book = getBook(id);
  if (!book) notFound();

  return (
    <div className="container detail">
      <nav className="breadcrumb muted small">
        <Link href="/">홈</Link> › <Link href={`/books?category=${book.category}`}>{categoryName(book.category)}</Link> › <span>{book.title}</span>
      </nav>

      <section className="detail-top">
        <div className="detail-cover">
          <BookCover book={book} large />
        </div>

        <div className="detail-info">
          <Link href={`/books?category=${book.category}`} className="chip">{categoryName(book.category)}</Link>
          <h1 className="detail-title">{book.title}</h1>
          <p className="muted">{book.author} 저 · {book.publisher} · {book.publishedAt}</p>

          <div className="detail-price">
            <p className="muted small">정가 <del>{won(book.price)}</del></p>
            <p className="price big">
              <span className="discount">{discountRate(book)}%</span>
              <strong>{won(book.salePrice)}</strong>
            </p>
          </div>

          <dl className="spec">
            <dt>파일 형식</dt><dd>{book.format}</dd>
            <dt>용량</dt><dd>{book.fileSize}</dd>
            <dt>쪽수</dt><dd>{book.pages}쪽</dd>
            <dt>이용 환경</dt><dd>PC · 스마트폰 · 태블릿</dd>
          </dl>

          <div className="actions">
            <AddToCartButton bookId={book.id} />
            <button type="button" className="btn-primary btn-block" disabled title="결제 기능 준비 중">바로 구매</button>
          </div>
          <p className="muted small">※ 결제 기능은 준비 중입니다.</p>
        </div>
      </section>

      <section className="section-block">
        <h2>책 소개</h2>
        <p className="desc">{book.description}</p>
      </section>

      <section className="section-block">
        <h2>목차</h2>
        <ol className="toc">
          {book.toc.map((t) => <li key={t}>{t}</li>)}
        </ol>
      </section>

      <section className="section-block">
        <h2>함께 보면 좋은 책</h2>
        <div className="grid">
          {relatedBooks(book).map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </section>
    </div>
  );
}
