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
  {
    id: 1, title: "새벽의 도서관", author: "김하늘", category: "novel", price: 9800, salePrice: 8820,
    colors: ["#4f46e5", "#7c3aed"], badge: "베스트",
    publisher: "푸른숲출판", publishedAt: "2026-09-15", pages: 312, format: "EPUB", fileSize: "4.2MB",
    description: "새벽 4시에만 문을 여는 작은 도서관. 잠 못 드는 사람들이 하나둘 찾아오고, 사서 윤은 그들에게 꼭 맞는 책 한 권을 건넨다. 책과 사람이 서로를 위로하는 따뜻한 장편소설.",
    toc: ["1장. 불이 켜진 창문", "2장. 첫 번째 손님", "3장. 반납되지 않은 책", "4장. 새벽의 약속", "에필로그"],
  },
  {
    id: 2, title: "작은 회사의 큰 전략", author: "이도윤", category: "business", price: 15000, salePrice: 13500,
    colors: ["#0f766e", "#14b8a6"], badge: "베스트",
    publisher: "비즈온", publishedAt: "2026-07-02", pages: 280, format: "EPUB", fileSize: "6.8MB",
    description: "직원 10명 이하의 회사가 대기업과 경쟁해 이기는 방법. 30곳의 작은 회사 사례를 통해 집중, 속도, 고객 관계라는 세 가지 무기를 구체적으로 설명한다.",
    toc: ["들어가며", "1부. 집중: 하나만 잘하기", "2부. 속도: 빠르게 실패하기", "3부. 고객: 팬을 만드는 법", "나가며"],
  },
  {
    id: 3, title: "하루 10분 습관", author: "박서연", category: "self", price: 12000, salePrice: 10800,
    colors: ["#ea580c", "#f59e0b"],
    publisher: "새싹북스", publishedAt: "2026-05-20", pages: 224, format: "EPUB", fileSize: "3.1MB",
    description: "거창한 결심 대신 하루 10분. 작은 행동을 쌓아 삶을 바꾸는 실천법을 66일 체크리스트와 함께 소개한다.",
    toc: ["1장. 왜 10분인가", "2장. 습관의 설계", "3장. 무너졌을 때 다시 시작하기", "부록. 66일 체크리스트"],
  },
  {
    id: 4, title: "처음 만나는 Next.js", author: "최민준", category: "it", price: 22000, salePrice: 19800,
    colors: ["#111827", "#4b5563"], badge: "신간",
    publisher: "코드랩", publishedAt: "2026-11-10", pages: 456, format: "PDF", fileSize: "18.5MB",
    description: "React를 조금 아는 개발자를 위한 Next.js 입문서. 라우팅부터 데이터 패칭, 배포까지 실제 쇼핑몰을 만들며 익힌다.",
    toc: ["1장. 개발 환경 준비", "2장. App Router 이해하기", "3장. 데이터 가져오기", "4장. 스타일링", "5장. Vercel로 배포하기"],
  },
  {
    id: 5, title: "바다가 보이는 창", author: "정유진", category: "essay", price: 11000, salePrice: 9900,
    colors: ["#0369a1", "#38bdf8"],
    publisher: "물결", publishedAt: "2026-06-30", pages: 198, format: "EPUB", fileSize: "2.7MB",
    description: "제주 바닷가 작은 집에서 보낸 1년의 기록. 계절마다 달라지는 바다와 사람들의 이야기를 담담하게 그려낸 에세이.",
    toc: ["봄. 이사 오던 날", "여름. 해녀 할머니", "가을. 귤밭에서", "겨울. 창밖의 바다"],
  },
  {
    id: 6, title: "별을 세는 아이", author: "한지우", category: "kids", price: 8000, salePrice: 7200,
    colors: ["#db2777", "#f472b6"], badge: "신간",
    publisher: "꿈나무", publishedAt: "2026-11-01", pages: 48, format: "PDF", fileSize: "22.0MB",
    description: "매일 밤 별을 세다 잠드는 아이 하루. 어느 날 별 하나가 사라진 것을 알게 되고, 별을 찾아 떠나는 신비한 모험이 시작된다.",
    toc: ["사라진 별", "구름 다리", "달님의 부탁", "다시 빛나는 밤"],
  },
  {
    id: 7, title: "데이터로 말하기", author: "윤성호", category: "it", price: 18000, salePrice: 16200,
    colors: ["#1d4ed8", "#60a5fa"],
    publisher: "코드랩", publishedAt: "2026-03-18", pages: 352, format: "PDF", fileSize: "12.3MB",
    description: "숫자를 설득력 있는 이야기로 바꾸는 법. 엑셀부터 시각화까지, 실무에서 바로 쓰는 데이터 커뮤니케이션 기술.",
    toc: ["1장. 질문에서 시작하기", "2장. 데이터 정리", "3장. 차트 고르기", "4장. 보고서로 설득하기"],
  },
  {
    id: 8, title: "고요한 추리", author: "서다은", category: "novel", price: 10500, salePrice: 9450,
    colors: ["#7f1d1d", "#dc2626"], badge: "신간",
    publisher: "푸른숲출판", publishedAt: "2026-10-28", pages: 368, format: "EPUB", fileSize: "4.9MB",
    description: "아무도 말하지 않는 산골 마을에서 벌어진 실종 사건. 전직 형사 강은 침묵 속에 숨은 단서를 하나씩 찾아낸다.",
    toc: ["1장. 눈 내린 아침", "2장. 마을 회관", "3장. 열두 개의 알리바이", "4장. 고요의 끝"],
  },
];

export const bestsellers = books.filter((b) => b.badge === "베스트").concat(books.slice(2, 5));
export const newReleases = books.filter((b) => b.badge === "신간");

export const categoryName = (id) => categories.find((c) => c.id === id)?.name ?? "";
export const getBook = (id) => books.find((b) => String(b.id) === String(id));
export const relatedBooks = (book, limit = 4) =>
  books.filter((b) => b.category === book.category && b.id !== book.id)
    .concat(books.filter((b) => b.category !== book.category))
    .slice(0, limit);

export const sortOptions = [
  { id: "recommend", name: "추천순" },
  { id: "new", name: "최신순" },
  { id: "price-asc", name: "낮은 가격순" },
  { id: "price-desc", name: "높은 가격순" },
];

// 검색어는 띄어쓰기로 나눠 모든 단어가 제목·저자·출판사·소개 중 어딘가에 있으면 일치
export function searchBooks({ q = "", category = "", sort = "recommend" } = {}) {
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const result = books.filter((b) => {
    if (category && b.category !== category) return false;
    const text = [b.title, b.author, b.publisher, b.description, categoryName(b.category)].join(" ").toLowerCase();
    return words.every((w) => text.includes(w));
  });
  const sorters = {
    new: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
    "price-asc": (a, b) => a.salePrice - b.salePrice,
    "price-desc": (a, b) => b.salePrice - a.salePrice,
  };
  return sorters[sort] ? [...result].sort(sorters[sort]) : result;
}
