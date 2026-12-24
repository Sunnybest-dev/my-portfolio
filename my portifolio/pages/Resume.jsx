import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import SEO from '../component/SEO';

export default function Resume() {
  const [resume, setResume] = useState({ work_history: [], education: [], certifications: [] });
  const resumeRef = useRef(null);

  useEffect(() => {
    getDoc(doc(db, 'resume_content', 'main')).then((snap) => {
      if (snap.exists()) setResume(snap.data());
    });
  }, []);

  return (
    <>
      <SEO
        title="Resume — Full Stack Developer"
        description="View detailed work history, education, certifications, and professional experience."
        keywords="Resume, CV, Work History, Developer Resume"
      />
      <section className="bg-[#050505] text-white min-h-screen px-5 sm:px-8 py-28">
        <div className="max-w-4xl mx-auto">
          <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold mb-3 text-gradient">Resume</h1>
            <p className="text-zinc-500 mb-7 text-sm">My professional journey and qualifications</p>
            <motion.button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-7 py-3 bg-violet-600 hover:bg-violet-700 rounded-full font-semibold text-sm transition-colors"
              whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Print / Save as PDF
            </motion.button>
          </motion.div>

          <div ref={resumeRef} className="bg-white text-black p-8 sm:p-12 rounded-2xl">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-6 mb-8 pb-8 border-b-2 border-gray-200">
              {resume.profile_image && (
                <img src={resume.profile_image} alt={resume.full_name}
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-violet-600 flex-shrink-0" />
              )}
              <div className="flex-1">
                <h1 className="text-3xl sm:text-4xl font-bold mb-1">{resume.full_name || 'Your Name'}</h1>
                <h2 className="text-lg text-violet-600 font-semibold mb-4">{resume.title || 'Your Title'}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-gray-600">
                  {resume.email && <span>📧 {resume.email}</span>}
                  {resume.phone && <span>📱 {resume.phone}</span>}
                  {resume.location && <span>📍 {resume.location}</span>}
                  {resume.website && <span>🌐 {resume.website}</span>}
                  {resume.linkedin && <span>💼 {resume.linkedin}</span>}
                  {resume.github && <span>💻 {resume.github}</span>}
                </div>
              </div>
            </div>

            {resume.summary && (
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-3 text-violet-600 border-b-2 border-violet-200 pb-2">Professional Summary</h3>
                <p className="text-gray-700 leading-relaxed text-sm">{resume.summary}</p>
              </div>
            )}

            {resume.work_history?.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 text-violet-600 border-b-2 border-violet-200 pb-2">Work Experience</h3>
                <div className="space-y-5">
                  {resume.work_history.map((job, i) => (
                    <div key={i} className="border-l-4 border-violet-500 pl-4">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-1">
                        <div>
                          <h4 className="font-bold text-base">{job.position}</h4>
                          <p className="text-violet-600 font-semibold text-sm">{job.company}</p>
                        </div>
                        <span className="text-xs text-gray-500 font-semibold mt-1 sm:mt-0">{job.duration}</span>
                      </div>
                      <p className="text-gray-700 text-sm mb-2">{job.description}</p>
                      {job.achievements?.length > 0 && (
                        <ul className="space-y-0.5">
                          {job.achievements.map((a, j) => (
                            <li key={j} className="text-xs text-gray-600">• {a}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resume.education?.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4 text-violet-600 border-b-2 border-violet-200 pb-2">Education</h3>
                <div className="space-y-4">
                  {resume.education.map((edu, i) => (
                    <div key={i} className="border-l-4 border-violet-500 pl-4">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
                        <div>
                          <h4 className="font-bold text-base">{edu.degree}</h4>
                          <p className="text-violet-600 font-semibold text-sm">{edu.institution}</p>
                          {edu.gpa && <p className="text-xs text-gray-500">GPA: {edu.gpa}</p>}
                        </div>
                        <span className="text-xs text-gray-500 font-semibold mt-1 sm:mt-0">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resume.certifications?.length > 0 && (
              <div>
                <h3 className="text-xl font-bold mb-4 text-violet-600 border-b-2 border-violet-200 pb-2">Certifications</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {resume.certifications.map((cert, i) => (
                    <div key={i} className="border-l-4 border-violet-500 pl-4">
                      <h4 className="font-bold text-sm">{cert.name}</h4>
                      <p className="text-violet-600 text-xs">{cert.issuer}</p>
                      <p className="text-gray-500 text-xs">{cert.year}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
