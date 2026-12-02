// 검색엔진 수집 규칙 → /robots.txt
import { SITE_URL } from "../lib/site";

export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 개인 화면과 로그인 처리 주소는 검색 결과에 나올 필요가 없음
      disallow: ["/api/", "/login", "/mypage", "/cart"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
