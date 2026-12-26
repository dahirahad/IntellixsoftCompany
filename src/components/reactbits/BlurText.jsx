import { motion } from 'motion/react';

/**
 * React Bits-inspired blur-to-crisp entrance text reveal triggered on scroll.
 */
export function BlurText({ children, className = '', delay = 0, as = 'p' }) {
  const MotionTag = motion[as] || motion.p;
  return (
    <MotionTag
      initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
