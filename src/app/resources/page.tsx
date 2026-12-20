import type { Metadata } from "next";
import Link from "next/link";
import { CardLink } from "@/components/CardLink";
import { NewsletterForm } from "@/components/NewsletterForm";
import { withOgImages } from "@/lib/og";
import { formatPostMeta, guides, publishedBlogPosts } from "@/lib/resources";
import { keepLastWordsTogether } from "@/lib/shape-line";
import { siteConfig } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = withOgImages({
  title: "Resources",
  description:
    "Systems Over Hustle newsletter, guides and writing for founders building with brand strategy and practical AI systems.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Resources | Nik Vassev",
    description: "Newsletter, guides and writing from Systems Over Hustle.",
  },
});

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-content px-5 py-16 md:px-8 md:py-24">
      <p className="section-label">Resources</p>
      <h1 className="mt-4 max-w-2xl text-[1.75rem] leading-[1.15] tracking-display md:text-5xl">
        Brand strategy and growth
        <br />
        {keepLastWordsTogether("marketing for visionary startups.")}
      </h1>
      <p className="mt-6 max-w-reading text-lg text-ink-muted">
        {keepLastWordsTogether(siteConfig.newsletterPitch)}
      </p>

      <section className="mt-12 rounded-card border border-forest/15 bg-cream p-6 md:p-8">
        <p className="section-label">Newsletter</p>
        <h2 className="mt-3 text-xl">{siteConfig.newsletter}</h2>
        <p className="mt-2 max-w-lg text-sm text-ink-muted">
          {siteConfig.newsletterPitch} Weekly on Thursdays.
        </p>
        <div className="mt-5 max-w-md">
          <NewsletterForm />
        </div>
      </section>

      <section className="mt-16">
        <p className="section-label">Guides</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {guides.map((g) => (
            <CardLink
              key={g.slug}
              href={g.href}
              title={g.title}
              benefit={g.benefit}
              image={g.image}
              imageAlt={g.imageAlt}
            />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <p className="section-label">From the blog</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {publishedBlogPosts().map((post) => (
            <CardLink
              key={post.slug}
              href={`/resources/${post.slug}`}
              title={post.title}
              benefit={post.excerpt}
              meta={formatPostMeta(post.date, post.readingMinutes)}
              image={post.cover}
              imageAlt={post.coverAlt}
            />
          ))}
        </div>
      </section>

      <p className="mt-12 text-sm">
        <Link href="/" className="font-medium text-forest">
          ← Home
        </Link>
      </p>
    </div>
  );
}
