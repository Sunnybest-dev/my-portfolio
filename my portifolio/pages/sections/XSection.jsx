import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../src/lib/firebase';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } } };

// ── Fetch oEmbed HTML from Twitter/X ──────────────────────────────────────
async function fetchOEmbed(url) {
  try {
    const endpoint = `https://publish.twitter.com/oembed?url=${encodeURIComponent(url)}&theme=dark&dnt=true&omit_script=false`;
    const res = await fetch(endpoint);
    if (!res.ok) return null;
    const json = await res.json();
    return json.html || null;
  } catch {
    return null;
  }
}

// ── Single tweet embed card ────────────────────────────────────────────────
function TweetCard({ post, index }) {
  const [html, setHtml] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!post.url) return;
    fetchOEmbed(post.url).then((result) => {
      if (result) {
        setHtml(result);
      } else {
        setError(true);
      }
      setLoading(false);
    });
  }, [post.url]);

  // After HTML is injected, load Twitter widgets script to render the embed
  useEffect(() => {
    if (!html || !ref.current) return;
    ref.current.innerHTML = html;
    // Load or re-run Twitter widget script
    if (window.twttr?.widgets) {
      window.twttr.widgets.load(ref.current);
    } else {
      const script = document.createElement('script');
      script.src = 'https://platform.twitter.com/widgets.js';
      script.async = true;
      script.charset = 'utf-8';
      document.body.appendChild(script);
    }
  }, [html]);

  return (
    <motion.div
      variants={fadeUp}
      className="relative flex-shrink-0 w-[320px] sm:w-[360px]"
      style={{ perspective: 800 }}
      whileHover={{ y: -6, rotateY: 2, rotateX: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}>

      {/* Glow behind card */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-violet-600/20 to-indigo-600/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative rounded-2xl border border-zinc-800/60 bg-zinc-900/60 backdrop-blur-sm overflow-hidden group">
        {/* Index badge */}
        <div className="absolute top-3 left-3 z-10 w-6 h-6 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center">
          <span className="text-[10px] font-bold text-zinc-400">{index + 1}</span>
        </div>

        {/* Tweet embed */}
        <div className="p-4 min-h-[200px] flex items-center justify-center">
          {loading && (
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="w-8 h-8 rounded-full border-2 border-violet-500/30 border-t-violet-500 animate-spin" />
              <span className="text-zinc-600 text-xs">Loading post...</span>
            </div>
          )}
          {error && (
            <div className="flex flex-col items-center gap-3 py-8 text-center px-4">
              <svg className="w-8 h-8 text-zinc-700" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <p className="text-zinc-600 text-xs">Could not load post</p>
              <a href={post.url} target="_blank" rel="noopener noreferrer"
                className="text-violet-400 text-xs hover:underline">View on X →</a>
            </div>
          )}
          {/* oEmbed HTML injected here */}
          <div ref={ref} className={`w-full tweet-embed ${loading || error ? 'hidden' : ''}`}
            style={{ colorScheme: 'dark' }} />
        </div>

        {/* Caption */}
        {post.caption && (
          <div className="px-4 pb-4 border-t border-zinc-800/60 pt-3">
            <p className="text-zinc-400 text-xs leading-relaxed italic">"{post.caption}"</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ── Main section ───────────────────────────────────────────────────────────
export default function XSection() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getDoc(doc(db, 'x_content', 'main'))
      .then((snap) => setData(snap.exists() ? snap.data() : {}))
      .catch(() => setData({}));
  }, []);

  if (data === null) return null;

  const posts = Array.isArray(data.featured_posts) ? data.featured_posts.filter(p => p.url) : [];
  const services = Array.isArray(data.services) ? data.services : [];
  const packages = Array.isArray(data.packages) ? data.packages : [];

  // Don't render section at all if no content saved
  if (!data.username && !data.tagline && posts.length === 0 && services.length === 0) return null;

  return (
    <div className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        {/* ── HEADER ── */}
        <div className="text-center mb-14">
          <motion.div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 text-[11px] uppercase tracking-[0.2em] mb-5"
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            X / Twitter
          </motion.div>

          {data.tagline && (
            <motion.h2
              className="font-display font-extrabold leading-[0.9] tracking-tight text-gradient mb-4"
              style={{ fontSize: 'clamp(2rem, 5.5vw, 3.8rem)' }}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.65 }}>
              {data.tagline}
            </motion.h2>
          )}

          {data.intro && (
            <motion.p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              {data.intro}
            </motion.p>
          )}

          {/* Profile pill */}
          {data.username && (
            <motion.a href={data.profile_url || '#'} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-6 px-5 py-2.5 rounded-full border border-zinc-800 bg-zinc-900/60 hover:border-violet-500/40 hover:bg-violet-500/5 transition-all group"
              initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
              whileHover={{ scale: 1.04 }} transition={{ type: 'spring', stiffness: 400, damping: 25 }}>
              <svg className="w-4 h-4 text-zinc-400 group-hover:text-violet-300 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span className="text-sm font-semibold text-white">{data.username}</span>
              {data.followers_managed && (
                <span className="text-xs text-zinc-500 border-l border-zinc-700 pl-3">{data.followers_managed} managed</span>
              )}
            </motion.a>
          )}
        </div>

        {/* ── FEATURED POSTS ── */}
        {posts.length > 0 && (
          <div className="mb-16">
            <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-6 text-center"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              Featured Posts
            </motion.p>

            {/* Horizontal scroll on mobile, grid on desktop */}
            <div className="relative">
              {/* Fade edges */}
              <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none sm:hidden" />
              <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none sm:hidden" />

              <motion.div
                className="flex gap-5 overflow-x-auto pb-4 sm:overflow-x-visible sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 scrollbar-hide"
                variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                {posts.map((post, i) => (
                  <TweetCard key={i} post={post} index={i} />
                ))}
              </motion.div>
            </div>
          </div>
        )}

        {/* ── SERVICES ── */}
        {services.length > 0 && (
          <div className="mb-16">
            <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-6 text-center"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              Services
            </motion.p>
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
              {services.map((svc, i) => (
                <motion.div key={i} variants={fadeUp}
                  className="p-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:border-violet-500/25 transition-colors group"
                  whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                  <span className="text-2xl mb-3 block">{svc.emoji}</span>
                  <h3 className="font-display text-sm font-bold mb-2 group-hover:text-violet-300 transition-colors">{svc.title}</h3>
                  <p className="text-zinc-500 text-xs leading-relaxed">{svc.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        )}

        {/* ── PACKAGES ── */}
        {packages.length > 0 && (
          <div className="mb-16">
            <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-6 text-center"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
              Packages
            </motion.p>
            <motion.div className="grid grid-cols-1 sm:grid-cols-3 gap-5"
              variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
              {packages.map((pkg, i) => {
                const isMiddle = i === 1 && packages.length === 3;
                return (
                  <motion.div key={i} variants={fadeUp}
                    className={`relative rounded-2xl p-6 border transition-colors ${isMiddle
                      ? 'border-violet-500/50 bg-violet-600/10 scale-[1.02]'
                      : 'border-zinc-800/60 bg-zinc-900/40 hover:border-violet-500/25'}`}
                    whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                    {isMiddle && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-violet-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        Popular
                      </div>
                    )}
                    <h3 className="font-display text-lg font-bold mb-1">{pkg.name}</h3>
                    <p className={`text-2xl font-extrabold mb-5 ${isMiddle ? 'text-violet-300' : 'text-white'}`}>{pkg.price}</p>
                    <ul className="space-y-2">
                      {(pkg.features || []).map((f, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-zinc-400 text-sm">
                          <svg className="w-4 h-4 text-violet-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        )}

        {/* ── CTA ── */}
        {data.cta_text && (
          <motion.div className="relative rounded-2xl p-8 sm:p-12 text-center overflow-hidden border border-zinc-800/60"
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/8 via-indigo-600/8 to-transparent" />
            <div className="relative z-10">
              <h3 className="font-display text-xl sm:text-2xl font-bold mb-6">{data.cta_text}</h3>
              {data.cta_button && (
                <motion.a href={data.cta_link || '#contact'}
                  className="inline-block px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm font-body"
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                  {data.cta_button}
                </motion.a>
              )}
            </div>
          </motion.div>
        )}
      </div>

      {/* Global style to make Twitter embeds dark and borderless */}
      <style>{`
        .tweet-embed .twitter-tweet { margin: 0 auto !important; }
        .tweet-embed iframe { border-radius: 16px !important; }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
