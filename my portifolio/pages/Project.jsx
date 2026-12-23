import { motion } from 'framer-motion';
import { useSiteContent } from '../src/context/SiteContentContext';
import SEO from '../component/SEO';

const stagger = { animate: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } };
const item = { initial: { opacity: 0, y: 32 }, animate: { opacity: 1, y: 0 } };

function getScreenshot(url) {
  if (!url || url === '#') return null;
  return `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;
}

export default function Projects() {
  const { projects, projectsPage } = useSiteContent();
  const page = projectsPage || {};
  const projectsList = Array.isArray(projects) ? projects : [];

  return (
    <>
      <SEO
        title="Projects - Sunday Daniel Aniedeh | Portfolio & Work"
        description="Explore Sunday Daniel Aniedeh's portfolio of web development projects."
        keywords="Sunday Daniel Aniedeh Projects, Web Development Portfolio, React Projects"
      />
      <section className="bg-black text-white min-h-screen px-4 sm:px-6 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-16 sm:mb-24" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-xs uppercase tracking-widest text-yellow-500 mb-4">{page.subtitle}</p>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-500 bg-clip-text text-transparent">
              {page.title}
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">{page.description}</p>
          </motion.div>

          {projectsList.length === 0 ? (
            <div className="text-center text-gray-500 py-20">No projects added yet. Add them from the admin dashboard.</div>
          ) : (
            <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20" variants={stagger} initial="initial" whileInView="animate" viewport={{ once: true }}>
              {projectsList.map((project, index) => {
                const screenshot = getScreenshot(project.project_url);
                return (
                  <motion.div
                    key={project.id || index}
                    className="group relative bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 hover:border-yellow-600/40 transition-all duration-300"
                    variants={item}
                    whileHover={{ y: -8 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  >
                    {/* Preview Image */}
                    <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.color || 'from-zinc-700 to-zinc-900'}`}>
                      {screenshot ? (
                        <img
                          src={screenshot}
                          alt={project.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      ) : project.image_url ? (
                        <img src={project.image_url} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                      <div className="absolute top-3 right-3 text-4xl font-black text-white/10 select-none">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg sm:text-xl font-bold mb-2 group-hover:text-yellow-500 transition-colors">{project.title}</h3>
                      <p className="text-gray-400 text-sm mb-4 leading-relaxed line-clamp-2">{project.description}</p>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {(Array.isArray(project.tech) ? project.tech : []).map((tech, i) => (
                          <span key={i} className="px-2 py-1 bg-black/60 rounded-full text-xs text-gray-400 border border-zinc-800">{tech}</span>
                        ))}
                      </div>

                      {project.project_url && project.project_url !== '#' && (
                        <motion.a
                          href={project.project_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-yellow-600/60 text-sm font-semibold text-yellow-500"
                          whileHover={{ backgroundColor: 'rgb(202 138 4)', color: '#000', borderColor: 'rgb(202 138 4)' }}
                          transition={{ duration: 0.2 }}
                        >
                          View Live Site
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                        </motion.a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}

          <motion.div
            className="relative rounded-3xl p-8 sm:p-16 text-center overflow-hidden border border-zinc-800"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 via-purple-600/10 to-transparent" />
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-4xl font-bold mb-4">{page.cta_heading}</h3>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto">{page.cta_description}</p>
              <motion.a
                href={page.cta_button_href}
                className="inline-block px-10 py-4 rounded-full bg-yellow-600 font-semibold"
                whileHover={{ scale: 1.05, backgroundColor: 'rgb(202 138 4)' }}
                whileTap={{ scale: 0.97 }}
              >
                {page.cta_button_text}
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
