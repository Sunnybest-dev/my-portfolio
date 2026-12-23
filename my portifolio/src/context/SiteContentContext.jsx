import { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc, collection, addDoc, updateDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

const SiteContentContext = createContext();

const defaultContent = {
  home: {
    hero_title: 'ESTHER SUNDAY',
    hero_subtitle: 'Full Stack Developer | UI/UX Designer | Creative Thinker',
    cta_primary_text: 'View My Work',
    cta_primary_href: '/projects',
    cta_secondary_text: 'Get In Touch',
    cta_secondary_href: '/contact',
    profile_image_url: '/profile.jpg',
    profile_image_hover_url: '/profile2.jpg',
    profile_alt: 'Esther Sunday',
    preloader_text: 'ESTHER SUNDAY',
    about_text: "I'm a passionate Full Stack Developer specializing in creating beautiful, functional, and user-centered digital experiences.",
    tech_stack: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'AWS'],
    stats: [
      { value: '50+', label: 'Projects Completed' },
      { value: '5+', label: 'Years Experience' },
      { value: '30+', label: 'Happy Clients' },
    ],
  },
  about: {
    subtitle: 'Get To Know Me',
    title: 'About Me',
    experience_value: '5+',
    experience_label: 'Years Of Experience',
    experience_items: ['Full Stack Development', 'UI/UX Design', 'Cloud Architecture'],
    main_heading: 'Building Digital Solutions That Matter',
    main_description: "I'm a dedicated developer with a passion for creating seamless digital experiences.",
    service_cards: [
      { emoji: '💻', title: 'Development', description: 'Full-stack web applications' },
      { emoji: '🎨', title: 'Design', description: 'Beautiful UI/UX interfaces' },
      { emoji: '☁️', title: 'Cloud', description: 'Scalable cloud solutions' },
      { emoji: '🚀', title: 'Performance', description: 'Optimized applications' },
    ],
    skills_heading: 'Technical Skills',
    skills_sections: [
      { title: 'Frontend', color: 'text-pink-500', skills: ['React & Next.js', 'TypeScript', 'Tailwind CSS'] },
      { title: 'Backend', color: 'text-pink-500', skills: ['Node.js & Express', 'Python & Django', 'RESTful APIs'] },
      { title: 'Database & Cloud', color: 'text-pink-500', skills: ['MongoDB & PostgreSQL', 'AWS & Azure', 'Docker'] },
    ],
    connect_heading: "Let's Connect",
    social_platforms: ['GitHub', 'LinkedIn', 'Twitter'],
  },
  projects: {
    subtitle: 'My Work',
    title: 'Featured Projects',
    description: 'A collection of projects that showcase my skills',
    projects: [],
    cta_heading: 'Have a Project in Mind?',
    cta_description: "Let's collaborate and bring your ideas to life.",
    cta_button_text: 'Start a Project',
    cta_button_href: '/contact',
  },
  contact: {
    subtitle: 'Get In Touch',
    title: "Let's Work Together",
    intro_text: 'Have a project in mind or just want to chat? Drop me a message.',
    form_heading: 'Send a Message',
    submit_button_text: 'Send Message',
    follow_heading: 'Follow Me',
    contact_cards: [
      { emoji: '📧', title: 'Email', value: 'esther.sunday@example.com' },
      { emoji: '📱', title: 'Phone', value: '+234 (0) 123 456 7890' },
      { emoji: '📍', title: 'Location', value: 'Lagos, Nigeria' },
    ],
    social_links: [
      { label: 'GitHub', url: '#' },
      { label: 'LinkedIn', url: '#' },
      { label: 'Twitter', url: '#' },
    ],
  },
  navbar: {
    logo_text: 'ES',
    nav_links: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Projects', path: '/projects' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  seoSettings: {
    site_name: 'Sunday Daniel Aniedeh Portfolio',
    domain_url: 'https://yourdomain.com',
    default_title: 'Sunday Daniel Aniedeh - Full Stack Developer',
    default_description: 'Professional portfolio of Sunday Daniel Aniedeh.',
    default_keywords: 'Sunday Daniel Aniedeh, Full Stack Developer, React Developer',
    author_name: 'Sunday Daniel Aniedeh',
    og_image_url: '/og-image.jpg',
    twitter_handle: '@yourusername',
    google_analytics_id: '',
    google_site_verification: '',
    theme_color: '#000000',
  },
};

