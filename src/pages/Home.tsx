import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  motion, useScroll, useTransform, useSpring,
  useInView,
} from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { ArrowRight, ChevronDown, Layers, Zap, Globe } from 'lucide-react';
import Intro from '../components/Intro';
import PageTransition from '../components/PageTransition';

const EASE      = [0.25, 0.46, 0.45, 0.94] as const;
const EASE_OUT  = [0, 0, 0.2, 1] as const;

// ── Datos de categorías ──────────────────────────────────────────────────────
const CATS = [
  {
    to: '/hombre', label: 'Hombre', count: '22 prendas',
    img: 'https://images.unsplash.com/photo-1617137968427-85a4b4ac5c17?w=800&h=1000&q=85&fit=crop',
  },
  {
    to: '/mujer', label: 'Mujer', count: '22 prendas',
    img: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=1000&q=85&fit=crop',
  },
  {
    to: '/colecciones', label: 'Colecciones', count: 'Nueva temporada',
    img: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&h=1000&q=85&fit=crop',
  },
  {
    to: '/accesorios', label: 'Accesorios', count: '17 piezas',
    img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&q=85&fit=crop',
  },
];

const FEATURES = [
  { icon: <Layers size={22} />, title: 'Materiales Premium',  desc: 'Lana merino, seda italiana y cuero curtido a mano. Solo lo mejor llega a AURUM.' },
  { icon: <Zap    size={22} />, title: 'Hecho a medida',      desc: 'Cada pieza se confecciona según tus medidas exactas en un plazo de 72 horas.' },
  { icon: <Globe  size={22} />, title: 'Envío mundial',       desc: 'Entrega express a más de 120 países con seguimiento en tiempo real 24/7.' },
];

