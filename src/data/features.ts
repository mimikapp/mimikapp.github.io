export type Feature = {
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    title: "One workspace, many platforms",
    description:
      "Export to Android XML, Apple .strings, and JSON from the same keys.",
  },
  {
    title: "Local-first on your Mac",
    description:
      "Your data never leaves your workspace unless you Git push or export—Core Data plus files under Documents.",
  },
  {
    title: "Git-friendly teams",
    description:
      "Init a repo per workspace, commit snapshots, sync with ID-aware merge.",
  },
  {
    title: "Per-app control",
    description:
      "Include or exclude keys per app and override copy when platforms differ.",
  },
  {
    title: "Optional local AI (Ollama)",
    description:
      "Fill missing strings or bulk-translate groups on your Mac—no vendor API required.",
  },
  {
    title: "Open source",
    description:
      "SwiftUI app you can inspect, fork, and shape before public beta.",
  },
];

export const comparisons: { tool: string; note: string }[] = [
  {
    tool: "Lokalise, Phrase, Crowdin",
    note: "No required SaaS; native Mac desk app; snapshots in Git.",
  },
  {
    tool: "Spreadsheets",
    note: "Structured keys, real exports, version control, optional AI.",
  },
  {
    tool: "Xcode String Catalogs alone",
    note: "Same workspace covers Android and web exports too.",
  },
  {
    tool: "Self-hosted Weblate",
    note: "No server to run; desktop UX focused on app string workflows.",
  },
];