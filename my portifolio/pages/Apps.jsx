import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import SEO from '../component/SEO';

const stagger = { animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };
const item = { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 } };

const PLATFORM_COLORS = {
  iOS: 'from-blue-500 to-cyan-400',
  Android: 'from-green-500 to-emerald-400',
  Web: 'from-yellow-500 to-orange-400',
  Desktop: 'from-purple-500 to-pink-400',
};

export default function Apps() {
  const [data, setData] = useState({ subtitle: 'My Apps', title: 'Mobile & Desktop Apps', description: 'Apps I have built and published', apps_list: [] });

  useEffect(() => {
    getDoc(doc(db, 'apps_content', 'main')).then((snap) => {
      if (snap.exists()) setData(snap.data());
    });
  }, []);

  const apps = Array.isArray(data.apps_list) ? data.apps_list : [];

  return (
    <>
      <SEO title={`Apps - ${data.title}`} description={data.description} />
      <section className="bg-black text-white min-h-screen px-4 sm:px-6 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs uppercase tracking-widest text-yellow-500 mb-4">{data.subtitle}</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">{data.title}</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">{data.description}</p>
          </motion.div>

          {apps.length === 0 ? (
            <div className="text-center text-gray-500 py-20">No apps added yet.</div>
          ) : (
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }}>
              {apps.map((app, i) => {
                const gradient = PLATFORM_COLORS[app.platform] || 'from-zinc-600 to-zinc-800';
                return (
                  <motion.div key={i} className="group bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-yellow-600/50 transition-colors" variants={item} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                    <div className={`h-36 bg-gradient-to-br ${gradient} flex items-center justify-center relative`}>
                      {app.icon_url ? (
                        <img src={app.icon_url} alt={app.name} className="w-20 h-20 rounded-2xl object-cover shadow-2xl" />
                      ) : (
                        <div className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-4xl">📱</div>
                      )}
                      <span className="absolute top-3 right-3 text-xs px-3 py-1 bg-black/40 rounded-full backdrop-blur-sm">{app.platform}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-yellow-500 transition-colors">{app.name}</h3>
                      <p className="text-gray-400 text-sm mb-4 leading-relaxed">{app.description}</p>
                      {Array.isArray(app.tech) && app.tech.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {app.tech.map((t, j) => (
                            <span key={j} className="px-2 py-1 bg-black rounded-full text-xs text-gray-400">{t}</span>
                          ))}
                        </div>
                      )}
                      {app.store_url && (
                        <motion.a href={app.store_url} target="_blank" rel="noopener noreferrer" className="block w-full text-center py-3 rounded-full border border-yellow-600 text-sm font-semibold" whileHover={{ backgroundColor: 'rgb(202 138 4)', borderColor: 'rgb(202 138 4)' }} transition={{ duration: 0.2 }}>
                          View App →
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
