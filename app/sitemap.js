// 구글 등 검색엔진에 알려줄 페이지 목록 → /sitemap.xml
import { books, categories } from "../lib/books";
import { SITE_URL } from "../lib/site";

export default function sitemap() {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/books`, changeFrequency: "daily", priority: 0.8 },
    ...categories.map((c) => ({
      url: `${SITE_URL}/books?category=${c.id}`,
      changeFrequency: "weekly",
      priority: 0.6,
    })),
    ...books.map((b) => ({
      url: `${SITE_URL}/books/${b.id}`,
      lastModified: b.publishedAt,
      changeFrequency: "weekly",
      priority: 0.7,
    })),
  ];
}
