import { useState } from 'react';
import { useSiteContent } from '../../src/context/SiteContentContext';

const EMPTY_ITEM = { year: '', role: '', company: '', description: '', type: 'work' };

export default function AdminEditAbout() {
  const { about, updateAbout } = useSiteContent();
  const [form, setForm] = useState({
    subtitle: about.subtitle ?? '',
    title: about.title ?? '',
    experience_value: about.experience_value ?? '',
    experience_label: about.experience_label ?? '',
    experience_items: JSON.stringify(about.experience_items ?? [], null, 2),
    main_heading: about.main_heading ?? '',
    main_description: about.main_description ?? '',
    service_cards: JSON.stringify(about.service_cards ?? [], null, 2),
    skills_heading: about.skills_heading ?? '',
    skills_sections: JSON.stringify(about.skills_sections ?? [], null, 2),
    work_history: Array.isArray(about.work_history) ? about.work_history : [],
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  function updateTimeline(i, field, value) {
    const updated = [...form.work_history];
    updated[i] = { ...updated[i], [field]: value };
    setForm((f) => ({ ...f, work_history: updated }));
  }

  function addTimelineItem() {
    setForm((f) => ({ ...f, work_history: [...f.work_history, { ...EMPTY_ITEM }] }));
  }

  function removeTimelineItem(i) {
    setForm((f) => ({ ...f, work_history: f.work_history.filter((_, j) => j !== i) }));
  }

  const handleSave = async (e) => {
    e.preventDefault();
    let experience_items, service_cards, skills_sections;
    try {
      experience_items = JSON.parse(form.experience_items);
      service_cards = JSON.parse(form.service_cards);
      skills_sections = JSON.parse(form.skills_sections);
      if (!Array.isArray(experience_items) || !Array.isArray(service_cards) || !Array.isArray(skills_sections)) throw new Error('Must be arrays');
    } catch (err) {
      setMessage({ type: 'error', text: err.message || 'Invalid JSON' });
      return;
    }
    const err = await updateAbout({
      subtitle: form.subtitle,
      title: form.title,
      experience_value: form.experience_value,
      experience_label: form.experience_label,
      experience_items,
      main_heading: form.main_heading,
      main_description: form.main_description,
      service_cards,
      skills_heading: form.skills_heading,
      skills_sections,
      work_history: form.work_history,
    });
    setMessage(err ? { type: 'error', text: err.message } : { type: 'success', text: 'Saved.' });
  };

  const inputCls = 'w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl focus:border-pink-500 outline-none';

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">About Page</h1>
      <form onSubmit={handleSave} className="space-y-4 max-w-xl">

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Subtitle</label>
            <input value={form.subtitle} onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))} className={inputCls} />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Title</label>
            <input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputCls} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Experience value</label>
            <input value={form.experience_value} onChange={(e) => setForm((f) => ({ ...f, experience_value: e.target.value }))} placeholder="3+" className={inputCls} />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Experience label</label>
            <input value={form.experience_label} onChange={(e) => setForm((f) => ({ ...f, experience_label: e.target.value }))} placeholder="Years Experience" className={inputCls} />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Experience items (JSON array of strings)</label>
          <textarea value={form.experience_items} onChange={(e) => setForm((f) => ({ ...f, experience_items: e.target.value }))} rows={4} className={`${inputCls} font-mono text-sm`} />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Main heading</label>
          <input value={form.main_heading} onChange={(e) => setForm((f) => ({ ...f, main_heading: e.target.value }))} className={inputCls} />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Main description</label>
          <textarea value={form.main_description} onChange={(e) => setForm((f) => ({ ...f, main_description: e.target.value }))} rows={3} className={inputCls} />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Service cards (JSON)</label>
          <textarea value={form.service_cards} onChange={(e) => setForm((f) => ({ ...f, service_cards: e.target.value }))} rows={6} className={`${inputCls} font-mono text-sm`} />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Skills heading</label>
          <input value={form.skills_heading} onChange={(e) => setForm((f) => ({ ...f, skills_heading: e.target.value }))} className={inputCls} />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">Skills sections (JSON)</label>
          <textarea value={form.skills_sections} onChange={(e) => setForm((f) => ({ ...f, skills_sections: e.target.value }))} rows={8} className={`${inputCls} font-mono text-sm`} />
        </div>

        {/* Timeline */}
        <div className="bg-zinc-900 rounded-xl p-5 space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-sm font-semibold text-pink-400">Timeline / Work History</label>
            <button type="button" onClick={addTimelineItem} className="px-3 py-1.5 bg-green-600 rounded-lg text-sm">+ Add</button>
          </div>
          {form.work_history.length === 0 && (
            <p className="text-xs text-gray-500">No items yet. Click + Add to create your first timeline entry.</p>
          )}
          {form.work_history.map((item, i) => (
            <div key={i} className="p-4 bg-black rounded-xl border border-zinc-800 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <input value={item.year || ''} onChange={(e) => updateTimeline(i, 'year', e.target.value)} placeholder="Year (e.g. 2024)" className="p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
                <select value={item.type || 'work'} onChange={(e) => updateTimeline(i, 'type', e.target.value)} className="p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm">
                  <option value="work">Work</option>
                  <option value="education">Education</option>
                </select>
              </div>
              <input value={item.role || ''} onChange={(e) => updateTimeline(i, 'role', e.target.value)} placeholder="Role / Degree title" className="w-full p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
              <input value={item.company || ''} onChange={(e) => updateTimeline(i, 'company', e.target.value)} placeholder="Company / Institution" className="w-full p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
              <textarea value={item.description || ''} onChange={(e) => updateTimeline(i, 'description', e.target.value)} placeholder="Description" rows={2} className="w-full p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
              <button type="button" onClick={() => removeTimelineItem(i)} className="w-full py-1.5 bg-red-600 rounded-lg text-sm">Remove</button>
            </div>
          ))}
        </div>

        {message.text && <p className={message.type === 'error' ? 'text-red-400' : 'text-green-400'}>{message.text}</p>}
        <button type="submit" className="px-6 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 font-semibold">Save</button>
      </form>
    </div>
  );
}
