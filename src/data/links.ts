export const LINKS = {
  repo: "https://github.com/mimikapp/mimik-mac",
  issues: "https://github.com/mimikapp/mimik-mac/issues",
  actions: "https://github.com/mimikapp/mimik-mac/actions",
  contributing:
    "https://github.com/mimikapp/mimik-mac/blob/main/docs/CONTRIBUTING.md",
  xProfile: "https://x.com/mimik_app",
  /** Opens compose with a short prompt to share feedback publicly. */
  xReviewIntent:
    "https://x.com/intent/tweet?text=" +
    encodeURIComponent(
      "Been trying Mimik on macOS for app translations—local workspace, Git, multi-platform export. If you ship iOS + Android + web, worth a look."
    ) +
    "&url=" +
    encodeURIComponent("https://github.com/mimikapp/mimik-mac") +
    "&via=mimik_app",
} as const;