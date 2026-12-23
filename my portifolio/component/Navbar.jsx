import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const location = useLocation();
  const { navbar } = useSiteContent();
  const navLinks = Array.isArray(navbar.nav_links) ? navbar.nav_links : [];
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location.pathname]);

  const extraLinks = [
    { label: 'Apps', path: '/apps' },
    { label: 'Gallery', path: '/gallery' },
  ];
  const allLinks = [...navLinks, ...extraLinks.filter(e => !navLinks.find(n => n.path === e.path))];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/75 backdrop-blur-2xl border-b border-white/5 shadow-2xl shadow-black/60' : 'bg-transparent'
        }`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-4 flex justify-between items-center">
          <Link to="/">
            <motion.span
              className="font-display font-extrabold tracking-[0.25em] text-sm sm:text-base text-gradient-gold"
              whileHover={{ scale: 1.04 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {navbar.logo_text || 'ES'}
            </motion.span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-0.5">
            {allLinks.map(({ path, label }) => {
              const active = location.pathname === path;
              return (
                <Link key={path} to={path}>
                  <motion.span
                    className={`relative px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.15em] transition-colors block font-body ${
                      active ? 'text-black' : 'text-zinc-400 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.04 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-yellow-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </motion.span>
                </Link>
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
            className="fixed inset-0 z-40 bg-black/96 backdrop-blur-2xl flex flex-col items-center justify-center gap-5 md:hidden"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 2.5rem) 2.5rem)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            {allLinks.map(({ path, label }, i) => (
              <motion.div
                key={path}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 + 0.1 }}
              >
                <Link
                  to={path}
                  className={`font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-[0.15em] transition-colors ${
                    location.pathname === path ? 'text-yellow-400' : 'text-white/50 hover:text-white'
                  }`}
                >
                  {label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
