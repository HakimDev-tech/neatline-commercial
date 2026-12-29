import type { Metadata } from "next";
import Link from "next/link";
import { cleaningServices } from "@/lib/data";
import { buildCanonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore recurring office janitorial, day porter support, hard floor maintenance, and turnover deep cleans.",
  alternates: { canonical: buildCanonicalUrl("/services") },
};

export default function ServicesPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Services</span>
          <h1 className="display-xl">Commercial cleaning programs built for predictable upkeep.</h1>
          <p className="lede">
            Each service line can stand alone or combine inside a single recurring facility plan with
            clear zone ownership.
          </p>
        </div>

        <div className="grid-2">
          {cleaningServices.map((service) => (
            <article key={service.slug} className="card card-accent">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                <span className="mono" style={{ fontSize: "0.78rem", color: "var(--ink-soft)" }}>
                  {service.code}
                </span>
                <span className="badge">{service.frequency}</span>
              </div>
              <h2 className="display-md">{service.title}</h2>
              <p style={{ color: "var(--ink-soft)" }}>{service.summary}</p>
              <ul className="check-list">
                {service.scope.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "2.5rem" }}>
          <Link href="/contact" className="btn btn-primary">
            Prepare a Custom Service Brief
          </Link>
        </div>
      </div>
    </section>
  );
}
