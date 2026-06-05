import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ShoppingBag, Heart, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import { type Product, getGalleryByColor, getColors, getSizes, getMaterial, TAG_COLOR } from '../data/products';
import { useCart } from '../context/CartContext';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const colors   = getColors(product);
  const sizes    = getSizes(product);
  const material = getMaterial(product);

  const [gallery,      setGallery]      = useState(() => getGalleryByColor(product, 0));
  const [activeIdx,    setActiveIdx]    = useState(0);
  const [colorIdx,     setColorIdx]     = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity,     setQuantity]     = useState(1);
  const [zoomed,       setZoomed]       = useState(false);
  const [added,        setAdded]        = useState(false);
  const [liked,        setLiked]        = useState(false);

  const { addItem } = useCart();

  useEffect(() => {
    setGallery(getGalleryByColor(product, colorIdx));
    setActiveIdx(0);
  }, [colorIdx, product]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') zoomed ? setZoomed(false) : onClose(); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [zoomed, onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, colors[colorIdx], selectedSize, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  const prev = () => setActiveIdx(i => (i - 1 + gallery.length) % gallery.length);
  const next = () => setActiveIdx(i => (i + 1) % gallery.length);

  return (
    <>
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 z-[80]"
        style={{ background: 'rgba(0,0,0,0.78)', backdropFilter: 'blur(10px)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Modal panel */}
      <motion.div
        className="fixed inset-0 z-[81] flex items-center justify-center p-4 md:p-8"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <motion.div
          className="relative w-full max-w-4xl flex flex-col md:flex-row"
          style={{
            background: '#111',
            borderRadius: 22,
            border: '1px solid rgba(255,255,255,0.08)',
            maxHeight: '90vh',
            overflow: 'hidden',      // clip hijos al border-radius del modal
          }}
          initial={{ scale: 0.94, y: 24 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.94, y: 24 }}
          transition={{ duration: 0.38, ease: EASE }}
          onClick={(e) => e.stopPropagation()}
        >

          {/* ── LEFT — Gallery ─────────────────────────────────── */}
          {/* overflow-hidden para que la imagen quede recortada por el border-radius del modal */}
          <div
            className="md:w-[45%] flex flex-col bg-[#0a0a0a] shrink-0"
            style={{ borderRight: '1px solid rgba(255,255,255,0.06)' }}
          >
            {/* Imagen principal */}
            <div
              className="relative overflow-hidden group flex-1"
              style={{ minHeight: 260, maxHeight: '65vh' }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`${activeIdx}-${colorIdx}`}
                  src={gallery[activeIdx]}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover cursor-zoom-in"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  onClick={() => setZoomed(true)}
                />
              </AnimatePresence>

              {/* Nav arrows */}
              {gallery.length > 1 && (
                <>
                  <button
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ width:32, height:32, borderRadius:'50%', background:'rgba(0,0,0,0.55)', backdropFilter:'blur(8px)' }}
                    onClick={prev}
                  >
                    <ChevronLeft size={16} color="#fff" />
                  </button>
                  <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{ width:32, height:32, borderRadius:'50%', background:'rgba(0,0,0,0.55)', backdropFilter:'blur(8px)' }}
                    onClick={next}
                  >
                    <ChevronRight size={16} color="#fff" />
                  </button>
                </>
              )}

              {/* Zoom hint */}
              <div
                className="absolute bottom-3 right-3 flex items-center gap-1.5 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background:'rgba(0,0,0,0.55)', backdropFilter:'blur(8px)', borderRadius:7 }}
              >
                <ZoomIn size={11} color="rgba(255,255,255,0.7)" />
                <span style={{ fontSize:10, color:'rgba(255,255,255,0.7)' }}>Zoom</span>
              </div>

              {/* Tag */}
              {product.tag && (
                <span
                  className="absolute top-3 left-3 text-white text-[10px] font-semibold uppercase tracking-wider px-2 py-1"
                  style={{ background: TAG_COLOR[product.tag], borderRadius: 6 }}
                >
                  {product.tag}
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div
              className="flex gap-2 px-4 py-3 overflow-x-auto shrink-0"
              style={{ borderTop:'1px solid rgba(255,255,255,0.07)' }}
            >
              {gallery.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className="shrink-0 overflow-hidden transition-all duration-200"
                  style={{
                    width:54, height:66, borderRadius:8,
                    border: i === activeIdx ? '2px solid #f5f5f7' : '2px solid rgba(255,255,255,0.1)',
                    opacity: i === activeIdx ? 1 : 0.42,
                  }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* ── RIGHT — Info ────────────────────────────────────── */}
          <div className="md:w-[55%] flex flex-col overflow-hidden">

            {/* ── Topbar: categoría + botón cerrar ── */}
            <div
              className="flex items-center justify-between px-8 pt-6 pb-4 shrink-0"
              style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}
            >
              <span
                className="font-semibold uppercase tracking-[0.18em]"
                style={{ fontSize: 10, color: '#6e6e73' }}
              >
                {product.sub} · {product.gender === 'men' ? 'Hombre' : product.gender === 'women' ? 'Mujer' : 'Accesorio'}
              </span>
              <button
                onClick={onClose}
                className="flex items-center justify-center transition-colors duration-200 hover:bg-white/12 shrink-0"
                style={{ width:30, height:30, borderRadius:'50%', background:'rgba(255,255,255,0.08)' }}
              >
                <X size={14} color="#9a9a9a" />
              </button>
            </div>

            {/* ── Contenido scrollable ── */}
            <div className="flex flex-col overflow-y-auto px-8 py-6 gap-6 flex-1">

              {/* Nombre + precio */}
              <div className="flex flex-col gap-2">
                <h2
                  className="text-white font-bold leading-tight"
                  style={{ fontSize:'clamp(20px,2vw,26px)', letterSpacing:'-0.02em' }}
                >
                  {product.name}
                </h2>
                <div className="flex items-baseline gap-3">
                  <span
                    className="font-semibold"
                    style={{ fontSize:22, color: product.tag === 'Sale' ? '#ff3b30' : '#f5f5f7' }}
                  >
                    {product.price}
                  </span>
                  {product.original && (
                    <span className="line-through" style={{ fontSize:15, color:'#6e6e73' }}>{product.original}</span>
                  )}
                </div>
              </div>

              <div style={{ height:1, background:'rgba(255,255,255,0.08)' }} />

              {/* Composición */}
              <div className="flex flex-col gap-2">
                <span className="font-semibold" style={{ fontSize:11, color:'#f5f5f7', letterSpacing:'0.08em' }}>COMPOSICIÓN</span>
                <p className="leading-relaxed" style={{ fontSize:12.5, color:'#6e6e73', lineHeight:1.7 }}>{material}</p>
              </div>

              <div style={{ height:1, background:'rgba(255,255,255,0.08)' }} />

              {/* Color */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ fontSize:11, color:'#f5f5f7', letterSpacing:'0.08em' }}>COLOR</span>
                  <span style={{ fontSize:12, color:'#6e6e73' }}>{colors[colorIdx].name}</span>
                </div>
                <div className="flex gap-3 flex-wrap">
                  {colors.map((c, i) => (
                    <button
                      key={c.name}
                      title={c.name}
                      onClick={() => setColorIdx(i)}
                      className="transition-all duration-200"
                      style={{
                        width:28, height:28, borderRadius:'50%', background:c.hex,
                        border: i === colorIdx ? '2px solid #f5f5f7' : '2px solid rgba(255,255,255,0.18)',
                        outline: i === colorIdx ? '2px solid rgba(255,255,255,0.4)' : 'none',
                        outlineOffset: 2,
                        boxShadow: (c.hex === '#f0ede8' || c.hex === '#f5efe4') ? 'inset 0 0 0 1px rgba(0,0,0,0.15)' : 'none',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Talla */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ fontSize:11, color:'#f5f5f7', letterSpacing:'0.08em' }}>TALLA</span>
                  {!selectedSize && <span style={{ fontSize:10.5, color:'#ff3b30' }}>Selecciona una talla</span>}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className="transition-all duration-150 font-medium"
                      style={{
                        padding:'7px 14px', borderRadius:8, fontSize:12.5,
                        background: selectedSize === s ? '#f5f5f7' : 'rgba(255,255,255,0.06)',
                        color:      selectedSize === s ? '#000' : '#9a9a9a',
                        border:     selectedSize === s ? '1px solid #f5f5f7' : '1px solid rgba(255,255,255,0.1)',
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cantidad */}
              <div className="flex flex-col gap-3">
                <span className="font-semibold" style={{ fontSize:11, color:'#f5f5f7', letterSpacing:'0.08em' }}>CANTIDAD</span>
                <div
                  className="flex items-center w-fit"
                  style={{ border:'1px solid rgba(255,255,255,0.12)', borderRadius:10, overflow:'hidden' }}
                >
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="flex items-center justify-center hover:bg-white/10 transition-colors duration-150"
                    style={{ width:38, height:38, color:'#f5f5f7', fontSize:18 }}
                  >−</button>
                  <span
                    className="flex items-center justify-center text-white font-medium"
                    style={{ width:38, height:38, fontSize:14, borderLeft:'1px solid rgba(255,255,255,0.1)', borderRight:'1px solid rgba(255,255,255,0.1)' }}
                  >
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(q => Math.min(10, q + 1))}
                    className="flex items-center justify-center hover:bg-white/10 transition-colors duration-150"
                    style={{ width:38, height:38, color:'#f5f5f7', fontSize:18 }}
                  >+</button>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col gap-3 pt-2">
                <motion.button
                  onClick={handleAddToCart}
                  className="w-full flex items-center justify-center gap-2 font-medium transition-colors duration-200"
                  style={{
                    height:48, borderRadius:12, fontSize:14.5,
                    background: added ? '#1a7a3a' : selectedSize ? '#0071e3' : 'rgba(255,255,255,0.07)',
                    color: selectedSize ? '#fff' : '#555',
                    cursor: selectedSize ? 'pointer' : 'not-allowed',
                  }}
                  whileHover={selectedSize ? { scale:1.01 } : {}}
                  whileTap={selectedSize ? { scale:0.98 } : {}}
                  transition={{ type:'spring', stiffness:400, damping:20 }}
                >
                  {added
                    ? <><Check size={15} /> Añadido al carrito</>
                    : <><ShoppingBag size={15} strokeWidth={1.5} /> Añadir al carrito</>
                  }
                </motion.button>
                <button
                  onClick={() => setLiked(v => !v)}
                  className="w-full flex items-center justify-center gap-2 font-medium transition-colors duration-200"
                  style={{
                    height:42, borderRadius:12, fontSize:13.5,
                    background:'rgba(255,255,255,0.05)',
                    color: liked ? '#ff3b30' : '#9a9a9a',
                    border:'1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <Heart size={14} fill={liked ? '#ff3b30' : 'none'} />
                  {liked ? 'Guardado' : 'Guardar en favoritos'}
                </button>
              </div>

            </div>
          </div>

        </motion.div>
      </motion.div>

      {/* ── Zoom lightbox ────────────────────────────────────────── */}
      <AnimatePresence>
        {zoomed && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center cursor-zoom-out overflow-auto"
            style={{ background:'rgba(0,0,0,0.96)' }}
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={() => setZoomed(false)}
          >
            <motion.img
              src={gallery[activeIdx]}
              alt={product.name}
              className="object-contain"
              style={{ maxHeight:'95vh', maxWidth:'95vw', userSelect:'none' }}
              initial={{ scale:0.85 }} animate={{ scale:1 }} exit={{ scale:0.85 }}
              transition={{ duration:0.3, ease:EASE }}
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="fixed top-5 right-5 flex items-center justify-center"
              style={{ width:36, height:36, borderRadius:'50%', background:'rgba(255,255,255,0.1)' }}
              onClick={() => setZoomed(false)}
            >
              <X size={16} color="#fff" />
            </button>
            <div className="fixed bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
              {gallery.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setActiveIdx(i); }}
                  style={{ width: i===activeIdx?18:6, height:6, borderRadius:3, background: i===activeIdx ? '#fff' : 'rgba(255,255,255,0.35)', transition:'all 0.25s' }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
