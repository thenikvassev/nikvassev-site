import type { Metadata } from "next";
import Image from "next/image";
import { HomeHero } from "@/components/HomeHero";
import { AboutIntro } from "@/components/AboutIntro";
import { HomeBento } from "@/components/HomeBento";
import { PersonWebsiteJsonLd } from "@/components/PersonWebsiteJsonLd";
import { TrackRecord } from "@/components/TrackRecord";
import { withOgImages } from "@/lib/og";

export const revalidate = 60;

const title = "Nik Vassev | Brand Strategist for Visionary Startups";
const description =
  "Brand strategist, serial founder and growth marketer. Brand strategy, growth marketing and AI systems for high-impact companies. Guide IQ, Storyline Pros, and Systems Over Hustle.";

export const metadata: Metadata = withOgImages({
  title: { absolute: title },
  description,
  alternates: { canonical: "https://nikvassev.com" },
  openGraph: {
    type: "website",
    url: "https://nikvassev.com",
    title,
    description,
  },
  twitter: {
    title,
    description,
  },
});

export default function HomePage() {
  return (
    <>
      <div className="nv-page-home" hidden />
      <PersonWebsiteJsonLd />
      <HomeHero />
      <AboutIntro />
      <TrackRecord />

      <HomeBento />

      <section className="nv nv-speaking" aria-labelledby="speaking-heading">
        <div className="nv-speaking-photo">
          <Image
            src="/photos/nik-speaker.jpg"
            alt="Nik Vassev on stage with a microphone, presenting a slide on AI content."
            fill
            sizes="(min-width: 900px) 50vw, 100vw"
            className="nv-speaking-img"
          />
        </div>
        <div className="nv-speaking-card">
          <p className="nv-speaking-eyebrow">Speaker</p>
          <h2 id="speaking-heading">
            Real-World Exits.
            <br />
            Actionable Systems.
            <br />
            Zero Hype.
          </h2>
          <p className="nv-speaking-body">
            Bring Nik to your podcast or stage to break down the exact AI
            workflows, brand strategies, and growth systems he uses to
            actively scale tech startups and build high-impact brands.
          </p>
          <a
            className="nv-speaking-cta"
            href="https://tally.so/r/7RkyqR"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Nik
          </a>
        </div>
      </section>
    </>
  );
}
