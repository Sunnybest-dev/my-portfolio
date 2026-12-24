import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../src/lib/firebase';

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };

export default function XSection() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getDoc(doc(db, 'x_content', 'main')).then((snap) => {
      if (snap.exists()) setData(snap.data());
    });
  }, []);

  if (!data) return null;

  const services = Array.isArray(data.services) ? data.services : [];
  const packages = Array.isArray(data.packages) ? data.packages : [];

  if (!data.tagline && services.length === 0 && packages.length === 0) return null;

  return (
    <div className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sky-950/4 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-sky-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            X / Twitter Management
          </motion.p>
          <motion.h2
            className="font-display font-extrabold leading-[0.95] tracking-tight mb-4"
            style={{ fontSize: 'clamp(2rem, 5.5vw, 3.8rem)' }}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65 }}>
            {data.tagline || 'Grow. Engage. Monetise.'}
          </motion.h2>
          {data.intro && (
            <motion.p className="text-zinc-500 max-w-xl mx-auto text-sm leading-relaxed"
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.1 }}>
              {data.intro}
            </motion.p>
          )}

          {/* Stats */}
          {(data.followers_managed || data.accounts_managed) && (
            <motion.div className="flex justify-center gap-8 mt-8"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              {data.followers_managed && (
                <div className="text-center">
                  <p className="font-display text-2xl font-extrabold text-white">{data.followers_managed}</p>
                  <p className="text-zinc-600 text-[10px] uppercase tracking-[0.15em] mt-0.5">Followers Managed</p>
                </div>
              )}
              {data.followers_managed && data.accounts_managed && <div className="w-px bg-zinc-800" />}
              {data.accounts_managed && (
                <div className="text-center">
                  <p className="font-display text-2xl font-extrabold text-white">{data.accounts_managed}</p>
                  <p className="text-zinc-600 text-[10px] uppercase tracking-[0.15em] mt-0.5">Accounts Managed</p>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Services */}
        {services.length > 0 && (
          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
            {services.map((svc, i) => (
              <motion.div key={i} variants={fadeUp}
                className="p-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:border-sky-500/25 transition-colors group">
                <span className="text-2xl mb-3 block">{svc.emoji}</span>
                <h3 className="font-semibold text-sm mb-1.5 group-hover:text-sky-300 transition-colors">{svc.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{svc.description}</p>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Packages */}
        {packages.length > 0 && (
          <>
            <motion.h3 className="font-display font-bold text-center mb-7"
              style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              Packages
            </motion.h3>
            <motion.div className={`grid gap-4 mb-12 ${packages.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2 max-w-2xl mx-auto'}`}
              variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
              {packages.map((pkg, i) => {
                const isMid = packages.length === 3 && i === 1;
                return (
                  <motion.div key={i} variants={fadeUp}
                    className={`relative p-6 rounded-2xl border flex flex-col transition-colors ${isMid ? 'border-sky-500/40 bg-sky-500/5' : 'border-zinc-800/60 bg-zinc-900/40 hover:border-sky-500/20'}`}>
                    {isMid && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-sky-500 text-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                        Popular
                      </span>
                    )}
                    <h4 className="font-display font-bold mb-1">{pkg.name}</h4>
                    <p className="text-xl font-extrabold text-sky-400 mb-4">{pkg.price}</p>
                    <ul className="space-y-1.5 flex-1">
                      {(pkg.features || []).map((f, j) => (
                        <li key={j} className="flex items-start gap-2 text-zinc-400 text-sm">
                          <span className="text-sky-400 flex-shrink-0 mt-0.5">✓</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <a href={data.cta_link || '#contact'}
                      className={`mt-5 block text-center py-2.5 rounded-full text-sm font-semibold transition-colors ${isMid ? 'bg-sky-500 text-black hover:bg-sky-400' : 'border border-zinc-700 hover:border-sky-500/40 hover:text-sky-300'}`}>
                      Get Started
                    </a>
                  </motion.div>
                );
              })}
            </motion.div>
          </>
        )}

        {/* CTA */}
        {data.cta_text && (
          <motion.div className="text-center"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-zinc-400 mb-4">{data.cta_text}</p>
            <a href={data.cta_link || '#contact'}
              className="inline-block px-8 py-3 rounded-full bg-sky-500 text-black font-semibold hover:bg-sky-400 transition-colors text-sm">
              {data.cta_button || 'Book a Free Call'}
            </a>
          </motion.div>
        )}
      </div>
    </div>
  );
}
