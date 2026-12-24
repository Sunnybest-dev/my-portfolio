import { motion, AnimatePresence } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import { useState, useEffect } from 'react';

function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function pathToId(path) {
  // '/' → 'home', '/about' → 'about', '/#gallery' → 'gallery'
  if (!path || path === '/') return 'home';
  return path.replace(/^\/+#?/, '').replace(/\/.*/, '') || 'home';
}

export default function Navbar() {
  const { navbar, loading } = useSiteContent();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  const navLinks = Array.isArray(navbar?.nav_links) && navbar.nav_links.length > 0
    ? navbar.nav_links.map(l => ({ label: l.label, id: pathToId(l.path) }))
    : [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section detection — re-runs when navLinks change
  useEffect(() => {
    if (navLinks.length === 0) return;
    const visible = new Map();
    const observers = [];
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visible.set(id, entry.boundingClientRect.top);
          } else {
            visible.delete(id);
          }
          if (visible.size > 0) {
            const topmost = [...visible.entries()].reduce((a, b) => a[1] < b[1] ? a : b);
            setActive(topmost[0]);
          }
        },
        { threshold: 0.15, rootMargin: '-10% 0px -10% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [navLinks.length]);

  function handleNav(id) {
    setIsOpen(false);
    setTimeout(() => scrollTo(id), isOpen ? 350 : 0);
  }

  if (loading) return null;

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-[#050505]/80 backdrop-blur-2xl border-b border-white/5 shadow-2xl shadow-black/60' : 'bg-transparent'
        }`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-4 flex justify-between items-center">
          <button onClick={() => handleNav('home')}>
            <motion.span
              className="font-display font-extrabold tracking-[0.25em] text-sm sm:text-base"
              style={{ background: 'linear-gradient(135deg,#a78bfa,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {navbar?.logo_text}
            </motion.span>
          </button>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-0.5">
            {navLinks.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <button key={id} onClick={() => handleNav(id)}>
                  <motion.span
                    className={`relative px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.15em] transition-colors block font-body ${
                      isActive ? 'text-black' : 'text-zinc-500 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white rounded-full"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </motion.span>
                </button>
              );
            })}
          </div>

          {/* Mobile toggle */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 z-50"
            whileTap={{ scale: 0.9 }}
            aria-label="Toggle menu"
          >
            <motion.span className="w-5 h-0.5 bg-white block rounded-full" animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} />
            <motion.span className="w-5 h-0.5 bg-white block rounded-full" animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }} transition={{ duration: 0.25 }} />
            <motion.span className="w-5 h-0.5 bg-white block rounded-full" animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} transition={{ duration: 0.25 }} />
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#050505]/97 backdrop-blur-2xl flex flex-col items-center justify-center gap-5 md:hidden"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 2.5rem) 2.5rem)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {navLinks.map(({ id, label }, i) => (
              <motion.button
                key={id}
                onClick={() => handleNav(id)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 + 0.1 }}
                className={`font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.15em] transition-colors ${
                  active === id ? 'text-violet-400' : 'text-white/40 hover:text-white'
                }`}
              >
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
