import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { Screenshot } from "../../data/screenshots";
import { trackEvent } from "../../lib/firebase";
import { ScreenshotPlaceholder } from "./ScreenshotPlaceholder";

type Props = {
  shots: Screenshot[];
};

export function ScreenshotGallery({ shots }: Props) {
  const [activeId, setActiveId] = useState(shots[0]?.id ?? "");
  const active = shots.find((s) => s.id === activeId) ?? shots[0];
  const reduce = useReducedMotion();

  if (!active) return null;

  return (
    <div className="gallery">
      <div className="gallery__tabs" role="tablist" aria-label="Product screenshots">
        {shots.map((shot) => {
          const selected = shot.id === active.id;
          return (
            <button
              key={shot.id}
              type="button"
              role="tab"
              aria-selected={selected}
              className={`gallery__tab${selected ? " is-active" : ""}`}
              onClick={() => {
                setActiveId(shot.id);
                void trackEvent("screenshot_view", {
                  screenshot_id: shot.id,
                  title: shot.title,
                  placeholder: shot.placeholder,
                });
              }}
            >
              {shot.title}
            </button>
          );
        })}
      </div>

      <div className="gallery__stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="gallery__panel"
            role="tabpanel"
            initial={reduce ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -10 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            {active.placeholder || !active.src ? (
              <ScreenshotPlaceholder label={active.title} />
            ) : (
              <img src={active.src} alt={active.caption} loading="lazy" decoding="async" />
            )}
            <p>
              {active.placeholder ? (
                <>
                  <strong>Placeholder.</strong> {active.caption}
                </>
              ) : (
                active.caption
              )}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .gallery {
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          background: var(--bg-elevated);
          overflow: hidden;
        }
        .gallery__tabs {
          display: flex;
          gap: 0.35rem;
          padding: 0.65rem;
          overflow-x: auto;
          border-bottom: 1px solid var(--line);
          background: color-mix(in srgb, var(--bg) 55%, white);
        }
        .gallery__tab {
          flex: 0 0 auto;
          border: 1px solid transparent;
          background: transparent;
          color: var(--ink-muted);
          border-radius: 999px;
          padding: 0.4rem 0.85rem;
          font-size: 0.88rem;
          cursor: pointer;
        }
        .gallery__tab:hover {
          color: var(--ink);
          background: rgba(255, 255, 255, 0.7);
        }
        .gallery__tab.is-active {
          background: #fff;
          border-color: var(--line);
          color: var(--ink);
          font-weight: 600;
        }
        .gallery__stage {
          padding: 1rem 1rem 1.25rem;
        }
        .gallery__panel img {
          width: 100%;
          display: block;
          border-radius: calc(var(--radius-lg) - 6px);
          border: 1px solid var(--line);
          box-shadow: 0 12px 40px rgba(18, 20, 26, 0.06);
        }
        .gallery__panel p {
          margin: 0.85rem 0 0;
          color: var(--ink-muted);
          font-size: 0.95rem;
        }
        .gallery__panel p strong {
          color: var(--ink);
          font-weight: 600;
        }
      `}</style>
    </div>
  );
}