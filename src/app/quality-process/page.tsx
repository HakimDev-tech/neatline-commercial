import type { Metadata } from "next";
import Link from "next/link";
import { qualitySteps, sampleInspectionMetrics } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Quality Process",
  description:
    "See how Neatline Commercial structures walkthroughs, color-coded checklists, and routine quality spot checks.",
  alternates: { canonical: buildCanonicalUrl("/quality-process") },
};

export default function QualityProcessPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Quality Process</span>
          <h1 className="display-xl">Consistency is documented, not left to chance.</h1>
          <p className="lede">
            Rather than promising vague perfection, we break every facility into zones with explicit
            frequencies, supply checks, and scheduled supervisor reviews.
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: "2.5rem" }}>
          {qualitySteps.map((item) => (
            <article key={item.step} className="card card-accent">
              <span className="mono" style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--emerald-dark)" }}>
                STEP {item.step}
              </span>
              <h2 className="display-md">{item.title}</h2>
              <p style={{ color: "var(--ink-soft)" }}>{item.description}</p>
              <p className="mono" style={{ fontSize: "0.78rem", color: "#0369a1", marginTop: "auto" }}>
                Output: {item.deliverable}
              </p>
            </article>
          ))}
        </div>

        <div className="panel">
          <div className="panel-head">
            <div>
              <h2 className="display-md">Illustrative Zone Scorecard</h2>
              <p style={{ fontSize: "0.9rem", color: "var(--ink-soft)" }}>
                Sample format used during supervisor walkthroughs. Figures are illustrative targets.
              </p>
            </div>
            <span className="badge">Demo Data</span>
          </div>
          <div className="metric-list">
            {sampleInspectionMetrics.map((item) => (
              <div key={item.label} className="metric-row">
                <div className="metric-top">
                  <span>
                    <strong>{item.label}</strong> ({item.zone})
                  </span>
                  <span className="mono" style={{ fontSize: "0.8rem", color: "var(--emerald-dark)" }}>
                    {item.status} · {item.target}
                  </span>
                </div>
                <div className="metric-track" aria-hidden="true">
                  <div className="metric-fill" style={{ width: `${item.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-primary">
            Start With a Walkthrough Brief
          </Link>
        </div>
      </div>
    </section>
  );
}
