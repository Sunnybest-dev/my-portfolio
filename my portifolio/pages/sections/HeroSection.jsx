import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView } from 'framer-motion';
import { useSiteContent } from '../../src/context/SiteContentContext';

const fadeUp = { hidden: { opacity: 0, y: 48 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } };

function TiltCard({ children, className, intensity = 8 }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 300, damping: 30 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 300, damping: 30 });
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  return (
    <motion.div onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 900 }} className={className}>
      {children}
    </motion.div>
  );
}

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseFloat(value) || 0;
  const spring = useSpring(0, { stiffness: 50, damping: 18 });
  const display = useTransform(spring, v => {
    const suffix = String(value).replace(/[\d.]/g, '');
    return Math.round(v) + suffix;
  });
  if (inView) spring.set(num);
  return <motion.span ref={ref}>{display}</motion.span>;
}

function Orb({ className, delay = 0 }) {
  return (
    <motion.div className={`absolute rounded-full blur-[100px] pointer-events-none ${className}`}
      animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2], x: [0, 20, 0], y: [0, -15, 0] }}
      transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay }} />
  );
}

export default function HeroSection() {
  const [hovered, setHovered] = useState(false);
  const { home, loading } = useSiteContent();
  const techStack = Array.isArray(home?.tech_stack) ? home.tech_stack : [];
  const stats = Array.isArray(home?.stats) ? home.stats : [];

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  if (loading) return null;

  return (
    <div ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Orb className="w-[600px] h-[600px] bg-violet-600/12 -top-32 -left-40" delay={0} />
      <Orb className="w-[500px] h-[500px] bg-indigo-500/10 bottom-0 -right-32" delay={5} />
      <Orb className="w-[300px] h-[300px] bg-amber-500/8 top-1/3 left-1/2" delay={9} />

      <motion.div style={{ y, opacity, scale }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 pt-24 pb-16 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

        {/* Text */}
        <motion.div variants={stagger} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.div variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/8 text-violet-300 text-[11px] uppercase tracking-[0.2em] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            Available for work
          </motion.div>

          <motion.h1 variants={fadeUp}
            className="font-display text-[clamp(3rem,9vw,6rem)] font-extrabold leading-[0.88] tracking-tight mb-5">
            <span className="block text-gradient">{home.hero_title?.split(' ').slice(0, -1).join(' ') || 'Creative'}</span>
            <span className="block" style={{ background: 'linear-gradient(135deg,#a78bfa,#818cf8,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {home.hero_title?.split(' ').slice(-1)[0] || 'Developer'}
            </span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-zinc-500 text-[11px] tracking-[0.25em] uppercase mb-8">
            {home.hero_subtitle}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <motion.a href="#projects"
              className="px-7 py-3.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-zinc-100 transition-colors shadow-lg shadow-white/10 font-body"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              View Work →
            </motion.a>
            <motion.a href="#contact"
              className="px-7 py-3.5 rounded-full border border-white/12 text-white font-medium text-sm hover:border-white/30 hover:bg-white/5 transition-all font-body"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              Get In Touch
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Profile */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.4 }}
          className="flex justify-center lg:justify-end">
          <div className="relative">
            <motion.div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-600 blur-3xl opacity-25"
              animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.35, 0.2] }} transition={{ duration: 6, repeat: Infinity }} />
            <TiltCard intensity={10}>
              <motion.div
                className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px] rounded-3xl overflow-hidden border border-white/8 cursor-pointer"
                onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
                whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <motion.img
                  src={hovered ? (home.profile_image_hover_url || home.profile_image_url || '/profile.jpg') : (home.profile_image_url || '/profile.jpg')}
                  alt={home.profile_alt || 'Profile'}
                  className="w-full h-full object-cover"
                  animate={{ scale: hovered ? 1.05 : 1 }} transition={{ duration: 0.5 }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -right-4 bg-zinc-900/95 backdrop-blur-sm border border-zinc-700/60 rounded-2xl px-4 py-2.5 text-xs font-semibold shadow-2xl"
                initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.2, type: 'spring' }}
                style={{ translateZ: 30 }}>
                <span className="text-violet-400">✦</span> Full Stack Dev
              </motion.div>
              <motion.div
                className="absolute -top-4 -left-4 bg-zinc-900/95 backdrop-blur-sm border border-zinc-700/60 rounded-2xl px-3 py-2 text-xs font-medium shadow-2xl"
                initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.4, type: 'spring' }}
                style={{ translateZ: 20 }}>
                <span className="text-emerald-400">●</span> Open to work
              </motion.div>
            </TiltCard>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats */}
      {stats.length > 0 && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-5 hidden sm:flex gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }}>
          {stats.map((stat, i) => (
            <div key={i} className="flex-1 text-center px-4 py-3 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm">
              <p className="font-display text-2xl font-extrabold text-white"><Counter value={stat.value} /></p>
              <p className="text-zinc-600 text-[10px] uppercase tracking-[0.15em] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      )}

      {/* Scroll cue */}
      <motion.div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 sm:hidden"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>
        <span className="text-[10px] text-zinc-600 uppercase tracking-[0.2em]">Scroll</span>
        <motion.div className="w-px h-8 bg-gradient-to-b from-zinc-500 to-transparent"
          animate={{ scaleY: [0, 1, 0], originY: 0 }} transition={{ duration: 1.8, repeat: Infinity }} />
      </motion.div>

      {/* Tech stack */}
      {techStack.length > 0 && (
        <motion.div className="absolute bottom-0 left-0 right-0 overflow-hidden py-3 border-t border-zinc-900"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
          <motion.div className="flex gap-6 whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
            {[...techStack, ...techStack].map((tech, i) => (
              <span key={i} className="text-zinc-700 text-xs uppercase tracking-[0.2em] font-body">{tech}</span>
            ))}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
