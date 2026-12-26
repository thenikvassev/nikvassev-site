import Image from "next/image";
import Link from "next/link";
import { keepLastWordsTogether } from "@/lib/shape-line";
import "./HomeBento.css";

const AUDIT_URL = "https://www.storylinepros.com/ai-visibility-audit";
const STORYLINE_HOME_URL = "https://www.storylinepros.com/";

function CardCopy({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="nv-bento-copy">
      <div className="nv-bento-head">
        <h2>{keepLastWordsTogether(title)}</h2>
        <span className="nv-bento-arrow" aria-hidden="true">
          →
        </span>
      </div>
      <p className="nv-bento-sub">{keepLastWordsTogether(subtitle)}</p>
    </div>
  );
}

function BrowserShot({
  url,
  src,
  alt,
  width,
  height,
}: {
  url: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <div className="nv-bento-shot">
      <div className="nv-bento-bar">
        <i />
        <i />
        <i />
        <span>{url}</span>
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 901px) 720px, 92vw"
      />
    </div>
  );
}

function StorylineFan() {
  return (
    <div className="nv-bento-fan" aria-hidden="true">
      <div className="nv-bento-fc nv-bento-f1">
        <h3>
          Earned
          <br />
          Press
        </h3>
        <div className="nv-bento-k">Placements</div>
        <div className="nv-bento-rule" />
        <div className="nv-bento-pr">
          <span>Feature</span>
          <em style={{ width: "86%" }} />
        </div>
        <div className="nv-bento-pr">
          <span>Interview</span>
          <em style={{ width: "64%" }} />
        </div>
        <div className="nv-bento-pr">
          <span>Byline</span>
          <em style={{ width: "74%" }} />
        </div>
        <div className="nv-bento-pr">
          <span>Podcast</span>
          <em style={{ width: "48%" }} />
        </div>
        <div className="nv-bento-pr">
          <span>Roundup</span>
          <em style={{ width: "58%" }} />
        </div>
        <div className="nv-bento-pr">
          <span>Profile</span>
          <em style={{ width: "40%" }} />
        </div>
        <div className="nv-bento-cols">
          <i style={{ height: "43%" }} />
          <i style={{ height: "80%" }} />
          <i style={{ height: "57%" }} />
          <i style={{ height: "34%" }} />
          <i style={{ height: "71%" }} />
          <i style={{ height: "48%" }} />
          <i style={{ height: "85%" }} />
          <i style={{ height: "62%" }} />
          <i style={{ height: "39%" }} />
        </div>
      </div>
      <div className="nv-bento-fc nv-bento-f3">
        <div className="nv-bento-hd3">
          <h3>
            Category
            <br />
            Authority
          </h3>
          <div className="nv-bento-k">Citations</div>
        </div>
        <div className="nv-bento-rule" />
        <div className="nv-bento-ab">
          <div>
            <i style={{ height: "30%" }} />
            <i style={{ height: "22%" }} />
          </div>
          <div>
            <i style={{ height: "26%" }} />
            <i style={{ height: "34%" }} />
          </div>
          <div>
            <i style={{ height: "34%" }} />
            <i style={{ height: "40%" }} />
          </div>
          <div>
            <i style={{ height: "28%" }} />
            <i style={{ height: "52%" }} />
          </div>
          <div>
            <i style={{ height: "30%" }} />
            <i style={{ height: "62%" }} />
          </div>
          <div>
            <i style={{ height: "24%" }} />
            <i style={{ height: "70%" }} />
          </div>
        </div>
        <div className="nv-bento-axis">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className="nv-bento-fc nv-bento-f2">
        <h3>AI Visibility</h3>
        <div className="nv-bento-k">Named in answers</div>
        <div className="nv-bento-rule" />
        <div className="nv-bento-hcol">
          <span>ChatGPT</span>
          <span>Perplexity</span>
          <span>Google AI</span>
        </div>
        <div className="nv-bento-hr">
          <span>Category</span>
          <b className="nv-bento-l4" />
          <b className="nv-bento-l3" />
          <b className="nv-bento-l2" />
        </div>
        <div className="nv-bento-hr">
          <span>Best of</span>
          <b className="nv-bento-l3" />
          <b className="nv-bento-l4" />
          <b className="nv-bento-l3" />
        </div>
        <div className="nv-bento-hr">
          <span>Versus</span>
          <b className="nv-bento-l2" />
          <b className="nv-bento-l3" />
          <b className="nv-bento-l4" />
        </div>
        <div className="nv-bento-hr">
          <span>Problem</span>
          <b className="nv-bento-l4" />
          <b className="nv-bento-l4" />
          <b className="nv-bento-l3" />
        </div>
        <div className="nv-bento-hr">
          <span>Pricing</span>
          <b className="nv-bento-l1" />
          <b className="nv-bento-l2" />
          <b className="nv-bento-l3" />
        </div>
        <div className="nv-bento-hr">
          <span>Reviews</span>
          <b className="nv-bento-l3" />
          <b className="nv-bento-l2" />
          <b className="nv-bento-l2" />
        </div>
        <div className="nv-bento-hr">
          <span>Brand</span>
          <b className="nv-bento-l2" />
          <b className="nv-bento-l1" />
          <b className="nv-bento-l1" />
        </div>
      </div>
    </div>
  );
}

