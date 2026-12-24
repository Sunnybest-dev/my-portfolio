import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../src/lib/firebase';

const FALLBACK = [
  { title: 'Brand Identity', category: 'Design', image_url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&q=80', description: 'Complete brand identity system including logo, typography, and color palette for a tech startup.' },
  { title: 'Dashboard UI', category: 'Web', image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80', description: 'Analytics dashboard with real-time data visualization, dark mode, and responsive layout.' },
  { title: 'Mobile App', category: 'Mobile', image_url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80', description: 'Cross-platform fitness tracking app with custom animations and offline support.' },
  { title: 'E-Commerce', category: 'Web', image_url: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80', description: 'Full-featured online store with cart, payments, and inventory management.' },
  { title: 'Motion Design', category: 'Design', image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80', description: 'Animated brand assets and micro-interactions for a SaaS product launch.' },
  { title: 'API Platform', category: 'Backend', image_url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80', description: 'RESTful API platform serving 1M+ requests/day with 99.9% uptime and auto-scaling.' },
];

function getScreenshot(url) {
  if (!url) return null;
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}

function isPack(item) {
  return Array.isArray(item.images) && item.images.length > 0;
}

function getThumb(item) {
  if (item.video_url) return null;
  if (isPack(item)) return item.images[0];
  if (item.site_url) return getScreenshot(item.site_url);
  return item.image_url || null;
}

// ── Pack card — stacked images effect ──────────────────────────────────────
function PackCard({ item, onClick }) {
  const [hovered, setHovered] = useState(false);
  const imgs = item.images.slice(0, 3);
  const count = item.images.length;

  return (
    <div className="relative cursor-pointer" style={{ perspective: 1000 }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onClick={() => onClick(item)}>
      <div className="relative h-52 sm:h-60">
        {/* Stacked cards behind */}
        {imgs.slice(1).reverse().map((src, ri) => {
          const idx = imgs.length - 1 - ri;
          return (
            <motion.div key={ri}
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/5"
              animate={{ y: hovered ? -(idx * 10) : -(idx * 5), rotate: hovered ? (idx % 2 === 0 ? -2 : 2) * idx : (idx % 2 === 0 ? -1 : 1) * idx, scale: 1 - idx * 0.04 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}>
              <img src={src} alt="" className="w-full h-full object-cover" onError={(e) => e.target.style.display = 'none'} />
              <div className="absolute inset-0 bg-black/30" />
            </motion.div>
          );
        })}

        {/* Front card */}
        <motion.div className="absolute inset-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          animate={{ y: hovered ? -6 : 0, scale: hovered ? 1.02 : 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}>
          <img src={imgs[0]} alt={item.title} className="w-full h-full object-cover"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80'; }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Count badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm border border-white/10 rounded-full px-2.5 py-1">
            <svg className="w-3 h-3 text-violet-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
            <span className="text-[10px] text-white font-semibold">{count}</span>
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
            <span className="text-[10px] uppercase tracking-[0.2em] text-violet-300 bg-violet-500/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
              {item.category}
            </span>
            <motion.span className="text-[10px] text-white/70 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full"
              animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.2 }}>
              View pack →
            </motion.span>
          </div>
        </motion.div>
      </div>

      {/* Title below */}
      <div className="mt-3 px-1">
        <p className="font-display text-sm font-semibold text-white truncate">{item.title}</p>
        {item.description && <p className="text-zinc-500 text-xs mt-0.5 line-clamp-1">{item.description}</p>}
      </div>
    </div>
  );
}

// ── Regular flip card (unchanged design) ───────────────────────────────────
function FlipCard({ item, onClick }) {
  const [flipped, setFlipped] = useState(false);
  const thumb = getThumb(item);

  return (
    <div className="relative cursor-pointer" style={{ perspective: 1000 }}
      onMouseEnter={() => setFlipped(true)} onMouseLeave={() => setFlipped(false)}
      onClick={() => onClick(item)}>
      <motion.div className="relative w-full" style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>

        {/* Front */}
        <div className="w-full rounded-2xl overflow-hidden" style={{ backfaceVisibility: 'hidden' }}>
          <div className="relative overflow-hidden rounded-2xl">
            {item.video_url ? (
              <video src={item.video_url} muted autoPlay loop playsInline className="w-full h-52 sm:h-60 object-cover" />
            ) : thumb ? (
              <img src={thumb} alt={item.title} className="w-full h-52 sm:h-60 object-cover"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80'; }} />
            ) : (
              <div className="w-full h-52 sm:h-60 bg-zinc-800" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-violet-300 bg-violet-500/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                {item.category}
              </span>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-violet-500/30 flex flex-col items-center justify-center p-6 text-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center mb-4">
            <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-display text-base font-bold mb-2 text-white">{item.title}</h3>
          <p className="text-zinc-400 text-xs leading-relaxed mb-4">{item.description}</p>
          <span className="text-[10px] text-violet-400 uppercase tracking-[0.2em]">Click to expand →</span>
        </div>
      </motion.div>
    </div>
  );
}

// ── Pack lightbox ───────────────────────────────────────────────────────────
function PackLightbox({ item, onClose }) {
  const [zoomed, setZoomed] = useState(null);

  return (
    <motion.div className="fixed inset-0 z-50 bg-black/98 backdrop-blur-2xl flex flex-col"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={() => zoomed ? setZoomed(null) : onClose()}>

      {/* Header */}
      <motion.div className="flex items-center justify-between px-6 py-5 border-b border-white/5 flex-shrink-0"
        initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}
        onClick={(e) => e.stopPropagation()}>
        <div>
          <h2 className="font-display text-xl font-bold text-white">{item.title}</h2>
          <p className="text-zinc-500 text-xs mt-0.5">{item.images.length} images · {item.category}</p>
        </div>
        <button onClick={onClose}
          className="w-9 h-9 rounded-full bg-zinc-800 hover:bg-red-600 flex items-center justify-center text-white transition-colors text-lg">
          ×
        </button>
      </motion.div>

      {/* Description */}
      {item.description && (
        <motion.p className="px-6 pt-4 text-zinc-500 text-sm max-w-2xl"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
          onClick={(e) => e.stopPropagation()}>
          {item.description}
        </motion.p>
      )}

      {/* Grid */}
      <div className="flex-1 overflow-y-auto px-6 py-6" onClick={(e) => e.stopPropagation()}>
        <motion.div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3"
          initial="hidden" animate="show"
          variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
          {item.images.map((src, i) => (
            <motion.div key={i}
              className="break-inside-avoid relative group cursor-zoom-in rounded-xl overflow-hidden"
              variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}
              transition={{ duration: 0.35 }}
              onClick={() => setZoomed(src)}>
              <img src={src} alt={`${item.title} ${i + 1}`}
                className="w-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
                onError={(e) => e.target.style.display = 'none'} />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-xl flex items-center justify-center">
                <motion.div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/60 backdrop-blur-sm rounded-full p-2">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Zoomed image overlay */}
      <AnimatePresence>
        {zoomed && (
          <motion.div className="absolute inset-0 z-10 bg-black/95 flex items-center justify-center p-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setZoomed(null)}>
            <motion.img src={zoomed} alt="zoomed"
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }} />
            <button onClick={() => setZoomed(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-zinc-800 hover:bg-red-600 flex items-center justify-center text-white transition-colors text-lg">
              ×
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Single item lightbox ────────────────────────────────────────────────────
function SingleLightbox({ item, onClose }) {
  return (
    <motion.div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}>
      <motion.div className="relative max-w-4xl w-full"
        initial={{ scale: 0.85, opacity: 0, rotateX: -10 }}
        animate={{ scale: 1, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.85, opacity: 0, rotateX: 10 }}
        transition={{ type: 'spring', stiffness: 280, damping: 25 }}
        style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
        onClick={(e) => e.stopPropagation()}>
        {item.video_url ? (
          <video src={item.video_url} muted autoPlay loop playsInline controls
            className="w-full rounded-2xl max-h-[65vh] shadow-2xl" />
        ) : (
          <img src={item.site_url ? getScreenshot(item.site_url) : item.image_url} alt={item.title}
            className="w-full rounded-2xl object-contain max-h-[65vh] shadow-2xl"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80'; }} />
        )}
        <div className="mt-5 px-2">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-1">{item.title}</h3>
              {item.description && (
                <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">{item.description}</p>
              )}
            </div>
            {item.category && (
              <span className="flex-shrink-0 text-[10px] text-violet-400 bg-violet-500/15 px-3 py-1.5 rounded-full uppercase tracking-wider">
                {item.category}
              </span>
            )}
          </div>
        </div>
        <button onClick={onClose}
          className="absolute -top-3 -right-3 w-9 h-9 bg-zinc-800 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors text-lg leading-none">
          ×
        </button>
      </motion.div>
    </motion.div>
  );
}

// ── Main section ────────────────────────────────────────────────────────────
export default function GallerySection() {
  const [data, setData] = useState(null);
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getDoc(doc(db, 'gallery_content', 'main')).then((snap) => {
      setData(snap.exists() ? snap.data() : {});
    }).catch(() => setData({}));
  }, []);

  const items = data && Array.isArray(data.gallery_items) && data.gallery_items.length > 0
    ? data.gallery_items : FALLBACK;
  const categories = ['All', ...new Set(items.map((i) => i.category).filter(Boolean))];
  const filtered = filter === 'All' ? items : items.filter((i) => i.category === filter);

  return (
    <div className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        <div className="text-center mb-14">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-indigo-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {data?.subtitle || 'Visual Work'}
          </motion.p>
          <motion.h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            {data?.title || 'Gallery'}
          </motion.h2>
          <motion.p className="text-zinc-500 mt-3 text-sm"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            Hover to reveal — click to explore
          </motion.p>
        </div>

        {/* Filters */}
        {categories.length > 1 && (
          <div className="flex flex-wrap justify-center gap-2.5 mb-10">
            {categories.map((cat) => (
              <motion.button key={cat} onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all font-body ${filter === cat ? 'bg-violet-600 text-white' : 'bg-zinc-900 text-zinc-500 hover:bg-zinc-800 border border-zinc-800'}`}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                {cat}
              </motion.button>
            ))}
          </div>
        )}

        {/* Grid */}
        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          layout transition={{ duration: 0.4 }}>
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div key={item.title + i} layout
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.4, delay: i * 0.05 }}>
                {isPack(item)
                  ? <PackCard item={item} onClick={setSelected} />
                  : <FlipCard item={item} onClick={setSelected} />}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          isPack(selected)
            ? <PackLightbox item={selected} onClose={() => setSelected(null)} />
            : <SingleLightbox item={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
