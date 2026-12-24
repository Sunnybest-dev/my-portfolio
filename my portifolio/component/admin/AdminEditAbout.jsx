import { useState } from 'react';
import { useSiteContent } from '../../src/context/SiteContentContext';

const inputCls = 'w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl focus:border-pink-500 outline-none text-sm';
const sectionCls = 'bg-zinc-900 rounded-xl p-5 space-y-3';

export default function AdminEditAbout() {
  const { about, updateAbout } = useSiteContent();

  const [form, setForm] = useState({
    subtitle: about.subtitle ?? '',
    title: about.title ?? '',
    experience_value: about.experience_value ?? '',
    experience_label: about.experience_label ?? '',
    experience_items: Array.isArray(about.experience_items) ? about.experience_items : [],
    main_heading: about.main_heading ?? '',
    main_description: about.main_description ?? '',
    service_cards: Array.isArray(about.service_cards) ? about.service_cards : [],
    skills_heading: about.skills_heading ?? '',
    skills_sections: Array.isArray(about.skills_sections) ? about.skills_sections : [],
    work_history: Array.isArray(about.work_history) ? about.work_history : [],
  });
  const [message, setMessage] = useState({ type: '', text: '' });

  function set(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  // Experience items
  function updateExpItem(i, value) {
    const arr = [...form.experience_items];
    arr[i] = value;
    set('experience_items', arr);
  }

  // Service cards
  function updateCard(i, field, value) {
    const arr = [...form.service_cards];
    arr[i] = { ...arr[i], [field]: value };
    set('service_cards', arr);
  }

  // Skills sections
  function updateSkillSection(i, field, value) {
    const arr = [...form.skills_sections];
    arr[i] = { ...arr[i], [field]: value };
    set('skills_sections', arr);
  }
  function updateSkillItem(si, ki, value) {
    const arr = [...form.skills_sections];
    const skills = [...(arr[si].skills || [])];
    skills[ki] = value;
    arr[si] = { ...arr[si], skills };
    set('skills_sections', arr);
  }
  function addSkillItem(si) {
    const arr = [...form.skills_sections];
    arr[si] = { ...arr[si], skills: [...(arr[si].skills || []), ''] };
    set('skills_sections', arr);
  }
  function removeSkillItem(si, ki) {
    const arr = [...form.skills_sections];
    arr[si] = { ...arr[si], skills: arr[si].skills.filter((_, j) => j !== ki) };
    set('skills_sections', arr);
  }

  // Timeline
  function updateTimeline(i, field, value) {
    const arr = [...form.work_history];
    arr[i] = { ...arr[i], [field]: value };
    set('work_history', arr);
  }

  const handleSave = async (e) => {
    e.preventDefault();
    const err = await updateAbout({
      subtitle: form.subtitle,
      title: form.title,
      experience_value: form.experience_value,
      experience_label: form.experience_label,
      experience_items: form.experience_items.filter(Boolean),
      main_heading: form.main_heading,
      main_description: form.main_description,
      service_cards: form.service_cards,
      skills_heading: form.skills_heading,
      skills_sections: form.skills_sections,
      work_history: form.work_history,
    });
    setMessage(err ? { type: 'error', text: err.message } : { type: 'success', text: 'Saved.' });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">About Page</h1>
      <form onSubmit={handleSave} className="space-y-5 max-w-xl">

        {/* Header */}
        <div className={sectionCls}>
          <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Section Header</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Subtitle</label>
              <input value={form.subtitle} onChange={(e) => set('subtitle', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Title</label>
              <input value={form.title} onChange={(e) => set('title', e.target.value)} className={inputCls} />
            </div>
          </div>
        </div>

        {/* Experience card */}
        <div className={sectionCls}>
          <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Experience Card</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-400 mb-1">Value (e.g. 3+)</label>
              <input value={form.experience_value} onChange={(e) => set('experience_value', e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Label</label>
              <input value={form.experience_label} onChange={(e) => set('experience_label', e.target.value)} className={inputCls} />
            </div>
          </div>
          <label className="block text-xs text-gray-400 mb-1">Bullet points</label>
          {form.experience_items.map((item, i) => (
            <div key={i} className="flex gap-2">
              <input value={item} onChange={(e) => updateExpItem(i, e.target.value)} placeholder={`Bullet ${i + 1}`} className={inputCls} />
              <button type="button" onClick={() => set('experience_items', form.experience_items.filter((_, j) => j !== i))} className="px-3 bg-red-600 rounded-xl text-sm">×</button>
            </div>
          ))}
          <button type="button" onClick={() => set('experience_items', [...form.experience_items, ''])} className="px-3 py-1.5 bg-zinc-700 rounded-lg text-xs">+ Add bullet</button>
        </div>

        {/* Main text */}
        <div className={sectionCls}>
          <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Main Text</p>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Heading</label>
            <input value={form.main_heading} onChange={(e) => set('main_heading', e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Description</label>
            <textarea value={form.main_description} onChange={(e) => set('main_description', e.target.value)} rows={3} className={inputCls} />
          </div>
        </div>

        {/* Service cards */}
        <div className={sectionCls}>
          <div className="flex justify-between items-center">
            <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Service Cards</p>
            <button type="button" onClick={() => set('service_cards', [...form.service_cards, { emoji: '✨', title: '', description: '' }])} className="px-3 py-1.5 bg-green-600 rounded-lg text-xs">+ Add</button>
          </div>
          {form.service_cards.map((card, i) => (
            <div key={i} className="p-3 bg-black rounded-xl border border-zinc-800 space-y-2">
              <div className="flex gap-2">
                <input value={card.emoji || ''} onChange={(e) => updateCard(i, 'emoji', e.target.value)} placeholder="Emoji" className="w-16 p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-center text-sm" />
                <input value={card.title || ''} onChange={(e) => updateCard(i, 'title', e.target.value)} placeholder="Title" className="flex-1 p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
              </div>
              <input value={card.description || ''} onChange={(e) => updateCard(i, 'description', e.target.value)} placeholder="Description" className="w-full p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
              <button type="button" onClick={() => set('service_cards', form.service_cards.filter((_, j) => j !== i))} className="w-full py-1 bg-red-600 rounded-lg text-xs">Remove</button>
            </div>
          ))}
        </div>

        {/* Skills */}
        <div className={sectionCls}>
          <div className="flex justify-between items-center">
            <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Skills</p>
            <button type="button" onClick={() => set('skills_sections', [...form.skills_sections, { title: '', skills: [] }])} className="px-3 py-1.5 bg-green-600 rounded-lg text-xs">+ Add section</button>
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">Section heading</label>
            <input value={form.skills_heading} onChange={(e) => set('skills_heading', e.target.value)} className={inputCls} />
          </div>
          {form.skills_sections.map((section, si) => (
            <div key={si} className="p-3 bg-black rounded-xl border border-zinc-800 space-y-2">
              <div className="flex gap-2">
                <input value={section.title || ''} onChange={(e) => updateSkillSection(si, 'title', e.target.value)} placeholder="Section title (e.g. Frontend)" className="flex-1 p-2.5 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
                <button type="button" onClick={() => set('skills_sections', form.skills_sections.filter((_, j) => j !== si))} className="px-3 bg-red-600 rounded-lg text-sm">×</button>
              </div>
              {(section.skills || []).map((skill, ki) => (
                <div key={ki} className="flex gap-2">
                  <input value={skill} onChange={(e) => updateSkillItem(si, ki, e.target.value)} placeholder="Skill" className="flex-1 p-2 bg-zinc-900 rounded-lg border border-zinc-700 outline-none text-sm" />
                  <button type="button" onClick={() => removeSkillItem(si, ki)} className="px-3 bg-red-600 rounded-lg text-sm">×</button>
                </div>
              ))}
              <button type="button" onClick={() => addSkillItem(si)} className="px-3 py-1 bg-zinc-700 rounded-lg text-xs">+ Add skill</button>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className={sectionCls}>
          <div className="flex justify-between items-center">
            <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Timeline / Work History</p>
            <button type="button" onClick={() => set('work_history', [...form.work_history, { year: '', role: '', company: '', description: '', type: 'work' }])} className="px-3 py-1.5 bg-green-600 rounded-lg text-xs">+ Add</button>
          </div>
          {form.work_history.length === 0 && <p className="text-xs text-gray-500">No entries yet.</p>}
          {form.work_history.map((item, i) => (
            <div key={i} className="p-3 bg-black rounded-xl border border-zinc-800 space-y-2">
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
              <button type="button" onClick={() => set('work_history', form.work_history.filter((_, j) => j !== i))} className="w-full py-1 bg-red-600 rounded-lg text-xs">Remove</button>
            </div>
          ))}
        </div>

        {message.text && <p className={message.type === 'error' ? 'text-red-400' : 'text-green-400'}>{message.text}</p>}
        <button type="submit" className="px-6 py-3 rounded-xl bg-pink-600 hover:bg-pink-700 font-semibold">Save</button>
      </form>
    </div>
  );
}