export function HomeBento() {
  return (
    <section id="work" className="nv nv-bento scroll-mt-28" aria-label="Start here">
      <div className="nv-bento-grid">
        <a
          className="nv-bento-card nv-bento-audit"
          href={AUDIT_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="nv-bento-inner">
            <CardCopy
              title="AI Audit"
              subtitle="Find out if AI names your startup when buyers ask and get my roadmap to fix the gaps."
            />
            <BrowserShot
              url="storylinepros.com/ai-visibility-audit"
              src="/images/bento/audit.webp"
              alt=""
              width={2880}
              height={1800}
            />
          </div>
        </a>

        <Link className="nv-bento-card nv-bento-guide" href="/brand-strategy">
          <div className="nv-bento-inner">
            <div className="nv-bento-copy">
              <div className="nv-bento-head">
                <h2>{keepLastWordsTogether("Guide IQ")}</h2>
                <span className="nv-bento-arrow" aria-hidden="true">
                  →
                </span>
              </div>
              <p className="nv-bento-sub">
                {keepLastWordsTogether(
                  "The AI brand strategist I built to give your startup a brand foundation and a 90-day go-to-market plan.",
                ).replace("90-day go-to-market", "90-day\u00A0go-to-market")}
              </p>
            </div>
            <BrowserShot
              url="guideiq.ai"
              src="/images/bento/guideiq.webp"
              alt=""
              width={2880}
              height={1800}
            />
          </div>
        </Link>

        <Link className="nv-bento-card nv-bento-news" href="/newsletter">
          <div className="nv-bento-inner">
            <CardCopy
              title="Newsletter"
              subtitle="Every Thursday I share one move on brand strategy, growth or AI systems you can run right away."
            />
            <div className="nv-bento-logo-win">
              <Image
                src="/images/bento/soh-logo-window.webp"
                alt="Systems > Hustle"
                width={1833}
                height={988}
                sizes="(min-width: 901px) 310px, 290px"
              />
            </div>
          </div>
        </Link>

        <a
          className="nv-bento-card nv-bento-sp"
          href={STORYLINE_HOME_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div className="nv-bento-inner">
            <StorylineFan />
            <CardCopy
              title="Storyline Pros"
              subtitle="My agency that gets startups in the press and named by AI."
            />
          </div>
        </a>

        <Link className="nv-bento-card nv-bento-res" href="/resources">
          <div className="nv-bento-inner">
            <CardCopy
              title="Resources"
              subtitle="My founder guides on building an AI workforce and a brand people remember."
            />
            <BrowserShot
              url="nikvassev.com/resources"
              src="/images/bento/resources.webp"
              alt=""
              width={1440}
              height={1220}
            />
          </div>
        </Link>
      </div>
    </section>
  );
}
