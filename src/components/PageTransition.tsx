import { motion } from 'framer-motion';
import { ReactNode } from 'react';

const variants = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0,  transition: { duration: 0.52, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit:    { opacity: 0, y: -14, transition: { duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={variants} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.div>
  );
}
