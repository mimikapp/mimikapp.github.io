/**
 * Optional hero demo video. Drop `public/videos/replcat-demo.mp4` and set
 * `PUBLIC_HERO_VIDEO_URL=videos/replcat-demo.mp4` in deploy env (or `.env` locally).
 * Relative paths are resolved against `import.meta.env.BASE_URL`.
 */
export function heroVideoUrl(): string | null {
  const raw = import.meta.env.PUBLIC_HERO_VIDEO_URL?.trim();
  if (!raw) return null;
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  const base = import.meta.env.BASE_URL;
  const path = raw.startsWith("/") ? raw.slice(1) : raw;
  return `${base}${path}`;
}