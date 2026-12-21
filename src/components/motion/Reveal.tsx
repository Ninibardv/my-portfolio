import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { revealStagger, revealUp } from '../../motion/reveal';

/**
 * Fades and lifts its content in once it scrolls into view. With `stagger`,
 * direct children that use `revealUp` (or other variants) arrive one by one.
 */
export default function Reveal({
  children,
  className,
  stagger,
  amount = 0.2,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger ? revealStagger(stagger) : revealUp}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}
