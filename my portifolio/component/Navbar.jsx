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
    const onScroll = () => setScrolled(window.scrollY > 20);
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
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-2xl shadow-black/50' : 'bg-transparent'}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <Link to="/">
            <motion.span
              className="text-white font-black tracking-[0.3em] text-sm sm:text-base bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              {navbar.logo_text || 'ES'}
            </motion.span>
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {allLinks.map(({ path, label }) => {
              const active = location.pathname === path;
              return (
                <Link key={path} to={path}>
                  <motion.span
                    className={`relative px-4 py-2 rounded-full text-xs uppercase tracking-widest transition-colors block ${active ? 'text-black' : 'text-gray-400 hover:text-white'}`}
                    whileHover={{ scale: 1.05 }}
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
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            whileTap={{ scale: 0.9 }}
          >
            <motion.span className="w-6 h-0.5 bg-white block" animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} transition={{ duration: 0.2 }} />
            <motion.span className="w-6 h-0.5 bg-white block" animate={isOpen ? { opacity: 0 } : { opacity: 1 }} transition={{ duration: 0.2 }} />
            <motion.span className="w-6 h-0.5 bg-white block" animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} transition={{ duration: 0.2 }} />
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 md:hidden"
            initial={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at calc(100% - 2.5rem) 2.5rem)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {allLinks.map(({ path, label }, i) => (
              <motion.div
                key={path}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  to={path}
                  className={`text-3xl font-bold uppercase tracking-widest ${location.pathname === path ? 'text-yellow-400' : 'text-white/60 hover:text-white'} transition-colors`}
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
