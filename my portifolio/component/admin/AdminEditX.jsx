import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../src/lib/firebase';

const DEFAULT = {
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
};

export default function AdminEditX() {
  const [data, setData] = useState(DEFAULT);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getDoc(doc(db, 'x_content', 'main')).then((snap) => {
      if (snap.exists()) setData({ ...DEFAULT, ...snap.data() });
    });
  }, []);

  function update(field, value) {
    setData((d) => ({ ...d, [field]: value }));
  }

  function updateService(i, field, value) {
    const services = [...(data.services || [])];
    services[i] = { ...services[i], [field]: value };
    update('services', services);
  }

  function updatePackage(i, field, value) {
    const packages = [...(data.packages || [])];
    if (field === 'features') {
      packages[i] = { ...packages[i], features: value.split('\n').filter(Boolean) };
    } else {
      packages[i] = { ...packages[i], [field]: value };
    }
    update('packages', packages);
  }

  function updatePost(i, field, value) {
    const posts = [...(data.featured_posts || [])];
    posts[i] = { ...posts[i], [field]: value };
    update('featured_posts', posts);
  }

  async function handleReset() {
    if (!confirm('Reset to default content? This will overwrite your current X settings.')) return;
    setData(DEFAULT);
    setSaving(true);
    try {
      await setDoc(doc(db, 'x_content', 'main'), DEFAULT);
      setMsg('Reset to defaults and saved!');
    } catch (err) {
      setMsg('Error: ' + err.message);
    }
    setSaving(false);
    setTimeout(() => setMsg(''), 3000);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await setDoc(doc(db, 'x_content', 'main'), data);
      setMsg('Saved successfully!');
    } catch (err) {
      setMsg('Error: ' + err.message);
    }
    setSaving(false);
    setTimeout(() => setMsg(''), 3000);
  }

  const inputCls = 'w-full p-3 bg-black rounded-xl border border-zinc-800 outline-none focus:border-yellow-500';

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-2">X / Twitter — Social Media Manager</h1>
      <p className="text-gray-400 text-sm mb-8">Showcase your social media management services and packages</p>

      <form onSubmit={handleSave} className="space-y-6">

        {/* Profile */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-yellow-500">Profile</h2>
          {[['username', 'Username', '@yourusername'], ['profile_url', 'Profile URL', 'https://x.com/yourusername'], ['followers_managed', 'Followers managed (display)', 'e.g. 10K+'], ['accounts_managed', 'Accounts managed (display)', 'e.g. 20+']].map(([field, label, placeholder]) => (
            <div key={field}>
              <label className="block text-sm text-gray-400 mb-2">{label}</label>
              <input value={data[field] || ''} onChange={(e) => update(field, e.target.value)} placeholder={placeholder} className={inputCls} />
            </div>
          ))}
          <div>
            <label className="block text-sm text-gray-400 mb-2">Bio</label>
            <textarea value={data.bio || ''} onChange={(e) => update('bio', e.target.value)} rows={2} className={inputCls} />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Tagline (bold headline)</label>
            <input value={data.tagline || ''} onChange={(e) => update('tagline', e.target.value)} placeholder="e.g. Grow. Engage. Monetise." className={inputCls} />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Intro paragraph</label>
            <textarea value={data.intro || ''} onChange={(e) => update('intro', e.target.value)} rows={3} className={inputCls} />
          </div>
        </div>

        {/* Services */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-yellow-500">Services</h2>
            <button type="button" onClick={() => update('services', [...(data.services || []), { emoji: '✨', title: '', description: '' }])} className="px-3 py-1.5 bg-green-600 rounded-lg text-sm">+ Add</button>
          </div>
          {(data.services || []).map((svc, i) => (
            <div key={i} className="p-4 bg-black rounded-xl border border-zinc-800 space-y-2">
              <div className="flex gap-2">
                <input value={svc.emoji || ''} onChange={(e) => updateService(i, 'emoji', e.target.value)} placeholder="📊" className="w-16 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none text-center" />
                <input value={svc.title || ''} onChange={(e) => updateService(i, 'title', e.target.value)} placeholder="Service title" className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <textarea value={svc.description || ''} onChange={(e) => updateService(i, 'description', e.target.value)} placeholder="Description" rows={2} className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button type="button" onClick={() => update('services', data.services.filter((_, j) => j !== i))} className="w-full py-1.5 bg-red-600 rounded-lg text-sm">Remove</button>
            </div>
          ))}
        </div>

        {/* Packages */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-yellow-500">Packages / Pricing</h2>
            <button type="button" onClick={() => update('packages', [...(data.packages || []), { name: '', price: '', features: [] }])} className="px-3 py-1.5 bg-green-600 rounded-lg text-sm">+ Add</button>
          </div>
          {(data.packages || []).map((pkg, i) => (
            <div key={i} className="p-4 bg-black rounded-xl border border-zinc-800 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input value={pkg.name || ''} onChange={(e) => updatePackage(i, 'name', e.target.value)} placeholder="Package name" className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
                <input value={pkg.price || ''} onChange={(e) => updatePackage(i, 'price', e.target.value)} placeholder="$300/mo" className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <textarea
                value={(pkg.features || []).join('\n')}
                onChange={(e) => updatePackage(i, 'features', e.target.value)}
                placeholder="One feature per line" rows={4}
                className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none text-sm" />
              <p className="text-xs text-gray-500">One feature per line</p>
              <button type="button" onClick={() => update('packages', data.packages.filter((_, j) => j !== i))} className="w-full py-1.5 bg-red-600 rounded-lg text-sm">Remove</button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-yellow-500">Call to Action</h2>
          <div>
            <label className="block text-sm text-gray-400 mb-2">CTA text</label>
            <input value={data.cta_text || ''} onChange={(e) => update('cta_text', e.target.value)} placeholder="Ready to grow your X account?" className={inputCls} />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Button label</label>
            <input value={data.cta_button || ''} onChange={(e) => update('cta_button', e.target.value)} placeholder="Book a Free Call" className={inputCls} />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Button link</label>
            <input value={data.cta_link || ''} onChange={(e) => update('cta_link', e.target.value)} placeholder="#contact" className={inputCls} />
          </div>
        </div>

        {/* Featured Posts */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-yellow-500">Featured Posts</h2>
            <button type="button" onClick={() => update('featured_posts', [...(data.featured_posts || []), { url: '', caption: '' }])} className="px-3 py-1.5 bg-green-600 rounded-lg text-sm">+ Add</button>
          </div>
          <p className="text-xs text-gray-500">Showcase example posts or results from accounts you manage</p>
          {(data.featured_posts || []).map((post, i) => (
            <div key={i} className="p-4 bg-black rounded-xl border border-zinc-800 space-y-2">
              <input placeholder="Tweet URL" value={post.url || ''} onChange={(e) => updatePost(i, 'url', e.target.value)} className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Caption (optional)" value={post.caption || ''} onChange={(e) => updatePost(i, 'caption', e.target.value)} className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button type="button" onClick={() => update('featured_posts', data.featured_posts.filter((_, j) => j !== i))} className="w-full py-1.5 bg-red-600 rounded-lg text-sm">Remove</button>
            </div>
          ))}
        </div>

        {msg && <p className={msg.startsWith('Error') ? 'text-red-400' : 'text-green-400'}>{msg}</p>}
        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="px-10 py-4 rounded-full bg-yellow-600 hover:bg-yellow-700 font-semibold disabled:opacity-50">
            {saving ? 'Saving...' : 'Save X Settings'}
          </button>
          <button type="button" onClick={handleReset} disabled={saving} className="px-6 py-4 rounded-full bg-zinc-700 hover:bg-zinc-600 font-semibold text-sm disabled:opacity-50">
            Reset to Default
          </button>
        </div>
      </form>
    </div>
  );
}
