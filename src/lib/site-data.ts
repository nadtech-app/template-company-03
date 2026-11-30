import pagesJson from "@/data/pages.json";

export type CardData = { title: string; href: string; image: string; text: string };
export type SectionData = { title: string; text: string[]; image: string; images: string[]; cards: CardData[] };
export type PageData = { slug: string; route: string; type: string; title: string; description: string; heroImage: string; gallery: string[]; color: { name?: string; code?: string; details?: string[] }; body: string; sections: SectionData[]; cards: CardData[] };

export const pages = pagesJson as PageData[];
export const home = pages.find((page) => page.type === "index")!;
export const routeSlugs = pages.filter((page) => page.slug).map((page) => ({ slug: page.slug.split("/") }));
export const getPage = (slug: string) => pages.find((page) => page.slug === slug);

export const navigation = [
  { title: "Trang chủ", href: "/" },
  { title: "Giới thiệu", href: "/gioi-thieu" },
  { title: "Sản phẩm", href: "/collections/all", children: [
    ["Sơn nội thất", "/son-noi-that"], ["Sơn ngoại thất", "/son-ngoai-that"], ["Sơn chống thấm", "/son-chong-tham"],
    ["Sơn lót & Chất phủ", "/son-lot-chat-phu"], ["Sơn đặc biệt", "/son-dac-biet"], ["Bột trét tường", "/bot-tret-tuong"], ["Dụng cụ thi công", "/dung-cu-thi-cong"],
  ] as [string, string][] },
  { title: "Bảng màu", href: "/bang-mau" },
  { title: "Tin tức", href: "/tin-tuc" },
  { title: "Đại lý", href: "/dai-ly" },
  { title: "Liên hệ", href: "/lien-he" },
];
