import CartView from "./CartView";

export const metadata = { title: "장바구니 | 북스토어" };

export default function CartPage() {
  return (
    <div className="container detail">
      <h1 className="page-title">장바구니</h1>
      <CartView />
    </div>
  );
}
