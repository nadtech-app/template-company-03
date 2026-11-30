"use client";

import Link from "next/link";
import { Menu, Search, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/lib/site-data";

export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-[#e9ece9] bg-white">
    <div className="mx-auto flex min-h-[78px] max-w-[1240px] items-center justify-between gap-4 px-4 md:px-6">
      <Link href="/" aria-label="Wolf Paint trang chủ"><img src="/images/logo.webp" alt="Wolf Paint" className="h-12 w-auto object-contain" /></Link>
      <nav className="hidden items-center gap-6 lg:flex" aria-label="Điều hướng chính">
        {navigation.map((item) => <div key={item.href} className="group relative py-7">
          <Link className="text-sm font-semibold text-[#193b2d] transition hover:text-[#bc8e3e]" href={item.href}>{item.title}</Link>
          {item.children && <div className="invisible absolute left-0 top-full min-w-64 rounded-xl border border-gray-100 bg-white p-2 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
            {item.children.map(([title, href]) => <Link key={href} className="block rounded-lg px-4 py-2.5 text-sm hover:bg-[#f4f6f3]" href={href}>{title}</Link>)}
          </div>}
        </div>)}
      </nav>
      <div className="flex items-center gap-3 text-[#193b2d]"><Link href="/tin-tuc" aria-label="Tìm kiếm"><Search size={20} /></Link><Link href="/collections/all" aria-label="Sản phẩm"><ShoppingCart size={20} /></Link><button className="lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Đóng menu" : "Mở menu"}>{open ? <X /> : <Menu />}</button></div>
    </div>
    {open && <nav className="border-t bg-white px-4 py-3 lg:hidden">{navigation.map((item) => <div key={item.href} className="border-b border-gray-100 py-2"><Link onClick={() => setOpen(false)} className="block py-1 font-medium" href={item.href}>{item.title}</Link>{item.children?.map(([title, href]) => <Link onClick={() => setOpen(false)} key={href} href={href} className="block py-1 pl-4 text-sm text-gray-600">{title}</Link>)}</div>)}</nav>}
  </header>;
}
