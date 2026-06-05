import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { Award, Leaf, Heart } from 'lucide-react';

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const STATS = [
  { value: '2009', label: 'Fundada' },
  { value: '120+', label: 'Países' },
  { value: '40K+', label: 'Clientes' },
  { value: '100%', label: 'Artesanal' },
];

const VALUES = [
  { icon: <Award size={22} />,  title: 'Excelencia',     desc: 'Cada costura refleja décadas de oficio. No hacemos concesiones.' },
  { icon: <Leaf  size={22} />,  title: 'Sostenibilidad', desc: 'Materiales de origen ético. Embalaje 100% reciclable desde 2018.' },
  { icon: <Heart size={22} />,  title: 'Comunidad',      desc: 'Colaboramos con artesanos locales de Italia, Japón y Colombia.' },
];

function StatItem({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inV = useInView(ref, { once: true, amount: 0.6 });
  return (
    <motion.div
      ref={ref}
      className="flex flex-col gap-1"
      initial={{ opacity: 0, y: 20 }}
      animate={inV ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      <span className="text-white font-bold" style={{ fontSize: 'clamp(32px, 4vw, 48px)', letterSpacing: '-0.03em' }}>{value}</span>
      <span className="font-medium" style={{ fontSize: 13, color: '#6e6e73' }}>{label}</span>
    </motion.div>
  );
}

export default function About() {
  const isMobile    = useIsMobile();
  const sectionRef  = useRef<HTMLElement>(null);
  const textRef     = useRef<HTMLDivElement>(null);
  const valuesRef   = useRef<HTMLDivElement>(null);
  const textInView  = useInView(textRef,  { once: true, amount: 0.3 });
  const valInView   = useInView(valuesRef,{ once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <section ref={sectionRef} id="about" className="relative overflow-hidden" style={{ background: '#0a0a0a' }}>

      {/* ── Hero imagen + overlay ── */}
      <div className="relative h-[70vh] overflow-hidden flex items-center">
        <motion.div
          className={isMobile ? 'absolute inset-0' : 'absolute inset-0 scale-110'}
          style={{ y: isMobile ? 0 : imgY, willChange: 'transform' }}
        >
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1600&h=900&q=85&fit=crop"
            alt="Taller AURUM"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(0,0,0,0.82) 40%, rgba(0,0,0,0.3) 100%)' }} />
        </motion.div>

        <motion.div
          ref={textRef}
          className="relative z-10 px-8 md:px-24 max-w-2xl"
          initial={{ opacity: 0, x: -50 }}
          animate={textInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, ease: EASE }}
        >
          <span className="font-semibold uppercase tracking-[0.18em] block mb-5" style={{ fontSize: 11, color: '#6e6e73' }}>
            Nuestra Historia
          </span>
          <h2 className="text-white font-bold leading-none mb-6" style={{ fontSize: 'clamp(36px, 5vw, 62px)', letterSpacing: '-0.025em' }}>
            Nacimos del silencio.<br />Crecimos del detalle.
          </h2>
          <p className="leading-relaxed" style={{ fontSize: 17, color: 'rgba(255,255,255,0.55)', maxWidth: 480 }}>
            AURUM nació en Milán en 2009 con una sola obsesión: crear prendas que no necesitan presentación. Cada pieza es el resultado de semanas de trabajo artesanal, materiales seleccionados a mano y un equipo que cree que la moda es el lenguaje más íntimo de la identidad.
          </p>
        </motion.div>
      </div>

      {/* ── Stats ── */}
      <div className="py-16 px-8 md:px-24 border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <StatItem key={s.label} value={s.value} label={s.label} delay={i * 0.1} />
          ))}
        </div>
      </div>

      {/* ── Valores ── */}
      <div className="py-24 px-8 md:px-24">
        <div className="max-w-5xl mx-auto flex flex-col gap-14">
          <motion.h3
            className="text-white font-bold text-center"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
            viewport={{ once: true, amount: 0.5 }}
          >
            Lo que nos define.
          </motion.h3>

          <motion.div
            ref={valuesRef}
            className="grid md:grid-cols-3 gap-6"
            initial="hidden"
            animate={valInView ? 'visible' : 'hidden'}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
          >
            {VALUES.map(v => (
              <motion.div
                key={v.title}
                className="flex flex-col gap-5 p-8"
                style={{ background: '#111', borderRadius: 18, border: '1px solid rgba(255,255,255,0.06)' }}
                variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } }}
                whileHover={{ borderColor: 'rgba(255,255,255,0.14)', transition: { duration: 0.3 } }}
              >
                <span style={{ color: '#6e6e73' }}>{v.icon}</span>
                <h4 className="text-white font-semibold" style={{ fontSize: 18 }}>{v.title}</h4>
                <p className="leading-relaxed" style={{ fontSize: 14, color: '#6e6e73' }}>{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Cita del fundador */}
          <motion.blockquote
            className="text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1, ease: EASE }}
            viewport={{ once: true, amount: 0.5 }}
          >
            <p className="text-white/70 italic leading-relaxed" style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', maxWidth: 700, margin: '0 auto' }}>
              "No diseño ropa. Diseño la forma en que las personas se sienten cuando entran a una habitación."
            </p>
            <footer className="mt-5 font-medium" style={{ fontSize: 13, color: '#6e6e73' }}>
              — Marco Aurum, Fundador & Director Creativo
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
