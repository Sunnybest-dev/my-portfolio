import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView } from 'framer-motion';
import { useSiteContent } from '../../src/context/SiteContentContext';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };

function TiltCard({ children, className, intensity = 7 }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 280, damping: 28 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 280, damping: 28 });
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  return (
    <motion.div onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 900 }}
      className={className}>
      {children}
    </motion.div>
  );
}

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseFloat(value) || 0;
  const spring = useSpring(0, { stiffness: 50, damping: 18 });
  const display = useTransform(spring, v => String(value).replace(/[\d.]+/, Math.round(v)));
  if (inView) spring.set(num);
  return <motion.span ref={ref}>{display}</motion.span>;
}

function TypewriterBadge({ texts = [] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!texts.length) return;
    const current = texts[index % texts.length];
    if (!deleting && displayed.length < current.length) {
      const id = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
      return () => clearTimeout(id);
    }
    if (!deleting && displayed.length === current.length) {
      const id = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(id);
    }
    if (deleting && displayed.length > 0) {
      const id = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
      return () => clearTimeout(id);
    }
    if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex(i => i + 1);
    }
  }, [displayed, deleting, index, texts]);

  return <span>{displayed}<span className="animate-pulse">|</span></span>;
}

export default function HeroSection() {
  const [hovered, setHovered] = useState(false);
  const { home, loading } = useSiteContent();
  const techStack = Array.isArray(home?.tech_stack) ? home.tech_stack : [];
  const stats = Array.isArray(home?.stats) ? home.stats : [];

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Only fade opacity — no Y transform to prevent scroll jank
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  if (loading) return null;

  const titleWords = (home.hero_title || '').split(' ').filter(Boolean);
  const mid = Math.ceil(titleWords.length / 2);
  const firstLine = titleWords.slice(0, mid).join(' ');
  const secondLine = titleWords.slice(mid).join(' ');

  return (
    <div ref={ref} className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Subtle orbs — no animation loop to avoid jank */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-violet-600/10 blur-[120px] -top-20 -left-32 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-indigo-500/8 blur-[100px] bottom-0 -right-20 pointer-events-none" />

      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 pt-24 pb-10">

        {/* ── MAIN GRID ── */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Text side */}
          <motion.div variants={stagger} initial="hidden" animate="show" className="text-center lg:text-left order-2 lg:order-1">
            <motion.div variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/8 text-violet-300 text-[10px] uppercase tracking-[0.2em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
              {home.available_badge || 'Available for work'}
            </motion.div>

            <motion.h1 variants={fadeUp}
              className="font-display font-extrabold leading-[0.9] tracking-tight mb-4"
              style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)' }}>
              <span className="block text-gradient">{firstLine}</span>
              <span className="block" style={{
                background: 'linear-gradient(135deg,#a78bfa 0%,#818cf8 50%,#38bdf8 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
              }}>
                {secondLine}
              </span>
            </motion.h1>

            <motion.p variants={fadeUp} className="text-zinc-500 text-xs tracking-[0.2em] uppercase mb-7 max-w-sm mx-auto lg:mx-0">
              {home.hero_subtitle}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              {home.cta_primary_text && (
                <motion.a href={home.cta_primary_href || '#projects'}
                  className="px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-100 transition-colors font-body"
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  {home.cta_primary_text} →
                </motion.a>
              )}
              {home.cta_secondary_text && (
                <motion.a href={home.cta_secondary_href || '#contact'}
                  className="px-6 py-3 rounded-full border border-white/12 text-white font-medium text-sm hover:border-white/30 hover:bg-white/5 transition-all font-body"
                  whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  {home.cta_secondary_text}
                </motion.a>
              )}
            </motion.div>

            {/* Stats — inline below buttons, not absolute */}
            {stats.length > 0 && (
              <motion.div variants={fadeUp} className="flex gap-4 justify-center lg:justify-start">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <p className="font-display text-xl sm:text-2xl font-extrabold text-white">
                      <Counter value={stat.value} />
                    </p>
                    <p className="text-zinc-600 text-[10px] uppercase tracking-[0.12em] mt-0.5 whitespace-nowrap">{stat.label}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>

          {/* Profile side */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 blur-3xl opacity-20 pointer-events-none" />
              <TiltCard intensity={8}>
                <motion.div
                  className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-3xl overflow-hidden border border-white/8 cursor-pointer"
                  onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
                  whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <motion.img
                    src={hovered ? (home.profile_image_hover_url || home.profile_image_url || '/profile.jpg') : (home.profile_image_url || '/profile.jpg')}
                    alt={home.profile_alt || 'Profile'}
                    className="w-full h-full object-cover"
                    animate={{ scale: hovered ? 1.04 : 1 }} transition={{ duration: 0.5 }} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                </motion.div>
                <motion.div
                  className="absolute -bottom-3 -right-3 bg-zinc-900/95 backdrop-blur-sm border border-zinc-700/60 rounded-xl px-3 py-2 text-xs font-semibold shadow-2xl"
                  initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.1, type: 'spring' }} style={{ translateZ: 24 }}>
                  <span className="text-violet-400">✦</span> <TypewriterBadge texts={Array.isArray(home.profile_badge_texts) ? home.profile_badge_texts : [home.profile_badge_text || 'Full Stack Dev']} />
                </motion.div>
                <motion.div
                  className="absolute -top-3 -left-3 bg-zinc-900/95 backdrop-blur-sm border border-zinc-700/60 rounded-xl px-3 py-2 text-xs font-medium shadow-2xl"
                  initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3, type: 'spring' }} style={{ translateZ: 16 }}>
                  <span className="text-emerald-400">●</span> Open to work
                </motion.div>
              </TiltCard>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Tech ticker — fixed at bottom of section */}
      {techStack.length > 0 && (
        <div className="relative z-10 overflow-hidden border-t pt-4 -mt-8 border-zinc-900/80 pb-4 sm:mt-auto">
          <motion.div
            className="flex gap-8 whitespace-nowrap w-max"
            initial={{ x: '100%' }}
            animate={{ x: '-100%' }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}>
            {[...techStack, ...techStack].map((tech, i) => (
              <span key={i} className="text-zinc-700 text-[10px] uppercase tracking-[0.25em] font-body">{tech}</span>
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
}
