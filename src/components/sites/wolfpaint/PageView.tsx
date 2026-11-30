import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CardData, PageData, SectionData } from "@/lib/site-data";

function Cards({ items }: { items: CardData[] }) {
  if (!items.length) return null;
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((item, index) => <Link key={`${item.href}-${item.title}-${index}`} href={item.href.startsWith("/") ? item.href : "/"} className="group overflow-hidden rounded-xl border border-[#e8ebe8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    {item.image && <img src={item.image} alt={item.title} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.02]"/>}
    <div className="p-4"><h3 className="font-semibold text-[#193b2d]">{item.title}</h3>{item.text && <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">{item.text}</p>}</div>
  </Link>)}</div>;
}

function ContentSection({ section, index }: { section: SectionData; index: number }) {
  return <section className={`py-10 ${index % 2 ? "bg-[#f7f8f6]" : "bg-white"}`}><div className="mx-auto max-w-[1160px] px-4 md:px-6">
    {section.title && <h2 className="mb-5 text-2xl font-bold text-[#173d2b] md:text-3xl">{section.title}</h2>}
    <div className="grid items-start gap-6 md:grid-cols-2">{section.image && <img className="max-h-[420px] w-full rounded-xl object-cover" src={section.image} alt={section.title} loading="lazy"/>}<div>{section.text.map((text) => <p key={text} className="mb-3 leading-7 text-gray-700">{text}</p>)}</div></div>
    {section.cards.length > 0 && <div className="mt-7"><Cards items={section.cards}/></div>}
  </div></section>;
}

