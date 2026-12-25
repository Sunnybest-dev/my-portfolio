import { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc, collection, addDoc, updateDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';

const SiteContentContext = createContext();

// All strings empty, all arrays empty — nothing hardcoded ever shows
const EMPTY = {
  home: {
    hero_title: '', hero_subtitle: '',
    cta_primary_text: '', cta_primary_href: '#',
    cta_secondary_text: '', cta_secondary_href: '#',
    profile_image_url: '/profile.jpg', profile_image_hover_url: '',
    profile_alt: '', about_text: '',
    tech_stack: [], stats: [],
  },
  about: {
    subtitle: '', title: '',
    experience_value: '', experience_label: '',
    experience_items: [], main_heading: '', main_description: '',
    service_cards: [], skills_heading: '', skills_sections: [],
    connect_heading: '', social_platforms: [], github_username: '',
    work_history: [],
  },
  projects: {
    subtitle: '', title: '', description: '', projects: [],
    cta_heading: '', cta_description: '', cta_button_text: '', cta_button_href: '#',
  },
  contact: {
    subtitle: '', title: '', intro_text: '',
    form_heading: '', submit_button_text: 'Send Message',
    follow_heading: '', contact_cards: [], social_links: [],
    availability_title: '', availability_text: '',
  },
  navbar: { logo_text: '', nav_links: [] },
  seoSettings: {
    site_name: '', domain_url: '', default_title: '', default_description: '',
    default_keywords: '', author_name: '', og_image_url: '',
    twitter_handle: '', google_analytics_id: '', google_site_verification: '', theme_color: '#000000',
  },
  testimonials: { items: [] },
};

async function fetchDoc(col, fallback) {
  try {
    const snap = await getDoc(doc(db, col, 'main'));
    // Merge: Firebase data wins over empty fallback
    return snap.exists() ? { ...fallback, ...snap.data() } : fallback;
  } catch {
    return fallback;
  }
}

async function saveDoc(col, data) {
  try {
    await setDoc(doc(db, col, 'main'), data);
    return null;
  } catch (err) { return err; }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(null); // null = not yet loaded
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 60000);
    return () => clearInterval(interval);
  }, []);

  async function fetchAll() {
    const [home, about, projects, contact, navbar, seoSettings, testimonials, projectsSnap] = await Promise.all([
      fetchDoc('home_content', EMPTY.home),
      fetchDoc('about_content', EMPTY.about),
      fetchDoc('projects_content', EMPTY.projects),
      fetchDoc('contact_content', EMPTY.contact),
      fetchDoc('navbar_content', EMPTY.navbar),
      fetchDoc('seo_settings', EMPTY.seoSettings),
      fetchDoc('testimonials_content', EMPTY.testimonials),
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
      setContent((c) => ({ ...c, projectsList: [...(c.projectsList || []), { id: ref.id, ...data }] }));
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

  // While loading → provide loading:true and EMPTY data so all sections return null
  const value = loading || !content
    ? { ...EMPTY, projects: [], projectsList: [], loading: true, refresh: fetchAll }
    : {
        ...content,
        siteSettings: content.navbar,
        projectsPage: content.projects,
        projects: content.projectsList || [],
        loading: false,
        refresh: fetchAll,
        updateHome, updateAbout, updateContact, updateSiteSettings,
        updateProjectsPage, addProject, updateProject, deleteProject, fetchProjects,
      };

  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  return useContext(SiteContentContext);
}
