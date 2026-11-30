import fs from "node:fs";
import path from "node:path";

export type PageData = {
  route: string; title: string; description: string; bodyId: string; bodyClass: string;
  css: string[]; scripts: string[]; inline: string[]; html: string;
};

const dir = path.join(process.cwd(), "src/data/pages");
const fileOf = (slug: string[] = []) => (slug.length ? slug.map(decodeURIComponent).join("__") : "index");

export const allSlugs = () =>
  fs.readdirSync(dir).map((f) => f.replace(/\.json$/, "")).map((n) => ({ slug: n === "index" ? [] : n.split("__") }));

export function getPage(slug?: string[]): PageData | null {
  const file = path.join(dir, `${fileOf(slug)}.json`);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
}
