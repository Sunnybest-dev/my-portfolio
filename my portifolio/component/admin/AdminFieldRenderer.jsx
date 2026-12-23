export default function AdminFieldRenderer({ contentKey: key, value, updateField, updateArrayItem, addArrayItem, removeArrayItem }) {
  if (Array.isArray(value)) {
    if (key === 'tech_stack' || key === 'experience_items' || key === 'social_platforms') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4 capitalize">{key.replace(/_/g, ' ')}</label>
          {value.map((item, i) => (
            <div key={i} className="flex gap-2 mb-2">
              <input value={item} onChange={(e) => updateArrayItem(key, i, e.target.value)} className="flex-1 p-3 bg-black rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="px-4 bg-red-600 rounded-xl">×</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, '')} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add</button>
        </div>
      );
    }
    if (key === 'stats') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Stats</label>
          {value.map((stat, i) => (
            <div key={i} className="flex gap-2 mb-3 p-3 bg-black rounded-xl">
              <input placeholder="Value (e.g. 50+)" value={stat.value || ''} onChange={(e) => updateArrayItem(key, i, { ...stat, value: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Label" value={stat.label || ''} onChange={(e) => updateArrayItem(key, i, { ...stat, label: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="px-4 bg-red-600 rounded-xl">×</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { value: '', label: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Stat</button>
        </div>
      );
    }
    if (key === 'nav_links') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Navigation Links</label>
          {value.map((link, i) => (
            <div key={i} className="flex gap-2 mb-3 p-3 bg-black rounded-xl">
              <input placeholder="Label" value={link.label || ''} onChange={(e) => updateArrayItem(key, i, { ...link, label: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Path" value={link.path || ''} onChange={(e) => updateArrayItem(key, i, { ...link, path: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="px-4 bg-red-600 rounded-xl">×</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { label: '', path: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Link</button>
        </div>
      );
    }
    if (key === 'social_links') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Social Links</label>
          {value.map((link, i) => (
            <div key={i} className="flex gap-2 mb-3 p-3 bg-black rounded-xl">
              <input placeholder="Label" value={link.label || ''} onChange={(e) => updateArrayItem(key, i, { ...link, label: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="URL" value={link.url || ''} onChange={(e) => updateArrayItem(key, i, { ...link, url: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="px-4 bg-red-600 rounded-xl">×</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { label: '', url: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Link</button>
        </div>
      );
    }
    if (key === 'contact_cards') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Contact Cards</label>
          {value.map((card, i) => (
            <div key={i} className="mb-3 p-3 bg-black rounded-xl">
              <div className="flex gap-2 mb-2">
                <input placeholder="Emoji" value={card.emoji || ''} onChange={(e) => updateArrayItem(key, i, { ...card, emoji: e.target.value })} className="w-20 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
                <input placeholder="Title" value={card.title || ''} onChange={(e) => updateArrayItem(key, i, { ...card, title: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <div className="flex gap-2">
                <input placeholder="Value" value={card.value || ''} onChange={(e) => updateArrayItem(key, i, { ...card, value: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
                <button onClick={() => removeArrayItem(key, i)} className="px-4 bg-red-600 rounded-xl">×</button>
              </div>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { emoji: '', title: '', value: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Card</button>
        </div>
      );
    }
    if (key === 'service_cards') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Service Cards</label>
          {value.map((card, i) => (
            <div key={i} className="mb-3 p-3 bg-black rounded-xl">
              <div className="flex gap-2 mb-2">
                <input placeholder="Emoji" value={card.emoji || ''} onChange={(e) => updateArrayItem(key, i, { ...card, emoji: e.target.value })} className="w-20 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
                <input placeholder="Title" value={card.title || ''} onChange={(e) => updateArrayItem(key, i, { ...card, title: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <div className="flex gap-2">
                <textarea placeholder="Description" value={card.description || ''} onChange={(e) => updateArrayItem(key, i, { ...card, description: e.target.value })} className="flex-1 p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" rows={2} />
                <button onClick={() => removeArrayItem(key, i)} className="px-4 bg-red-600 rounded-xl">×</button>
              </div>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { emoji: '', title: '', description: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Card</button>
        </div>
      );
    }
    if (key === 'skills_sections') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Skills Sections</label>
          {value.map((section, i) => (
            <div key={i} className="mb-4 p-4 bg-black rounded-xl border border-zinc-800">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input placeholder="Title" value={section.title || ''} onChange={(e) => updateArrayItem(key, i, { ...section, title: e.target.value })} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
                <input placeholder="Color (e.g. text-pink-500)" value={section.color || ''} onChange={(e) => updateArrayItem(key, i, { ...section, color: e.target.value })} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <input placeholder="Skills (comma-separated)" value={Array.isArray(section.skills) ? section.skills.join(', ') : ''} onChange={(e) => updateArrayItem(key, i, { ...section, skills: e.target.value.split(',').map(s => s.trim()) })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { title: '', color: 'text-pink-500', skills: [] })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Section</button>
        </div>
      );
    }
    if (key === 'projects') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Projects</label>
          {value.map((project, i) => (
            <div key={i} className="mb-4 p-4 bg-black rounded-xl border border-zinc-800">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input placeholder="Color (e.g. from-blue-500 to-purple-600)" value={project.color || ''} onChange={(e) => updateArrayItem(key, i, { ...project, color: e.target.value })} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <input placeholder="Title" value={project.title || ''} onChange={(e) => updateArrayItem(key, i, { ...project, title: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <textarea placeholder="Description" value={project.description || ''} onChange={(e) => updateArrayItem(key, i, { ...project, description: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" rows={2} />
              <input placeholder="Tech (comma-separated)" value={Array.isArray(project.tech) ? project.tech.join(', ') : ''} onChange={(e) => updateArrayItem(key, i, { ...project, tech: e.target.value.split(',').map(t => t.trim()) })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Project URL" value={project.project_url || ''} onChange={(e) => updateArrayItem(key, i, { ...project, project_url: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Image URL (optional, overrides screenshot)" value={project.image_url || ''} onChange={(e) => updateArrayItem(key, i, { ...project, image_url: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove Project</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { title: '', description: '', tech: [], color: 'from-blue-500 to-purple-600', project_url: '#' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Project</button>
        </div>
      );
    }
    if (key === 'work_history') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Work History</label>
          {value.map((job, i) => (
            <div key={i} className="mb-4 p-4 bg-black rounded-xl border border-zinc-800">
              <input placeholder="Company" value={job.company || ''} onChange={(e) => updateArrayItem(key, i, { ...job, company: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Position" value={job.position || ''} onChange={(e) => updateArrayItem(key, i, { ...job, position: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Duration (e.g. 2022 - Present)" value={job.duration || ''} onChange={(e) => updateArrayItem(key, i, { ...job, duration: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <textarea placeholder="Description" value={job.description || ''} onChange={(e) => updateArrayItem(key, i, { ...job, description: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" rows={2} />
              <input placeholder="Achievements (comma-separated)" value={Array.isArray(job.achievements) ? job.achievements.join(', ') : ''} onChange={(e) => updateArrayItem(key, i, { ...job, achievements: e.target.value.split(',').map(a => a.trim()) })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove Job</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { company: '', position: '', duration: '', description: '', achievements: [] })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Job</button>
        </div>
      );
    }
    if (key === 'education') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Education</label>
          {value.map((edu, i) => (
            <div key={i} className="mb-4 p-4 bg-black rounded-xl border border-zinc-800">
              <input placeholder="Institution" value={edu.institution || ''} onChange={(e) => updateArrayItem(key, i, { ...edu, institution: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Degree" value={edu.degree || ''} onChange={(e) => updateArrayItem(key, i, { ...edu, degree: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input placeholder="Year" value={edu.year || ''} onChange={(e) => updateArrayItem(key, i, { ...edu, year: e.target.value })} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
                <input placeholder="GPA (optional)" value={edu.gpa || ''} onChange={(e) => updateArrayItem(key, i, { ...edu, gpa: e.target.value })} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <button onClick={() => removeArrayItem(key, i)} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { institution: '', degree: '', year: '', gpa: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Education</button>
        </div>
      );
    }
    if (key === 'gallery_items') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Gallery Items</label>
          <p className="text-xs text-gray-500 mb-4">Add images with titles and categories. Click a category to filter on the gallery page.</p>
          {value.map((gitem, i) => (
            <div key={i} className="mb-4 p-4 bg-black rounded-xl border border-zinc-800">
              {gitem.image_url && <img src={gitem.image_url} alt={gitem.title} className="w-full h-32 object-cover rounded-xl mb-3" />}
              <input placeholder="Image URL" value={gitem.image_url || ''} onChange={(e) => updateArrayItem(key, i, { ...gitem, image_url: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Title" value={gitem.title || ''} onChange={(e) => updateArrayItem(key, i, { ...gitem, title: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Category (e.g. Web, Mobile, Design)" value={gitem.category || ''} onChange={(e) => updateArrayItem(key, i, { ...gitem, category: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <textarea placeholder="Description (optional)" value={gitem.description || ''} onChange={(e) => updateArrayItem(key, i, { ...gitem, description: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" rows={2} />
              <button onClick={() => removeArrayItem(key, i)} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { image_url: '', title: '', category: '', description: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Image</button>
        </div>
      );
    }
    if (key === 'apps_list') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Apps</label>
          {value.map((app, i) => (
            <div key={i} className="mb-4 p-4 bg-black rounded-xl border border-zinc-800">
              <input placeholder="App Name" value={app.name || ''} onChange={(e) => updateArrayItem(key, i, { ...app, name: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <textarea placeholder="Description" value={app.description || ''} onChange={(e) => updateArrayItem(key, i, { ...app, description: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" rows={2} />
              <input placeholder="Platform (e.g. iOS, Android, Web)" value={app.platform || ''} onChange={(e) => updateArrayItem(key, i, { ...app, platform: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="App Store / Play Store URL" value={app.store_url || ''} onChange={(e) => updateArrayItem(key, i, { ...app, store_url: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="App Icon URL" value={app.icon_url || ''} onChange={(e) => updateArrayItem(key, i, { ...app, icon_url: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Tech (comma-separated)" value={Array.isArray(app.tech) ? app.tech.join(', ') : ''} onChange={(e) => updateArrayItem(key, i, { ...app, tech: e.target.value.split(',').map(t => t.trim()) })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <button onClick={() => removeArrayItem(key, i)} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove App</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { name: '', description: '', platform: '', store_url: '', icon_url: '', tech: [] })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add App</button>
        </div>
      );
    }
    if (key === 'certifications') {
      return (
        <div className="bg-zinc-900 rounded-xl p-6">
          <label className="block text-sm text-gray-400 mb-4">Certifications</label>
          {value.map((cert, i) => (
            <div key={i} className="mb-4 p-4 bg-black rounded-xl border border-zinc-800">
              <input placeholder="Name" value={cert.name || ''} onChange={(e) => updateArrayItem(key, i, { ...cert, name: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <input placeholder="Issuer" value={cert.issuer || ''} onChange={(e) => updateArrayItem(key, i, { ...cert, issuer: e.target.value })} className="w-full p-3 mb-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input placeholder="Year" value={cert.year || ''} onChange={(e) => updateArrayItem(key, i, { ...cert, year: e.target.value })} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
                <input placeholder="Credential URL" value={cert.credential_url || ''} onChange={(e) => updateArrayItem(key, i, { ...cert, credential_url: e.target.value })} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
              </div>
              <button onClick={() => removeArrayItem(key, i)} className="w-full py-2 bg-red-600 rounded-xl text-sm">Remove</button>
            </div>
          ))}
          <button onClick={() => addArrayItem(key, { name: '', issuer: '', year: '', credential_url: '' })} className="mt-2 px-4 py-2 bg-green-600 rounded-xl text-sm">+ Add Certification</button>
        </div>
      );
    }
    return (
      <div key={key}>
        <label className="block text-sm text-gray-400 mb-2 capitalize">{key.replace(/_/g, ' ')}</label>
        <textarea value={JSON.stringify(value, null, 2)} onChange={(e) => { try { updateField(key, JSON.parse(e.target.value)); } catch {} }} className="w-full p-4 bg-zinc-900 rounded-xl border border-zinc-800 outline-none font-mono text-sm" rows={6} />
      </div>
    );
  }

  if (key.includes('image') || key.includes('photo')) {
    return (
      <div className="bg-zinc-900 rounded-xl p-6">
        <label className="block text-sm text-gray-400 mb-2 capitalize">{key.replace(/_/g, ' ')}</label>
        {value && <img src={value} alt="Preview" className="w-32 h-32 object-cover rounded-xl border-2 border-yellow-600 mb-4" />}
        <input type="text" value={value || ''} onChange={(e) => updateField(key, e.target.value)} placeholder="Paste image URL (Imgur, Cloudinary, etc.)" className="w-full p-4 bg-black rounded-xl border border-zinc-800 outline-none" />
      </div>
    );
  }

  return (
    <div>
      <label className="block text-sm text-gray-400 mb-2 capitalize">{key.replace(/_/g, ' ')}</label>
      <input type="text" value={value || ''} onChange={(e) => updateField(key, e.target.value)} className="w-full p-4 bg-zinc-900 rounded-xl border border-zinc-800 outline-none" />
    </div>
  );
}
