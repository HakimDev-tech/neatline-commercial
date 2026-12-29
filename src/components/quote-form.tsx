"use client";

import { FormEvent, useState } from "react";

interface QuoteDraft {
  company: string;
  contactName: string;
  email: string;
  facilityType: string;
  areaSqFt: string;
  frequency: string;
  shiftPreference: string;
  notes: string;
}

const initialDraft: QuoteDraft = {
  company: "",
  contactName: "",
  email: "",
  facilityType: "Corporate office",
  areaSqFt: "3,000 – 7,500 sq ft",
  frequency: "3x weekly (recurring)",
  shiftPreference: "After-hours evening",
  notes: "",
};

export function QuoteForm() {
  const [draft, setDraft] = useState<QuoteDraft>(initialDraft);
  const [preview, setPreview] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      "NEATLINE COMMERCIAL — WALKTHROUGH QUOTE BRIEF (LOCAL PREVIEW)",
      "Note: No backend is connected. Nothing has been transmitted.",
      "",
      `Company: ${draft.company || "Not provided"}`,
      `Contact: ${draft.contactName || "Not provided"}`,
      `Reply email: ${draft.email || "Not provided"}`,
      `Facility type: ${draft.facilityType}`,
      `Approximate area: ${draft.areaSqFt}`,
      `Requested frequency: ${draft.frequency}`,
      `Preferred shift window: ${draft.shiftPreference}`,
      `Zone notes: ${draft.notes || "None"}`,
    ];
    setPreview(lines.join("\n"));
    setCopied(false);
  }

  async function handleCopy() {
    if (!preview) return;
    try {
      await navigator.clipboard.writeText(preview);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <div className="notice-box">
        <strong>Demonstration mode:</strong> This form generates a structured walkthrough brief locally in your browser. No email is sent and no data is stored on a server.
      </div>

      <div className="form-grid" style={{ marginTop: "0.5rem" }}>
        <div className="field">
          <label htmlFor="company">Company or building name</label>
          <input
            id="company"
            type="text"
            placeholder="Example Workspace Group"
            value={draft.company}
            onChange={(e) => setDraft({ ...draft, company: e.target.value })}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="contactName">Your name</label>
          <input
            id="contactName"
            type="text"
            placeholder="Alex Morgan"
            value={draft.contactName}
            onChange={(e) => setDraft({ ...draft, contactName: e.target.value })}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="email">Work email</label>
          <input
            id="email"
            type="email"
            placeholder="alex@company.example"
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="facilityType">Facility sector</label>
          <select
            id="facilityType"
            value={draft.facilityType}
            onChange={(e) => setDraft({ ...draft, facilityType: e.target.value })}
          >
            <option>Corporate office</option>
            <option>Outpatient / wellness clinic</option>
            <option>Showroom / retail suite</option>
            <option>Flex warehouse / R&amp;D front office</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="areaSqFt">Approximate cleanable area</label>
          <select
            id="areaSqFt"
            value={draft.areaSqFt}
            onChange={(e) => setDraft({ ...draft, areaSqFt: e.target.value })}
          >
            <option>Under 3,000 sq ft</option>
            <option>3,000 – 7,500 sq ft</option>
            <option>7,500 – 15,000 sq ft</option>
            <option>15,000+ sq ft / multi-floor</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="frequency">Preferred cadence</label>
          <select
            id="frequency"
            value={draft.frequency}
            onChange={(e) => setDraft({ ...draft, frequency: e.target.value })}
          >
            <option>1x–2x weekly (recurring)</option>
            <option>3x weekly (recurring)</option>
            <option>5x weekly (nightly contract)</option>
            <option>Day porter + nightly hybrid</option>
            <option>One-time deep clean / turnover</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="shiftPreference">Access &amp; shift preference</label>
          <select
            id="shiftPreference"
            value={draft.shiftPreference}
            onChange={(e) => setDraft({ ...draft, shiftPreference: e.target.value })}
          >
            <option>After-hours evening</option>
            <option>Early morning before opening</option>
            <option>Daytime porter shift</option>
            <option>Weekend deep-clean window</option>
          </select>
        </div>

        <div className="field field-full">
          <label htmlFor="notes">Priority zones or surface notes</label>
          <textarea
            id="notes"
            rows={4}
            placeholder="Number of restrooms, glass conference rooms, hard floor type, or security badge requirements..."
            value={draft.notes}
            onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
          />
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
        <button type="submit" className="btn btn-primary">
          Generate Local Quote Brief
        </button>
        {preview && (
          <button type="button" className="btn btn-outline" onClick={handleCopy}>
            {copied ? "Copied to Clipboard" : "Copy Brief"}
          </button>
        )}
      </div>

      {preview && (
        <div className="brief-preview" role="status" aria-live="polite">
          <div className="mono" style={{ fontSize: "0.74rem", textTransform: "uppercase", color: "var(--emerald-dark)" }}>
            Local Brief Ready — Not Submitted Online
          </div>
          <pre>{preview}</pre>
        </div>
      )}
    </form>
  );
}
