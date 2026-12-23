import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useSiteContent } from '../../src/context/SiteContentContext';

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };

function TiltCard({ children, className }) {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 300, damping: 30 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 300, damping: 30 });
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

export default function AboutSection() {
  const { about, loading } = useSiteContent();
  const experienceItems = Array.isArray(about?.experience_items) ? about.experience_items : [];
  const serviceCards = Array.isArray(about?.service_cards) ? about.service_cards : [];
  const skillsSections = Array.isArray(about?.skills_sections) ? about.skills_sections : [];

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const headerY = useTransform(scrollYProgress, [0, 0.4], [40, 0]);
  const skillsY = useTransform(scrollYProgress, [0.3, 0.8], [50, -20]);

  if (loading) return null;

  return (
    <div ref={ref} className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        {/* Header */}
        <motion.div style={{ y: headerY }} className="text-center mb-16 sm:mb-20">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {about.subtitle || 'About Me'}
          </motion.p>
          <motion.h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            {about.title || 'Who I Am'}
          </motion.h2>
        </motion.div>

        {/* Experience + Description */}
        <motion.div className="grid md:grid-cols-2 gap-5 mb-12"
          variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}>
          <TiltCard>
            <motion.div variants={fadeUp}
              className="relative rounded-2xl p-8 sm:p-10 border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm overflow-hidden group hover:border-violet-500/25 transition-colors h-full">
              <div className="absolute -top-10 -left-10 w-44 h-44 bg-violet-600/8 rounded-full blur-3xl group-hover:bg-violet-600/15 transition-all duration-700" />
              <p className="font-display text-[5.5rem] font-extrabold text-white leading-none mb-1" style={{ translateZ: 20 }}>
                {about.experience_value || '3+'}
              </p>
              <p className="text-zinc-500 uppercase tracking-[0.2em] text-xs mb-6">{about.experience_label || 'Years Experience'}</p>
              <div className="space-y-2.5">
                {experienceItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-zinc-400 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </TiltCard>

          <motion.div variants={fadeUp} className="flex flex-col justify-center">
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-4 leading-tight">
              {about.main_heading || 'Building digital experiences'}
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-7 text-sm sm:text-base">{about.main_description}</p>
            <div className="grid grid-cols-2 gap-3">
              {serviceCards.map((card, i) => (
                <TiltCard key={i}>
                  <motion.div
                    className="p-4 sm:p-5 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 hover:border-violet-500/25 transition-colors group cursor-default"
                    whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }}>
                    <span className="text-xl sm:text-2xl mb-2 block">{card.emoji}</span>
                    <h4 className="font-semibold text-xs sm:text-sm mb-1 group-hover:text-violet-300 transition-colors">{card.title}</h4>
                    <p className="text-[11px] sm:text-xs text-zinc-500 leading-relaxed">{card.description}</p>
                  </motion.div>
                </TiltCard>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Skills */}
        {skillsSections.length > 0 && (
          <motion.div style={{ y: skillsY }}>
            <motion.h3 className="font-display text-xl sm:text-2xl font-bold text-center mb-8"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              {about.skills_heading || 'Skills & Expertise'}
            </motion.h3>
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
              {skillsSections.map((section, i) => (
                <TiltCard key={i}>
                  <motion.div variants={fadeUp}
                    className="p-6 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm hover:border-violet-500/20 transition-colors">
                    <h4 className="font-display text-sm font-bold mb-4 text-violet-400">{section.title}</h4>
                    <ul className="space-y-2">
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
          </motion.div>
        )}
      </div>
    </div>
  );
}
