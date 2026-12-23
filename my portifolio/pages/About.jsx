import { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import SEO from '../component/SEO';
import GitHubActivity from '../component/GitHubActivity';

const fadeUp = { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } };
const stagger = { show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } } };

function TiltCard({ children, className }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 300, damping: 30 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 300, damping: 30 });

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

export default function About() {
  const { about } = useSiteContent();
  const experienceItems = Array.isArray(about.experience_items) ? about.experience_items : [];
  const serviceCards = Array.isArray(about.service_cards) ? about.service_cards : [];
  const skillsSections = Array.isArray(about.skills_sections) ? about.skills_sections : [];
  const socialPlatforms = Array.isArray(about.social_platforms) ? about.social_platforms : [];
  const githubUsername = about.github_username || 'yourusername';

  const pageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ['start start', 'end end'] });
  const headerY = useTransform(scrollYProgress, [0, 0.2], [0, -40]);
  const skillsY = useTransform(scrollYProgress, [0.3, 0.7], [50, -30]);

  return (
    <>
      <SEO
        title="About — Sunday Daniel Aniedeh"
        description="Learn about Sunday Daniel Aniedeh's experience, skills, and expertise in full stack development."
        keywords="About Sunday Daniel Aniedeh, Developer Experience, Skills"
      />

      <div className="noise" />

      <main ref={pageRef} className="bg-black text-white min-h-screen overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-36 pb-24">

          {/* ── HEADER ── */}
          <motion.div style={{ y: headerY }} className="text-center mb-16 sm:mb-20">
            <motion.p
              className="text-[11px] uppercase tracking-[0.25em] text-yellow-500 mb-4"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            >
              {about.subtitle || 'About Me'}
            </motion.p>
            <motion.h1
              className="font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            >
              {about.title || 'Who I Am'}
            </motion.h1>
          </motion.div>

          {/* ── EXPERIENCE + DESCRIPTION ── */}
          <motion.div
            className="grid md:grid-cols-2 gap-5 mb-12"
            variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-60px' }}
          >
            {/* Experience card */}
            <TiltCard>
              <motion.div
                variants={fadeUp}
                className="relative rounded-2xl p-8 sm:p-10 border border-zinc-800/80 bg-zinc-900/50 backdrop-blur-sm overflow-hidden group hover:border-yellow-500/30 transition-colors h-full"
              >
                <div className="absolute -top-12 -left-12 w-48 h-48 bg-yellow-500/8 rounded-full blur-3xl group-hover:bg-yellow-500/15 transition-all duration-700" />
                <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <p className="font-display text-[5rem] sm:text-[6rem] font-extrabold text-yellow-400 leading-none mb-1" style={{ translateZ: 20 }}>
                  {about.experience_value || '3+'}
                </p>
                <p className="text-zinc-400 uppercase tracking-[0.2em] text-xs mb-6">{about.experience_label || 'Years Experience'}</p>
                <div className="space-y-2.5">
                  {experienceItems.map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-zinc-400 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </TiltCard>

            {/* Description */}
            <motion.div variants={fadeUp} className="flex flex-col justify-center">
              <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 leading-tight">
                {about.main_heading || 'Building digital experiences'}
              </h2>
              <p className="text-zinc-400 leading-relaxed mb-7 text-sm sm:text-base">{about.main_description}</p>
              <div className="grid grid-cols-2 gap-3">
                {serviceCards.map((card, i) => (
                  <TiltCard key={i}>
                    <motion.div
                      className="p-4 sm:p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/50 hover:border-yellow-500/30 transition-colors group cursor-default"
                      whileHover={{ y: -3 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      <span className="text-xl sm:text-2xl mb-2 block">{card.emoji}</span>
                      <h4 className="font-semibold text-xs sm:text-sm mb-1 group-hover:text-yellow-400 transition-colors">{card.title}</h4>
                      <p className="text-[11px] sm:text-xs text-zinc-500 leading-relaxed">{card.description}</p>
                    </motion.div>
                  </TiltCard>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── SKILLS ── */}
          {skillsSections.length > 0 && (
            <motion.section style={{ y: skillsY }} className="mb-20">
              <motion.h2
                className="font-display text-xl sm:text-2xl font-bold text-center mb-8"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              >
                {about.skills_heading || 'Skills & Expertise'}
              </motion.h2>
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }}
              >
                {skillsSections.map((section, i) => (
                  <TiltCard key={i}>
                    <motion.div
                      variants={fadeUp}
                      className="p-6 rounded-2xl border border-zinc-800/80 bg-zinc-900/40 backdrop-blur-sm hover:border-yellow-500/25 transition-colors group"
                    >
                      <h3 className={`font-display text-base font-bold mb-4 ${section.color || 'text-yellow-400'}`}>{section.title}</h3>
                      <ul className="space-y-2">
                        {(section.skills || []).map((skill, j) => (
                          <li key={j} className="flex items-center gap-2.5 text-zinc-400 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/50 flex-shrink-0" />
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </TiltCard>
                ))}
              </motion.div>
            </motion.section>
          )}

          {/* ── CONNECT ── */}
          {socialPlatforms.length > 0 && (
            <motion.div
              className="text-center mb-20"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-5">{about.connect_heading || 'Find Me On'}</p>
              <div className="flex flex-wrap justify-center gap-2.5">
                {socialPlatforms.map((platform, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className="px-5 py-2.5 rounded-full border border-zinc-800 text-sm text-zinc-400 hover:border-yellow-500/40 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all font-body"
                    whileHover={{ scale: 1.06, y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    {platform}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── GITHUB ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-center mb-8">GitHub Activity</h2>
            <GitHubActivity username={githubUsername} />
          </motion.div>

        </div>
      </main>
    </>
  );
}
