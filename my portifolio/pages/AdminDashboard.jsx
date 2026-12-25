import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { signOut, onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../src/lib/firebase';
import AdminEditSEO from '../component/admin/AdminEditSEO';
import AdminFieldRenderer from '../component/admin/AdminFieldRenderer';
import AdminEditX from '../component/admin/AdminEditX';
import AdminEditProjects from '../component/admin/AdminEditProjects';
import AdminEditAbout from '../component/admin/AdminEditAbout';
import AdminEditHome from '../component/admin/AdminEditHome';
import AdminEditGallery from '../component/admin/AdminEditGallery';

const DEFAULTS = {
  home: {
    hero_title: 'YOUR NAME',
    hero_subtitle: 'Full Stack Developer | UI/UX Designer | Creative Thinker',
    cta_primary_text: 'View My Work', cta_primary_href: '/projects',
    cta_secondary_text: 'Get In Touch', cta_secondary_href: '/contact',
    profile_image_url: '/profile.jpg', profile_image_hover_url: '/profile2.jpg',
    profile_alt: 'Profile Photo',
    about_text: "I'm a passionate Full Stack Developer specializing in creating beautiful, functional, and user-centered digital experiences.",
    tech_stack: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB'],
    stats: [{ value: '50+', label: 'Projects Completed' }, { value: '5+', label: 'Years Experience' }, { value: '30+', label: 'Happy Clients' }],
  },
  about: {
    subtitle: 'Get To Know Me', title: 'About Me',
    experience_value: '5+', experience_label: 'Years Of Experience',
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
    github_username: 'yourusername',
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
    intro_text: 'Have a project in mind? Drop me a message.',
    form_heading: 'Send a Message', submit_button_text: 'Send Message',
    follow_heading: 'Follow Me',
    contact_cards: [
      { emoji: '📧', title: 'Email', value: 'your@email.com' },
      { emoji: '📍', title: 'Location', value: 'Your City, Country' },
    ],
    social_links: [{ label: 'GitHub', url: '#' }, { label: 'LinkedIn', url: '#' }],
  },
  navbar: {
    logo_text: 'YN',
    nav_links: [
      { label: 'Home', path: '/' }, { label: 'About', path: '/about' },
      { label: 'Projects', path: '/projects' }, { label: 'Contact', path: '/contact' },
    ],
  },
  resume: {
    full_name: 'Your Name', title: 'Full Stack Developer',
    email: 'your@email.com', phone: '+1 234 567 8900',
    location: 'Your City, Country', website: 'https://yoursite.com',
    summary: 'Passionate developer with experience building modern web applications.',
    work_history: [], education: [], certifications: [],
  },
  apps: {
    subtitle: 'My Apps', title: 'Mobile & Desktop Apps',
    description: 'Apps I have built and published',
    apps_list: [],
  },
  gallery: {
    subtitle: 'My Work', title: 'Gallery',
    description: 'A visual showcase of projects and work done',
    gallery_items: [],
  },
  testimonials: {
    items: [],
  },
  site_settings: {
    show_testimonials: false,
    show_x: false,
  },
  x: {
    username: '@yourusername',
    profile_url: 'https://x.com/yourusername',
    bio: 'Social media manager helping brands and creators grow and monetise their X presence.',
    followers_managed: '10K+',
    accounts_managed: '20+',
    tagline: 'Grow. Engage. Monetise.',
    intro: 'I help individuals and brands build a powerful presence on X — from content strategy and community management to unlocking monetisation.',
    services: [
      { emoji: '📈', title: 'Account Growth', description: 'Strategic content planning and posting to grow your followers organically.' },
      { emoji: '💬', title: 'Community Management', description: 'Engaging with your audience, handling DMs, and building a loyal community.' },
      { emoji: '💰', title: 'Monetisation Consulting', description: 'Helping you qualify for and maximise X monetisation — ads revenue, subscriptions, and more.' },
      { emoji: '✍️', title: 'Content Creation', description: 'Writing high-performing tweets, threads, and hooks tailored to your niche.' },
    ],
    packages: [
      { name: 'Starter', price: '$150/mo', features: ['3 posts/week', 'Basic engagement', 'Monthly report'] },
      { name: 'Growth', price: '$300/mo', features: ['Daily posting', 'Community management', 'Monetisation setup', 'Bi-weekly report'] },
      { name: 'Premium', price: '$500/mo', features: ['Full account management', 'Content strategy', 'Monetisation optimisation', 'Weekly calls', 'Priority support'] },
    ],
    cta_text: 'Ready to grow your X account?',
    cta_button: 'Book a Free Call',
    cta_link: '#contact',
    featured_posts: [],
  },
};

const TABLES = {
  home: 'home_content', about: 'about_content', projects: 'projects_content',
  contact: 'contact_content', navbar: 'navbar_content', resume: 'resume_content',
  apps: 'apps_content', x: 'x_content', gallery: 'gallery_content',
  testimonials: 'testimonials_content', site_settings: 'site_settings',
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const [content, setContent] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user) navigate('/admin/login');
    });
    fetchContent();
    return () => unsub();
  }, [activeTab]);

  async function fetchContent() {
    setLoading(true);
    if (activeTab === 'seo') { setLoading(false); return; }
    const snap = await getDoc(doc(db, TABLES[activeTab], 'main'));
    setContent(snap.exists() ? snap.data() : DEFAULTS[activeTab] || {});
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    try {
      await setDoc(doc(db, TABLES[activeTab], 'main'), content);
      localStorage.setItem('content_updated', Date.now().toString());
      alert('Saved successfully!');
    } catch (err) {
      alert('Error saving: ' + err.message);
    }
    setSaving(false);
  }

  function handleLoadDefaults() {
    if (!confirm('Load default content? This will overwrite unsaved edits.')) return;
    setContent(DEFAULTS[activeTab] || {});
  }

  function updateField(field, value) {
    setContent((c) => ({ ...c, [field]: value }));
  }

  function addArrayItem(field, defaultItem) {
    setContent((c) => ({ ...c, [field]: [...(Array.isArray(c[field]) ? c[field] : []), defaultItem] }));
  }

  function removeArrayItem(field, index) {
    setContent((c) => ({ ...c, [field]: (Array.isArray(c[field]) ? c[field] : []).filter((_, i) => i !== index) }));
  }

  function updateArrayItem(field, index, value) {
    setContent((c) => {
      const arr = Array.isArray(c[field]) ? [...c[field]] : [];
      arr[index] = value;
      return { ...c, [field]: arr };
    });
  }

  const fieldProps = { updateField, updateArrayItem, addArrayItem, removeArrayItem };
  const visibleKeys = Object.keys(content).filter((k) => !['id', 'updated_at'].includes(k));

  if (loading) return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="bg-zinc-900 border-b border-zinc-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-xl sm:text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex flex-wrap gap-2 sm:gap-4">
          <button onClick={() => navigate('/admin/messages')} className="px-4 sm:px-6 py-2 bg-zinc-800 rounded-full hover:bg-zinc-700 text-sm sm:text-base">Messages</button>
          <button onClick={() => navigate('/admin/analytics')} className="px-4 sm:px-6 py-2 bg-zinc-800 rounded-full hover:bg-zinc-700 text-sm sm:text-base">Analytics</button>
          <button onClick={() => signOut(auth).then(() => navigate('/admin/login'))} className="px-4 sm:px-6 py-2 bg-red-600 rounded-full hover:bg-red-700 text-sm sm:text-base">Logout</button>
        </div>
      </nav>

      <div className="flex flex-col lg:flex-row">
        <aside className="w-full lg:w-64 bg-zinc-900 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-zinc-800">
          <div className="flex lg:flex-col gap-2 overflow-x-hidden lg:overflow-x-visible flex-wrap lg:flex-nowrap">
            {['home', 'about', 'projects', 'apps', 'gallery', 'testimonials', 'contact', 'navbar', 'resume', 'site_settings', 'x', 'seo'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap lg:w-full text-left px-4 py-3 rounded-xl capitalize ${activeTab === tab ? 'bg-violet-600' : 'hover:bg-zinc-800'}`}
              >
                {tab === 'seo' ? 'SEO & Domain' : tab === 'x' ? 'X / Twitter' : tab === 'site_settings' ? 'Site Settings' : tab === 'testimonials' ? 'Testimonials' : tab}
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'seo' ? (
            <AdminEditSEO />
          ) : activeTab === 'x' ? (
            <AdminEditX />
          ) : activeTab === 'projects' ? (
            <AdminEditProjects />
          ) : activeTab === 'about' ? (
            <AdminEditAbout />
          ) : activeTab === 'gallery' ? (
            <AdminEditGallery />
          ) : activeTab === 'home' ? (
            <AdminEditHome />
          ) : (
            <div className="max-w-4xl">
              <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 capitalize">{activeTab} Content</h2>

              {visibleKeys.length === 0 ? (
                <div className="bg-zinc-900 rounded-xl p-8 text-center">
                  <p className="text-gray-400 mb-4">No content saved yet for this section.</p>
                  <button onClick={handleLoadDefaults} className="px-8 py-3 rounded-full bg-violet-600 hover:bg-violet-700 font-semibold">
                    Load Default Content to Start Editing
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {visibleKeys.map((key) => (
                    <AdminFieldRenderer key={key} contentKey={key} value={content[key]} {...fieldProps} />
                  ))}

                  <div className="flex flex-wrap gap-4 mt-8">
                    <button onClick={handleSave} disabled={saving} className="px-10 py-4 rounded-full bg-violet-600 hover:bg-violet-700 transition font-semibold disabled:opacity-50">
                      {saving ? 'Saving...' : 'Save Changes'}
                    </button>
                    <button onClick={handleLoadDefaults} className="px-10 py-4 rounded-full bg-zinc-700 hover:bg-zinc-600 transition font-semibold">
                      Reset to Defaults
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
