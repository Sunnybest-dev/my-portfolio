import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../src/lib/firebase';

const DEFAULT = {
  username: '@yourusername',
  profile_url: 'https://x.com/yourusername',
  bio: 'Developer & creator sharing insights on tech and building in public.',
  followers: '0',
  monetization_enabled: false,
  subscriptions_price: '$5/month',
  subscriptions_perks: ['Exclusive content', 'Early access', 'Direct DMs'],
  pinned_tweet_url: '',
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

  function updatePerk(i, value) {
    const perks = [...(data.subscriptions_perks || [])];
    perks[i] = value;
    update('subscriptions_perks', perks);
  }

  function updatePost(i, field, value) {
    const posts = [...(data.featured_posts || [])];
    posts[i] = { ...posts[i], [field]: value };
    update('featured_posts', posts);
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

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-2">X / Twitter</h1>
      <p className="text-gray-400 text-sm mb-8">Manage your X profile display and monetization settings</p>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-yellow-500">Profile</h2>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Username</label>
            <input value={data.username} onChange={(e) => update('username', e.target.value)} placeholder="@yourusername" className="w-full p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Profile URL</label>
            <input value={data.profile_url} onChange={(e) => update('profile_url', e.target.value)} placeholder="https://x.com/yourusername" className="w-full p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Bio</label>
            <textarea value={data.bio} onChange={(e) => update('bio', e.target.value)} rows={3} className="w-full p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Followers count (display only)</label>
            <input value={data.followers} onChange={(e) => update('followers', e.target.value)} placeholder="e.g. 2.4K" className="w-full p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Pinned tweet URL</label>
            <input value={data.pinned_tweet_url} onChange={(e) => update('pinned_tweet_url', e.target.value)} placeholder="https://x.com/user/status/..." className="w-full p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
          </div>
        </div>

        {/* Monetization */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-yellow-500">Monetization</h2>
          <label className="flex items-center gap-3 cursor-pointer">
            <input type="checkbox" checked={!!data.monetization_enabled} onChange={(e) => update('monetization_enabled', e.target.checked)} className="w-5 h-5 accent-yellow-500" />
            <span className="text-sm">Show monetization / subscriptions section on portfolio</span>
          </label>
          {data.monetization_enabled && (
            <>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Subscription price</label>
                <input value={data.subscriptions_price} onChange={(e) => update('subscriptions_price', e.target.value)} placeholder="$5/month" className="w-full p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">Subscriber perks</label>
                {(data.subscriptions_perks || []).map((perk, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input value={perk} onChange={(e) => updatePerk(i, e.target.value)} className="flex-1 p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
                    <button type="button" onClick={() => update('subscriptions_perks', data.subscriptions_perks.filter((_, j) => j !== i))} className="px-4 bg-red-600 rounded-xl">×</button>
                  </div>
                ))}
                <button type="button" onClick={() => update('subscriptions_perks', [...(data.subscriptions_perks || []), ''])} className="mt-1 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Perk</button>
              </div>
            </>
          )}
        </div>

        {/* Featured Posts */}
        <div className="bg-zinc-900 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-yellow-500">Featured Posts</h2>
          <p className="text-xs text-gray-500">Add tweet URLs to showcase on your portfolio</p>
          {(data.featured_posts || []).map((post, i) => (
            <div key={i} className="p-4 bg-black rounded-xl border border-zinc-800 space-y-2">
              <input placeholder="Tweet URL" value={post.url || ''} onChange={(e) => updatePost(i, 'url', e.target.value)} className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Caption (optional)" value={post.caption || ''} onChange={(e) => updatePost(i, 'caption', e.target.value)} className="w-full p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button type="button" onClick={() => update('featured_posts', data.featured_posts.filter((_, j) => j !== i))} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove</button>
            </div>
          ))}
          <button type="button" onClick={() => update('featured_posts', [...(data.featured_posts || []), { url: '', caption: '' }])} className="px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Post</button>
        </div>

        {msg && <p className={msg.startsWith('Error') ? 'text-red-400' : 'text-green-400'}>{msg}</p>}
        <button type="submit" disabled={saving} className="px-10 py-4 rounded-full bg-yellow-600 hover:bg-yellow-700 font-semibold disabled:opacity-50">
          {saving ? 'Saving...' : 'Save X Settings'}
        </button>
      </form>
    </div>
  );
}
