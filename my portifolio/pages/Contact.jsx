import { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import SEO from '../component/SEO';

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } };
const stagger = { show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } };

function TiltCard({ children, className }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 300, damping: 30 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 300, damping: 30 });

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onLeave() { mx.set(0); my.set(0); }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Contact() {
  const { contact } = useSiteContent();
  const contactCards = Array.isArray(contact.contact_cards) ? contact.contact_cards : [];
  const socialLinks = Array.isArray(contact.social_links) ? contact.social_links : [];
  const [status, setStatus] = useState('');

  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ['start start', 'end end'] });
  const headerY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

  async function handleSubmit(e) {
    e.preventDefault();
    const f = e.target;
    setStatus('sending');
    try {
      await addDoc(collection(db, 'contact_messages'), {
        name: f.name.value,
        email: f.email.value,
        message: f.message.value,
        created_at: serverTimestamp(),
      });
      setStatus('sent');
      f.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <>
      <SEO
        title="Contact — Sunday Daniel Aniedeh"
        description="Contact Sunday Daniel Aniedeh for web development projects, collaborations, or inquiries."
        keywords="Contact Sunday Daniel Aniedeh, Hire Developer, Freelance"
      />

      <div className="noise" />

      <main ref={pageRef} className="bg-black text-white min-h-screen overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-24">

          {/* ── HEADER ── */}
          <motion.div style={{ y: headerY }} className="text-center mb-14 sm:mb-18">
            <motion.p
              className="text-[11px] uppercase tracking-[0.25em] text-yellow-500 mb-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              {contact.subtitle || "Let's Talk"}
            </motion.p>
            <motion.h1
              className="font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient mb-5"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            >
              {contact.title || 'Get In Touch'}
            </motion.h1>
            <motion.p
              className="text-zinc-400 max-w-lg mx-auto text-sm sm:text-base"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            >
              {contact.intro_text}
            </motion.p>
          </motion.div>

          {/* ── GRID ── */}
          <motion.div
            className="grid md:grid-cols-2 gap-6 lg:gap-8"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
          >

            {/* Form */}
            <TiltCard>
              <motion.div
                variants={fadeUp}
                className="relative rounded-2xl border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm p-7 sm:p-9 overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />
                <h2 className="font-display text-lg sm:text-xl font-bold mb-6">{contact.form_heading || 'Send a Message'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                    { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
                  ].map(({ name, label, type, placeholder }) => (
                    <div key={name}>
                      <label className="block text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-2">{label}</label>
                      <input
                        name={name}
                        type={type}
                        required
                        placeholder={placeholder}
                        className="w-full px-4 py-3 bg-black/50 rounded-xl border border-zinc-800 focus:border-yellow-500/50 outline-none transition-colors text-sm placeholder:text-zinc-700 font-body"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-2">Message</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      className="w-full px-4 py-3 bg-black/50 rounded-xl border border-zinc-800 focus:border-yellow-500/50 outline-none transition-colors text-sm placeholder:text-zinc-700 resize-none font-body"
                    />
                  </div>

                  {status === 'sent' && (
                    <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-green-400 text-sm">
                      ✓ Message sent! I'll get back to you soon.
                    </motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="text-red-400 text-sm">
                      Something went wrong. Please try again.
                    </motion.p>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 rounded-full bg-yellow-500 text-black font-semibold text-sm disabled:opacity-60 shadow-lg shadow-yellow-500/15 font-body"
                    whileHover={{ scale: 1.02, backgroundColor: '#facc15' }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {status === 'sending' ? 'Sending...' : contact.submit_button_text || 'Send Message'}
                  </motion.button>
                </form>
              </motion.div>
            </TiltCard>

            {/* Info */}
            <motion.div variants={stagger} className="flex flex-col gap-3">
              {contactCards.map((card, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-center gap-4 p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 hover:border-yellow-500/25 transition-colors group"
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <span className="text-2xl sm:text-3xl flex-shrink-0">{card.emoji}</span>
                  <div>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-0.5">{card.title}</p>
                    <p className="text-white font-medium text-sm sm:text-base">{card.value}</p>
                  </div>
                </motion.div>
              ))}

              {socialLinks.length > 0 && (
                <motion.div variants={fadeUp} className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/40">
                  <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mb-4">{contact.follow_heading || 'Follow Me'}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {socialLinks.map((link, i) => (
                      <motion.a
                        key={i}
                        href={link.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-full border border-zinc-700 text-xs text-zinc-400 hover:border-yellow-500/40 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all font-body"
                        whileHover={{ scale: 1.07, y: -2 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      >
                        {link.label}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Availability */}
              <motion.div variants={fadeUp} className="p-5 rounded-2xl border border-yellow-500/15 bg-yellow-500/5">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
                  <span className="text-sm font-semibold text-green-400">Available for new projects</span>
                </div>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
                  Currently accepting freelance and full-time opportunities. Response time: within 24 hours.
                </p>
              </motion.div>
            </motion.div>

          </motion.div>
        </div>
      </main>
    </>
  );
}
