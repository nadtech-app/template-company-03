import Link from "next/link";
import { navigation } from "@/lib/site-data";

export default function Footer() {
  return <footer className="mt-16 bg-[#123b29] text-white">
    <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
      <div><img src="/images/footer-logo.webp" alt="Wolf Paint" className="mb-5 h-12 w-auto object-contain"/><p className="max-w-sm text-sm leading-7 text-white/75">Wolf Paint – sơn nhà đẹp, kiến tạo không gian sống bền vững. Sản phẩm chất lượng cho mọi công trình.</p></div>
      <div><h2 className="mb-4 font-semibold">Khám phá</h2><div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-white/75">{navigation.map((item) => <Link key={item.href} href={item.href} className="hover:text-white">{item.title}</Link>)}</div></div>
      <div><h2 className="mb-4 font-semibold">Liên hệ</h2><p className="text-sm leading-7 text-white/75">Hotline: <a href="tel:0859571638">0859 571 638</a><br/>Email: <a href="mailto:nad.duyna@gmail.com">nad.duyna@gmail.com</a><br/>Phục vụ khách hàng trên toàn quốc</p></div>
    </div>
    <div className="border-t border-white/15 px-4 py-4 text-center text-xs text-white/70">© Wolf Paint. Design &amp; development by <a className="font-semibold text-white underline" href="https://nadtech.app/">NAD</a>.</div>
  </footer>;
}
