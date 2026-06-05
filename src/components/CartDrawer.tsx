import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

export default function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, count, total, removeItem, setQty } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[70]"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 bottom-0 z-[71] flex flex-col"
            style={{ width: 'min(420px, 100vw)', background: '#111', borderLeft: '1px solid rgba(255,255,255,0.07)' }}
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 38 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} color="#f5f5f7" strokeWidth={1.5} />
                <span className="text-white font-semibold" style={{ fontSize: 16 }}>
                  Carrito {count > 0 && <span style={{ color:'#6e6e73', fontWeight:400 }}>({count})</span>}
                </span>
              </div>
              <button
                onClick={onClose}
                className="flex items-center justify-center hover:bg-white/10 transition-colors"
                style={{ width:32, height:32, borderRadius:'50%' }}
              >
                <X size={16} color="#f5f5f7" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4">
                  <ShoppingBag size={40} color="rgba(255,255,255,0.15)" strokeWidth={1} />
                  <p style={{ fontSize: 14, color: '#6e6e73' }}>Tu carrito está vacío</p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map(item => (
                    <motion.div
                      key={item.key}
                      className="flex gap-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                    >
                      {/* Thumbnail */}
                      <div className="shrink-0 overflow-hidden" style={{ width:72, height:88, borderRadius:10 }}>
                        <img src={item.product.img} alt={item.product.name} className="w-full h-full object-cover" />
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col gap-1.5">
                        <span className="text-white font-medium" style={{ fontSize:13, lineHeight:1.3 }}>{item.product.name}</span>
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-block"
                            style={{ width:12, height:12, borderRadius:'50%', background:item.color.hex, border:'1px solid rgba(255,255,255,0.2)', flexShrink:0 }}
                          />
                          <span style={{ fontSize:11, color:'#6e6e73' }}>{item.color.name} · {item.size}</span>
                        </div>
                        <span style={{ fontSize:13, color:'#f5f5f7', fontWeight:500 }}>{item.product.price}</span>

                        {/* Qty + remove */}
                        <div className="flex items-center gap-3 mt-1">
                          <div className="flex items-center overflow-hidden" style={{ border:'1px solid rgba(255,255,255,0.1)', borderRadius:8 }}>
                            <button
                              onClick={() => item.quantity > 1 ? setQty(item.key, item.quantity-1) : removeItem(item.key)}
                              className="flex items-center justify-center hover:bg-white/10 transition-colors"
                              style={{ width:28, height:28, color:'#f5f5f7', fontSize:16 }}
                            >−</button>
                            <span style={{ width:28, textAlign:'center', fontSize:13, color:'#f5f5f7' }}>{item.quantity}</span>
                            <button
                              onClick={() => setQty(item.key, Math.min(10, item.quantity+1))}
                              className="flex items-center justify-center hover:bg-white/10 transition-colors"
                              style={{ width:28, height:28, color:'#f5f5f7', fontSize:16 }}
                            >+</button>
                          </div>
                          <button onClick={() => removeItem(item.key)} className="hover:text-red-400 transition-colors">
                            <Trash2 size={14} color="#6e6e73" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 flex flex-col gap-4" style={{ borderTop:'1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex justify-between items-baseline">
                  <span style={{ fontSize:14, color:'#6e6e73' }}>Subtotal</span>
                  <span className="text-white font-semibold" style={{ fontSize:18 }}>
                    ${total.toLocaleString('es-CO', { minimumFractionDigits:0 })}
                  </span>
                </div>
                <p style={{ fontSize:12, color:'#6e6e73' }}>Envío gratis en pedidos mayores a $200. Impuestos calculados al pagar.</p>
                <motion.button
                  className="w-full text-white font-medium flex items-center justify-center gap-2"
                  style={{ height:50, borderRadius:12, background:'#0071e3', fontSize:15 }}
                  whileHover={{ scale:1.01 }} whileTap={{ scale:0.98 }}
                  transition={{ type:'spring', stiffness:380, damping:22 }}
                >
                  Proceder al pago
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
