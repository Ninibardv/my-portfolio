import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import Header from './Header';

/** Inner-page frame: container + header, with a soft fade-in on arrival. */
export default function PageShell({ children, bottom = 80 }: { children: ReactNode; bottom?: number }) {
  return (
    <motion.div
      className="container"
      style={{ paddingBottom: bottom }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
    >
      <Header />
      <main>{children}</main>
    </motion.div>
  );
}
