"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { moreResources } from "@/lib/footer-resources";

export function MoreResources() {
  const pathname = usePathname();
  // On the homepage, usePathname() can be "" during SSR and "/" on the client.
  const isHome = !pathname || pathname === "/";
  if (isHome || pathname === "/resources") return null;

  const items = moreResources.filter((item) => item.href !== pathname);
  if (items.length === 0) return null;

  return (
    <section className="nv nv-more" aria-labelledby="more-resources-heading">
      <div className="nv-more-inner">
        <h2 id="more-resources-heading" className="nv-section-title">
          More resources
        </h2>
        <div className="nv-more-grid">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="nv-blog-item">
              <p className="nv-blog-meta">{item.meta}</p>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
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
