"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function AddToCartButton({ bookId }) {
  const { has, add, ready } = useCart();

  if (ready && has(bookId)) {
    return (
      <Link href="/cart" className="btn-outline btn-block">
        ✓ 담김 · 장바구니 보기
      </Link>
    );
  }

  return (
    <button type="button" className="btn-outline btn-block" onClick={() => add(bookId)} disabled={!ready}>
      장바구니 담기
    </button>
  );
}
