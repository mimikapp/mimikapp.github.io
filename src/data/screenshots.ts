import { screenshotUrl } from "./assets";

export type Screenshot = {
  id: string;
  title: string;
  caption: string;
  src: string;
};

const entries = [
  {
    id: "home",
    title: "Home",
    caption: "Recent workspaces, create and import in one place.",
    file: "01-home-recent-workspaces.png",
  },
  {
    id: "dashboard",
    title: "Dashboard",
    caption: "Coverage, counts, Git and AI status at a glance.",
    file: "02-workspace-dashboard.png",
  },
  {
    id: "groups",
    title: "Translations",
    caption: "Nested groups and keys with progress per locale.",
    file: "03-translations-groups.png",
  },
  {
    id: "edit",
    title: "Edit key",
    caption: "All languages on one screen, with AI translate.",
    file: "04-translations-edit-key.png",
  },
  {
    id: "languages",
    title: "Languages",
    caption: "Active locales and a default source language.",
    file: "05-languages.png",
  },
  {
    id: "git",
    title: "Version control",
    caption: "Local Git: commit snapshots, sync, push.",
    file: "07-version-control.png",
  },
  {
    id: "ai",
    title: "Translation AI",
    caption: "Ollama in app settings—local, temperature zero.",
    file: "08-translation-ai-settings.png",
  },
  {
    id: "per-app",
    title: "Per-app",
    caption: "Overrides and inclusion per target app.",
    file: "09-per-app-translation-customization.png",
  },
] as const;

export const screenshots: Screenshot[] = entries.map((entry) => ({
  id: entry.id,
  title: entry.title,
  caption: entry.caption,
  src: screenshotUrl(entry.file),
}));