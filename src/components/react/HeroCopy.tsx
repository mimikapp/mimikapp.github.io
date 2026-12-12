import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;
const TYPE_MS = 42;
const TYPE_START_DELAY_MS = 220;
const CURSOR_HOLD_MS = 500;

type Props = {
  eyebrow: string;
  headline: string;
  lead: string;
  actions: ReactNode;
  note: ReactNode;
};

function block(delay: number, reduce: boolean | null) {
  if (reduce) {
    return {};
  }
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: EASE, delay },
  };
}

function HeroTypewriterTitle({ headline, reduce }: { headline: string; reduce: boolean | null }) {
  const [charIndex, setCharIndex] = useState(reduce ? headline.length : 0);
  const [typingStarted, setTypingStarted] = useState(Boolean(reduce));
  const [showCursor, setShowCursor] = useState(!reduce);

  const typingDone = charIndex >= headline.length;
  const visible = headline.slice(0, charIndex);

  useEffect(() => {
    if (reduce) {
      return;
    }
    const start = window.setTimeout(() => setTypingStarted(true), TYPE_START_DELAY_MS);
    return () => window.clearTimeout(start);
  }, [reduce]);

  useEffect(() => {
    if (reduce || !typingStarted || typingDone) {
      return;
    }
    const step = window.setTimeout(() => setCharIndex((index) => index + 1), TYPE_MS);
    return () => window.clearTimeout(step);
  }, [charIndex, headline.length, reduce, typingDone, typingStarted]);

  useEffect(() => {
    if (reduce || !typingDone) {
      return;
    }
    const hide = window.setTimeout(() => setShowCursor(false), CURSOR_HOLD_MS);
    return () => window.clearTimeout(hide);
  }, [reduce, typingDone]);

  if (reduce) {
    return <h1>{headline}</h1>;
  }

  return (
    <h1 className="hero-copy__title">
      <span className="hero-copy__title-ghost" aria-hidden="true">
        {headline}
      </span>
      <span className="hero-copy__title-live" aria-hidden="true">
        {visible}
        {showCursor ? <span className="hero-copy__cursor" /> : null}
      </span>
      <span className="sr-only">{headline}</span>
    </h1>
  );
}

export function HeroCopy({ eyebrow, headline, lead, actions, note }: Props) {
  const reduce = useReducedMotion();
  const [revealRest, setRevealRest] = useState(Boolean(reduce));

  useEffect(() => {
    if (reduce) {
      setRevealRest(true);
      return;
    }

    const totalMs =
      TYPE_START_DELAY_MS + headline.length * TYPE_MS + CURSOR_HOLD_MS + 80;
    const timer = window.setTimeout(() => setRevealRest(true), totalMs);
    return () => window.clearTimeout(timer);
  }, [headline.length, reduce]);

  const afterReveal = reduce
    ? block(0.22, reduce)
    : {
        initial: { opacity: 0, y: 20 },
        animate: revealRest ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
        transition: { duration: 0.55, ease: EASE },
      };

  return (
    <div className="hero-copy">
      <motion.p className="eyebrow" {...block(0, reduce)}>
        <span className="eyebrow-dot" aria-hidden="true" />
        {eyebrow}
      </motion.p>

      <HeroTypewriterTitle headline={headline} reduce={reduce} />

      <motion.p className="hero__lead" {...afterReveal}>
        {lead}
      </motion.p>

      <motion.div
        {...(reduce
          ? block(0.32, reduce)
          : {
              initial: { opacity: 0, y: 20 },
              animate: revealRest ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
              transition: { duration: 0.55, ease: EASE, delay: 0.08 },
            })}
      >
        {actions}
      </motion.div>

      <motion.p
        className="hero__note"
        {...(reduce
          ? block(0.42, reduce)
          : {
              initial: { opacity: 0, y: 20 },
              animate: revealRest ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
              transition: { duration: 0.55, ease: EASE, delay: 0.16 },
            })}
      >
        {note}
      </motion.p>

      <style>{`
        .hero-copy__title {
          position: relative;
          margin: 0 0 1rem;
        }
        .hero-copy__title-ghost {
          visibility: hidden;
          user-select: none;
          pointer-events: none;
        }
        .hero-copy__title-live {
          position: absolute;
          inset: 0;
        }
        .hero-copy__cursor {
          display: inline-block;
          width: 0.075em;
          height: 0.9em;
          margin-left: 0.05em;
          vertical-align: -0.06em;
          border-radius: 1px;
          background: var(--accent, currentColor);
          animation: hero-copy-cursor-blink 1s step-end infinite;
        }
        @keyframes hero-copy-cursor-blink {
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}