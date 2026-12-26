import { motion } from 'motion/react';

/**
 * React Bits-inspired staggered word reveal for display headlines.
 */
export function SplitText({ text, className = '', delay = 0, stagger = 0.055, as = 'span' }) {
  const words = String(text).split(' ');
  const Tag = as;

  return (
    <Tag className={`inline ${className}`}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em]">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '105%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{
              duration: 0.72,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
