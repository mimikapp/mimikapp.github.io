import { motion, useReducedMotion } from "framer-motion";
import { ScreenshotPlaceholder } from "./ScreenshotPlaceholder";

type Props = {
  src: string | null;
  alt: string;
  placeholder?: boolean;
  placeholderLabel?: string;
  /** When set, replaces the static hero image (poster still used as `poster`). */
  videoSrc?: string | null;
};

export function HeroVisual({
  src,
  alt,
  placeholder = false,
  placeholderLabel = "Dashboard",
  videoSrc = null,
}: Props) {
  const reduce = useReducedMotion();
  const showVideo = Boolean(videoSrc);
  const isYouTube = Boolean(
    videoSrc && /(?:youtube\.com\/embed\/|youtu\.be\/)/i.test(videoSrc),
  );

  return (
    <motion.figure
      className="hero-visual"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      {showVideo && isYouTube ? (
        <iframe
          className="hero-visual__media"
          src={videoSrc!}
          title="ReplCat demo video"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : showVideo ? (
        <video
          className="hero-visual__media"
          src={videoSrc!}
          poster={src ?? undefined}
          playsInline
          muted
          loop
          autoPlay
          controls
          aria-label={alt}
        />
      ) : placeholder || !src ? (
        <ScreenshotPlaceholder label={placeholderLabel} variant="hero" />
      ) : (
        <motion.img
          className="hero-visual__media"
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -6, 0],
                }
          }
          transition={
            reduce
              ? undefined
              : {
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      )}
      <style>{`
        .hero-visual {
          margin: 0;
        }
        .hero-visual__media {
          width: 100%;
          aspect-ratio: 16 / 9;
          display: block;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
          border: 0;
        }
        .hero-visual video.hero-visual__media {
          background: var(--surface-elevated, #111);
        }
      `}</style>
    </motion.figure>
  );
}
