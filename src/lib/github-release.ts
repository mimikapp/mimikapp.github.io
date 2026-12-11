const REPO = "mimikapp/mimik-mac";
const ASSET_NAME = "mimik.dmg";

export const RELEASE_LATEST_PAGE = `https://github.com/${REPO}/releases/latest`;

/** Redirects to the newest `mimik.dmg` on the latest release (no API required). */
export const RELEASE_LATEST_DMG_URL = `${RELEASE_LATEST_PAGE}/download/${ASSET_NAME}`;

/** Shown when the Releases API is empty or has no asset size yet. */
export const FALLBACK_DMG_SIZE_LABEL = "3.57 MB";

export type ReleaseDownload = {
  url: string;
  tag: string | null;
  sizeLabel: string | null;
};

function formatSize(bytes: number): string {
  const mb = bytes / (1024 * 1024);
  if (mb >= 0.1) return `${mb.toFixed(2)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

/** Resolved at site build time; falls back to /releases/latest/download/mimik.dmg. */
export async function fetchLatestReleaseDownload(): Promise<ReleaseDownload> {
  const fallback: ReleaseDownload = {
    url: RELEASE_LATEST_DMG_URL,
    tag: null,
    sizeLabel: FALLBACK_DMG_SIZE_LABEL,
  };

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "mimik-website-build",
    };
    const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    type GhRelease = {
      tag_name?: string;
      draft?: boolean;
      assets?: { name: string; browser_download_url: string; size: number }[];
    };

    const getJson = async (url: string) => {
      const res = await fetch(url, { headers });
      if (!res.ok) return null;
      return res.json();
    };

    let data = (await getJson(
      `https://api.github.com/repos/${REPO}/releases/latest`,
    )) as GhRelease | null;

    if (!data) {
      const list = (await getJson(
        `https://api.github.com/repos/${REPO}/releases?per_page=10`,
      )) as GhRelease[] | null;
      data = list?.find((r) => !r.draft) ?? null;
    }

    if (!data) return fallback;

    const asset = data.assets?.find((a) => a.name === ASSET_NAME);
    return {
      url: asset?.browser_download_url ?? RELEASE_LATEST_DMG_URL,
      tag: data.tag_name ?? null,
      sizeLabel:
        asset?.size != null ? formatSize(asset.size) : FALLBACK_DMG_SIZE_LABEL,
    };
  } catch {
    return fallback;
  }
}