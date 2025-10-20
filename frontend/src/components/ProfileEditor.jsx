import React, { useState } from 'react'
import axios from 'axios'
const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export default function ProfileEditor({ token, user, onUpdate }){
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', avatar: user?.avatar || '', skills: user?.skills || '', bio: user?.bio || '' });
  React.useEffect(()=> setForm({ name: user?.name || '', avatar: user?.avatar || '', skills: user?.skills || '', bio: user?.bio || '' }), [user]);
  const save = async ()=>{ await axios.post(API+'/users/me', form, { headers:{ Authorization: 'Bearer '+token }}); onUpdate({ ...user, ...form }); setEditing(false); }
  if(!user) return null;
  return (<div className="mb-4">
    <h3 className="font-bold">Perfil</h3>
    {!editing ? (<div>
      <div className="mt-2">{user.name}</div>
      <div className="text-sm">{user.bio}</div>
      <button className="mt-2 p-1 border" onClick={()=>setEditing(true)}>Editar</button>
    </div>) : (<div className="mt-2">
      <input className="w-full my-1 p-1 border" placeholder="Nome" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
      <input className="w-full my-1 p-1 border" placeholder="Skills (comma)" value={form.skills} onChange={e=>setForm({...form, skills: e.target.value})} />
      <input className="w-full my-1 p-1 border" placeholder="Avatar URL" value={form.avatar} onChange={e=>setForm({...form, avatar: e.target.value})} />
      <textarea className="w-full my-1 p-1 border" placeholder="Bio" value={form.bio} onChange={e=>setForm({...form, bio: e.target.value})} />
      <div className="flex gap-2"><button className="p-2 bg-blue-600 text-white" onClick={save}>Salvar</button><button className="p-2 border" onClick={()=>setEditing(false)}>Cancelar</button></div>
    </div>)}
  </div>)
}
