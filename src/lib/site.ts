export const SITE_URL = "https://neatline-commercial-abdelhakimkoumad-5510s-projects.vercel.app";
export const SITE_HOSTNAME = new URL(SITE_URL).hostname;
export const SITE_NAME = "Neatline Commercial";
export const SITE_TAGLINE = "Structured commercial cleaning for modern workplaces.";
export const SITE_DESCRIPTION =
  "Commercial janitorial programs, recurring facility care, and transparent quality checklists built for offices, clinics, and retail teams.";

export function buildCanonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(
    `${SITE_URL}${normalized === "/" ? "/" : normalized}`
  ).toString();
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
