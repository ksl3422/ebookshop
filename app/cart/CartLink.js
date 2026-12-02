"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartLink() {
  const { count, ready } = useCart();
  return (
    <Link href="/cart" className="cart">
      🛒 장바구니
      {ready && count > 0 && <span className="cart-count" aria-label={`${count}권 담김`}>{count}</span>}
    </Link>
  );
}
