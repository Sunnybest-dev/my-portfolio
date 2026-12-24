import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useSiteContent } from '../../src/context/SiteContentContext';

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } };
const stagger = { show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };

function getScreenshot(url) {
  if (!url || url === '#') return null;
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}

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

export default function ProjectsSection() {
  const { projects, projectsPage, loading } = useSiteContent();
  const page = projectsPage || {};
  const list = Array.isArray(projects) ? projects : [];

  if (loading) return null;

  return (
    <div className="relative py-20 sm:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        <div className="text-center mb-12 sm:mb-16">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-indigo-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            {page.subtitle || 'My Work'}
          </motion.p>
          <motion.h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            {page.title || 'Featured Projects'}
          </motion.h2>
          {page.description && (
            <motion.p className="text-zinc-500 max-w-xl mx-auto mt-4 text-sm sm:text-base"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              {page.description}
            </motion.p>
          )}
        </div>

        {list.length === 0 ? (
          <p className="text-center text-zinc-700 py-16 text-sm">No projects added yet.</p>
        ) : (
          <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-20"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}>
            {list.map((project, index) => {
              const screenshot = getScreenshot(project.project_url);
              return (
                <TiltCard key={project.id || index}>
                  <motion.div variants={fadeUp}
                    className="group relative bg-zinc-900/50 rounded-2xl overflow-hidden border border-zinc-800/60 hover:border-indigo-500/30 transition-all duration-300 h-full flex flex-col">
                    <div className={`relative h-40 sm:h-44 overflow-hidden bg-gradient-to-br ${project.color || 'from-zinc-800 to-zinc-900'} flex-shrink-0`}>
                      {project.video_url ? (
                        <video src={project.video_url} muted autoPlay loop playsInline
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : screenshot ? (
                        <img src={screenshot} alt={project.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                          onError={(e) => { e.target.style.display = 'none'; }} />
                      ) : project.image_url ? (
                        <img src={project.image_url} alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3 font-display text-3xl font-extrabold text-white/6 select-none">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <h3 className="font-display text-base sm:text-lg font-bold mb-2 group-hover:text-indigo-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-zinc-500 text-xs sm:text-sm mb-4 leading-relaxed line-clamp-2 flex-1">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {(Array.isArray(project.tech) ? project.tech : []).map((tech, i) => (
                          <span key={i} className="px-2 py-0.5 bg-black/50 rounded-full text-[11px] text-zinc-600 border border-zinc-800/80 font-body">{tech}</span>
                        ))}
                      </div>
                      {project.project_url && project.project_url !== '#' && (
                        <motion.a href={project.project_url} target="_blank" rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full border border-indigo-500/30 text-xs font-semibold text-indigo-400 font-body mt-auto"
                          whileHover={{ backgroundColor: 'rgb(99 102 241)', color: '#fff', borderColor: 'rgb(99 102 241)' }}
                          transition={{ duration: 0.2 }}>
                          {project.video_url ? 'View Project' : 'View Live Site'}
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                </TiltCard>
              );
            })}
          </motion.div>
        )}

        {/* CTA */}
        <motion.div className="relative rounded-2xl p-8 sm:p-14 text-center overflow-hidden border border-zinc-800/60"
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/8 via-indigo-600/8 to-transparent" />
          <div className="relative z-10">
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">{page.cta_heading}</h3>
            <p className="text-zinc-500 mb-7 max-w-lg mx-auto text-sm sm:text-base">{page.cta_description}</p>
            <motion.a href="#contact"
              className="inline-block px-8 py-3.5 rounded-full bg-white text-black font-semibold text-sm font-body"
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              {page.cta_button_text || "Let's Talk"}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
