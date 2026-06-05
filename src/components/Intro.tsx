import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LETTERS = 'AURUM'.split('');
const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function Intro({ onDone }: { onDone: () => void }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 3000);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col justify-center items-center"
          style={{ background: '#000' }}
          exit={{ y: '-100%', transition: { duration: 0.85, ease: EASE } }}
        >
          {/* Logo letra por letra */}
          <div className="flex items-end gap-[0.04em] overflow-hidden" style={{ lineHeight: 1 }}>
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                className="text-white font-bold select-none"
                style={{ fontSize: 'clamp(52px, 10vw, 112px)', letterSpacing: '-0.04em', display: 'block' }}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.65, ease: EASE }}
              >
                {l}
              </motion.span>
            ))}
          </div>

          {/* Línea bajo el logo */}
          <motion.div
            className="bg-white"
            style={{ height: 1, originX: 0 }}
            initial={{ scaleX: 0, width: '8rem' }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
          />

          {/* Tagline */}
          <motion.p
            className="text-white/50 font-light tracking-[0.3em] uppercase mt-5"
            style={{ fontSize: 11 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            Luxury Redefined
          </motion.p>

          {/* Barra de progreso */}
          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            style={{ width: 48, height: 1, background: 'rgba(255,255,255,0.15)', borderRadius: 1 }}
          >
            <motion.div
              style={{ height: '100%', background: 'rgba(255,255,255,0.5)', borderRadius: 1, originX: 0 }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.2, duration: 2.4, ease: 'linear' }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
