import PageTransition from '../components/PageTransition';
import About from '../components/About';
import { motion } from 'framer-motion';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
        {/* Spacer for navbar */}
        <div style={{ height: 52 }} />

        {/* Page title overlay */}
        <div className="px-8 md:px-24 pt-14 pb-6">
          <motion.span
            className="block font-semibold uppercase tracking-[0.18em] mb-3"
            style={{ fontSize: 11, color: '#6e6e73' }}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            La marca
          </motion.span>
          <motion.h1
            className="text-white font-bold leading-none"
            style={{ fontSize: 'clamp(38px,6vw,72px)', letterSpacing: '-0.025em' }}
            initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.07, ease: EASE }}
          >
            Sobre AURUM
          </motion.h1>
        </div>

        <About />

        <div style={{ height: 80 }} />
      </div>
    </PageTransition>
  );
}
