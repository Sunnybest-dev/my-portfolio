import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useSiteContent } from '../../src/context/SiteContentContext';

const FALLBACK_TIMELINE = [
  { year: '2024', role: 'Senior Full Stack Developer', company: 'Freelance', description: 'Building scalable web applications for global clients using React, Node.js, and cloud infrastructure.', type: 'work' },
  { year: '2022', role: 'Full Stack Developer', company: 'Tech Startup', description: 'Led frontend architecture, reduced load time by 60%, shipped 3 major product features.', type: 'work' },
  { year: '2021', role: 'UI/UX Designer & Developer', company: 'Agency', description: 'Designed and developed 20+ client websites with a focus on conversion and accessibility.', type: 'work' },
  { year: '2020', role: 'B.Sc. Computer Science', company: 'University', description: 'Graduated with honors. Specialized in software engineering and human-computer interaction.', type: 'education' },
];

export default function TimelineSection() {
  const { about, loading } = useSiteContent();
  const timeline = Array.isArray(about?.work_history) && about.work_history.length > 0
    ? about.work_history : FALLBACK_TIMELINE;

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%']);

  if (loading) return null;

  return (
    <div ref={ref} className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/80 to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-14">

        <div className="text-center mb-16">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Journey
          </motion.p>
          <motion.h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            My Timeline
          </motion.h2>
        </div>

        <div className="relative">
          {/* Animated line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-zinc-800 -translate-x-1/2">
            <motion.div className="w-full bg-gradient-to-b from-violet-500 to-indigo-500 origin-top" style={{ height: lineHeight }} />
          </div>

          <div className="space-y-10 sm:space-y-14">
            {timeline.map((item, i) => (
              <motion.div key={i}
                className={`relative flex gap-6 sm:gap-0 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>

                {/* Dot */}
                <div className="absolute left-4 sm:left-1/2 top-5 w-3 h-3 rounded-full bg-violet-500 border-2 border-zinc-900 -translate-x-1/2 z-10 shadow-lg shadow-violet-500/40" />

                {/* Card */}
                <div className={`ml-10 sm:ml-0 sm:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'sm:pr-8' : 'sm:pl-8'}`}>
                  <motion.div
                    className="p-5 sm:p-6 rounded-2xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm hover:border-violet-500/25 transition-colors group"
                    whileHover={{ y: -3 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-display text-xs font-bold text-violet-400 bg-violet-500/10 px-2.5 py-1 rounded-full">
                        {item.year}
                      </span>
                      {item.type === 'education' && (
                        <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">Education</span>
                      )}
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold mb-0.5 group-hover:text-violet-300 transition-colors">
                      {item.role || item.title}
                    </h3>
                    <p className="text-zinc-500 text-xs mb-3 uppercase tracking-wider">{item.company || item.institution}</p>
                    <p className="text-zinc-400 text-sm leading-relaxed">{item.description}</p>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
