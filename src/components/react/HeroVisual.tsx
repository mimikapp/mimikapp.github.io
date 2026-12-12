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
        }
        .hero-visual img {
          width: 100%;
          display: block;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow);
        }
      `}</style>
    </motion.figure>
  );
}