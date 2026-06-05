import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { type Product, TAG_COLOR } from '../data/products';
import ProductModal from './ProductModal';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

function ProductCard({ p, index, onOpen }: { p: Product; index: number; onOpen: (p: Product) => void }) {
  const [liked, setLiked] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={ref}
      className="group relative flex flex-col overflow-hidden cursor-pointer"
      style={{ borderRadius: 16, background: '#111' }}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 4) * 0.07, ease: EASE }}
      whileHover={{ y: -5, transition: { duration: 0.3, ease: EASE } }}
      onClick={() => onOpen(p)}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '2/3' }}>
        <motion.img
          src={p.img} alt={p.name}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.5, ease: EASE }}
          loading="lazy"
        />
        {/* Hover overlay */}
        <motion.div
          className="absolute inset-0 flex items-end justify-center pb-4"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)' }}
          initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
          transition={{ duration: 0.22 }}
        >
          <div
            className="flex items-center gap-2 text-white text-sm font-medium px-4 py-2"
            style={{ background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(12px)', borderRadius: 980, border: '1px solid rgba(255,255,255,0.18)' }}
          >
            <ShoppingBag size={13} strokeWidth={1.5} /> Ver detalles
          </div>
        </motion.div>

        {/* Tag */}
        {p.tag && (
          <span className="absolute top-3 left-3 text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-1"
            style={{ background: TAG_COLOR[p.tag], borderRadius: 6 }}>
            {p.tag}
          </span>
        )}

        {/* Like */}
        <motion.button
          className="absolute top-3 right-3 flex items-center justify-center"
          style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(0,0,0,0.42)', backdropFilter: 'blur(8px)' }}
          onClick={(e) => { e.stopPropagation(); setLiked(v => !v); }}
          whileTap={{ scale: 0.82 }}
        >
          <Heart size={13} fill={liked ? '#ff3b30' : 'none'} color={liked ? '#ff3b30' : 'rgba(255,255,255,0.75)'} strokeWidth={1.5} />
        </motion.button>
      </div>

      {/* Info */}
      <div className="p-4 flex flex-col gap-1">
        <span className="font-semibold uppercase tracking-widest" style={{ fontSize: 9, color: '#6e6e73' }}>
          {p.sub.toUpperCase()}
        </span>
        <span className="text-white font-medium" style={{ fontSize: 13, lineHeight: 1.35 }}>{p.name}</span>
        <div className="flex items-center gap-2 mt-0.5">
          <span style={{ fontSize: 13, color: p.tag === 'Sale' ? '#ff3b30' : '#f5f5f7', fontWeight: 500 }}>{p.price}</span>
          {p.original && <span className="line-through" style={{ fontSize: 11, color: '#6e6e73' }}>{p.original}</span>}
        </div>
      </div>
    </motion.div>
  );
}

type Props = {
  id: string;
  title: string;
  subtitle?: string;
  products: Product[];
  dark?: boolean;
};

export default function ProductGrid({ id, title, subtitle, products, dark = true }: Props) {
  const [selected, setSelected] = useState<Product | null>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });

  return (
    <>
      <section
        id={id}
        className="py-28 px-6 md:px-16"
        style={{ background: dark ? '#000' : '#f5f5f7' }}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-14">

          {/* Header */}
          <motion.div
            ref={headerRef}
            className="flex flex-col items-center gap-3 text-center"
            initial={{ opacity: 0, y: 28 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, ease: EASE }}
          >
            {subtitle && (
              <span className="font-semibold uppercase tracking-[0.18em]"
                style={{ fontSize: 11, color: dark ? '#6e6e73' : '#6e6e73' }}>
                {subtitle}
              </span>
            )}
            <h2
              className="font-bold leading-none"
              style={{
                fontSize: 'clamp(34px,5vw,58px)',
                letterSpacing: '-0.022em',
                color: dark ? '#f5f5f7' : '#1d1d1f',
              }}
            >
              {title}
            </h2>
          </motion.div>

          {/* Centered grid */}
          <div className="w-full flex flex-wrap justify-center gap-4">
            {products.map((p, i) => (
              <div key={p.id} className="w-[calc(50%-8px)] sm:w-[calc(33.333%-11px)] lg:w-[calc(25%-12px)]" style={{ maxWidth: 280 }}>
                <ProductCard p={p} index={i} onOpen={setSelected} />
              </div>
            ))}
          </div>

          {/* Count */}
          <p style={{ fontSize: 13, color: '#6e6e73' }}>
            {products.length} prendas
          </p>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProductModal product={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  );
}
