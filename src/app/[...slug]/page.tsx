import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageView from "@/components/sites/wolfpaint/PageView";
import { getPage, routeSlugs } from "@/lib/site-data";

export const dynamicParams = false;
export function generateStaticParams() { return routeSlugs; }

type Props = { params: Promise<{ slug: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getPage(slug.join("/"));
  return { title: page?.title, description: page?.description };
}

export default async function RoutePage({ params }: Props) {
  const { slug } = await params;
  const page = getPage(slug.join("/"));
  if (!page) notFound();
  return <PageView page={page}/>;
}
