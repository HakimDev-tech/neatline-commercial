import type { Metadata } from "next";
import Link from "next/link";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Neatline Commercial — an independent commercial cleaning concept website built by HK Labs.",
  alternates: { canonical: buildCanonicalUrl("/about") },
};

export default function AboutPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">About</span>
          <h1 className="display-xl">Operational clarity for everyday facility teams.</h1>
          <p className="lede">
            Neatline Commercial is designed around a simple premise: office managers and operators
            should know exactly which zones are cleaned, how often, and how to adjust the scope
            when teams grow.
          </p>
        </div>

        <div className="grid-2">
          <article className="card card-accent">
            <h2 className="display-md">Core Principles</h2>
            <ul className="check-list">
              <li>Explicit room-by-room scopes before work begins</li>
              <li>Color-coded microfiber workflows separating sensitive zones</li>
              <li>Predictable after-hours or daytime shift windows</li>
              <li>Direct communication when consumables or repairs need attention</li>
            </ul>
          </article>

          <article className="card card-sky">
            <h2 className="display-md">Demonstration Scope &amp; Transparency</h2>
            <p style={{ color: "var(--ink-soft)" }}>
              This standalone repository was created by <strong>HK Labs</strong> to showcase a
              bright, contemporary commercial-cleaning web architecture.
            </p>
            <ul className="check-list">
              <li>No fabricated customer reviews or real street addresses</li>
              <li>No unverified licensing, ISO, or insurance claims</li>
              <li>Quote brief builder operates purely locally without a backend</li>
            </ul>
          </article>
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-primary">
            Open Quote Brief Builder
          </Link>
        </div>
      </div>
    </section>
  );
}
