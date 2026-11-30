"use client";
import { useEffect } from "react";

// Runs the original theme's jQuery/Swiper/Bootstrap scripts in order, then the page's inline scripts.
export function LegacyScripts({ src, inline }: { src: string[]; inline: string[] }) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const s of src) {
        if (document.querySelector(`script[data-legacy="${s}"]`)) continue;
        await new Promise<void>((done) => {
          const el = document.createElement("script");
          el.src = s;
          el.dataset.legacy = s;
          el.onload = el.onerror = () => done();
          document.body.appendChild(el);
        });
      }
      if (cancelled) return;
      for (const code of inline) {
        const el = document.createElement("script");
        // Block scope so re-running on navigation/HMR does not redeclare top-level let/const.
        el.textContent = `{\n${code}\n}`;
        document.body.appendChild(el);
      }
      document.dispatchEvent(new Event("DOMContentLoaded"));
      window.dispatchEvent(new Event("load"));
    })();
    return () => { cancelled = true; };
  }, [src, inline]);
  return null;
}
