import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote-form";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Quote Brief",
  description:
    "Prepare a local recurring commercial cleaning walkthrough brief specifying facility type, area, and cadence.",
  alternates: { canonical: buildCanonicalUrl("/contact") },
};

export default function ContactPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Walkthrough &amp; Quote Brief</span>
          <h1 className="display-xl">Scope your recurring cleaning plan.</h1>
          <p className="lede">
            Outline your space type, approximate area, and weekly schedule to generate a copyable
            walkthrough brief ready to share with a real operations team.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: "start" }}>
          <QuoteForm />

          <aside className="card">
            <h2 className="display-md">What helps during a real walkthrough</h2>
            <ul className="check-list">
              <li>Approximate square footage and floor count</li>
              <li>Number of restrooms, kitchens, and glass meeting rooms</li>
              <li>Key flooring materials (carpet tile, stone, LVT, concrete)</li>
              <li>After-hours alarm, keycard, or loading dock notes</li>
              <li>Target start date and desired weekly cadence</li>
            </ul>

            <div className="notice-box" style={{ marginTop: "0.75rem" }}>
              <strong>Placeholder contact:</strong> hello@neatline.example — No live phone line or
              dispatch inbox is attached to this demo site.
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
