import { useState, useEffect } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartDrawer from './CartDrawer';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const NAV = [
  { to: '/',            label: 'Home'        },
  { to: '/colecciones', label: 'Colecciones' },
  { to: '/hombre',      label: 'Hombre'      },
  { to: '/mujer',       label: 'Mujer'       },
  { to: '/accesorios',  label: 'Accesorios'  },
  { to: '/about',       label: 'About'       },
];

export default function Layout() {
  const location            = useLocation();
  const isHome              = location.pathname === '/';
  const [scrolled, setScrolled] = useState(!isHome);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { count }           = useCart();
  const isMobile            = useIsMobile();

  // En Home: transparent → blur al scrollear. En otras páginas: siempre con fondo.
  useEffect(() => {
    if (!isHome) { setScrolled(true); return; }
    setScrolled(window.scrollY > 60);
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, [isHome]);

  // Cerrar menu + scroll al inicio al navegar
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  return (
    <div style={{ fontFamily: "'SF Pro Display',-apple-system,BlinkMacSystemFont,'Helvetica Neue',sans-serif" }}>

      {/* ── Navbar ─────────────────────────────────────────────── */}
      <motion.nav
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12"
        style={{ height: 52 }}
        animate={{
          backgroundColor: scrolled ? 'rgba(10,10,10,0.88)' : 'rgba(0,0,0,0)',
          backdropFilter:  scrolled ? (isMobile ? 'blur(6px)' : 'blur(20px) saturate(180%)') : 'blur(0px)',
          borderBottom:    scrolled ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
        }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <Link to="/" className="text-white font-semibold no-underline" style={{ fontSize: 19, letterSpacing: '-0.02em' }}>
          AURUM
        </Link>

        <ul className="hidden md:flex items-center gap-7">
          {NAV.map(({ to, label }) => {
            const active = location.pathname === to;
            return (
              <li key={to}>
                <Link to={to}
                  className="no-underline transition-colors duration-200 relative"
                  style={{ fontSize: 13, color: active ? '#fff' : 'rgba(255,255,255,0.6)' }}
                >
                  {label}
                  {active && (
                    <motion.div layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0"
                      style={{ height: 1, background: '#fff', borderRadius: 1 }}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-5">
          <button className="relative text-white/60 hover:text-white transition-colors" onClick={() => setCartOpen(true)}>
            <ShoppingBag size={18} strokeWidth={1.5} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  className="absolute -top-1.5 -right-1.5 flex items-center justify-center text-white font-semibold"
                  style={{ width: 16, height: 16, borderRadius: '50%', background: '#0071e3', fontSize: 9 }}
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <button className="md:hidden text-white/60 hover:text-white transition-colors" onClick={() => setMenuOpen(v => !v)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile menu ────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8"
            style={{ background: 'rgba(0,0,0,0.97)' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          >
            {NAV.map(({ to, label }, i) => (
              <motion.div key={to}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0, transition: { delay: i * 0.06, duration: 0.4 } }}
              >
                <Link to={to}
                  className="text-white text-3xl font-bold no-underline tracking-tight"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Page content ───────────────────────────────────────── */}
      <Outlet />

      {/* ── Cart drawer ────────────────────────────────────────── */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
