import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Thin scroll-linked progress indicator bar across the top edge of the viewport.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#a8e10c]"
      style={{ scaleX }}
    />
  );
}
