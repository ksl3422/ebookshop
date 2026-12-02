"use client";

// 장바구니 상태 — DB 연결 전까지 브라우저(localStorage)에 저장합니다.
// 전자책은 같은 책을 여러 권 살 필요가 없으므로 수량 없이 책 id 목록만 보관합니다.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "ebookshop-cart";
const CartContext = createContext(null);

function readStorage() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id) => Number.isInteger(id)) : [];
  } catch {
    return [];
  }
}

function writeStorage(ids) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // 사생활 보호 모드 등으로 저장이 막혀도 현재 화면에서는 계속 동작
  }
}

export function CartProvider({ children }) {
  const [ids, setIds] = useState([]);
  const [ready, setReady] = useState(false);

  // 처음 열릴 때 저장된 장바구니 불러오기 + 다른 탭에서 바뀌면 동기화
  useEffect(() => {
    setIds(readStorage());
    setReady(true);
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setIds(readStorage());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((fn) => {
    setIds((prev) => {
      const next = fn(prev);
      writeStorage(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      ids,
      ready,
      count: ids.length,
      has: (id) => ids.includes(id),
      add: (id) => update((prev) => (prev.includes(id) ? prev : [...prev, id])),
      remove: (id) => update((prev) => prev.filter((x) => x !== id)),
      clear: () => update(() => []),
    }),
    [ids, ready, update]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart는 CartProvider 안에서만 사용할 수 있습니다.");
  return ctx;
}
