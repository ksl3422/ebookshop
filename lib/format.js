export const won = (n) => n.toLocaleString("ko-KR") + "원";
export const discountRate = (book) => Math.round((1 - book.salePrice / book.price) * 100);
