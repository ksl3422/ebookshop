import Link from "next/link";
import BookCard from "../BookCard";
import { categories, categoryName, searchBooks, sortOptions } from "../../lib/books";

export async function generateMetadata({ searchParams }) {
  const { q = "", category = "" } = await searchParams;
  const label = q ? `'${q}' 검색 결과` : categoryName(category) || "전체 도서";
  return { title: `${label} | 북스토어` };
}

// 현재 조건을 유지하면서 일부만 바꾼 주소 만들기
function hrefWith(current, changes) {
  const params = new URLSearchParams();
  const merged = { ...current, ...changes };
  for (const [k, v] of Object.entries(merged)) {
    if (v && !(k === "sort" && v === "recommend")) params.set(k, v);
  }
  const qs = params.toString();
  return qs ? `/books?${qs}` : "/books";
}

export default async function BooksPage({ searchParams }) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const category = categories.some((c) => c.id === sp.category) ? sp.category : "";
  const sort = sortOptions.some((s) => s.id === sp.sort) ? sp.sort : "recommend";
  const current = { q, category, sort };

  const results = searchBooks(current);
  const title = q ? <>‘{q}’ 검색 결과</> : categoryName(category) || "전체 도서";

  return (
    <div className="container detail">
      <h1 className="page-title">{title}</h1>

      <nav className="chips" aria-label="카테고리">
        <Link href={hrefWith(current, { category: "" })} className={category ? "chip-link" : "chip-link active"}>
          전체
        </Link>
        {categories.map((c) => (
          <Link key={c.id} href={hrefWith(current, { category: c.id })}
            className={category === c.id ? "chip-link active" : "chip-link"}>
            {c.emoji} {c.name}
          </Link>
        ))}
      </nav>

      <div className="list-toolbar">
        <span className="muted">
          {q && category && <>{categoryName(category)} 안에서 · </>}
          총 <strong className="text">{results.length}</strong>권
          {q && <> · <Link href={hrefWith(current, { q: "" })} className="link-inline">검색어 지우기</Link></>}
        </span>
        <div className="sorts">
          {sortOptions.map((s) => (
            <Link key={s.id} href={hrefWith(current, { sort: s.id })}
              className={sort === s.id ? "sort-link active" : "sort-link"}>
              {s.name}
            </Link>
          ))}
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid">
          {results.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      ) : (
        <div className="cart-empty">
          <p className="cart-empty-icon">🔍</p>
          <p>{q ? `‘${q}’에 맞는 책을 찾지 못했습니다.` : "이 카테고리에는 아직 책이 없습니다."}</p>
          <p className="muted small">다른 검색어를 입력하거나 카테고리를 바꿔보세요.</p>
          <Link href="/books" className="btn-primary btn-inline">전체 도서 보기</Link>
        </div>
      )}
    </div>
  );
}
