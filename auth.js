// 로그인 설정 (Auth.js). DB 없이 암호화된 쿠키(JWT)에 로그인 정보를 보관합니다.
// 각 소셜 로그인은 Vercel 환경 변수에 키가 등록된 것만 켜집니다.
//   카카오: AUTH_KAKAO_ID, AUTH_KAKAO_SECRET
//   네이버: AUTH_NAVER_ID, AUTH_NAVER_SECRET
//   구글:   AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET
//   공통:   AUTH_SECRET (필수, 쿠키 암호화용 임의 문자열)

import NextAuth from "next-auth";
import Kakao from "next-auth/providers/kakao";
import Naver from "next-auth/providers/naver";
import Google from "next-auth/providers/google";

const available = [
  { id: "kakao", name: "카카오", provider: Kakao, env: "KAKAO" },
  { id: "naver", name: "네이버", provider: Naver, env: "NAVER" },
  { id: "google", name: "구글", provider: Google, env: "GOOGLE" },
];

const enabled = available.filter(
  (p) => process.env[`AUTH_${p.env}_ID`] && process.env[`AUTH_${p.env}_SECRET`]
);

// 로그인 화면에 보여줄 버튼 목록 (키가 등록된 것만)
export const loginProviders = enabled.map(({ id, name }) => ({ id, name }));

// 키 등록 전에는 로그인 화면을 '준비 중'으로 보여주고 오류가 나지 않게 함
export const authReady = Boolean(process.env.AUTH_SECRET) && enabled.length > 0;

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: enabled.map((p) => p.provider),
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  callbacks: {
    // 어떤 서비스로 로그인했는지 세션에 함께 기록
    jwt({ token, account }) {
      if (account) token.provider = account.provider;
      return token;
    },
    session({ session, token }) {
      if (session.user) session.user.provider = token.provider;
      return session;
    },
  },
});
