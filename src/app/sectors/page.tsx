import type { Metadata } from "next";
import Link from "next/link";
import { facilitySectors } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sectors",
  description:
    "Tailored facility cleaning scopes for corporate offices, outpatient clinics, retail showrooms, and flex spaces.",
  alternates: { canonical: buildCanonicalUrl("/sectors") },
};

export default function SectorsPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Sectors Served</span>
          <h1 className="display-xl">Practical workflows tuned to your building type.</h1>
          <p className="lede">
            An open studio needs different attention than an outpatient waiting room or a weekend
            retail floor. We align checklists to real traffic patterns.
          </p>
        </div>

        <div className="grid-2">
          {facilitySectors.map((sector) => (
            <article key={sector.slug} className="card card-sky">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                <span className="badge badge-sky">{sector.typicalCadence}</span>
              </div>
              <h2 className="display-md">{sector.title}</h2>
              <p style={{ color: "var(--ink-soft)" }}>{sector.focus}</p>
              <ul className="check-list">
                {sector.priorities.map((priority) => (
                  <li key={priority}>{priority}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-primary">
            Discuss Your Facility Sector
          </Link>
        </div>
      </div>
    </section>
  );
}
