import glob
import json
import os
import re
from bs4 import BeautifulSoup

ROOT = "/Users/nad/Documents/GitHub/.wp-dump-backup-2026-11-30/template-company-03"
SOURCE = os.path.join(ROOT, "src/data/pages")
DEST = os.path.join(os.path.dirname(__file__), "../src/data")

def clean_html(node):
    node = BeautifulSoup(str(node), "html.parser")
    for bad in node.select("script, style, iframe, form, input, button, select, textarea, noscript"):
        bad.decompose()
    for tag in node.find_all(True):
        for attr in list(tag.attrs):
            if attr not in {"src", "href", "alt", "title", "colspan", "rowspan"}:
                del tag[attr]
        if tag.name == "a" and tag.get("href", "").startswith("javascript:"):
            tag.unwrap()
    return "".join(str(x) for x in node.contents).strip()

def image_path(img):
    src = img.get("data-src") or img.get("src") or ""
    src = re.sub(r"^https?://[^/]+", "", src)
    return src if src.startswith("/") else ""

def card(link):
    href = link.get("href", "#")
    if href.startswith(("/images/", "javascript:", "#")):
        return None
    img = link.select_one("img")
    heading = link.select_one("h2,h3,h4,.product-name,.blog-title")
    title = heading.get_text(" ", strip=True) if heading else link.get("title", "")
    if not title and img:
        title = img.get("alt", "")
    if not title:
        return None
    return {"title": title, "href": href, "image": image_path(img) if img else "", "text": link.get_text(" ", strip=True)[:220]}

pages = []
for filename in sorted(glob.glob(os.path.join(SOURCE, "*.json"))):
    raw = json.load(open(filename, encoding="utf-8"))
    soup = BeautifulSoup(raw["html"], "html.parser")
    kind = raw["bodyClass"].replace("template-", "")
    slug = raw["route"].strip("/")
    title = BeautifulSoup(raw["title"], "html.parser").get_text(" ", strip=True)
    root = soup.select_one(".article-main") if kind == "article" else None
    if kind == "product":
        root = soup.select_one(".product-description, .product-content, .tab-content")
    body = clean_html(root) if root and kind in {"article", "product"} else ""
    hero = soup.select_one(".wolf-detailing-hero-section, .wolf-hero-banner, .article-main")
    hero_image = image_path(hero.select_one("img")) if hero and hero.select_one("img") else ""
    gallery = []
    for img in soup.select("img"):
        src = image_path(img)
        if src and img.get("alt", "").strip().lower() == title.lower() and src not in gallery:
            gallery.append(src)
    color = {}
    if kind == "product-bangmau":
        info = soup.select_one(".position-lg-absolute")
        values = [x.strip() for x in info.stripped_strings] if info else []
        color = {"name": title, "code": next((x for x in values if re.search(r"\d{2}[A-Z]{1,2}\s+\d{1,3}/\d{2,3}", x)), ""), "details": values}
    sections = []
    for block in soup.select("section, .wolf-detailing-hero-section, .wolf-page-contact, .about-us-content, .store-system"):
        heading = block.select_one("h1,h2,h3")
        images = list(dict.fromkeys(filter(None, (image_path(i) for i in block.select("img")))))
        cards = []
        seen = set()
        for a in block.select("a[href]"):
            item = card(a)
            if item and item["title"] not in seen:
                seen.add(item["title"]); cards.append(item)
        text = block.get_text(" ", strip=True)
        if heading or images or cards or len(text) > 40:
            paragraphs = [p.get_text(" ", strip=True) for p in block.select("p") if p.get_text(" ", strip=True)]
            sections.append({"title": heading.get_text(" ", strip=True) if heading else "", "text": paragraphs[:5] or ([text[:360]] if text else []), "image": images[0] if images else "", "images": images[:12], "cards": cards[:18]})
    cards = []
    seen = set()
    for a in soup.select(".wolf-blog-card a[href], .wolf-product-card a[href], .product-item a[href], .blog-item a[href]"):
        item = card(a)
        if item and item["title"] not in seen:
            seen.add(item["title"]); cards.append(item)
    if not cards:
        for a in soup.select("a[href]"):
            item = card(a)
            if item and item["title"] not in seen:
                seen.add(item["title"]); cards.append(item)
    pages.append({"slug": slug, "route": raw["route"] or "/", "type": kind, "title": title, "description": raw.get("description", ""), "heroImage": hero_image, "gallery": gallery[:10], "color": color, "body": body, "sections": sections, "cards": cards[:36]})

os.makedirs(DEST, exist_ok=True)
with open(os.path.join(DEST, "pages.json"), "w", encoding="utf-8") as f:
    json.dump(pages, f, ensure_ascii=False, indent=2)
print(f"Extracted {len(pages)} routes")
