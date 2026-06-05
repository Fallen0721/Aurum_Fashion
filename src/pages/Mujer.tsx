import PageTransition from '../components/PageTransition';
import ProductGrid from '../components/ProductGrid';
import { byGender } from '../data/products';
import { motion } from 'framer-motion';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function Mujer() {
  const products = byGender('women');
  const dresses  = products.filter(p => p.sub === 'dresses');
  const jackets  = products.filter(p => p.sub === 'jackets');
  const shirts   = products.filter(p => p.sub === 'shirts');
  const footwear = products.filter(p => p.sub === 'footwear');

  return (
    <PageTransition>
      <div className="min-h-screen bg-black">
        {/* Hero banner */}
        <div className="relative overflow-hidden flex items-end" style={{ height: '55vh', minHeight: 340 }}>
          <img
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1600&q=85&fit=crop"
            alt="Mujer" className="absolute inset-0 w-full h-full object-cover"
            style={{ filter: 'brightness(0.42)' }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 55%)' }} />
          <div className="relative z-10 px-8 pb-14 md:px-20">
            <motion.span
              className="block font-semibold uppercase tracking-[0.18em] mb-3"
              style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              Colección Femenina
            </motion.span>
            <motion.h1
              className="text-white font-bold leading-none"
              style={{ fontSize: 'clamp(38px,6vw,72px)', letterSpacing: '-0.025em' }}
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.07, ease: EASE }}
            >
              Mujer
            </motion.h1>
            <motion.p
              style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', marginTop: 10 }}
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14, ease: EASE }}
            >
              {products.length} prendas · Vestidos, chaquetas, camisas, calzado
            </motion.p>
          </div>
        </div>

        {dresses.length > 0 && (
          <ProductGrid id="mujer-dresses" title="Vestidos & Faldas" subtitle="Del salón a la noche, sin esfuerzo" products={dresses} dark />
        )}
        {jackets.length > 0 && (
          <ProductGrid id="mujer-jackets" title="Chaquetas & Blazers" subtitle="Poder con elegancia" products={jackets} dark />
        )}
        {shirts.length > 0 && (
          <ProductGrid id="mujer-shirts" title="Tops & Blusas" subtitle="La ligereza como declaración" products={shirts} dark />
        )}
        {footwear.length > 0 && (
          <ProductGrid id="mujer-footwear" title="Calzado" subtitle="Diseñado para conquistar cualquier suelo" products={footwear} dark />
        )}

        <div style={{ height: 80 }} />
      </div>
    </PageTransition>
  );
}
