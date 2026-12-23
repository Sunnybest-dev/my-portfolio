import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useInView } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import SEO from '../component/SEO';

/* ── Variants ── */
const fadeUp = { hidden: { opacity: 0, y: 50 }, show: { opacity: 1, y: 0 } };
const stagger = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };

/* ── 3D Tilt Card ── */
function TiltCard({ children, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Magnetic Button ── */
function MagneticButton({ children, className, href, onClick }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const sx = useSpring(pos.x, { stiffness: 200, damping: 20 });
  const sy = useSpring(pos.y, { stiffness: 200, damping: 20 });

  function onMove(e) {
    const r = ref.current.getBoundingClientRect();
    setPos({ x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3 });
  }

  const Tag = href ? motion.a : motion.button;
  return (
    <Tag ref={ref} href={href} onClick={onClick} onMouseMove={onMove} onMouseLeave={() => setPos({ x: 0, y: 0 })} style={{ x: sx, y: sy }} className={className}>
      {children}
    </Tag>
  );
}

/* ── Orb ── */
function Orb({ className, delay = 0 }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-[80px] pointer-events-none ${className}`}
      animate={{ scale: [1, 1.25, 1], opacity: [0.25, 0.5, 0.25], x: [0, 25, 0], y: [0, -20, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

/* ── Counter ── */
function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const num = parseInt(value) || 0;
  const count = useSpring(0, { stiffness: 60, damping: 20 });
  const display = useTransform(count, v => {
    const suffix = value?.toString().replace(/[0-9]/g, '') || '';
    return Math.round(v) + suffix;
  });
  if (inView) count.set(num);
  return <motion.span ref={ref}>{display}</motion.span>;
}

export default function Home() {
  const [hovered, setHovered] = useState(false);
  const { home } = useSiteContent();
  const techStack = Array.isArray(home.tech_stack) ? home.tech_stack : [];
  const stats = Array.isArray(home.stats) ? home.stats : [];

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);

  const statsRef = useRef(null);
  const { scrollYProgress: statsScroll } = useScroll({ target: statsRef, offset: ['start end', 'end start'] });
  const statsY = useTransform(statsScroll, [0, 1], [60, -60]);

  return (
    <>
      <SEO
        title="Sunday Daniel Aniedeh — Full Stack Developer"
        description="Full Stack Developer specializing in React, Node.js, and modern web technologies."
        keywords="Sunday Daniel Aniedeh, Full Stack Developer, React, Node.js"
      />

      <div className="noise" />

      <main className="bg-black text-white overflow-hidden">

        {/* ── HERO ── */}
        <section ref={heroRef} className="relative min-h-screen flex items-center justify-center">
          <Orb className="w-[500px] h-[500px] bg-yellow-500/15 -top-20 -left-32" delay={0} />
          <Orb className="w-[400px] h-[400px] bg-purple-600/15 bottom-0 -right-20" delay={4} />
          <Orb className="w-[300px] h-[300px] bg-blue-500/10 top-1/2 left-1/2 -translate-x-1/2" delay={8} />

          <motion.div
            style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
            className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-16 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
          >
            {/* Text */}
            <motion.div variants={stagger} initial="hidden" animate="show" className="text-center lg:text-left">
              <motion.div
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-yellow-500/30 bg-yellow-500/8 text-yellow-400 text-[11px] uppercase tracking-[0.2em] mb-7"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" />
                Available for work
              </motion.div>

              <motion.h1
                variants={fadeUp}
                transition={{ duration: 0.7 }}
                className="font-display text-[clamp(2.8rem,8vw,5.5rem)] font-extrabold leading-[0.92] tracking-tight mb-5"
              >
                <span className="block text-gradient">{home.hero_title?.split(' ').slice(0, 2).join(' ') || 'Creative'}</span>
                <span className="block text-gradient-gold">{home.hero_title?.split(' ').slice(2).join(' ') || 'Developer'}</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                transition={{ duration: 0.5 }}
                className="text-zinc-400 text-[11px] sm:text-xs tracking-[0.25em] uppercase mb-8"
              >
                {home.hero_subtitle}
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <MagneticButton
                  href={home.cta_primary_href}
                  className="px-7 py-3.5 rounded-full bg-yellow-500 text-black font-semibold text-sm hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/20 font-body"
                >
                  {home.cta_primary_text || 'View Work'} →
                </MagneticButton>
                <MagneticButton
                  href={home.cta_secondary_href}
                  className="px-7 py-3.5 rounded-full border border-white/15 text-white font-medium text-sm hover:border-white/40 hover:bg-white/5 transition-all backdrop-blur-sm font-body"
                >
                  {home.cta_secondary_text || 'Contact Me'}
                </MagneticButton>
              </motion.div>
            </motion.div>

            {/* Profile */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-500 to-purple-600 blur-3xl opacity-30"
                  animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />
                <TiltCard className="relative">
                  <motion.div
                    className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden border border-white/10 cursor-pointer"
                    onMouseEnter={() => setHovered(true)}
                    onMouseLeave={() => setHovered(false)}
                    whileHover={{ scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <motion.img
                      src={hovered ? (home.profile_image_hover_url || home.profile_image_url || '/profile.jpg') : (home.profile_image_url || '/profile.jpg')}
                      alt={home.profile_alt || 'Profile'}
                      className="w-full h-full object-cover"
                      animate={{ scale: hovered ? 1.06 : 1 }}
                      transition={{ duration: 0.5 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </motion.div>
                  {/* Floating badge */}
                  <motion.div
                    className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700/80 rounded-2xl px-3 py-2 sm:px-4 sm:py-3 text-xs sm:text-sm font-semibold shadow-2xl"
                    initial={{ opacity: 0, scale: 0.7, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 1.2, type: 'spring' }}
                    style={{ translateZ: 30 }}
                  >
                    <span className="text-yellow-400">✦</span> Full Stack Dev
                  </motion.div>
                  {/* Top badge */}
                  <motion.div
                    className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700/80 rounded-2xl px-3 py-2 text-xs font-medium shadow-2xl"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4, type: 'spring' }}
                    style={{ translateZ: 20 }}
                  >
                    <span className="text-green-400">●</span> Open to work
                  </motion.div>
                </TiltCard>
              </div>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          >
            <span className="text-[10px] text-zinc-600 uppercase tracking-[0.2em]">Scroll</span>
            <motion.div
              className="w-px h-10 bg-gradient-to-b from-zinc-500 to-transparent"
              animate={{ scaleY: [0, 1, 0], originY: 0 }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          </motion.div>
        </section>

        {/* ── STATS ── */}
        {stats.length > 0 && (
          <motion.section ref={statsRef} style={{ y: statsY }} className="px-5 sm:px-8 lg:px-12 py-16 max-w-7xl mx-auto">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
            >
              {stats.map((stat, i) => (
                <TiltCard key={i}>
                  <motion.div
                    variants={fadeUp}
                    className="relative group p-7 sm:p-8 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm overflow-hidden text-center hover:border-yellow-500/30 transition-colors"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <h3 className="font-display text-4xl sm:text-5xl font-extrabold text-yellow-400 mb-1.5">
                      <Counter value={stat.value} />
                    </h3>
                    <p className="text-zinc-500 text-[11px] uppercase tracking-[0.2em]">{stat.label}</p>
                  </motion.div>
                </TiltCard>
              ))}
            </motion.div>
          </motion.section>
        )}

        {/* ── ABOUT SNIPPET + TECH ── */}
        <section className="px-5 sm:px-8 lg:px-12 pb-28 max-w-4xl mx-auto text-center">
          <motion.p
            className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-10 font-body"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {home.about_text}
          </motion.p>

          {techStack.length > 0 && (
            <motion.div
              className="flex flex-wrap gap-2.5 justify-center"
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {techStack.map((tech, i) => (
                <motion.span
                  key={i}
                  variants={fadeUp}
                  className="px-4 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-xs text-zinc-400 hover:border-yellow-500/40 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all cursor-default font-body"
                  whileHover={{ scale: 1.07, y: -2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          )}
        </section>

      </main>
    </>
  );
}
