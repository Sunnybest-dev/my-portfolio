import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import SEO from '../component/SEO';

const stagger = { animate: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } } };
const item = { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 } };

export default function Gallery() {
  const [data, setData] = useState({ subtitle: 'My Work', title: 'Gallery', description: 'A visual showcase of projects and work done', gallery_items: [] });
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    getDoc(doc(db, 'gallery_content', 'main')).then((snap) => {
      if (snap.exists()) setData(snap.data());
    });
  }, []);

  const items = Array.isArray(data.gallery_items) ? data.gallery_items : [];
  const categories = ['All', ...new Set(items.map((i) => i.category).filter(Boolean))];
  const filtered = filter === 'All' ? items : items.filter((i) => i.category === filter);

  return (
    <>
      <SEO title={`Gallery - ${data.title}`} description={data.description} />
      <section className="bg-black text-white min-h-screen px-4 sm:px-6 py-20 sm:py-32">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs uppercase tracking-widest text-yellow-500 mb-4">{data.subtitle}</p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
              {data.title}
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">{data.description}</p>
          </motion.div>

          {/* Filter tabs */}
          {categories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${filter === cat ? 'bg-yellow-600 text-black' : 'bg-zinc-900 text-gray-400 hover:bg-zinc-800'}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          )}

          {filtered.length === 0 ? (
            <div className="text-center text-gray-500 py-20">No gallery items added yet.</div>
          ) : (
            <motion.div
              className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
              variants={stagger}
              initial="initial"
              animate="animate"
            >
              {filtered.map((gitem, i) => (
                <motion.div
                  key={i}
                  className="break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer bg-zinc-900"
                  variants={item}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  onClick={() => setSelected(gitem)}
                >
                  <img
                    src={gitem.image_url}
                    alt={gitem.title}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <h3 className="text-white font-bold text-lg">{gitem.title}</h3>
                    {gitem.category && <span className="text-yellow-400 text-xs uppercase tracking-widest">{gitem.category}</span>}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="relative max-w-4xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.image_url} alt={selected.title} className="w-full rounded-2xl object-contain max-h-[80vh]" />
              <div className="mt-4 text-center">
                <h3 className="text-xl font-bold">{selected.title}</h3>
                {selected.description && <p className="text-gray-400 mt-2 text-sm">{selected.description}</p>}
                {selected.category && <span className="text-yellow-500 text-xs uppercase tracking-widest">{selected.category}</span>}
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
