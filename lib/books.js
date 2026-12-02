// 임시 샘플 데이터 — 나중에 DB 연결 시 이 파일을 API/DB 조회로 교체합니다.

export const categories = [
  { id: "novel", name: "소설", emoji: "📖" },
  { id: "business", name: "경제·경영", emoji: "💼" },
  { id: "self", name: "자기계발", emoji: "🌱" },
  { id: "it", name: "IT·프로그래밍", emoji: "💻" },
  { id: "essay", name: "에세이", emoji: "☕" },
  { id: "kids", name: "어린이", emoji: "🧸" },
];

export const books = [
  { id: 1, title: "새벽의 도서관", author: "김하늘", category: "novel", price: 9800, salePrice: 8820, colors: ["#4f46e5", "#7c3aed"], badge: "베스트" },
  { id: 2, title: "작은 회사의 큰 전략", author: "이도윤", category: "business", price: 15000, salePrice: 13500, colors: ["#0f766e", "#14b8a6"], badge: "베스트" },
  { id: 3, title: "하루 10분 습관", author: "박서연", category: "self", price: 12000, salePrice: 10800, colors: ["#ea580c", "#f59e0b"] },
  { id: 4, title: "처음 만나는 Next.js", author: "최민준", category: "it", price: 22000, salePrice: 19800, colors: ["#111827", "#4b5563"], badge: "신간" },
  { id: 5, title: "바다가 보이는 창", author: "정유진", category: "essay", price: 11000, salePrice: 9900, colors: ["#0369a1", "#38bdf8"] },
  { id: 6, title: "별을 세는 아이", author: "한지우", category: "kids", price: 8000, salePrice: 7200, colors: ["#db2777", "#f472b6"], badge: "신간" },
  { id: 7, title: "데이터로 말하기", author: "윤성호", category: "it", price: 18000, salePrice: 16200, colors: ["#1d4ed8", "#60a5fa"] },
  { id: 8, title: "고요한 추리", author: "서다은", category: "novel", price: 10500, salePrice: 9450, colors: ["#7f1d1d", "#dc2626"], badge: "신간" },
];

export const bestsellers = books.filter((b) => b.badge === "베스트").concat(books.slice(2, 5));
export const newReleases = books.filter((b) => b.badge === "신간");

export const categoryName = (id) => categories.find((c) => c.id === id)?.name ?? "";
