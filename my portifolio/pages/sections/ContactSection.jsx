import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSiteContent } from '../../src/context/SiteContentContext';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../src/lib/firebase';
import { useMotionValue, useSpring, useTransform } from 'framer-motion';

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };

function TiltCard({ children, className }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  return (
    <motion.div onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 900 }} className={className}>
      {children}
    </motion.div>
  );
}

export default function ContactSection() {
  const { contact, loading } = useSiteContent();
  const contactCards = Array.isArray(contact?.contact_cards) ? contact.contact_cards : [];
  const socialLinks = Array.isArray(contact?.social_links) ? contact.social_links : [];
  const [status, setStatus] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const f = e.target;
    setStatus('sending');
    try {
      await addDoc(collection(db, 'contact_messages'), {
        name: f.name.value, email: f.email.value, message: f.message.value,
        created_at: serverTimestamp(),
      });
      setStatus('sent');
      f.reset();
    } catch { setStatus('error'); }
  }

  if (loading) return null;

  return (
    <div className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        <div className="text-center mb-14">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {contact.subtitle || "Let's Talk"}
          </motion.p>
          <motion.h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            {contact.title || "Get In Touch"}
          </motion.h2>
          {contact.intro_text && (
            <motion.p className="text-zinc-500 max-w-lg mx-auto mt-4 text-sm sm:text-base"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              {contact.intro_text}
            </motion.p>
          )}
        </div>

        <motion.div className="grid md:grid-cols-2 gap-6 lg:gap-8"
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>

          {/* Form */}
          <TiltCard>
            <motion.div variants={fadeUp}
              className="relative rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm p-7 sm:p-9 overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
              <h3 className="font-display text-lg sm:text-xl font-bold mb-6">{contact.form_heading || 'Send a Message'}</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                  { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                ].map(({ name, label, type, placeholder }) => (
                  <div key={name}>
                    <label className="block text-[10px] text-zinc-600 uppercase tracking-[0.2em] mb-2">{label}</label>
                    <input name={name} type={type} required placeholder={placeholder}
                      className="w-full px-4 py-3 bg-black/40 rounded-xl border border-zinc-800/80 focus:border-violet-500/40 outline-none transition-colors text-sm placeholder:text-zinc-700 font-body" />
                  </div>
                ))}
                <div>
                  <label className="block text-[10px] text-zinc-600 uppercase tracking-[0.2em] mb-2">Message</label>
                  <textarea name="message" required rows={5} placeholder="Tell me about your project..."
                    className="w-full px-4 py-3 bg-black/40 rounded-xl border border-zinc-800/80 focus:border-violet-500/40 outline-none transition-colors text-sm placeholder:text-zinc-700 resize-none font-body" />
                </div>
                {status === 'sent' && (
                  <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-emerald-400 text-sm">
                    ✓ Message sent! I'll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-sm">
                    Something went wrong. Please try again.
                  </motion.p>
                )}
                <motion.button type="submit" disabled={status === 'sending'}
                  className="w-full py-3.5 rounded-full bg-white text-black font-semibold text-sm disabled:opacity-50 font-body"
                  whileHover={{ scale: 1.02, backgroundColor: '#e4e4e7' }} whileTap={{ scale: 0.98 }}>
                  {status === 'sending' ? 'Sending...' : contact.submit_button_text || 'Send Message'}
                </motion.button>
              </form>
            </motion.div>
          </TiltCard>

          {/* Info */}
          <motion.div variants={stagger} className="flex flex-col gap-3">
            {contactCards.map((card, i) => (
              <motion.div key={i} variants={fadeUp}
                className="flex items-center gap-4 p-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:border-violet-500/20 transition-colors group"
                whileHover={{ x: 5 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                <span className="text-2xl flex-shrink-0">{card.emoji}</span>
                <div>
                  <p className="text-[10px] text-zinc-600 uppercase tracking-[0.2em] mb-0.5">{card.title}</p>
                  <p className="text-white font-medium text-sm">{card.value}</p>
                </div>
              </motion.div>
            ))}

            {socialLinks.length > 0 && (
              <motion.div variants={fadeUp} className="p-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/40">
                <p className="text-[10px] text-zinc-600 uppercase tracking-[0.2em] mb-4">{contact.follow_heading || 'Follow Me'}</p>
                <div className="flex flex-wrap gap-2.5">
                  {socialLinks.map((link, i) => (
                    <motion.a key={i} href={link.url || '#'} target="_blank" rel="noopener noreferrer"
                      className="px-4 py-2 rounded-full border border-zinc-800 text-xs text-zinc-500 hover:border-violet-500/40 hover:text-violet-300 hover:bg-violet-500/5 transition-all font-body"
                      whileHover={{ scale: 1.07, y: -2 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                      {link.label}
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div variants={fadeUp} className="p-5 rounded-2xl border border-emerald-500/15 bg-emerald-500/5">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                <span className="text-sm font-semibold text-emerald-400">Available for new projects</span>
              </div>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                Currently accepting freelance and full-time opportunities. Response time: within 24 hours.
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Footer line */}
        <motion.div className="mt-20 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-700 text-xs"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <span className="font-body">© {new Date().getFullYear()} — All rights reserved</span>
          <span className="font-body">Designed & Built with ♥</span>
        </motion.div>
      </div>
    </div>
  );
}
