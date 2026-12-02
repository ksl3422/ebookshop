// 로그인 후 돌아갈 주소는 우리 사이트 안의 경로만 허용 (외부 사이트로 보내는 공격 방지)
export function safeRedirect(path, fallback = "/") {
  if (typeof path !== "string") return fallback;
  if (!path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return fallback;
  return path;
}
