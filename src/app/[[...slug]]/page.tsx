import { getPage, allSlugs } from "@/lib/pages";

export const dynamicParams = false;
export const generateStaticParams = allSlugs;

export default async function Page({ params }: { params: Promise<{ slug?: string[] }> }) {
  const page = getPage((await params).slug)!;
  return <div dangerouslySetInnerHTML={{ __html: page.html }} />;
}
