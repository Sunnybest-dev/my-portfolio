import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import SEO from '../component/SEO';

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };

const DEFAULT = {
  username: '@yourusername',
  profile_url: 'https://x.com/yourusername',
  bio: 'Social media manager helping brands and creators grow and monetise their X presence.',
  followers_managed: '10K+',
  accounts_managed: '20+',
  tagline: 'Grow. Engage. Monetise.',
  intro: 'I help individuals and brands build a powerful presence on X — from content strategy and community management to unlocking monetisation.',
  services: [],
  packages: [],
  cta_text: 'Ready to grow your X account?',
  cta_button: 'Book a Free Call',
  cta_link: '#contact',
  featured_posts: [],
};

export default function XPage() {
  const [data, setData] = useState(DEFAULT);

  useEffect(() => {
    getDoc(doc(db, 'x_content', 'main')).then((snap) => {
      if (snap.exists()) setData({ ...DEFAULT, ...snap.data() });
    });
  }, []);

  const services = Array.isArray(data.services) ? data.services : [];
  const packages = Array.isArray(data.packages) ? data.packages : [];

  return (
    <>
      <SEO title={`X / Twitter Management — ${data.username}`} description={data.bio} />
      <div className="min-h-screen bg-[#050505] text-white">

        {/* Hero */}
        <section className="relative overflow-hidden pt-28 pb-20 px-5 sm:px-8 lg:px-14">
          <div className="absolute w-[500px] h-[500px] rounded-full bg-sky-500/8 blur-[120px] -top-20 -right-32 pointer-events-none" />
          <div className="max-w-4xl mx-auto text-center">
            <motion.div variants={stagger} initial="hidden" animate="show">
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/25 bg-sky-500/8 text-sky-300 text-[10px] uppercase tracking-[0.2em] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
                X / Twitter Management
              </motion.div>
              <motion.h1 variants={fadeUp} className="font-display font-extrabold leading-[0.95] tracking-tight mb-4" style={{ fontSize: 'clamp(2.4rem, 7vw, 5rem)' }}>
                {data.tagline || 'Grow. Engage. Monetise.'}
              </motion.h1>
              <motion.p variants={fadeUp} className="text-zinc-400 max-w-xl mx-auto mb-8 leading-relaxed">
                {data.intro}
              </motion.p>
              <motion.div variants={fadeUp} className="flex justify-center gap-6 mb-8">
                <div className="text-center">
                  <p className="font-display text-2xl font-extrabold text-white">{data.followers_managed}</p>
                  <p className="text-zinc-500 text-[10px] uppercase tracking-[0.15em] mt-0.5">Followers Managed</p>
                </div>
                <div className="w-px bg-zinc-800" />
                <div className="text-center">
                  <p className="font-display text-2xl font-extrabold text-white">{data.accounts_managed}</p>
                  <p className="text-zinc-500 text-[10px] uppercase tracking-[0.15em] mt-0.5">Accounts Managed</p>
                </div>
              </motion.div>
              <motion.a variants={fadeUp} href={data.profile_url} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sky-400 text-sm hover:text-sky-300 transition-colors">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                {data.username}
              </motion.a>
            </motion.div>
          </div>
        </section>

        {/* Services */}
        {services.length > 0 && (
          <section className="py-16 px-5 sm:px-8 lg:px-14 border-t border-zinc-900">
            <div className="max-w-5xl mx-auto">
              <motion.p className="text-[11px] uppercase tracking-[0.25em] text-sky-400 mb-3 text-center"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                What I Offer
              </motion.p>
              <motion.h2 className="font-display font-extrabold text-center mb-10"
                style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)' }}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                Services
              </motion.h2>
              <motion.div className="grid sm:grid-cols-2 gap-4"
                variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
                {services.map((svc, i) => (
                  <motion.div key={i} variants={fadeUp}
                    className="p-6 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:border-sky-500/25 transition-colors group">
                    <span className="text-2xl mb-3 block">{svc.emoji}</span>
                    <h3 className="font-semibold mb-2 group-hover:text-sky-300 transition-colors">{svc.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{svc.description}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </section>
        )}

        {/* Packages */}
        {packages.length > 0 && (
          <section className="py-16 px-5 sm:px-8 lg:px-14 border-t border-zinc-900">
            <div className="max-w-5xl mx-auto">
              <motion.p className="text-[11px] uppercase tracking-[0.25em] text-sky-400 mb-3 text-center"
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                Pricing
              </motion.p>
              <motion.h2 className="font-display font-extrabold text-center mb-10"
                style={{ fontSize: 'clamp(1.6rem, 4vw, 2.8rem)' }}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                Packages
              </motion.h2>
              <motion.div className={`grid gap-4 ${packages.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}
                variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
                {packages.map((pkg, i) => {
                  const isMid = packages.length === 3 && i === 1;
                  return (
                    <motion.div key={i} variants={fadeUp}
                      className={`relative p-6 rounded-2xl border transition-colors flex flex-col ${isMid ? 'border-sky-500/40 bg-sky-500/5 scale-[1.02]' : 'border-zinc-800/60 bg-zinc-900/40 hover:border-sky-500/20'}`}>
                      {isMid && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-sky-500 text-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                          Popular
                        </span>
                      )}
                      <h3 className="font-display font-bold text-lg mb-1">{pkg.name}</h3>
                      <p className="text-2xl font-extrabold text-sky-400 mb-4">{pkg.price}</p>
                      <ul className="space-y-2 flex-1">
                        {(pkg.features || []).map((f, j) => (
                          <li key={j} className="flex items-start gap-2 text-zinc-400 text-sm">
                            <span className="text-sky-400 mt-0.5 flex-shrink-0">✓</span>
                            {f}
                          </li>
                        ))}
                      </ul>
                      <a href={data.cta_link || '#contact'}
                        className={`mt-6 block text-center py-2.5 rounded-full text-sm font-semibold transition-colors ${isMid ? 'bg-sky-500 text-black hover:bg-sky-400' : 'border border-zinc-700 hover:border-sky-500/40 hover:text-sky-300'}`}>
                        Get Started
                      </a>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </section>
        )}

        {/* CTA */}
        {data.cta_text && (
          <section className="py-16 px-5 sm:px-8 lg:px-14 border-t border-zinc-900">
            <motion.div className="max-w-2xl mx-auto text-center"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="font-display font-extrabold mb-6" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.2rem)' }}>
                {data.cta_text}
              </h2>
              <a href={data.cta_link || '#contact'}
                className="inline-block px-8 py-3.5 rounded-full bg-sky-500 text-black font-semibold hover:bg-sky-400 transition-colors">
                {data.cta_button || 'Book a Free Call'}
              </a>
            </motion.div>
          </section>
        )}
      </div>
    </>
  );
}
