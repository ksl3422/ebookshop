import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, signOut, authReady } from "../../auth";

export const metadata = { title: "내 정보 | 북스토어" };

const providerNames = { kakao: "카카오", naver: "네이버", google: "구글" };

export default async function MyPage() {
  const session = authReady ? await auth() : null;
  if (!session?.user) redirect("/login?callbackUrl=/mypage");

  const { name, email, image, provider } = session.user;

  return (
    <div className="container detail">
      <h1 className="page-title">내 정보</h1>

      <section className="profile">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="avatar" referrerPolicy="no-referrer" />
        ) : (
          <div className="avatar avatar-empty" aria-hidden>👤</div>
        )}
        <div>
          <p className="profile-name">{name ?? "회원"}님</p>
          {email && <p className="muted small">{email}</p>}
          {provider && <p className="muted small">{providerNames[provider] ?? provider} 계정으로 로그인</p>}
        </div>
      </section>

      <div className="mypage-links">
        <Link href="/cart" className="mypage-link">🛒 장바구니</Link>
        <span className="mypage-link disabled">📚 내 서재 (준비 중)</span>
        <span className="mypage-link disabled">🧾 주문 내역 (준비 중)</span>
      </div>

      <form
        action={async () => {
          "use server";
          await signOut({ redirectTo: "/" });
        }}
      >
        <button type="submit" className="link-btn">로그아웃</button>
      </form>
    </div>
  );
}
