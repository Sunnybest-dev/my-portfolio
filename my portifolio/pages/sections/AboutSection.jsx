import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useSiteContent } from '../../src/context/SiteContentContext';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};
const stagger = { show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };

function TiltCard({ children, className }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), { stiffness: 280, damping: 28 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), { stiffness: 280, damping: 28 });
  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  return (
    <motion.div onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 900 }}
      className={className}>
      {children}
    </motion.div>
  );
}

export default function AboutSection() {
  const { about, loading } = useSiteContent();
  const experienceItems = Array.isArray(about?.experience_items) ? about.experience_items : [];
  const serviceCards = Array.isArray(about?.service_cards) ? about.service_cards : [];
  const skillsSections = Array.isArray(about?.skills_sections) ? about.skills_sections : [];

  if (loading) return null;

  return (
    <div className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/4 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {about.subtitle || 'About Me'}
          </motion.p>
          <motion.h4
            className="font-display font-extrabold leading-[0.9] tracking-tight text-gradient"
            style={{ fontSize: 'clamp(2rem, 5.5vw, 3.8rem)' }}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.65 }}>
            {about.title || 'Who I Am'}
          </motion.h4>
        </div>

        {/* Experience card + description */}
        <motion.div className="grid md:grid-cols-2 gap-5 mb-10"
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-50px' }}>

          <TiltCard>
            <motion.div variants={fadeUp}
              className="relative rounded-2xl p-7 sm:p-8 border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm overflow-hidden group hover:border-violet-500/25 transition-colors h-full">
              <div className="absolute -top-8 -left-8 w-36 h-36 bg-violet-600/8 rounded-full blur-3xl group-hover:bg-violet-600/14 transition-all duration-700" />
              {/* Smaller number */}
              <p className="font-display text-5xl sm:text-6xl font-extrabold text-white leading-none mb-1">
                {about.experience_value || '3+'}
              </p>
              <p className="text-zinc-500 uppercase tracking-[0.18em] text-[11px] mb-5">{about.experience_label || 'Years Experience'}</p>
              <div className="space-y-2">
                {experienceItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-zinc-400 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </TiltCard>

          <motion.div variants={fadeUp} className="flex flex-col justify-center">
            <h3 className="font-display font-bold mb-3 leading-tight"
              style={{ fontSize: 'clamp(1.3rem, 3vw, 2rem)' }}>
              {about.main_heading || 'Building digital experiences'}
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-6 text-sm sm:text-base">{about.main_description}</p>
            <div className="grid grid-cols-2 gap-3">
              {serviceCards.map((card, i) => (
                <TiltCard key={i}>
                  <motion.div
                    className="p-4 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:border-violet-500/25 transition-colors group cursor-default"
                    whileHover={{ y: -2 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                    <span className="text-lg sm:text-xl mb-1.5 block">{card.emoji}</span>
                    <h4 className="font-semibold text-xs sm:text-sm mb-1 group-hover:text-violet-300 transition-colors">{card.title}</h4>
                    <p className="text-[11px] text-zinc-500 leading-relaxed">{card.description}</p>
                  </motion.div>
                </TiltCard>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Skills */}
        {skillsSections.length > 0 && (
          <div>
            <motion.h3
              className="font-display font-bold text-center mb-7"
              style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              {about.skills_heading || 'Skills & Expertise'}
            </motion.h3>
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
              {skillsSections.map((section, i) => (
                <TiltCard key={i}>
                  <motion.div variants={fadeUp}
                    className="p-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm hover:border-violet-500/20 transition-colors">
                    <h4 className="font-display text-sm font-bold mb-3 text-violet-400">{section.title}</h4>
                    <ul className="space-y-1.5">
                      {(section.skills || []).map((skill, j) => (
                        <li key={j} className="flex items-center gap-2.5 text-zinc-400 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-500/50 flex-shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </TiltCard>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
