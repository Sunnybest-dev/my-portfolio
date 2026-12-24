import { useState } from 'react';
import { useSiteContent } from '../../src/context/SiteContentContext';

const inputCls = 'w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl focus:border-pink-500 outline-none text-sm';

const EMPTY_PROJECT = { title: '', description: '', tech: [], color: 'from-pink-600 to-purple-600', project_url: '#', image_url: '', video_url: '' };

function ProjectForm({ value, onChange, onSubmit, submitLabel, onCancel, onDelete }) {
  function setField(field, val) { onChange({ ...value, [field]: val }); }
  function updateTech(i, v) { const a = [...value.tech]; a[i] = v; setField('tech', a); }

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div>
        <label className="block text-xs text-gray-400 mb-1">Title</label>
        <input value={value.title} onChange={(e) => setField('title', e.target.value)} className={inputCls} required />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Description</label>
        <textarea value={value.description} onChange={(e) => setField('description', e.target.value)} rows={2} className={inputCls} required />
      </div>

      {/* Tech tags */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-xs text-gray-400">Tech stack</label>
          <button type="button" onClick={() => setField('tech', [...value.tech, ''])} className="px-3 py-1 bg-green-600 rounded-lg text-xs">+ Add</button>
        </div>
        {value.tech.map((t, i) => (
          <div key={i} className="flex gap-2 mb-1.5">
            <input value={t} onChange={(e) => updateTech(i, e.target.value)} placeholder="e.g. React" className={inputCls} />
            <button type="button" onClick={() => setField('tech', value.tech.filter((_, j) => j !== i))} className="px-3 bg-red-600 rounded-xl text-sm">×</button>
          </div>
        ))}
      </div>

      {/* Image */}
      <div>
        <label className="block text-xs text-gray-400 mb-1">Image URL (thumbnail)</label>
        <input value={value.image_url} onChange={(e) => setField('image_url', e.target.value)} placeholder="https://..." className={inputCls} />
        {value.image_url && (
          <img src={value.image_url} alt="preview" onError={(e) => e.target.style.display = 'none'} onLoad={(e) => e.target.style.display = 'block'} className="mt-2 w-full h-32 object-cover rounded-xl border border-zinc-700" />
        )}
      </div>

      {/* Video */}
      <div>
        <label className="block text-xs text-gray-400 mb-1">Video URL (mp4 / webm — for motion graphics)</label>
        <input value={value.video_url} onChange={(e) => setField('video_url', e.target.value)} placeholder="https://..." className={inputCls} />
        {value.video_url && (
          <video src={value.video_url} muted autoPlay loop playsInline onError={(e) => e.target.style.display = 'none'} className="mt-2 w-full h-32 object-cover rounded-xl border border-zinc-700" />
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-gray-400 mb-1">Gradient color</label>
          <input value={value.color} onChange={(e) => setField('color', e.target.value)} placeholder="from-pink-600 to-purple-600" className={inputCls} />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-1">Project URL</label>
          <input value={value.project_url} onChange={(e) => setField('project_url', e.target.value)} className={inputCls} />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button type="submit" className="px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-sm font-semibold">{submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} className="px-5 py-2 rounded-xl bg-zinc-700 text-sm">Cancel</button>}
        {onDelete && <button type="button" onClick={onDelete} className="px-5 py-2 rounded-xl bg-red-900 hover:bg-red-800 text-sm ml-auto">Delete</button>}
      </div>
    </form>
  );
}

export default function AdminEditProjects() {
  const { projectsPage, projects, updateProjectsPage, addProject, updateProject, deleteProject } = useSiteContent();
  const [pageForm, setPageForm] = useState({
    subtitle: projectsPage.subtitle ?? '',
    title: projectsPage.title ?? '',
    intro_text: projectsPage.intro_text ?? '',
    cta_heading: projectsPage.cta_heading ?? '',
    cta_text: projectsPage.cta_text ?? '',
    cta_button_text: projectsPage.cta_button_text ?? '',
    cta_button_href: projectsPage.cta_button_href ?? '',
  });
  const [editingId, setEditingId] = useState(null);
  const [addForm, setAddForm] = useState(EMPTY_PROJECT);
  const [editForm, setEditForm] = useState(EMPTY_PROJECT);
  const [message, setMessage] = useState({ type: '', text: '' });

  const msg = (err, ok) => setMessage(err ? { type: 'error', text: err.message } : { type: 'success', text: ok });

  const handleSavePage = async (e) => {
    e.preventDefault();
    msg(await updateProjectsPage(pageForm), 'Page content saved.');
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const err = await addProject({ ...addForm, tech: addForm.tech.filter(Boolean) });
    msg(err, 'Project added.');
    if (!err) setAddForm(EMPTY_PROJECT);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const err = await updateProject(editingId, { ...editForm, tech: editForm.tech.filter(Boolean) });
    msg(err, 'Project updated.');
    if (!err) setEditingId(null);
  };

  const handleDelete = async () => {
    if (!confirm('Delete this project?')) return;
    msg(await deleteProject(editingId), 'Project deleted.');
    setEditingId(null);
  };

  const startEdit = (p) => {
    setEditingId(p.id);
    setEditForm({ title: p.title ?? '', description: p.description ?? '', tech: Array.isArray(p.tech) ? p.tech : [], color: p.color ?? 'from-pink-600 to-purple-600', project_url: p.project_url ?? '#', image_url: p.image_url ?? '', video_url: p.video_url ?? '' });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Projects</h1>
      {message.text && <p className={'mb-4 ' + (message.type === 'error' ? 'text-red-400' : 'text-green-400')}>{message.text}</p>}

      {/* Page content */}
      <section className="mb-10 max-w-xl">
        <h2 className="text-lg font-semibold mb-4">Page content</h2>
        <form onSubmit={handleSavePage} className="space-y-3">
          {[['subtitle', 'Subtitle'], ['title', 'Title'], ['intro_text', 'Intro text'], ['cta_heading', 'CTA heading'], ['cta_text', 'CTA text'], ['cta_button_text', 'CTA button text'], ['cta_button_href', 'CTA button href']].map(([field, label]) => (
            <div key={field}>
              <label className="block text-xs text-gray-400 mb-1">{label}</label>
              <input value={pageForm[field]} onChange={(e) => setPageForm(f => ({ ...f, [field]: e.target.value }))} className={inputCls} />
            </div>
          ))}
          <button type="submit" className="px-6 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 font-semibold text-sm">Save page</button>
        </form>
      </section>

      {/* Add project */}
      <section className="mb-10 max-w-xl">
        <h2 className="text-lg font-semibold mb-4">Add project</h2>
        <ProjectForm value={addForm} onChange={setAddForm} onSubmit={handleAdd} submitLabel="Add project" />
      </section>

      {/* Existing projects */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Existing projects</h2>
        <ul className="space-y-4 max-w-xl">
          {(projects || []).map((p) => (
            <li key={p.id} className="bg-zinc-800 rounded-xl p-4">
              {editingId === p.id ? (
                <ProjectForm value={editForm} onChange={setEditForm} onSubmit={handleUpdate} submitLabel="Save" onCancel={() => setEditingId(null)} onDelete={handleDelete} />
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {(p.video_url || p.image_url) && (
                      p.video_url
                        ? <video src={p.video_url} muted autoPlay loop playsInline className="w-14 h-14 object-cover rounded-lg flex-shrink-0" />
                        : <img src={p.image_url} alt={p.title} className="w-14 h-14 object-cover rounded-lg flex-shrink-0" />
                    )}
                    <div className="min-w-0">
                      <p className="font-medium truncate">{p.title}</p>
                      <p className="text-xs text-gray-400 truncate">{p.description}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => startEdit(p)} className="text-pink-500 text-sm hover:underline flex-shrink-0">Edit</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
