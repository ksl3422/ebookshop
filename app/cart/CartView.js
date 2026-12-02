"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { getBook, categoryName } from "../../lib/books";
import { won } from "../../lib/format";

export default function CartView() {
  const { ids, ready, remove, clear } = useCart();

  if (!ready) return <p className="muted">불러오는 중…</p>;

  // 저장된 id 중 더 이상 없는 책은 건너뜀
  const items = ids.map(getBook).filter(Boolean);

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <p className="cart-empty-icon">🛒</p>
        <p>장바구니가 비어 있습니다.</p>
        <Link href="/" className="btn-primary btn-inline">책 둘러보기</Link>
      </div>
    );
  }

  const listTotal = items.reduce((sum, b) => sum + b.price, 0);
  const payTotal = items.reduce((sum, b) => sum + b.salePrice, 0);

  return (
    <div className="cart-layout">
      <section>
        <div className="cart-toolbar">
          <span>전체 <strong>{items.length}</strong>권</span>
          <button type="button" className="link-btn" onClick={clear}>전체 삭제</button>
        </div>
        <ul className="cart-list">
          {items.map((b) => (
            <li key={b.id} className="cart-item">
              <Link href={`/books/${b.id}`} className="cart-thumb"
                style={{ background: `linear-gradient(135deg, ${b.colors[0]}, ${b.colors[1]})` }}
                aria-label={b.title} />
              <div className="cart-item-info">
                <span className="muted small">{categoryName(b.category)} · {b.format}</span>
                <Link href={`/books/${b.id}`} className="cart-item-title">{b.title}</Link>
                <span className="muted small">{b.author}</span>
              </div>
              <div className="cart-item-price">
                <del className="muted small">{won(b.price)}</del>
                <strong>{won(b.salePrice)}</strong>
              </div>
              <button type="button" className="remove-btn" onClick={() => remove(b.id)} aria-label={`${b.title} 삭제`}>✕</button>
            </li>
          ))}
        </ul>
      </section>

      <aside className="cart-summary">
        <h2>결제 예정 금액</h2>
        <dl>
          <dt>상품 금액</dt><dd>{won(listTotal)}</dd>
          <dt>할인 금액</dt><dd className="discount">-{won(listTotal - payTotal)}</dd>
        </dl>
        <div className="cart-total">
          <span>합계</span>
          <strong>{won(payTotal)}</strong>
        </div>
        <button type="button" className="btn-primary btn-block" disabled title="결제 기능 준비 중">
          주문하기
        </button>
        <p className="muted small">※ 결제 기능은 준비 중입니다.</p>
      </aside>
    </div>
  );
}
