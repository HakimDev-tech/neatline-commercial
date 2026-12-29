import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import {
  cleaningServices,
  facilitySectors,
  qualitySteps,
  sampleInspectionMetrics,
} from "@/lib/data";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: SITE_NAME,
          description: SITE_DESCRIPTION,
          url: SITE_URL,
          serviceType: "Commercial Cleaning & Janitorial Services",
        }}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Commercial Facility Care · Recurring Contracts
            </span>
            <h1 className="display-xl">
              Spotless spaces built on clear checklists, not guesswork.
            </h1>
            <p className="lede">
              Neatline Commercial delivers structured janitorial care, day porter support, and
              scheduled floor maintenance for workplaces that expect dependable resets every week.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-primary">
                Build a Walkthrough Brief
              </Link>
              <Link href="/quality-process" className="btn btn-outline">
                See Quality Process
              </Link>
            </div>
            <div className="hero-meta mono">
              <span>After-hours &amp; day porter shifts</span>
              <span>Color-coded zone workflows</span>
              <span>Demo concept · HK Labs</span>
            </div>
          </div>

          <aside className="panel" aria-label="Sample inspection checklist targets">
            <div className="panel-head">
              <div>
                <div className="mono" style={{ fontSize: "0.72rem", color: "var(--ink-soft)", textTransform: "uppercase" }}>
                  Sample QA View
                </div>
                <h2 className="display-md">Zone Readiness Targets</h2>
              </div>
              <span className="badge">Illustrative</span>
            </div>

            <div className="metric-list">
              {sampleInspectionMetrics.map((item) => (
                <div key={item.label} className="metric-row">
                  <div className="metric-top">
                    <span>
                      <strong>{item.label}</strong>{" "}
                      <span className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-soft)" }}>
                        {item.zone}
                      </span>
                    </span>
                    <span className="mono" style={{ fontSize: "0.78rem", color: "var(--emerald-dark)" }}>
                      {item.status}
                    </span>
                  </div>
                  <div className="metric-track" aria-hidden="true">
                    <div className="metric-fill" style={{ width: `${item.percent}%` }} />
                  </div>
                  <span style={{ fontSize: "0.8rem", color: "var(--ink-soft)" }}>
                    Cadence: {item.target}
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Core Services</span>
            <h2 className="display-lg">Flexible facility care tailored to your weekly rhythm.</h2>
            <p className="lede">
              From nightly office resets to quarterly hard-floor recovery, every scope starts with
              measurable tasks matched to how your team uses the building.
            </p>
          </div>

          <div className="grid-2">
            {cleaningServices.map((service) => (
              <article key={service.slug} className="card card-accent">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.75rem" }}>
                  <span className="mono" style={{ fontSize: "0.76rem", color: "var(--ink-soft)" }}>
                    {service.code}
                  </span>
                  <span className="badge badge-sky">{service.frequency}</span>
                </div>
                <h3 className="display-md">{service.title}</h3>
                <p style={{ color: "var(--ink-soft)" }}>{service.summary}</p>
                <ul className="check-list">
                  {service.scope.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-surface">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Sectors</span>
            <h2 className="display-lg">Built for environments where presentation matters daily.</h2>
          </div>

          <div className="grid-4">
            {facilitySectors.map((sector) => (
              <article key={sector.slug} className="card card-sky">
                <h3 className="display-md" style={{ fontSize: "1.15rem" }}>
                  {sector.title}
                </h3>
                <p style={{ fontSize: "0.92rem", color: "var(--ink-soft)" }}>{sector.subtitle}</p>
                <span className="mono" style={{ marginTop: "auto", fontSize: "0.76rem", color: "#0369a1" }}>
                  {sector.typicalCadence}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Quality Governance</span>
            <h2 className="display-lg">Four steps from first walkthrough to consistent upkeep.</h2>
          </div>

          <div className="grid-4">
            {qualitySteps.map((item) => (
              <article key={item.step} className="card">
                <span className="mono" style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--emerald-dark)" }}>
                  {item.step}
                </span>
                <h3 className="display-md" style={{ fontSize: "1.12rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.92rem", color: "var(--ink-soft)" }}>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1.5rem" }}>
          <div style={{ maxWidth: "56ch" }}>
            <h2 className="display-lg">Ready to map out a recurring cleaning brief?</h2>
            <p style={{ marginTop: "0.75rem" }}>
              Use our local quote brief builder to capture square footage, sector, and cadence in
              under two minutes.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Open Quote Brief Builder
          </Link>
        </div>
      </section>
    </>
  );
}
