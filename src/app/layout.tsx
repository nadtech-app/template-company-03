import type { Metadata } from "next";
import Header from "@/components/sites/wolfpaint/Header";
import Footer from "@/components/sites/wolfpaint/Footer";
import "./globals.css";

export const metadata: Metadata = { title: { default: "Wolf Paint", template: "%s | Wolf Paint" }, description: "Sơn nhà đẹp, kiến tạo không gian sống bền vững." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap"/></head><body suppressHydrationWarning className="font-[Montserrat,sans-serif] text-[#29352e] antialiased"><Header/><main>{children}</main><Footer/></body></html>;
}
