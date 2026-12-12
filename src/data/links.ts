import { RELEASES_PAGE, RELEASE_DMG_FALLBACK_URL } from "../lib/github-release";

export const LINKS = {
  repo: "https://github.com/mimikapp/mimik-mac",
  issues: "https://github.com/mimikapp/mimik-mac/issues",
  actions: "https://github.com/mimikapp/mimik-mac/actions",
  releases: RELEASES_PAGE,
  download: {
    url: RELEASE_DMG_FALLBACK_URL,
  },
  contributing: "https://github.com/mimikapp/mimik-mac/blob/main/docs/CONTRIBUTING.md",
  xProfile: "https://x.com/mimik_app",
  xReviewIntent:
    "https://x.com/intent/tweet?text=" +
    encodeURIComponent(
      "Mimik is a native Mac workspace for app strings—export everywhere, Git sync, optional local Ollama. Not another hosted AI CMS.",
    ) +
    "&url=" +
    encodeURIComponent("https://github.com/mimikapp/mimik-mac") +
    "&via=mimik_app",
} as const;