export default function PageView({ page }: { page: PageData }) {
  if (page.type === "index") {
    const banner = page.sections.find((section) => /SẮC MÀU HOÀN HẢO/i.test(section.title));
    const other = page.sections.filter((section) => section !== banner);
    return <>
      <section className="relative isolate flex min-h-[390px] items-center overflow-hidden bg-[#173d2b] md:min-h-[560px]">{page.heroImage && <img src={page.heroImage} alt="" className="absolute inset-0 -z-10 size-full object-cover"/>}<div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0c291b]/85 via-[#0c291b]/45 to-transparent"/><div className="mx-auto w-full max-w-[1160px] px-4 py-16 md:px-6"><p className="mb-3 font-semibold uppercase tracking-[.2em] text-[#e2b96c]">Wolf Paint</p><h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-white md:text-6xl">{banner?.title || "Sơn nhà đẹp, kiến tạo không gian sống bền vững"}</h1><p className="mt-5 max-w-2xl text-base leading-7 text-white/90 md:text-lg">{banner?.text[0] || "Khám phá những sắc màu và dòng sơn chất lượng cho ngôi nhà của bạn."}</p><Link href="/collections/all" className="mt-7 inline-flex items-center gap-2 rounded-md bg-[#d2a553] px-6 py-3 font-semibold text-[#173d2b]">Khám phá sản phẩm <ArrowRight size={18}/></Link></div></section>
      {other.map((section, index) => <ContentSection key={`${section.title}-${index}`} section={section} index={index}/>)}
    </>;
  }

  if (page.type === "product-bangmau") return <>
    <div className="bg-[#f5f6f3] px-4 py-12 text-center"><p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-[#b28a43]">Bộ sưu tập màu Wolf Paint</p><h1 className="text-4xl font-bold text-[#173d2b]">{page.title}</h1></div>
    <section className="mx-auto grid max-w-[1120px] items-center gap-10 px-4 py-12 md:grid-cols-2 md:px-6">{page.gallery[0] && <img src={page.gallery[0]} alt={page.title} className="max-h-[560px] w-full rounded-2xl object-cover"/>}<div><p className="text-sm font-semibold uppercase tracking-wider text-[#ad8440]">Mã màu</p><h2 className="mt-2 text-3xl font-bold text-[#173d2b]">{page.color.code || page.title}</h2><ul className="mt-6 space-y-3">{(page.color.details || []).filter((text) => text !== page.title).map((text) => <li key={text} className="rounded-lg bg-[#f7f8f6] px-4 py-3">{text}</li>)}</ul><Link className="mt-7 inline-flex rounded-md bg-[#17452f] px-5 py-3 font-semibold text-white" href="/tu-van-mau">Nhận tư vấn phối màu</Link></div></section>
    {page.gallery.length > 1 && <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-4 px-4 pb-12 md:grid-cols-4 md:px-6">{page.gallery.slice(1).map((src) => <img key={src} src={src} alt={page.title} className="aspect-square w-full rounded-xl object-cover" loading="lazy"/>)}</div>}
    {page.cards.length > 0 && <section className="mx-auto max-w-[1160px] px-4 py-10 md:px-6"><h2 className="mb-5 text-2xl font-bold text-[#173d2b]">Màu sắc liên quan</h2><Cards items={page.cards}/></section>}
  </>;

  if (page.type === "article" || page.type === "product") return <>
    <div className="bg-[#f5f6f3] px-4 py-12 text-center"><div className="mx-auto max-w-[940px]"><p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-[#b28a43]">{page.type === "article" ? "Tin tức & kiến thức" : "Wolf Paint"}</p><h1 className="text-3xl font-bold leading-tight text-[#173d2b] md:text-5xl">{page.title}</h1>{page.description && <p className="mx-auto mt-5 max-w-3xl leading-7 text-gray-600">{page.description}</p>}</div></div>
    {page.type === "product" && page.gallery.length > 0 && <div className="mx-auto grid max-w-[1120px] gap-4 px-4 py-9 sm:grid-cols-2 md:px-6">{page.gallery.slice(0, 4).map((src, index) => <img key={`${src}-${index}`} src={src} alt={page.title} className="aspect-square w-full rounded-xl bg-[#f7f8f6] object-contain p-4" loading={index > 0 ? "lazy" : "eager"}/>)}</div>}
    <article className="prose mx-auto max-w-[900px] px-4 py-10">{page.type === "article" && page.heroImage && <img src={page.heroImage} alt={page.title} className="mb-8 w-full rounded-xl object-cover"/>}{page.body && <div dangerouslySetInnerHTML={{ __html: page.body }} />}</article>
    {page.cards.length > 0 && <section className="mx-auto max-w-[1160px] px-4 py-8 md:px-6"><h2 className="mb-5 text-2xl font-bold text-[#173d2b]">{page.type === "article" ? "Bài viết liên quan" : "Sản phẩm liên quan"}</h2><Cards items={page.cards}/></section>}
  </>;

  return <>
    <div className="relative isolate overflow-hidden bg-[#f5f6f3]">{page.heroImage && <img src={page.heroImage} alt="" className="absolute inset-0 -z-10 size-full object-cover opacity-20"/>}<div className="mx-auto max-w-[1160px] px-4 py-14 md:px-6 md:py-20"><p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-[#b28a43]">Wolf Paint</p><h1 className="max-w-4xl text-3xl font-bold text-[#173d2b] md:text-5xl">{page.title}</h1>{page.description && <p className="mt-4 max-w-3xl leading-7 text-gray-700">{page.description}</p>}</div></div>
    {page.type === "page-contact" && <section className="mx-auto grid max-w-[1160px] gap-8 px-4 py-12 md:grid-cols-2 md:px-6"><div><h2 className="mb-5 text-2xl font-bold text-[#173d2b]">Gửi liên hệ cho chúng tôi</h2><p className="mb-6 leading-7 text-gray-600">Vui lòng điền thông tin, đội ngũ Wolf Paint sẽ liên hệ tư vấn trong thời gian sớm nhất.</p><a className="text-lg font-semibold text-[#173d2b]" href="tel:0859571638">0859 571 638</a><p className="mt-2"><a href="mailto:nad.duyna@gmail.com">nad.duyna@gmail.com</a></p></div><form className="grid gap-4 rounded-xl bg-[#f7f8f6] p-6"><input required aria-label="Họ tên" placeholder="Họ và tên" className="rounded-md border bg-white px-4 py-3"/><input required type="tel" aria-label="Số điện thoại" placeholder="Số điện thoại" className="rounded-md border bg-white px-4 py-3"/><input type="email" aria-label="Email" placeholder="Email" className="rounded-md border bg-white px-4 py-3"/><textarea aria-label="Nội dung" placeholder="Nội dung cần tư vấn" rows={4} className="rounded-md border bg-white px-4 py-3"/><button className="rounded-md bg-[#17452f] px-5 py-3 font-semibold text-white">Gửi liên hệ <ArrowRight className="ml-2 inline" size={16}/></button></form></section>}
    {page.sections.map((section, index) => <ContentSection key={`${section.title}-${index}`} section={section} index={index}/>)}
    {page.cards.length > 0 && <section className="mx-auto max-w-[1160px] px-4 py-10 md:px-6"><Cards items={page.cards}/></section>}
  </>;
}