async function fetchDoc(col, fallback) {
  try {
    const snap = await getDoc(doc(db, col, 'main'));
    return snap.exists() ? snap.data() : fallback;
  } catch {
    return fallback;
  }
}

async function saveDoc(col, data) {
  try {
    await setDoc(doc(db, col, 'main'), data);
    return null;
  } catch (err) {
    return err;
  }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(defaultContent);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
    const handleStorage = () => fetchAll();
    window.addEventListener('storage', handleStorage);
    const interval = setInterval(fetchAll, 30000);
    return () => {
      window.removeEventListener('storage', handleStorage);
      clearInterval(interval);
    };
  }, []);

  async function fetchAll() {
    const [home, about, projects, contact, navbar, seoSettings, projectsSnap] = await Promise.all([
      fetchDoc('home_content', defaultContent.home),
      fetchDoc('about_content', defaultContent.about),
      fetchDoc('projects_content', defaultContent.projects),
      fetchDoc('contact_content', defaultContent.contact),
      fetchDoc('navbar_content', defaultContent.navbar),
      fetchDoc('seo_settings', defaultContent.seoSettings),
      getDocs(collection(db, 'projects')).catch(() => ({ docs: [] })),
    ]);
    const projectsList = projectsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setContent({ home, about, projects, contact, navbar, seoSettings, projectsList });
    setLoading(false);
  }

  // --- Update functions ---
  async function updateHome(data) {
    const err = await saveDoc('home_content', data);
    if (!err) setContent((c) => ({ ...c, home: data }));
    return err;
  }

  async function updateAbout(data) {
    const err = await saveDoc('about_content', data);
    if (!err) setContent((c) => ({ ...c, about: data }));
    return err;
  }

  async function updateContact(data) {
    const err = await saveDoc('contact_content', data);
    if (!err) setContent((c) => ({ ...c, contact: data }));
    return err;
  }

  async function updateSiteSettings(data) {
    const err = await saveDoc('navbar_content', data);
    if (!err) setContent((c) => ({ ...c, navbar: data }));
    return err;
  }

  // Projects page meta (subtitle, title, etc.) stored inside projects_content
  async function updateProjectsPage(data) {
    const merged = { ...content.projects, ...data };
    const err = await saveDoc('projects_content', merged);
    if (!err) setContent((c) => ({ ...c, projects: merged }));
    return err;
  }

  // Individual projects stored as separate docs in a 'projects' collection
  async function addProject(data) {
    try {
      const ref = await addDoc(collection(db, 'projects'), data);
      const newProject = { id: ref.id, ...data };
      setContent((c) => ({ ...c, projectsList: [...(c.projectsList || []), newProject] }));
      return null;
    } catch (err) {
      return err;
    }
  }

  async function updateProject(id, data) {
    try {
      await updateDoc(doc(db, 'projects', id), data);
      setContent((c) => ({
        ...c,
        projectsList: (c.projectsList || []).map((p) => (p.id === id ? { ...p, ...data } : p)),
      }));
      return null;
    } catch (err) {
      return err;
    }
  }

  async function deleteProject(id) {
    try {
      await deleteDoc(doc(db, 'projects', id));
      setContent((c) => ({
        ...c,
        projectsList: (c.projectsList || []).filter((p) => p.id !== id),
      }));
      return null;
    } catch (err) {
      return err;
    }
  }

  async function fetchProjects() {
    try {
      const snap = await getDocs(collection(db, 'projects'));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch {
      return [];
    }
  }

  return (
    <SiteContentContext.Provider
      value={{
        ...content,
        siteSettings: content.navbar,
        projectsPage: content.projects,
        projects: content.projectsList || [],
        loading,
        refresh: fetchAll,
        updateHome,
        updateAbout,
        updateContact,
        updateSiteSettings,
        updateProjectsPage,
        addProject,
        updateProject,
        deleteProject,
        fetchProjects,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
