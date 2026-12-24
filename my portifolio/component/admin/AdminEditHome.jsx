import { useState } from 'react';
import { useSiteContent } from '../../src/context/SiteContentContext';

const inputCls = 'w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl focus:border-pink-500 outline-none text-sm';
const sectionCls = 'bg-zinc-900 rounded-xl p-5 space-y-3';

export default function AdminEditHome() {
  const { home, updateHome } = useSiteContent();
  const [form, setForm] = useState({
    hero_title: home.hero_title ?? '',
    hero_subtitle: home.hero_subtitle ?? '',
    cta_primary_text: home.cta_primary_text ?? '',
    cta_primary_href: home.cta_primary_href ?? '',
    cta_secondary_text: home.cta_secondary_text ?? '',
    cta_secondary_href: home.cta_secondary_href ?? '',
    profile_image_url: home.profile_image_url ?? '',
    profile_image_hover_url: home.profile_image_hover_url ?? '',
    profile_alt: home.profile_alt ?? '',
    profile_badge_texts: Array.isArray(home.profile_badge_texts) ? home.profile_badge_texts : (home.profile_badge_text ? [home.profile_badge_text] : ['Full Stack Dev']),
    about_text: home.about_text ?? '',
    footer_credit: home.footer_credit ?? '',
    tech_stack: Array.isArray(home.tech_stack) ? home.tech_stack : [],
    stats: Array.isArray(home.stats) ? home.stats : [],
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function updateTech(i, value) {
    const arr = [...form.tech_stack];
    arr[i] = value;
    set('tech_stack', arr);
  }

  function updateStat(i, field, value) {
    const arr = [...form.stats];
    arr[i] = { ...arr[i], [field]: value };
    set('stats', arr);
  }

  const handleSave = async (e) => {
    e.preventDefault();
    const err = await updateHome({
      hero_title: form.hero_title,
      hero_subtitle: form.hero_subtitle,
      cta_primary_text: form.cta_primary_text,
      cta_primary_href: form.cta_primary_href,
      cta_secondary_text: form.cta_secondary_text,
      cta_secondary_href: form.cta_secondary_href,
      profile_image_url: form.profile_image_url,
      profile_image_hover_url: form.profile_image_hover_url,
      profile_alt: form.profile_alt,
      profile_badge_texts: form.profile_badge_texts.filter(Boolean),
      about_text: form.about_text,
      tech_stack: form.tech_stack.filter(Boolean),
      stats: form.stats,
      footer_credit: form.footer_credit,
    });
    setMessage(err ? { type: 'error', text: err.message } : { type: 'success', text: 'Saved.' });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Home Page</h1>
      <form onSubmit={handleSave} className="space-y-5 max-w-xl">

        {/* Hero */}
        <div className={sectionCls}>
          <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Hero</p>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Title</label>
            <input value={form.hero_title} onChange={(e) => set('hero_title', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Subtitle</label>
            <input value={form.hero_subtitle} onChange={(e) => set('hero_subtitle', e.target.value)} className={inputCls} />
          </div>
        </div>

        {/* Buttons */}
        <div className={sectionCls}>
          <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">CTA Buttons</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Primary text</label>
              <input value={form.cta_primary_text} onChange={(e) => set('cta_primary_text', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Primary link</label>
              <input value={form.cta_primary_href} onChange={(e) => set('cta_primary_href', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Secondary text</label>
              <input value={form.cta_secondary_text} onChange={(e) => set('cta_secondary_text', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Secondary link</label>
              <input value={form.cta_secondary_href} onChange={(e) => set('cta_secondary_href', e.target.value)} className={inputCls} />
            </div>
          </div>
        </div>

        {/* Profile */}
        <div className={sectionCls}>
          <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Profile</p>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Image URL</label>
            <input value={form.profile_image_url} onChange={(e) => set('profile_image_url', e.target.value)} className={inputCls} />
            {form.profile_image_url && (
              <img src={form.profile_image_url} alt="preview" onError={(e) => e.target.style.display='none'} onLoad={(e) => e.target.style.display='block'} className="mt-2 w-24 h-24 object-cover rounded-xl border border-zinc-700" />
            )}
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Hover image URL</label>
            <input value={form.profile_image_hover_url} onChange={(e) => set('profile_image_hover_url', e.target.value)} className={inputCls} />
            {form.profile_image_hover_url && (
              <img src={form.profile_image_hover_url} alt="hover preview" onError={(e) => e.target.style.display='none'} onLoad={(e) => e.target.style.display='block'} className="mt-2 w-24 h-24 object-cover rounded-xl border border-zinc-700" />
            )}
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Alt text</label>
            <input value={form.profile_alt} onChange={(e) => set('profile_alt', e.target.value)} className={inputCls} />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs text-gray-400">Badge texts (cycle one at a time)</label>
              <button type="button" onClick={() => set('profile_badge_texts', [...form.profile_badge_texts, ''])} className="px-3 py-1 bg-green-600 rounded-lg text-xs">+ Add</button>
            </div>
            {form.profile_badge_texts.map((t, i) => (
              <div key={i} className="flex gap-2 mb-2">
                <input value={t} onChange={(e) => { const a = [...form.profile_badge_texts]; a[i] = e.target.value; set('profile_badge_texts', a); }} placeholder="e.g. Full Stack Dev" className={inputCls} />
                <button type="button" onClick={() => set('profile_badge_texts', form.profile_badge_texts.filter((_, j) => j !== i))} className="px-3 bg-red-600 rounded-xl text-sm">×</button>
              </div>
            ))}
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">About text</label>
            <textarea value={form.about_text} onChange={(e) => set('about_text', e.target.value)} rows={3} className={inputCls} />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Footer credit (e.g. Designed & Built by You)</label>
            <input value={form.footer_credit} onChange={(e) => set('footer_credit', e.target.value)} placeholder="Leave empty to hide" className={inputCls} />
          </div>
        </div>

        {/* Tech stack */}
        <div className={sectionCls}>
          <div className="flex justify-between items-center">
            <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Tech Stack Ticker</p>
            <button type="button" onClick={() => set('tech_stack', [...form.tech_stack, ''])} className="px-3 py-1.5 bg-green-600 rounded-lg text-xs">+ Add</button>
          </div>
          {form.tech_stack.map((tech, i) => (
            <div key={i} className="flex gap-2">
              <input value={tech} onChange={(e) => updateTech(i, e.target.value)} placeholder="e.g. React" className={inputCls} />
              <button type="button" onClick={() => set('tech_stack', form.tech_stack.filter((_, j) => j !== i))} className="px-3 bg-red-600 rounded-xl text-sm">×</button>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className={sectionCls}>
          <div className="flex justify-between items-center">
            <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Stats</p>
            <button type="button" onClick={() => set('stats', [...form.stats, { value: '', label: '' }])} className="px-3 py-1.5 bg-green-600 rounded-lg text-xs">+ Add</button>
          </div>
          {form.stats.map((stat, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input value={stat.value || ''} onChange={(e) => updateStat(i, 'value', e.target.value)} placeholder="Value (e.g. 50+)" className={inputCls} />
              <input value={stat.label || ''} onChange={(e) => updateStat(i, 'label', e.target.value)} placeholder="Label (e.g. Projects)" className={inputCls} />
              <button type="button" onClick={() => set('stats', form.stats.filter((_, j) => j !== i))} className="px-3 bg-red-600 rounded-xl text-sm flex-shrink-0">×</button>
            </div>
          ))}
        </div>

        {message.text && <p className={message.type === 'error' ? 'text-red-400' : 'text-green-400'}>{message.text}</p>}
        <button type="submit" className="px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 font-semibold">Save</button>
      </form>
    </div>
  );
}
