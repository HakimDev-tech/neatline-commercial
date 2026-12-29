import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <span className="brand-mark" aria-hidden="true">
                N
              </span>
              <span>{SITE_NAME}</span>
            </div>
            <p className="lede" style={{ fontSize: "0.94rem", marginTop: "0.75rem" }}>
              {SITE_TAGLINE} Built as an independent demonstration site by HK Labs.
            </p>
          </div>

          <div>
            <h3 className="mono" style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-soft)" }}>
              Navigation
            </h3>
            <ul className="footer-links">
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/sectors">Sectors</Link></li>
              <li><Link href="/quality-process">Quality Process</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact &amp; Quote Brief</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mono" style={{ fontSize: "0.76rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--ink-soft)" }}>
              Demonstration Scope
            </h3>
            <ul className="footer-links">
              <li>No real street address published</li>
              <li>No live backend form submission</li>
              <li>Sample inspection metrics only</li>
              <li>hello@neatline.example (placeholder)</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} {SITE_NAME} — Concept demonstration.</span>
          <span className="mono">Emerald #10B981 · Sky #0EA5E9</span>
        </div>
      </div>
    </footer>
  );
}
