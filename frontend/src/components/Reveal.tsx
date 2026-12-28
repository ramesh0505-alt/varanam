import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface RevealProps {
  children?: ReactNode;
  text?: string;
  variant?: 'fade-up' | 'word-split';
  as?: 'div' | 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  className?: string;
}

const EASE_REVEAL = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  text,
  variant = 'fade-up',
  as = 'div',
  delay = 0,
  className = '',
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (variant === 'word-split' && typeof text === 'string') {
    const words = text.trim().split(/\s+/);
    const Tag = as;

    if (prefersReducedMotion) {
      return <Tag className={className}>{text}</Tag>;
    }

    const MotionTag = motion[as] as typeof motion.div;

    return (
      <MotionTag
        className={`spl ${className}`}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '110%', opacity: 0 },
                visible: {
                  y: '0%',
                  opacity: 1,
                  transition: {
                    duration: 0.85,
                    ease: EASE_REVEAL,
                    delay: delay + idx * 0.045,
                  },
                },
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </MotionTag>
    );
  }

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children ?? text}</Tag>;
  }

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 32, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.95, ease: EASE_REVEAL, delay }}
    >
      {children ?? text}
    </MotionTag>
  );
}
