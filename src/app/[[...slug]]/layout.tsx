import Script from "next/script";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage } from "@/lib/pages";
import layout from "@/data/layout.json";
import { LegacyScripts } from "@/components/legacy-scripts";
import "../globals.css";

type Props = { children: React.ReactNode; params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const page = getPage((await params).slug);
  return { title: page?.title, description: page?.description };
}

export default async function RootLayout({ children, params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return (
    <html lang="vi">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" />
        {page.css.map((href) => <link key={href} rel="stylesheet" href={href} />)}
      </head>
      <body id={page.bodyId} className={page.bodyClass}>
        <script src="/demo-form.js" async />
        <div className="trevi-page">
          <div dangerouslySetInnerHTML={{ __html: layout.header }} />
          {children}
          <div dangerouslySetInnerHTML={{ __html: layout.footer }} />
          <div className="nad-credit">Design &amp; development by <a href="https://nadtech.app/">NAD</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a></div>
        </div>
        <LegacyScripts src={page.scripts} inline={[...page.inline, ...layout.footerScripts]} />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
