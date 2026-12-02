import "./globals.css";
import { CartProvider } from "./cart/CartProvider";
import CartLink from "./cart/CartLink";
import SearchBox from "./SearchBox";
import UserMenu from "./UserMenu";
import { SITE_URL } from "../lib/site";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "북스토어 | 전자책 쇼핑몰",
  description: "언제 어디서나 읽는 전자책, 북스토어",
  verification: {
    google: "mQtOP8sqUjSarDqGQAnQCZ5DnCohQwow7nfn1zihJ4s",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <CartProvider>
        <header className="header">
          <div className="container header-inner">
            <a href="/" className="logo">📚 북스토어</a>
            <SearchBox />
            <nav className="nav">
              <UserMenu />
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
