const REPO = "replcatapp/replcat-mac";
const ASSET_NAME = "replcat.dmg";

export const RELEASES_PAGE = `https://github.com/${REPO}/releases`;

/** Stable DMG URL for a release tag (works for pre-releases; `/releases/latest` often does not). */
export function releaseDmgUrl(tag: string): string {
  return `https://github.com/${REPO}/releases/download/${encodeURIComponent(tag)}/${ASSET_NAME}`;
}

/** Used when the API is unavailable at build time; API usually returns the newest tag (alpha or legacy pre-beta). */
export const FALLBACK_RELEASE_TAG = "alpha-0.0.1";

export const RELEASE_DMG_FALLBACK_URL = releaseDmgUrl(FALLBACK_RELEASE_TAG);

/** Shown only if the release asset has no size in the API response. */
export const FALLBACK_DMG_SIZE_LABEL = "4.50 MB";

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

/** Newest published release (includes pre-releases). Resolved at site build time. */
export async function fetchLatestReleaseDownload(): Promise<ReleaseDownload> {
  const fallback: ReleaseDownload = {
    url: RELEASE_DMG_FALLBACK_URL,
    tag: FALLBACK_RELEASE_TAG,
    sizeLabel: FALLBACK_DMG_SIZE_LABEL,
  };

  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "replcat-website-build",
    };
    const token = import.meta.env.GITHUB_TOKEN ?? process.env.GITHUB_TOKEN;
    if (token) headers.Authorization = `Bearer ${token}`;

    type GhRelease = {
      tag_name?: string;
      draft?: boolean;
      assets?: { name: string; size: number }[];
    };

    const res = await fetch(
      `https://api.github.com/repos/${REPO}/releases?per_page=10`,
      { headers },
    );
    if (!res.ok) return fallback;

    const list = (await res.json()) as GhRelease[];
    const data = list.find((r) => !r.draft && r.tag_name);
    if (!data?.tag_name) return fallback;

    const asset =
      data.assets?.find((a) => a.name === ASSET_NAME) ??
      data.assets?.find((a) => a.name === "mimik.dmg");
    return {
      url: releaseDmgUrl(data.tag_name),
      tag: data.tag_name,
      sizeLabel:
        asset?.size != null ? formatSize(asset.size) : FALLBACK_DMG_SIZE_LABEL,
    };
  } catch {
    return fallback;
  }
}
