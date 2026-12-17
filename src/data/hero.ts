/** Hero demo video. Override with PUBLIC_HERO_VIDEO_URL when needed. */
export function heroVideoUrl(): string | null {
  const raw =
    import.meta.env.PUBLIC_HERO_VIDEO_URL?.trim() ??
    "https://www.youtube.com/watch?v=1tlgkrMiEo4";
  if (!raw) return null;
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  const base = import.meta.env.BASE_URL;
  const path = raw.startsWith("/") ? raw.slice(1) : raw;
  return `${base}${path}`;
}
