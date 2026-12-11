import { motion, useReducedMotion } from "framer-motion";

type Props = {
  src: string;
  alt: string;
};

export function HeroVisual({ src, alt }: Props) {
  const reduce = useReducedMotion();

  return (
    <motion.figure
      className="hero-visual"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
    >
      <div className="hero-visual__chrome" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <motion.img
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
      <style>{`
        .hero-visual {
          margin: 0;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--line);
          background: var(--bg-elevated);
          box-shadow: var(--shadow);
        }
        .hero-visual__chrome {
          display: flex;
          gap: 0.4rem;
          padding: 0.65rem 0.85rem;
          border-bottom: 1px solid var(--line);
          background: color-mix(in srgb, var(--bg) 55%, white);
        }
        .hero-visual__chrome span {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: color-mix(in srgb, var(--ink-muted) 35%, transparent);
        }
        .hero-visual img {
          width: 100%;
        }
      `}</style>
    </motion.figure>
  );
}