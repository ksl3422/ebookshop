import Link from "next/link";
import BookCard from "./BookCard";
import { categories, bestsellers, newReleases } from "../lib/books";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="hero-eyebrow">12월 특별 기획전</p>
          <h1>읽고 싶은 모든 책,<br />지금 바로 전자책으로</h1>
          <p className="hero-sub">구매 즉시 다운로드 · 모든 기기에서 이어읽기 · 전 도서 10% 할인</p>
          <a href="#best" className="btn">베스트셀러 보기</a>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>카테고리</h2>
          <Link href="/books" className="more-link">전체 도서 보기 ›</Link>
        </div>
        <div className="categories">
          {categories.map((c) => (
            <Link key={c.id} href={`/books?category=${c.id}`} className="category">
              <span className="category-emoji">{c.emoji}</span>
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section id="best" className="container section">
        <h2>베스트셀러</h2>
        <div className="grid">
          {bestsellers.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </section>

      <section className="container section">
        <h2>새로 나온 책</h2>
        <div className="grid">
          {newReleases.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </section>
    </>
  );
}
