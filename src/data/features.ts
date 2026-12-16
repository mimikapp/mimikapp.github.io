export type Feature = {
  title: string;
  description: string;
};

export const features: Feature[] = [
  {
    title: "Home, create, and import",
    description:
      "Recent workspaces on launch, new workspace from the home screen, or import a .replcat.json backup from disk.",
  },
  {
    title: "One workspace, three platforms",
    description:
      "Add Android, iOS, and React targets. Export strings.xml, Localizable.strings, and JSON from the same keys.",
  },
  {
    title: "Nested JSON for web",
    description:
      "JSON mirrors your group tree (nested objects, locale files like en.json for React). When a parent key and nested keys share a path, the parent string is stored under \"\" inside that object so import round-trips.",
  },
  {
    title: "Groups, keys, and locales",
    description:
      "Nested translation groups, per-key progress rings, and a default language with active locales you control.",
  },
  {
    title: "Import with review",
    description:
      "Bring in XML, .strings, or JSON per group—pick apps per key and resolve import conflicts before they land.",
  },
  {
    title: "Per-app includes and overrides",
    description:
      "Exclude keys from specific apps or override copy when Android and iOS need different wording.",
  },
  {
    title: "Git snapshots on your Mac",
    description:
      "Init a repo per workspace under Documents, commit split replcat/ snapshots, sync from remote, and push.",
  },
  {
    title: "Translation AI (optional)",
    description:
      "Ollama on your network, or OpenAI, Anthropic, Gemini, and Cursor-compatible APIs—keys stay in Keychain.",
  },
  {
    title: "Backup, updates, and feedback",
    description:
      "Export workspace JSON from Settings, check GitHub for alpha builds, and report issues with context from the app.",
  },
];

export const comparisons: { tool: string; note: string }[] = [
  {
    tool: "Lokalise, Phrase, Crowdin",
    note: "No required SaaS; native Mac app; snapshots in Git you own.",
  },
  {
    tool: "Spreadsheets",
    note: "Structured keys, real platform exports, imports, and optional AI.",
  },
  {
    tool: "Xcode String Catalogs alone",
    note: "Same workspace covers Android and nested web JSON—not only Apple formats.",
  },
  {
    tool: "Self-hosted Weblate",
    note: "No server to run; desktop-first workflow for app string files.",
  },
];