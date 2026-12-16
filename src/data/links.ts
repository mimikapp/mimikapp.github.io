import { RELEASES_PAGE, RELEASE_DMG_FALLBACK_URL } from "../lib/github-release";

export const LINKS = {
  repo: "https://github.com/replcatapp/replcat-mac",
  issues: "https://github.com/replcatapp/replcat-mac/issues",
  actions: "https://github.com/replcatapp/replcat-mac/actions",
  releases: RELEASES_PAGE,
  download: {
    url: RELEASE_DMG_FALLBACK_URL,
  },
  contributing:
    "https://github.com/replcatapp/replcat-mac/blob/main/docs/CONTRIBUTING.md",
  xProfile: "https://github.com/replcatapp",
  xReviewIntent:
    "https://x.com/intent/tweet?text=" +
    encodeURIComponent(
      "Replcat is a native Mac workspace for app strings—Android, iOS, and web JSON, Git snapshots, optional Translation AI. Not a hosted CMS.",
    ) +
    "&url=" +
    encodeURIComponent("https://github.com/replcatapp/replcat-mac") +
    "&via=replcatapp",
} as const;