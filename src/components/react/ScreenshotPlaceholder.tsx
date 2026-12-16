import { appIconUrl } from "../../data/assets";

type Props = {
  label: string;
  variant?: "hero" | "gallery";
};

export function ScreenshotPlaceholder({ label, variant = "gallery" }: Props) {
  return (
    <div
      className={`shot-ph shot-ph--${variant}`}
      role="img"
      aria-label={`${label} — screenshot coming soon`}
    >
      <div className="shot-ph__inner">
        <img src={appIconUrl} width={variant === "hero" ? 72 : 56} height={variant === "hero" ? 72 : 56} alt="" />
        <p className="shot-ph__badge">Screenshot coming soon</p>
        <p className="shot-ph__label">{label}</p>
      </div>
      <style>{`
        .shot-ph {
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: calc(var(--radius-lg) - ${variant === "gallery" ? "6px" : "0px"});
          border: 1px dashed color-mix(in srgb, var(--line) 85%, var(--accent));
          background:
            linear-gradient(
              145deg,
              color-mix(in srgb, var(--bg-elevated) 92%, white),
              color-mix(in srgb, var(--accent-soft) 40%, var(--bg))
            );
          display: grid;
          place-items: center;
        }
        .shot-ph--hero {
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
          border-style: solid;
          border-color: var(--line);
        }
        .shot-ph__inner {
          text-align: center;
          padding: 1.5rem;
          max-width: 22rem;
        }
        .shot-ph__inner img {
          border-radius: 16px;
          box-shadow: 0 8px 28px rgba(18, 20, 26, 0.12);
          margin: 0 auto 0.85rem;
          display: block;
        }
        .shot-ph__badge {
          margin: 0 0 0.35rem;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--accent);
        }
        .shot-ph__label {
          margin: 0;
          font-size: ${variant === "hero" ? "1.05rem" : "0.95rem"};
          color: var(--ink-muted);
        }
      `}</style>
    </div>
  );
}