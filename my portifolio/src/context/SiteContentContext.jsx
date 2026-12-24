import { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc, collection, addDoc, updateDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

const SiteContentContext = createContext();

export const defaultContent = {
  home: {
    hero_title: '', hero_subtitle: '',
    cta_primary_text: '', cta_primary_href: '',
    cta_secondary_text: '', cta_secondary_href: '',
    profile_image_url: '/profile.jpg', profile_image_hover_url: '',
    profile_alt: '',
    about_text: '',
    tech_stack: [],
    stats: [],
  },
  about: {
    subtitle: 'Get To Know Me', title: 'About Me',
    experience_value: '', experience_label: '',
    experience_items: [],
    main_heading: '', main_description: '',
    service_cards: [],
    skills_heading: '',
    skills_sections: [],
    connect_heading: "Let's Connect",
    social_platforms: [],
    github_username: '',
  },
  projects: {
    subtitle: 'My Work', title: 'Featured Projects',
    description: 'A collection of projects that showcase my skills',
    projects: [],
    cta_heading: 'Have a Project in Mind?',
    cta_description: "Let's collaborate and bring your ideas to life.",
    cta_button_text: 'Start a Project', cta_button_href: '/contact',
  },
  contact: {
    subtitle: 'Get In Touch', title: "Let's Work Together",
    intro_text: '',
    form_heading: 'Send a Message', submit_button_text: 'Send Message',
    follow_heading: 'Follow Me',
    contact_cards: [],
    social_links: [],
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
    return snap.exists() ? { ...fallback, ...snap.data() } : fallback;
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
  // null = still loading from Firebase; never show defaults until Firebase responds
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 60000);
    return () => clearInterval(interval);
  }, []);

  async function fetchAll() {
    const [home, about, projects, contact, navbar, seoSettings, testimonials, projectsSnap] = await Promise.all([
      fetchDoc('home_content', defaultContent.home),
      fetchDoc('about_content', defaultContent.about),
      fetchDoc('projects_content', defaultContent.projects),
      fetchDoc('contact_content', defaultContent.contact),
      fetchDoc('navbar_content', defaultContent.navbar),
      fetchDoc('seo_settings', defaultContent.seoSettings),
      fetchDoc('testimonials_content', { items: [] }),
      getDocs(collection(db, 'projects')).catch(() => ({ docs: [] })),
    ]);
    const projectsList = projectsSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setContent({ home, about, projects, contact, navbar, seoSettings, testimonials, projectsList });
    setLoading(false);
  }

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
  async function updateProjectsPage(data) {
    const merged = { ...(content?.projects || {}), ...data };
    const err = await saveDoc('projects_content', merged);
    if (!err) setContent((c) => ({ ...c, projects: merged }));
    return err;
  }
  async function addProject(data) {
    try {
      const ref = await addDoc(collection(db, 'projects'), data);
      const newProject = { id: ref.id, ...data };
      setContent((c) => ({ ...c, projectsList: [...(c.projectsList || []), newProject] }));
      return null;
    } catch (err) { return err; }
  }
  async function updateProject(id, data) {
    try {
      await updateDoc(doc(db, 'projects', id), data);
      setContent((c) => ({
        ...c,
        projectsList: (c.projectsList || []).map((p) => (p.id === id ? { ...p, ...data } : p)),
      }));
      return null;
    } catch (err) { return err; }
  }
  async function deleteProject(id) {
    try {
      await deleteDoc(doc(db, 'projects', id));
      setContent((c) => ({ ...c, projectsList: (c.projectsList || []).filter((p) => p.id !== id) }));
      return null;
    } catch (err) { return err; }
  }
  async function fetchProjects() {
    try {
      const snap = await getDocs(collection(db, 'projects'));
      return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    } catch { return []; }
  }

  // While loading, render nothing (Preloader handles the screen)
  if (loading || !content) {
    return (
      <SiteContentContext.Provider value={{ ...defaultContent, projects: [], projectsList: [], loading: true, refresh: fetchAll }}>
        {children}
      </SiteContentContext.Provider>
    );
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
        updateHome, updateAbout, updateContact, updateSiteSettings,
        updateProjectsPage, addProject, updateProject, deleteProject, fetchProjects,
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
