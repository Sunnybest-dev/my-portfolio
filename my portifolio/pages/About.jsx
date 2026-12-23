import { motion } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import SEO from '../component/SEO';
import GitHubActivity from '../component/GitHubActivity';

const reveal = { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } } };

export default function About() {
  const { about } = useSiteContent();
  const experienceItems = Array.isArray(about.experience_items) ? about.experience_items : [];
  const serviceCards = Array.isArray(about.service_cards) ? about.service_cards : [];
  const skillsSections = Array.isArray(about.skills_sections) ? about.skills_sections : [];
  const socialPlatforms = Array.isArray(about.social_platforms) ? about.social_platforms : [];
  const githubUsername = about.github_username || 'yourusername';

  return (
    <>
      <SEO
        title="About - Sunday Daniel Aniedeh | Full Stack Developer"
        description="Learn about Sunday Daniel Aniedeh's experience, skills, and expertise in full stack development."
        keywords="About Sunday Daniel Aniedeh, Developer Experience, Skills, React Expert"
      />
      <section className="bg-black text-white min-h-screen px-4 sm:px-6 py-24 sm:py-36">
        <div className="max-w-6xl mx-auto">

          {/* Header */}
          <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-xs uppercase tracking-widest text-yellow-500 mb-4">{about.subtitle}</p>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
              {about.title}
            </h1>
          </motion.div>

          {/* Experience + Description */}
          <motion.div className="grid md:grid-cols-2 gap-6 mb-16" variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }}>
            <motion.div
              variants={reveal}
              className="relative rounded-3xl p-10 border border-zinc-800 bg-zinc-900/60 backdrop-blur-sm overflow-hidden group hover:border-yellow-600/40 transition-colors"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl group-hover:bg-yellow-500/20 transition-all" />
              <p className="text-7xl font-black text-yellow-400 mb-2">{about.experience_value}</p>
              <p className="text-gray-300 uppercase tracking-widest text-sm mb-6">{about.experience_label}</p>
              <div className="space-y-2">
                {experienceItems.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-400 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={reveal} className="flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 leading-tight">{about.main_heading}</h2>
              <p className="text-gray-400 leading-relaxed mb-8">{about.main_description}</p>
              <div className="grid grid-cols-2 gap-3">
                {serviceCards.map((card, i) => (
                  <motion.div
                    key={i}
                    className="p-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-yellow-600/40 transition-colors group"
                    whileHover={{ y: -3, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    <span className="text-2xl mb-2 block">{card.emoji}</span>
                    <h4 className="font-semibold text-sm mb-1 group-hover:text-yellow-400 transition-colors">{card.title}</h4>
                    <p className="text-xs text-gray-500">{card.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Skills */}
          {skillsSections.length > 0 && (
            <div className="mb-20">
              <motion.h2
                className="text-2xl sm:text-3xl font-bold text-center mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {about.skills_heading}
              </motion.h2>
              <motion.div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5" variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }}>
                {skillsSections.map((section, i) => (
                  <motion.div
                    key={i}
                    variants={reveal}
                    className="p-6 rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm hover:border-yellow-600/30 transition-colors"
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    <h3 className={`text-lg font-bold mb-4 ${section.color || 'text-yellow-400'}`}>{section.title}</h3>
                    <ul className="space-y-2">
                      {(section.skills || []).map((skill, j) => (
                        <li key={j} className="flex items-center gap-2 text-gray-400 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-500/60 flex-shrink-0" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          )}

          {/* Connect */}
          {socialPlatforms.length > 0 && (
            <motion.div className="text-center mb-20" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p className="text-xs uppercase tracking-widest text-gray-500 mb-6">{about.connect_heading}</p>
              <div className="flex flex-wrap justify-center gap-3">
                {socialPlatforms.map((platform, i) => (
                  <motion.a
                    key={i}
                    href="#"
                    className="px-6 py-3 rounded-full border border-zinc-800 text-sm text-gray-400 hover:border-yellow-500/50 hover:text-yellow-400 hover:bg-yellow-500/5 transition-all"
                    whileHover={{ scale: 1.08, y: -2 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  >
                    {platform}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}

          {/* GitHub */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl font-bold text-center mb-8">GitHub Activity</h2>
            <GitHubActivity username={githubUsername} />
          </motion.div>

        </div>
      </section>
    </>
  );
}
