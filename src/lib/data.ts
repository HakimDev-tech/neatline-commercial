export interface CleaningService {
  slug: string;
  code: string;
  title: string;
  summary: string;
  frequency: string;
  scope: string[];
}

export interface FacilitySector {
  slug: string;
  title: string;
  subtitle: string;
  focus: string;
  typicalCadence: string;
  priorities: string[];
}

export interface QualityStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface InspectionMetric {
  label: string;
  zone: string;
  target: string;
  status: string;
  percent: number;
}

export const cleaningServices: CleaningService[] = [
  {
    slug: "office-janitorial",
    code: "SVC-01",
    title: "Recurring Office Janitorial",
    summary:
      "After-hours desk, conference room, pantry, and restroom care aligned to predictable weekly checklists.",
    frequency: "3x to 5x weekly",
    scope: [
      "Workstation dusting and glass partition wipe-downs",
      "Restroom sanitation and consumable restocking checks",
      "Breakroom counters, sinks, and waste-stream sorting",
    ],
  },
  {
    slug: "day-porter",
    code: "SVC-02",
    title: "Day Porter Support",
    summary:
      "On-site daytime upkeep for high-traffic lobbies, shared suites, and client-facing environments.",
    frequency: "Weekday shifts",
    scope: [
      "Lobby glass, entry doors, and high-touch hardware resets",
      "Conference room turnarounds between meetings",
      "Spill response and restroom mid-day checks",
    ],
  },
  {
    slug: "floor-care",
    code: "SVC-03",
    title: "Hard Floor & Carpet Care",
    summary:
      "Scheduled machine scrubbing, low-moisture carpet maintenance, and seasonal finish protection.",
    frequency: "Monthly or quarterly",
    scope: [
      "Auto-scrubbing for lobby stone, tile, and sealed concrete",
      "Spot treatment and traffic-lane carpet extraction",
      "Baseboard and edge detailing across corridors",
    ],
  },
  {
    slug: "turnover-deep-clean",
    code: "SVC-04",
    title: "Move-In & Deep Cleans",
    summary:
      "Detailed reset cleans for suite handovers, post-refresh punch lists, and seasonal facility resets.",
    frequency: "One-time or seasonal",
    scope: [
      "Interior glazing, frames, vents, and high-ledge dusting",
      "Grout, fixture, and stainless steel detailing",
      "Final walkthrough checklist signed off before opening",
    ],
  },
];

export const facilitySectors: FacilitySector[] = [
  {
    slug: "offices",
    title: "Corporate Offices & Studios",
    subtitle: "Open floor plans, glass meeting rooms, and shared kitchens.",
    focus:
      "Quiet after-hours crews, clear access protocols, and consistent reset quality before morning arrival.",
    typicalCadence: "3x–5x per week",
    priorities: [
      "Conference room glass and tables spotless by 8:00 AM",
      "Organized recycling, compost, and general waste removal",
      "Clear issue notes for burnt-out bulbs or plumbing leaks",
    ],
  },
  {
    slug: "clinics",
    title: "Outpatient & Wellness Spaces",
    subtitle: "Waiting areas, consultation rooms, and staff lounges.",
    focus:
      "Color-coded microfiber workflows separating restroom, waiting room, and treatment-adjacent zones.",
    typicalCadence: "Daily evening service",
    priorities: [
      "Documented high-touch disinfection on seating and counters",
      "Low-odor, surface-compatible cleaning agents",
      "Zero cross-contamination cloth rotation logs",
    ],
  },
  {
    slug: "retail",
    title: "Showrooms & Multi-Site Retail",
    subtitle: "Display floors, fitting areas, and entry glazing.",
    focus:
      "Crisp first impressions on floors, mirrors, and entry doors before peak foot traffic.",
    typicalCadence: "5x–7x per week",
    priorities: [
      "Streak-free storefront glazing and entrance mats",
      "Traffic-lane floor recovery after busy weekends",
      "Unified checklist across multiple branch locations",
    ],
  },
  {
    slug: "light-industrial",
    title: "Flex Warehouses & R&D Labs",
    subtitle: "Front offices paired with clean-corridor production areas.",
    focus:
      "Practical zoning that keeps visitor areas sharp and back-of-house breakrooms safe and orderly.",
    typicalCadence: "2x–5x per week",
    priorities: [
      "Locker room, washbasin, and canteen sanitation",
      "Dust control in transitional airlocks and hallways",
      "Scheduled floor scrubbing around shift changes",
    ],
  },
];

export const qualitySteps: QualityStep[] = [
  {
    step: "01",
    title: "Site Walkthrough & Zone Map",
    description:
      "We document square footage, floor finishes, high-traffic zones, and access requirements in a single structured brief.",
    deliverable: "Custom room-by-room scope matrix",
  },
  {
    step: "02",
    title: "Color-Coded Task Checklist",
    description:
      "Every recurring shift runs from a clear zone checklist specifying frequency, microfiber coding, and consumable triggers.",
    deliverable: "Shift checklist template",
  },
  {
    step: "03",
    title: "Routine QA Spot Checks",
    description:
      "Supervisor walkthroughs review glass clarity, restroom presentation, edges, and waste stations against baseline targets.",
    deliverable: "Sample inspection summary",
  },
  {
    step: "04",
    title: "Quarterly Scope Review",
    description:
      "As headcount or seasonal foot traffic shifts, cleaning frequency and floor-care cycles adjust without friction.",
    deliverable: "Updated cadence & seasonal plan",
  },
];

export const sampleInspectionMetrics: InspectionMetric[] = [
  {
    label: "Reception & Entry Glass",
    zone: "Zone A",
    target: "Nightly",
    status: "Target 98%",
    percent: 98,
  },
  {
    label: "Restroom Sanitation & Stock",
    zone: "Zone B",
    target: "Nightly",
    status: "Target 96%",
    percent: 96,
  },
  {
    label: "Conference Suites & Desks",
    zone: "Zone C",
    target: "4x Weekly",
    status: "Target 95%",
    percent: 95,
  },
  {
    label: "Pantry & Waste Stations",
    zone: "Zone D",
    target: "Nightly",
    status: "Target 94%",
    percent: 94,
  },
];
