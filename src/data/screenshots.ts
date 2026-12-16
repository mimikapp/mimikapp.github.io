import { screenshotUrl } from "./assets";

export type Screenshot = {
  id: string;
  title: string;
  caption: string;
  /** Remote PNG when placeholders are off; omitted while placeholders are on. */
  src: string | null;
  placeholder: boolean;
};

/**
 * Set to `false` once `beta-2026-12` PNGs are on `main` in replcat-mac (raw GitHub URLs).
 */
export const SCREENSHOTS_USE_PLACEHOLDERS = false;

const entries = [
  {
    id: "create",
    title: "Create workspace",
    caption: "Name, description, and default language when you start a new workspace.",
    file: "01-create-workspace-screen.png",
  },
  {
    id: "apps",
    title: "Apps",
    caption: "Android, iOS, and React targets with per-app export.",
    file: "02-apps-screen.png",
  },
  {
    id: "dashboard",
    title: "Dashboard",
    caption: "Coverage, counts, and Git + Translation AI status chips.",
    file: "09-dashboard.png",
  },
  {
    id: "languages",
    title: "Languages",
    caption: "Workspace locales, active languages, and default source language.",
    file: "03-languages.png",
  },
  {
    id: "translations",
    title: "Translations",
    caption: "Nested groups and keys with progress per locale.",
    file: "04-translations-list.png",
  },
  {
    id: "search",
    title: "Search",
    caption: "Find keys quickly across groups in a workspace.",
    file: "06-search-keys.png",
  },
  {
    id: "ai",
    title: "AI translate",
    caption: "Proposals with history while you edit a key.",
    file: "05-ai-translation-with-history.png",
  },
  {
    id: "per-app",
    title: "Per-app",
    caption: "Include or exclude keys per target and override platform-specific copy.",
    file: "12-per-app-translation-customization.png",
  },
  {
    id: "git",
    title: "Version control",
    caption: "Init, commit snapshots, sync from remote, push, and browse history.",
    file: "10-version-control.png",
  },
  {
    id: "ai-settings",
    title: "Translation AI",
    caption: "Ollama or cloud providers—models and API keys in Settings.",
    file: "07-setup-ai-translation.png",
  },
  {
    id: "settings",
    title: "Workspace settings",
    caption: "Rename, export a .replcat.json backup, or delete the workspace.",
    file: "11-settings.png",
  },
] as const;

export const screenshots: Screenshot[] = entries.map((entry) => {
  const useImage = !SCREENSHOTS_USE_PLACEHOLDERS;
  return {
    id: entry.id,
    title: entry.title,
    caption: entry.caption,
    src: useImage ? screenshotUrl(entry.file) : null,
    placeholder: !useImage,
  };
});

export const heroScreenshot: Screenshot = (() => {
  const dash = entries.find((e) => e.id === "dashboard")!;
  const useImage = !SCREENSHOTS_USE_PLACEHOLDERS;
  return {
    id: "hero-poster",
    title: "Dashboard",
    caption: dash.caption,
    src: useImage ? screenshotUrl(dash.file) : null,
    placeholder: !useImage,
  };
})();