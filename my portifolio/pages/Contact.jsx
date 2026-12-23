import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import SEO from '../component/SEO';

const reveal = { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };

export default function Contact() {
  const { contact } = useSiteContent();
  const contactCards = Array.isArray(contact.contact_cards) ? contact.contact_cards : [];
  const socialLinks = Array.isArray(contact.social_links) ? contact.social_links : [];
  const [status, setStatus] = useState('');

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
        title="Contact - Sunday Daniel Aniedeh | Get In Touch"
        description="Contact Sunday Daniel Aniedeh for web development projects, collaborations, or inquiries."
        keywords="Contact Sunday Daniel Aniedeh, Hire Developer, Freelance Developer"
      />
      <section className="bg-black text-white min-h-screen px-4 sm:px-6 py-24 sm:py-36">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-xs uppercase tracking-widest text-yellow-500 mb-4">{contact.subtitle}</p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
              {contact.title}
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto">{contact.intro_text}</p>
          </motion.div>

          <motion.div className="grid md:grid-cols-2 gap-8" variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }}>

            {/* Form */}
            <motion.div variants={reveal} className="relative rounded-3xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm p-8 sm:p-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-500/5 rounded-full blur-3xl" />
              <h2 className="text-xl font-bold mb-6">{contact.form_heading}</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Name</label>
                  <input
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full p-4 bg-black/60 rounded-2xl border border-zinc-800 focus:border-yellow-500/60 outline-none transition-colors text-sm placeholder:text-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="w-full p-4 bg-black/60 rounded-2xl border border-zinc-800 focus:border-yellow-500/60 outline-none transition-colors text-sm placeholder:text-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 uppercase tracking-widest mb-2">Message</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="w-full p-4 bg-black/60 rounded-2xl border border-zinc-800 focus:border-yellow-500/60 outline-none transition-colors text-sm placeholder:text-gray-600 resize-none"
                  />
                </div>

                {status === 'sent' && <p className="text-green-400 text-sm">✓ Message sent! I'll get back to you soon.</p>}
                {status === 'error' && <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>}

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full py-4 rounded-full bg-yellow-500 text-black font-bold text-sm disabled:opacity-60 shadow-lg shadow-yellow-500/20"
                  whileHover={{ scale: 1.02, backgroundColor: '#facc15' }}
                  whileTap={{ scale: 0.98 }}
                >
                  {status === 'sending' ? 'Sending...' : contact.submit_button_text || 'Send Message'}
                </motion.button>
              </form>
            </motion.div>

            {/* Info */}
            <motion.div variants={stagger} className="space-y-4">
              {contactCards.map((card, i) => (
                <motion.div
                  key={i}
                  variants={reveal}
                  className="flex items-center gap-5 p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-yellow-600/30 transition-colors group"
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <span className="text-3xl">{card.emoji}</span>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{card.title}</p>
                    <p className="text-white font-medium">{card.value}</p>
                  </div>
                </motion.div>
              ))}

              {socialLinks.length > 0 && (
                <motion.div variants={reveal} className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50">
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-4">{contact.follow_heading}</p>
                  <div className="flex flex-wrap gap-3">
                    {socialLinks.map((link, i) => (
                      <motion.a
                        key={i}
                        href={link.url || '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-full border border-zinc-700 text-sm text-gray-400 hover:border-yellow-500/50 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all"
                        whileHover={{ scale: 1.08, y: -2 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      >
                        {link.label}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Availability card */}
              <motion.div variants={reveal} className="p-6 rounded-2xl border border-yellow-600/20 bg-yellow-600/5">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm font-semibold text-green-400">Available for new projects</span>
                </div>
                <p className="text-gray-400 text-sm">Currently accepting freelance and full-time opportunities. Response time: within 24 hours.</p>
              </motion.div>
            </motion.div>

          </motion.div>
        </div>
      </section>
    </>
  );
}
