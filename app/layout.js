import "./globals.css";
import { CartProvider } from "./cart/CartProvider";
import CartLink from "./cart/CartLink";

export const metadata = {
  title: "북스토어 | 전자책 쇼핑몰",
  description: "언제 어디서나 읽는 전자책, 북스토어",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <CartProvider>
        <header className="header">
          <div className="container header-inner">
            <a href="/" className="logo">📚 북스토어</a>
            <form className="search" action="/" role="search">
              <input name="q" type="search" placeholder="책 제목, 저자 검색" aria-label="검색" />
            </form>
            <nav className="nav">
              <a href="#">로그인</a>
              <CartLink />
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <div className="container">
            <p><strong>북스토어</strong> · 전자책 쇼핑몰 (MVP)</p>
            <p className="muted">© {new Date().getFullYear()} Bookstore. All rights reserved.</p>
          </div>
        </footer>
        </CartProvider>
      </body>
    </html>
  );
}
