import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import { useSiteContent } from '../src/context/SiteContentContext';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ProjectsSection from './sections/ProjectsSection';
import TimelineSection from './sections/TimelineSection';
import TestimonialsSection from './sections/TestimonialsSection';
import GallerySection from './sections/GallerySection';
import ContactSection from './sections/ContactSection';
import XSection from './sections/XSection';
import SocialIcon from '../component/SocialIcon';

function MeshBackground() {
  const { scrollYProgress } = useScroll();
  const meshY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const meshScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  return (
    <motion.div className="fixed inset-0 pointer-events-none z-0" style={{ y: meshY, scale: meshScale }} aria-hidden>
      <svg className="absolute inset-0 w-full h-full opacity-[0.032]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="mesh" x="0" y="0" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M 56 0 L 0 0 0 56" fill="none" stroke="white" strokeWidth="0.4" />
          </pattern>
          <radialGradient id="vfade" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="vmask"><rect width="200%" height="200%" fill="url(#vfade)" /></mask>
        </defs>
        <rect width="200%" height="200%" fill="url(#mesh)" mask="url(#vmask)" />
      </svg>
    </motion.div>
  );
}

function Footer() {
  const { contact, navbar, home } = useSiteContent();
  const socialLinks = Array.isArray(contact?.social_links) ? contact.social_links : [];
  const year = new Date().getFullYear();
  const credit = home?.footer_credit;
  return (
    <footer className="relative z-10 border-t border-zinc-900 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14 py-8 flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <span className="font-display font-extrabold tracking-[0.2em] text-sm"
            style={{ background: 'linear-gradient(135deg,#a78bfa,#818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            {navbar?.logo_text}
          </span>
          <span className="text-zinc-700 text-xs font-body hidden sm:block">—</span>
          <span className="text-zinc-700 text-xs font-body">© {year} All rights reserved</span>
        </div>

        {socialLinks.length > 0 && (
          <div className="flex items-center gap-3">
            {socialLinks.map((link, i) => (
              <motion.a key={i} href={link.url || '#'} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:border-violet-500/40 hover:text-violet-300 hover:bg-violet-500/5 transition-all"
                whileHover={{ scale: 1.15, y: -2 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                title={link.label}>
                <SocialIcon platform={link.label} />
              </motion.a>
            ))}
          </div>
        )}

        {credit && <span className="text-zinc-700 text-xs font-body">{credit}</span>}
      </div>
    </footer>
  );
}

export default function SinglePage() {
  const [showTestimonials, setShowTestimonials] = useState(false);
  const [showX, setShowX] = useState(false);

  useEffect(() => {
    getDoc(doc(db, 'site_settings', 'main'))
      .then((snap) => {
        if (snap.exists()) {
          setShowTestimonials(!!snap.data().show_testimonials);
          setShowX(!!snap.data().show_x);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="relative bg-[#050505] text-white overflow-x-hidden min-h-screen flex flex-col">
      <MeshBackground />
      <div className="relative z-10 flex-1">
        <section id="home"><HeroSection /></section>
        <section id="about"><AboutSection /></section>
        <section id="projects"><ProjectsSection /></section>
        <section id="timeline"><TimelineSection /></section>
        {showTestimonials && <section id="testimonials"><TestimonialsSection /></section>}
        <section id="gallery"><GallerySection /></section>
        {showX && <section id="x"><XSection /></section>}
        <section id="contact"><ContactSection /></section>
      </div>
      <Footer />
    </div>
  );
}
