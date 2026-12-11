/** Canonical media lives in the app repo — this site only references raw URLs. */
const REPO = "mimikapp/mimik-mac";
const BRANCH = import.meta.env.PUBLIC_APP_REPO_BRANCH ?? "main";
const SCREENSHOT_SET =
  import.meta.env.PUBLIC_SCREENSHOT_SET ?? "beta-2026-12";

function rawUrl(repoPath: string): string {
  return `https://raw.githubusercontent.com/${REPO}/${BRANCH}/${repoPath}`;
}

export const screenshotBaseUrl = rawUrl(
  `.github/screenshots/${SCREENSHOT_SET}/`
);

export function screenshotUrl(filename: string): string {
  return `${screenshotBaseUrl}${filename}`;
}

export const appIconUrl = rawUrl(
  "Mimik/Assets.xcassets/AppIcon.appiconset/mimik-256.png"
);