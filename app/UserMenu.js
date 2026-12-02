"use client";

// 헤더의 로그인 / 내 정보 메뉴. 브라우저에서 로그인 상태를 확인하므로
// 홈·상세 페이지는 계속 미리 만들어진(빠른) 페이지로 유지됩니다.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SessionProvider, useSession, signOut } from "next-auth/react";

function Menu() {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  if (status === "loading") return <span className="muted">···</span>;

  if (!session?.user) {
    const back = pathname && pathname !== "/login" ? `?callbackUrl=${encodeURIComponent(pathname)}` : "";
    return <Link href={`/login${back}`}>로그인</Link>;
  }

  return (
    <>
      <Link href="/mypage" className="user-name">{session.user.name ?? "내 정보"}님</Link>
      <button type="button" className="link-btn" onClick={() => signOut({ redirectTo: "/" })}>로그아웃</button>
    </>
  );
}

export default function UserMenu() {
  return (
    <SessionProvider>
      <Menu />
    </SessionProvider>
  );
}
