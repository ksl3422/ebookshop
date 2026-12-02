import { redirect } from "next/navigation";
import { auth, signIn, loginProviders, authReady } from "../../auth";
import { safeRedirect } from "../../lib/safeRedirect";

export const metadata = { title: "로그인 | 북스토어" };

const errorMessages = {
  OAuthAccountNotLinked: "다른 방법으로 가입된 계정입니다. 처음 사용한 로그인 방법을 이용해 주세요.",
  AccessDenied: "로그인이 취소되었습니다.",
  Configuration: "로그인 설정에 문제가 있습니다. 잠시 후 다시 시도해 주세요.",
};

export default async function LoginPage({ searchParams }) {
  const { callbackUrl, error } = await searchParams;
  const redirectTo = safeRedirect(callbackUrl);

  if (authReady) {
    const session = await auth();
    if (session?.user) redirect(redirectTo);
  }

  return (
    <div className="container auth-wrap">
      <div className="auth-box">
        <h1>로그인</h1>
        <p className="muted">간편하게 소셜 계정으로 시작하세요.<br />처음이면 자동으로 회원가입됩니다.</p>

        {error && (
          <p className="auth-error" role="alert">{errorMessages[error] ?? "로그인 중 문제가 생겼습니다. 다시 시도해 주세요."}</p>
        )}

        {!authReady ? (
          <p className="auth-error">로그인 기능을 준비 중입니다.</p>
        ) : (
          <div className="social-buttons">
            {loginProviders.map((p) => (
              <form
                key={p.id}
                action={async () => {
                  "use server";
                  await signIn(p.id, { redirectTo });
                }}
              >
                <button type="submit" className={`social-btn social-${p.id}`}>
                  <span className="social-icon" aria-hidden>{p.id === "kakao" ? "💬" : p.id === "naver" ? "N" : "G"}</span>
                  {p.name}로 시작하기
                </button>
              </form>
            ))}
          </div>
        )}

        <p className="muted small auth-note">
          로그인 시 이름과 프로필 사진만 받아오며, 비밀번호는 저장하지 않습니다.
        </p>
      </div>
    </div>
  );
}
