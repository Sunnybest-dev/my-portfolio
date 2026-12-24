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

function CardMedia({ item, className }) {
  if (item.video_url) {
    return <video src={item.video_url} muted autoPlay loop playsInline className={className} />;
  }
  const src = item.site_url ? getScreenshot(item.site_url) : item.image_url;
  if (src) {
    return <img src={src} alt={item.title} className={className}
      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80'; }} />;
  }
  return null;
}

function FlipCard({ item, onClick }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className="relative cursor-pointer"
      style={{ perspective: 1000 }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => onClick(item)}
    >
      <motion.div
        className="relative w-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Front */}
        <div className="w-full rounded-2xl overflow-hidden" style={{ backfaceVisibility: 'hidden' }}>
          <div className="relative overflow-hidden rounded-2xl">
            <CardMedia item={item} className="w-full h-52 sm:h-60 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3">
              <span className="text-[10px] uppercase tracking-[0.2em] text-violet-300 bg-violet-500/20 backdrop-blur-sm px-2.5 py-1 rounded-full">
                {item.category}
              </span>
            </div>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-zinc-900 to-zinc-800 border border-violet-500/30 flex flex-col items-center justify-center p-6 text-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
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
              <motion.div key={item.title + i}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}>
                <FlipCard item={item} onClick={setSelected} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}>
            <motion.div className="relative max-w-4xl w-full"
              initial={{ scale: 0.85, opacity: 0, rotateX: -10 }}
              animate={{ scale: 1, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.85, opacity: 0, rotateX: 10 }}
              transition={{ type: 'spring', stiffness: 280, damping: 25 }}
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
              onClick={(e) => e.stopPropagation()}>
              {selected.video_url ? (
                <video src={selected.video_url} muted autoPlay loop playsInline controls
                  className="w-full rounded-2xl max-h-[65vh] shadow-2xl" />
              ) : (
                <img src={selected.site_url ? getScreenshot(selected.site_url) : selected.image_url} alt={selected.title}
                  className="w-full rounded-2xl object-contain max-h-[65vh] shadow-2xl"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80'; }} />
              )}
              <div className="mt-5 px-2">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold mb-1">{selected.title}</h3>
                    {selected.description && (
                      <p className="text-zinc-400 text-sm leading-relaxed max-w-2xl">{selected.description}</p>
                    )}
                  </div>
                  {selected.category && (
                    <span className="flex-shrink-0 text-[10px] text-violet-400 bg-violet-500/15 px-3 py-1.5 rounded-full uppercase tracking-wider">
                      {selected.category}
                    </span>
                  )}
                </div>
              </div>
              <button onClick={() => setSelected(null)}
                className="absolute -top-3 -right-3 w-9 h-9 bg-zinc-800 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors text-lg leading-none">
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
