import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TESTIMONIALS = [
  { name: 'Alex Morgan', role: 'CEO, TechVentures', avatar: 'AM', text: 'Exceptional work ethic and technical skill. Delivered our platform ahead of schedule with zero bugs. Highly recommend.', rating: 5 },
  { name: 'Sarah Chen', role: 'Product Manager, StartupX', avatar: 'SC', text: 'The UI/UX work was stunning. Our conversion rate jumped 40% after the redesign. A true professional.', rating: 5 },
  { name: 'David Okafor', role: 'CTO, FinTech Co.', avatar: 'DO', text: 'Deep technical knowledge across the full stack. Solved complex architecture problems elegantly and efficiently.', rating: 5 },
  { name: 'Priya Sharma', role: 'Founder, EduApp', avatar: 'PS', text: 'Transformed our vision into a beautiful, fast product. Communication was excellent throughout the project.', rating: 5 },
  { name: 'James Wilson', role: 'Director, AgencyPro', avatar: 'JW', text: 'We have worked with many developers — this is the best experience we have had. Will definitely work together again.', rating: 5 },
];

function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <div className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">

        <div className="text-center mb-14">
          <motion.p className="text-[11px] uppercase tracking-[0.25em] text-violet-400 mb-3"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            Social Proof
          </motion.p>
          <motion.h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.9] tracking-tight text-gradient"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
            What Clients Say
          </motion.h2>
        </div>

        {/* Featured */}
        <div className="max-w-3xl mx-auto mb-10">
          <AnimatePresence mode="wait">
            <motion.div key={active}
              initial={{ opacity: 0, y: 20, rotateX: -8 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -20, rotateX: 8 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: 'preserve-3d', perspective: 800 }}
              className="relative p-8 sm:p-12 rounded-3xl border border-zinc-800/60 bg-zinc-900/40 backdrop-blur-sm text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 to-indigo-600/5 rounded-3xl" />
              <div className="relative z-10">
                <Stars count={TESTIMONIALS[active].rating} />
                <p className="text-zinc-200 text-base sm:text-xl leading-relaxed mb-8 font-body italic">
                  "{TESTIMONIALS[active].text}"
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-xs font-bold">
                    {TESTIMONIALS[active].avatar}
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-sm">{TESTIMONIALS[active].name}</p>
                    <p className="text-zinc-500 text-xs">{TESTIMONIALS[active].role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots + mini cards */}
        <div className="flex justify-center gap-2 mb-10">
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${i === active ? 'w-6 h-2 bg-violet-500' : 'w-2 h-2 bg-zinc-700 hover:bg-zinc-500'}`} />
          ))}
        </div>

        {/* Scrolling marquee row */}
        <div className="overflow-hidden">
          <motion.div className="flex gap-4 w-max"
            animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
              <div key={i} className="w-72 flex-shrink-0 p-5 rounded-2xl border border-zinc-800/50 bg-zinc-900/30 cursor-pointer"
                onClick={() => setActive(i % TESTIMONIALS.length)}>
                <Stars count={t.rating} />
                <p className="text-zinc-400 text-xs leading-relaxed line-clamp-3 mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold">{t.name}</p>
                    <p className="text-zinc-600 text-[10px]">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
