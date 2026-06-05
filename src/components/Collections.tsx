import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ArrowRight, ShoppingBag, Heart } from 'lucide-react';
import { CATEGORIES, PRODUCTS, filterProducts, type Product } from '../data/products';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const TAG_COLORS: Record<string, string> = {
  New:     '#0071e3',
  Sale:    '#ff3b30',
  Limited: '#6e4de8',
};

function ProductCard({ p, index }: { p: Product; index: number }) {
  const [liked, setLiked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      className="group relative flex flex-col overflow-hidden cursor-pointer"
      style={{ borderRadius: 16, background: '#111' }}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: EASE }}
      whileHover={{ y: -4, transition: { duration: 0.3, ease: EASE } }}
    >
      {/* Imagen */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '2/3' }}>
        <motion.img
          src={p.img}
          alt={p.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.55, ease: EASE }}
          loading="lazy"
        />
        {/* Overlay en hover */}
        <motion.div
          className="absolute inset-0 flex items-end justify-center pb-4"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 60%)' }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
        >
          <button
            className="flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)', borderRadius: 980, border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <ShoppingBag size={14} strokeWidth={1.5} /> Añadir
          </button>
        </motion.div>

        {/* Tag */}
        {p.tag && (
          <span
            className="absolute top-3 left-3 text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-1"
            style={{ background: TAG_COLORS[p.tag] ?? '#333', borderRadius: 6 }}
          >
            {p.tag}
          </span>
        )}

        {/* Favorito */}
        <motion.button
          className="absolute top-3 right-3 flex items-center justify-center"
          style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(8px)' }}
          onClick={() => setLiked(v => !v)}
          whileTap={{ scale: 0.85 }}
        >
          <Heart size={14} fill={liked ? '#ff3b30' : 'none'} color={liked ? '#ff3b30' : 'rgba(255,255,255,0.8)'} strokeWidth={1.5} />
        </motion.button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-1.5">
        <span className="font-semibold uppercase tracking-widest" style={{ fontSize: 9, color: '#6e6e73' }}>
          {p.sub.toUpperCase()}
        </span>
        <span className="text-white font-medium" style={{ fontSize: 14, lineHeight: 1.3 }}>{p.name}</span>
        <div className="flex items-center gap-2 mt-0.5">
          <span style={{ fontSize: 14, color: p.tag === 'Sale' ? '#ff3b30' : '#f5f5f7', fontWeight: 500 }}>{p.price}</span>
          {p.original && <span className="line-through" style={{ fontSize: 12, color: '#6e6e73' }}>{p.original}</span>}
        </div>
        <motion.button
          className="flex items-center gap-1 mt-1 self-start"
          style={{ color: '#2997ff', fontSize: 12, fontWeight: 500 }}
          whileHover={{ x: 3 }} transition={{ duration: 0.18 }}
        >
          Ver más <ArrowRight size={11} />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Collections() {
  const [active, setActive] = useState('all');
  const products = filterProducts(active);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <section id="coleccion" className="bg-black py-28 px-6 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-14">

        {/* Header */}
        <motion.div
          ref={headerRef}
          className="flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="font-semibold uppercase tracking-[0.18em]" style={{ fontSize: 11, color: '#6e6e73' }}>
            Colección 2025
          </span>
          <h2 className="text-white font-bold text-center leading-none" style={{ fontSize: 'clamp(34px, 5vw, 58px)', letterSpacing: '-0.022em' }}>
            Para cada momento.
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="relative">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-hide" style={{ scrollbarWidth: 'none' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className="relative shrink-0 px-4 py-2 text-sm font-medium transition-colors duration-200 whitespace-nowrap"
                style={{
                  color: active === cat.id ? '#fff' : '#6e6e73',
                  borderRadius: 980,
                }}
              >
                {active === cat.id && (
                  <motion.div
                    layoutId="pill"
                    className="absolute inset-0"
                    style={{ background: '#1c1c1e', borderRadius: 980 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute right-0 top-0 bottom-0 w-12 pointer-events-none" style={{ background: 'linear-gradient(to left, #000, transparent)' }} />
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {products.map((p, i) => (
              <ProductCard key={p.id} p={p} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Contador */}
        <p className="text-center text-sm" style={{ color: '#6e6e73' }}>
          Mostrando {products.length} de {PRODUCTS.length} prendas
        </p>
      </div>
    </section>
  );
}
