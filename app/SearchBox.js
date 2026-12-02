"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

// 검색 결과 페이지에서 검색창에 현재 검색어가 남아 있도록 함
function SearchInput() {
  const params = useSearchParams();
  const q = params.get("q") ?? "";
  return <SearchForm key={q} defaultValue={q} />;
}

function SearchForm({ defaultValue = "" }) {
  return (
    <form className="search" action="/books" role="search">
      <input name="q" type="search" placeholder="책 제목, 저자 검색" aria-label="검색" defaultValue={defaultValue} />
    </form>
  );
}

export default function SearchBox() {
  return (
    <Suspense fallback={<SearchForm />}>
      <SearchInput />
    </Suspense>
  );
}
