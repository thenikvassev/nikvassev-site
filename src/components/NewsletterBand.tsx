import { keepLastWordsTogether } from "@/lib/shape-line";
import { NewsletterForm } from "./NewsletterForm";

export const AUDIT_URL = "https://www.storylinepros.com/ai-visibility-audit";

type Props = {
  /** Unique field id when more than one form is on the page. */
  formId?: string;
};

export function NewsletterBand({ formId }: Props) {
  return (
    <div id="newsletter" className="nv nv-newsletter scroll-mt-28">
      <div className="nv-newsletter-inner">
        <h2>{keepLastWordsTogether("Brand strategy & AI systems to dominate your category.")}</h2>
        <p className="nv-newsletter-body">
          {keepLastWordsTogether("I write a weekly newsletter called Systems Over Hustle.")}
        </p>
        <p className="nv-newsletter-body">
          {keepLastWordsTogether(
            "Every Thursday, it's packed with real-world brand strategy, AI workflows, and practical insights to help you build a high-impact company without outworking a broken process.",
          )}
        </p>
        <p className="nv-newsletter-lead">
          {keepLastWordsTogether("Join the entrepreneurs building smarter, not harder.")}
        </p>
        <div className="nv-newsletter-form">
          <NewsletterForm variant="dark" id={formId} />
        </div>
        <p className="nv-newsletter-note">
          {keepLastWordsTogether("1 actionable framework delivered every Thursday.")}
        </p>

        <aside className="nv-audit-card" aria-labelledby="audit-card-heading">
          <p className="nv-audit-eyebrow">Free AI Visibility Audit</p>
          <h3 id="audit-card-heading">
            {keepLastWordsTogether(
              "When buyers ask AI who to trust, does it name you or a competitor?",
            )}
          </h3>
          <p>
            {keepLastWordsTogether(
              "It shows whether AI names you and gives you a prioritized action plan to fix the gaps.",
            )}
          </p>
          <a
            href={AUDIT_URL}
            className="nv-audit-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get an AI visibility audit
          </a>
        </aside>
      </div>
    </div>
  );
}
