import { RELEASE_LATEST_DMG_URL, RELEASE_LATEST_PAGE } from "../lib/github-release";

export const LINKS = {
  repo: "https://github.com/mimikapp/mimik-mac",
  issues: "https://github.com/mimikapp/mimik-mac/issues",
  actions: "https://github.com/mimikapp/mimik-mac/actions",
  releases: RELEASE_LATEST_PAGE,
  /** Always points at the latest tag’s mimik.dmg (GitHub redirect). */
  download: {
    url: RELEASE_LATEST_DMG_URL,
  },
  contributing: "https://github.com/mimikapp/mimik-mac/blob/main/docs/CONTRIBUTING.md",
  xProfile: "https://x.com/mimik_app",
  xReviewIntent:
    "https://x.com/intent/tweet?text=" +
    encodeURIComponent(
      "Been trying Mimik on macOS for app translations—local workspace, Git, multi-platform export. If you ship iOS + Android + web, worth a look.",
    ) +
    "&url=" +
    encodeURIComponent("https://github.com/mimikapp/mimik-mac") +
    "&via=mimik_app",
} as const;