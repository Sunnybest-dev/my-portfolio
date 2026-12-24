import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../src/lib/firebase';

const inputCls = 'w-full p-3 bg-zinc-800 border border-zinc-700 rounded-xl focus:border-pink-500 outline-none text-sm';
const sectionCls = 'bg-zinc-900 rounded-xl p-5 space-y-3';

const EMPTY = { title: '', category: '', description: '', site_url: '', image_url: '', video_url: '' };

function ItemForm({ value, onChange, onSave, onCancel, onDelete, saveLabel }) {
  const set = (f, v) => onChange({ ...value, [f]: v });
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-gray-400 mb-1">Title</label>
          <input value={value.title} onChange={(e) => set('title', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className="block text-xs text-gray-400 mb-1">Category</label>
          <input value={value.category} onChange={(e) => set('category', e.target.value)} placeholder="e.g. Web, Design, Motion" className={inputCls} />
        </div>
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Description</label>
        <textarea value={value.description} onChange={(e) => set('description', e.target.value)} rows={2} className={inputCls} />
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Site URL (auto-fetches screenshot)</label>
        <input value={value.site_url} onChange={(e) => set('site_url', e.target.value)} placeholder="https://example.com" className={inputCls} />
        {value.site_url && !value.video_url && (
          <img
            src={`https://api.microlink.io/?url=${encodeURIComponent(value.site_url)}&screenshot=true&meta=false&embed=screenshot.url`}
            alt="site preview"
            onError={(e) => e.target.style.display = 'none'}
            onLoad={(e) => e.target.style.display = 'block'}
            className="mt-2 w-full h-32 object-cover object-top rounded-xl border border-zinc-700"
          />
        )}
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Image URL (fallback thumbnail)</label>
        <input value={value.image_url} onChange={(e) => set('image_url', e.target.value)} placeholder="https://..." className={inputCls} />
        {value.image_url && !value.video_url && !value.site_url && (
          <img
            src={value.image_url}
            alt="preview"
            onError={(e) => e.target.style.display = 'none'}
            onLoad={(e) => e.target.style.display = 'block'}
            className="mt-2 w-full h-32 object-cover rounded-xl border border-zinc-700"
          />
        )}
      </div>
      <div>
        <label className="block text-xs text-gray-400 mb-1">Video URL (mp4/webm — motion graphics)</label>
        <input value={value.video_url} onChange={(e) => set('video_url', e.target.value)} placeholder="https://..." className={inputCls} />
        {value.video_url && (
          <video src={value.video_url} muted autoPlay loop playsInline
            onError={(e) => e.target.style.display = 'none'}
            className="mt-2 w-full h-32 object-cover rounded-xl border border-zinc-700" />
        )}
      </div>
      <div className="flex gap-2 pt-1">
        <button type="button" onClick={onSave} className="px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-sm font-semibold">{saveLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} className="px-5 py-2 rounded-xl bg-zinc-700 text-sm">Cancel</button>}
        {onDelete && <button type="button" onClick={onDelete} className="px-5 py-2 rounded-xl bg-red-900 hover:bg-red-800 text-sm ml-auto">Delete</button>}
      </div>
    </div>
  );
}

export default function AdminEditGallery() {
  const [header, setHeader] = useState({ subtitle: '', title: '', description: '' });
  const [items, setItems] = useState([]);
  const [addForm, setAddForm] = useState(EMPTY);
  const [editingIdx, setEditingIdx] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDoc(doc(db, 'gallery_content', 'main')).then((snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setHeader({ subtitle: d.subtitle ?? '', title: d.title ?? '', description: d.description ?? '' });
        setItems(Array.isArray(d.gallery_items) ? d.gallery_items : []);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const save = async (newItems, newHeader = header) => {
    try {
      await setDoc(doc(db, 'gallery_content', 'main'), { ...newHeader, gallery_items: newItems });
      setMessage({ type: 'success', text: 'Saved.' });
    } catch (err) {
      setMessage({ type: 'error', text: err.message });
    }
  };

  const handleSaveHeader = async () => {
    await save(items, header);
  };

  const handleAdd = async () => {
    if (!addForm.title) return;
    const newItems = [...items, addForm];
    setItems(newItems);
    await save(newItems);
    setAddForm(EMPTY);
  };

  const handleUpdate = async () => {
    const newItems = items.map((it, i) => i === editingIdx ? editForm : it);
    setItems(newItems);
    await save(newItems);
    setEditingIdx(null);
  };

  const handleDelete = async () => {
    if (!confirm('Delete this item?')) return;
    const newItems = items.filter((_, i) => i !== editingIdx);
    setItems(newItems);
    await save(newItems);
    setEditingIdx(null);
  };

  const startEdit = (i) => {
    setEditingIdx(i);
    setEditForm({ ...EMPTY, ...items[i] });
  };

  if (loading) return <div className="text-zinc-500 text-sm">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Gallery</h1>
      {message.text && <p className={'mb-4 ' + (message.type === 'error' ? 'text-red-400' : 'text-green-400')}>{message.text}</p>}

      {/* Header */}
      <section className={`${sectionCls} max-w-xl mb-6`}>
        <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Section Header</p>
        {[['subtitle', 'Subtitle'], ['title', 'Title'], ['description', 'Description']].map(([f, l]) => (
          <div key={f}>
            <label className="block text-xs text-gray-400 mb-1">{l}</label>
            <input value={header[f]} onChange={(e) => setHeader(h => ({ ...h, [f]: e.target.value }))} className={inputCls} />
          </div>
        ))}
        <button type="button" onClick={handleSaveHeader} className="px-5 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-sm font-semibold">Save header</button>
      </section>

      {/* Add item */}
      <section className={`${sectionCls} max-w-xl mb-6`}>
        <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">Add item</p>
        <ItemForm value={addForm} onChange={setAddForm} onSave={handleAdd} saveLabel="Add item" />
      </section>

      {/* Existing items */}
      <section className="max-w-xl">
        <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider mb-3">Existing items ({items.length})</p>
        <ul className="space-y-3">
          {items.map((item, i) => (
            <li key={i} className="bg-zinc-800 rounded-xl p-4">
              {editingIdx === i ? (
                <ItemForm value={editForm} onChange={setEditForm} onSave={handleUpdate} onCancel={() => setEditingIdx(null)} onDelete={handleDelete} saveLabel="Save" />
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {item.video_url ? (
                      <video src={item.video_url} muted autoPlay loop playsInline className="w-14 h-14 object-cover rounded-lg flex-shrink-0" />
                    ) : (item.site_url || item.image_url) ? (
                      <img
                        src={item.site_url ? `https://api.microlink.io/?url=${encodeURIComponent(item.site_url)}&screenshot=true&meta=false&embed=screenshot.url` : item.image_url}
                        alt={item.title}
                        onError={(e) => e.target.style.display = 'none'}
                        className="w-14 h-14 object-cover rounded-lg flex-shrink-0"
                      />
                    ) : null}
                    <div className="min-w-0">
                      <p className="font-medium truncate">{item.title}</p>
                      <p className="text-xs text-gray-400 truncate">{item.category}</p>
                    </div>
                  </div>
                  <button type="button" onClick={() => startEdit(i)} className="text-pink-500 text-sm hover:underline flex-shrink-0">Edit</button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
