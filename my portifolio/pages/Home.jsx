import { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import SEO from '../component/SEO';

const reveal = { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } } };

function MagneticButton({ children, className, href, onClick }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const x = useSpring(pos.x, { stiffness: 200, damping: 20 });
  const y = useSpring(pos.y, { stiffness: 200, damping: 20 });

  function handleMove(e) {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setPos({ x: (e.clientX - cx) * 0.35, y: (e.clientY - cy) * 0.35 });
  }

  const Tag = href ? motion.a : motion.button;
  return (
    <Tag ref={ref} href={href} onClick={onClick} onMouseMove={handleMove} onMouseLeave={() => setPos({ x: 0, y: 0 })} style={{ x, y }} className={className}>
      {children}
    </Tag>
  );
}

function FloatingOrb({ className, delay = 0 }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3], x: [0, 30, 0], y: [0, -20, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  );
}

export default function Home() {
  const [isHovered, setIsHovered] = useState(false);
  const { home } = useSiteContent();
  const techStack = Array.isArray(home.tech_stack) ? home.tech_stack : [];
  const stats = Array.isArray(home.stats) ? home.stats : [];
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      <SEO
        title="Sunday Daniel Aniedeh - Full Stack Developer & Software Engineer"
        description="Sunday Daniel Aniedeh is a professional Full Stack Developer specializing in React, Node.js, and modern web technologies."
        keywords="Sunday Daniel Aniedeh, Full Stack Developer, React Developer, Node.js, Web Development"
      />

      {/* Noise texture overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }} />

      <section ref={containerRef} className="relative bg-black text-white overflow-hidden">
        {/* Hero */}
        <div className="relative min-h-screen flex items-center justify-center px-4 sm:px-6">
          <FloatingOrb className="w-96 h-96 bg-yellow-500/20 top-10 -left-20" delay={0} />
          <FloatingOrb className="w-80 h-80 bg-purple-600/20 bottom-20 -right-10" delay={3} />
          <FloatingOrb className="w-64 h-64 bg-blue-500/10 top-1/2 left-1/2" delay={6} />

          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center pt-20">
            {/* Text */}
            <motion.div variants={stagger} initial="initial" animate="animate" className="text-center md:text-left">
              <motion.div variants={reveal} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-yellow-600/30 bg-yellow-600/10 text-yellow-400 text-xs uppercase tracking-widest mb-8">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                Available for work
              </motion.div>

              <motion.h1 variants={reveal} transition={{ duration: 0.7 }} className="text-5xl sm:text-6xl md:text-7xl font-black leading-[0.9] mb-6 tracking-tight">
                <span className="block bg-gradient-to-r from-white via-gray-100 to-gray-400 bg-clip-text text-transparent">
                  {home.hero_title?.split(' ').slice(0, 2).join(' ')}
                </span>
                <span className="block bg-gradient-to-r from-yellow-400 via-yellow-500 to-orange-500 bg-clip-text text-transparent">
                  {home.hero_title?.split(' ').slice(2).join(' ')}
                </span>
              </motion.h1>

              <motion.p variants={reveal} transition={{ duration: 0.5 }} className="text-gray-400 text-sm sm:text-base tracking-widest uppercase mb-10">
                {home.hero_subtitle}
              </motion.p>

              <motion.div variants={reveal} className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <MagneticButton
                  href={home.cta_primary_href}
                  className="px-8 py-4 rounded-full bg-yellow-500 text-black font-bold text-sm hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/25"
                >
                  {home.cta_primary_text} →
                </MagneticButton>
                <MagneticButton
                  href={home.cta_secondary_href}
                  className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-sm hover:border-white/50 hover:bg-white/5 transition-all backdrop-blur-sm"
                >
                  {home.cta_secondary_text}
                </MagneticButton>
              </motion.div>
            </motion.div>

            {/* Profile image */}
            <motion.div variants={reveal} initial="initial" animate="animate" transition={{ duration: 0.8, delay: 0.3 }} className="flex justify-center">
              <div className="relative">
                {/* Glow ring */}
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-500 to-purple-600 blur-2xl opacity-40"
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border-2 border-white/10 cursor-pointer"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <motion.img
                    src={isHovered ? (home.profile_image_hover_url || home.profile_image_url || '/profile.jpg') : (home.profile_image_url || '/profile.jpg')}
                    alt={home.profile_alt || 'Profile'}
                    className="w-full h-full object-cover"
                    animate={{ scale: isHovered ? 1.08 : 1 }}
                    transition={{ duration: 0.4 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </motion.div>
                {/* Floating badge */}
                <motion.div
                  className="absolute -bottom-4 -right-4 bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-3 text-sm font-semibold shadow-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 }}
                >
                  <span className="text-yellow-400">✦</span> Full Stack Dev
                </motion.div>
              </div>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
            <motion.div className="w-px h-12 bg-gradient-to-b from-gray-500 to-transparent" animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
          </motion.div>
        </div>

        {/* Stats */}
        {stats.length > 0 && (
          <div className="px-4 sm:px-6 py-20 max-w-6xl mx-auto">
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: '-80px' }}
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  variants={reveal}
                  className="relative group p-8 rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm overflow-hidden text-center hover:border-yellow-600/40 transition-colors"
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <h3 className="text-5xl font-black text-yellow-400 mb-2">{stat.value}</h3>
                  <p className="text-gray-400 text-xs uppercase tracking-widest">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* About text + tech stack */}
        <div className="px-4 sm:px-6 pb-32 max-w-4xl mx-auto text-center">
          <motion.p
            className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {home.about_text}
          </motion.p>

          {techStack.length > 0 && (
            <motion.div
              className="flex flex-wrap gap-3 justify-center"
              variants={stagger}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              {techStack.map((tech, i) => (
                <motion.span
                  key={i}
                  variants={reveal}
                  className="px-5 py-2 rounded-full bg-zinc-900 border border-zinc-800 text-sm text-gray-300 hover:border-yellow-500/50 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all cursor-default"
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
