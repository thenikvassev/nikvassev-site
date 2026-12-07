"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { moreResources } from "@/lib/footer-resources";
import { keepLastWordsTogether } from "@/lib/shape-line";

export function MoreResources() {
  const pathname = usePathname();
  // Home is hidden in CSS (body:has(.nv-page-home)) so SSR and the
  // client match. usePathname() is not reliably "/" during SSR of "/".
  if (pathname === "/resources") return null;

  const items = moreResources.filter((item) => item.href !== pathname);
  if (items.length === 0) return null;

  return (
    <section className="nv nv-more" aria-labelledby="more-resources-heading">
      <div className="nv-more-inner">
        <h2 id="more-resources-heading" className="nv-section-title">
          {keepLastWordsTogether("More resources")}
        </h2>
        <div className="nv-more-grid">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="nv-blog-item">
              <p className="nv-blog-meta">{item.meta}</p>
              <h3>{keepLastWordsTogether(item.title)}</h3>
              <p>{keepLastWordsTogether(item.description)}</p>
            </Link>
          ))}
        </div>
        <Link href="/resources" className="nv-resources-more">
          Browse all resources →
        </Link>
      </div>
    </section>
  );
}