// ── Category card ────────────────────────────────────────────────────────────
function CatCard({ cat, index }: { cat: typeof CATS[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: EASE }}
    >
      <Link to={cat.to} className="block no-underline group relative overflow-hidden"
        style={{ borderRadius: 20, aspectRatio: '3/4' }}>
        <motion.img
          src={cat.img} alt={cat.label}
          className="absolute inset-0 w-full h-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
        {/* gradient */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)'
        }} />
        {/* Hover overlay */}
        <motion.div className="absolute inset-0 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0)' }}
          whileHover={{ background: 'rgba(0,0,0,0.18)' }}
          transition={{ duration: 0.3 }}
        >
          <motion.span
            className="text-white font-medium px-6 py-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: 'rgba(20,20,20,0.85)', borderRadius: 980, fontSize: 14, border: '1px solid rgba(255,255,255,0.2)' }}
          >
            Explorar
          </motion.span>
        </motion.div>
        {/* Text */}
        <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col gap-1">
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
            {cat.count}
          </span>
          <div className="flex items-center justify-between">
            <span className="text-white font-bold" style={{ fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.02em' }}>
              {cat.label}
            </span>
            <motion.div className="flex items-center justify-center"
              style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.18)' }}
              whileHover={{ scale: 1.12, background: 'rgba(255,255,255,0.22)' }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight size={16} color="#fff" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ── Home page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [introOk, setIntroOk] = useState(() => sessionStorage.getItem('aurum_intro') === '1');

  const isMobile     = useIsMobile();

  const heroRef      = useRef<HTMLElement>(null);
  const featRef      = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLElement>(null);
  const catsRef      = useRef<HTMLDivElement>(null);
  const videoRef     = useRef<HTMLVideoElement>(null);

  // Fuerza autoplay: el atributo `muted` de React no siempre llega al DOM
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => { /* bloqueado por política del navegador */ });
  }, []);

  const { scrollYProgress: heroP } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const { scrollYProgress: stmtP } = useScroll({ target: statementRef, offset: ['start end', 'end start'] });

  const heroImgY    = useTransform(heroP, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(heroP, [0, 0.65], [1, 0]);
  const stmtRaw     = useTransform(stmtP, [0, 1], ['-8%', '8%']);
  const stmtY       = useSpring(stmtRaw, { stiffness: 80, damping: 22 });

  const handleIntroDone = () => {
    sessionStorage.setItem('aurum_intro', '1');
    setIntroOk(true);
  };

  return (
    <>
      {/* Intro solo si no se ha mostrado en esta sesión */}
      {!introOk && <Intro onDone={handleIntroDone} />}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: introOk ? 0.01 : 0.7, delay: introOk ? 0 : 0.1 }}
      >
        <PageTransition>

          {/* ── 1. HERO — Video ───────────────────────────────── */}
          <section ref={heroRef} className="relative h-screen overflow-hidden flex flex-col justify-center items-center text-center">
            <motion.div
              className={isMobile ? 'absolute inset-0' : 'absolute inset-0 scale-110'}
              style={{ y: isMobile ? 0 : heroImgY, willChange: 'transform' }}
            >
              {isMobile ? (
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80&fit=crop"
                  className="w-full h-full object-cover" alt=""
                />
              ) : (
                <video
                  ref={videoRef}
                  autoPlay muted loop playsInline
                  className="w-full h-full object-cover"
                  poster="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=85&fit=crop"
                >
                  <source src="https://videos.pexels.com/video-files/2286949/2286949-hd_1920_1080_24fps.mp4" type="video/mp4" />
                </video>
              )}
              <div className="absolute inset-0" style={{
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.15) 50%, rgba(0,0,0,0.75) 100%)'
              }} />
            </motion.div>

            <motion.div className="relative z-10 flex flex-col items-center gap-6 px-6" style={{ opacity: heroOpacity }}>
              <motion.span
                className="font-semibold uppercase tracking-[0.22em]"
                style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)' }}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: introOk ? 0.1 : 3.4, duration: 0.8, ease: EASE }}
              >
                Nueva Colección — Otoño 2025
              </motion.span>

              {/* Headline letra a letra */}
              <div className="overflow-hidden">
                <motion.h1
                  className="text-white font-bold leading-none"
                  style={{ fontSize: 'clamp(52px,10vw,112px)', letterSpacing: '-0.03em' }}
                  initial={{ y: '100%' }} animate={{ y: 0 }}
                  transition={{ delay: introOk ? 0.2 : 3.5, duration: 0.9, ease: EASE_OUT }}
                >
                  Viste el silencio.
                </motion.h1>
              </div>

              <motion.p className="text-white/60 leading-relaxed" style={{ fontSize: 18, maxWidth: 480 }}
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: introOk ? 0.35 : 3.65, duration: 0.8, ease: EASE }}>
                Diseñado para quienes no necesitan hablar fuerte.
              </motion.p>

              <motion.div className="flex flex-wrap justify-center gap-4 mt-2"
                initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: introOk ? 0.5 : 3.8, duration: 0.8, ease: EASE }}>
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 22 }}>
                  <Link to="/colecciones" className="text-white no-underline flex items-center gap-2 font-medium"
                    style={{ background: '#0071e3', borderRadius: 980, padding: '13px 28px', fontSize: 16 }}>
                    Explorar colección
                  </Link>
                </motion.div>
                <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                  <Link to="/about" className="no-underline flex items-center gap-1.5 font-normal"
                    style={{ color: '#2997ff', fontSize: 16 }}>
                    Nuestra historia <ArrowRight size={15} />
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Scroll indicator */}
            <motion.div className="absolute bottom-10 flex flex-col items-center"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: introOk ? 1 : 4.2, duration: 0.8 }}>
              <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}>
                <ChevronDown size={20} color="rgba(255,255,255,0.3)" />
              </motion.div>
            </motion.div>
          </section>

          {/* ── 2. CATEGORÍAS ─────────────────────────────────── */}
          <section className="bg-black py-28 px-6 md:px-16">
            <div className="max-w-6xl mx-auto flex flex-col gap-14">
              <motion.div className="flex flex-col items-center gap-3 text-center"
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: EASE }} viewport={{ once: true, amount: 0.5 }}>
                <span className="font-semibold uppercase tracking-[0.18em]" style={{ fontSize: 11, color: '#6e6e73' }}>
                  Descubre AURUM
                </span>
                <h2 className="text-white font-bold leading-none"
                  style={{ fontSize: 'clamp(34px,5vw,58px)', letterSpacing: '-0.022em' }}>
                  Cada pieza, una historia.
                </h2>
              </motion.div>

              <div ref={catsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {CATS.map((cat, i) => <CatCard key={cat.to} cat={cat} index={i} />)}
              </div>
            </div>
          </section>

          {/* ── 3. PRODUCTO DESTACADO ─────────────────────────── */}
          <section ref={featRef} className="py-36 px-6 md:px-20 overflow-hidden" style={{ background: '#f5f5f7' }}>
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
              <motion.div className="flex flex-col gap-7"
                initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: EASE }} viewport={{ once: true, amount: 0.3 }}>
                <span className="font-semibold uppercase tracking-[0.18em]" style={{ fontSize: 11, color: '#6e6e73' }}>
                  Pieza Clave
                </span>
                <h2 className="font-bold leading-none" style={{ fontSize: 'clamp(34px,4.5vw,54px)', letterSpacing: '-0.022em', color: '#1d1d1f' }}>
                  La chaqueta<br />que lo cambia todo.
                </h2>
                <p className="leading-relaxed" style={{ fontSize: 17, color: '#6e6e73', maxWidth: 400 }}>
                  Corte estructurado en lana merino de alta montaña, forro de seda italiana. Una declaración silenciosa de poder para cada momento del día.
                </p>
                <motion.div whileHover={{ x: 5 }} transition={{ duration: 0.2 }}>
                  <Link to="/hombre" className="inline-flex items-center gap-2 no-underline font-normal"
                    style={{ color: '#0071e3', fontSize: 16 }}>
                    Descubrir en Hombre <ArrowRight size={15} />
                  </Link>
                </motion.div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: EASE }} viewport={{ once: true, amount: 0.3 }}>
                <motion.div className="relative overflow-hidden" style={{ borderRadius: 22 }}
                  whileHover={{ scale: 1.015 }} transition={{ duration: 0.5, ease: EASE }}>
                  <img
                    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=85&fit=crop"
                    alt="Obsidian Jacket" className="w-full object-cover" style={{ aspectRatio: '3/4' }}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
                  <div className="absolute bottom-0 left-0 p-8">
                    <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 4 }}>
                      Obsidian Jacket
                    </p>
                    <p className="text-white font-semibold" style={{ fontSize: 28 }}>$490</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* ── 4. PARALLAX STATEMENT ─────────────────────────── */}
          <section ref={statementRef} className="relative overflow-hidden flex justify-center items-center"
            style={{ height: '82vh' }}>
            <div className="absolute inset-0">
              <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1600&q=80&fit=crop"
                alt="" className="w-full h-full object-cover" style={{ filter: 'brightness(0.28)' }} />
            </div>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom,rgba(0,0,0,0.3),rgba(0,0,0,0.55))' }} />
            <motion.div className="relative z-10 text-center px-6" style={{ y: isMobile ? 0 : stmtY }}>
              <motion.h2 className="text-white font-bold leading-none"
                style={{ fontSize: 'clamp(44px,8vw,100px)', letterSpacing: '-0.03em' }}
                initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease: EASE }} viewport={{ once: true, amount: 0.5 }}>
                No sigas tendencias.<br />Créalas.
              </motion.h2>
            </motion.div>
          </section>

          {/* ── 5. FEATURES ───────────────────────────────────── */}
          <section className="py-36 px-6 md:px-20" style={{ background: '#0a0a0a' }}>
            <div className="max-w-6xl mx-auto flex flex-col items-center gap-16">
              <motion.h2 className="font-bold text-center leading-none text-white"
                style={{ fontSize: 'clamp(30px,4.5vw,52px)', letterSpacing: '-0.022em' }}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE }} viewport={{ once: true, amount: 0.4 }}>
                Cada detalle, pensado.
              </motion.h2>
              <div className="grid md:grid-cols-3 gap-5 w-full">
                {FEATURES.map((f, i) => (
                  <motion.div key={f.title}
                    className="flex flex-col gap-5 p-10"
                    style={{ borderRadius: 20, background: '#111', border: '1px solid rgba(255,255,255,0.06)' }}
                    initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
                    viewport={{ once: true, amount: 0.2 }}
                    whileHover={{ y: -5, borderColor: 'rgba(255,255,255,0.14)' }}
                  >
                    <span style={{ color: '#6e6e73' }}>{f.icon}</span>
                    <h3 className="font-semibold" style={{ fontSize: 19, color: '#f5f5f7' }}>{f.title}</h3>
                    <p className="leading-relaxed" style={{ fontSize: 15, color: '#6e6e73' }}>{f.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* ── 6. CTA FINAL ──────────────────────────────────── */}
          <section className="py-28 px-6 text-center bg-black">
            <div className="max-w-xl mx-auto flex flex-col items-center gap-7">
              <motion.h2 className="text-white font-bold leading-none"
                style={{ fontSize: 'clamp(34px,5vw,54px)', letterSpacing: '-0.022em' }}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE }} viewport={{ once: true, amount: 0.4 }}>
                Tu próximo uniforme te espera.
              </motion.h2>
              <motion.p style={{ fontSize: 17, color: '#6e6e73' }}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: EASE }} viewport={{ once: true, amount: 0.4 }}>
                Envío gratis en pedidos mayores a $200.
              </motion.p>
              <motion.div className="flex flex-wrap justify-center gap-4"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: EASE }} viewport={{ once: true, amount: 0.4 }}>
                {CATS.map(c => (
                  <motion.div key={c.to} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link to={c.to} className="no-underline font-medium text-white"
                      style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 980, padding: '11px 22px', fontSize: 14, border: '1px solid rgba(255,255,255,0.1)', display: 'block' }}>
                      {c.label}
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>

          {/* ── FOOTER ────────────────────────────────────────── */}
          <footer className="py-20 px-6 md:px-20" style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
                <div className="flex flex-col gap-3">
                  <span className="text-white font-semibold" style={{ fontSize: 20, letterSpacing: '-0.02em' }}>AURUM</span>
                  <p style={{ fontSize: 13, color: '#6e6e73', maxWidth: 200, lineHeight: 1.6 }}>Milán · Tokio · Nueva York · Medellín</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                  {[
                    { title: 'Tienda',   links: [['Hombre','/hombre'],['Mujer','/mujer'],['Accesorios','/accesorios'],['Colecciones','/colecciones']] },
                    { title: 'Empresa',  links: [['About','/about'],['Sostenibilidad','#'],['Prensa','#'],['Empleos','#']] },
                    { title: 'Legal',    links: [['Privacidad','#'],['Términos','#'],['Cookies','#'],['GDPR','#']] },
                    { title: 'Soporte',  links: [['Contacto','#'],['FAQ','#'],['Devoluciones','#'],['Rastreo','#']] },
                  ].map(col => (
                    <div key={col.title} className="flex flex-col gap-3">
                      <span className="font-semibold" style={{ fontSize: 13, color: '#f5f5f7' }}>{col.title}</span>
                      {col.links.map(([label, to]) => (
                        to.startsWith('/') ? (
                          <Link key={label} to={to} className="hover:text-white transition-colors no-underline" style={{ fontSize: 12, color: '#6e6e73' }}>{label}</Link>
                        ) : (
                          <a key={label} href={to} className="hover:text-white transition-colors no-underline" style={{ fontSize: 12, color: '#6e6e73' }}>{label}</a>
                        )
                      ))}
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t pt-8 flex flex-col md:flex-row justify-between gap-3" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <p style={{ fontSize: 12, color: '#6e6e73' }}>© 2025 AURUM S.r.l. Todos los derechos reservados.</p>
                <div className="flex gap-6">
                  {['Instagram','TikTok','Pinterest'].map(s => (
                    <a key={s} href="#" className="hover:text-white transition-colors no-underline" style={{ fontSize: 12, color: '#6e6e73' }}>{s}</a>
                  ))}
                </div>
              </div>
            </div>
          </footer>

        </PageTransition>
      </motion.div>
    </>
  );
}
