import React, { useEffect, useState } from 'react'
import axios from 'axios'
const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function SwipeView({ token }){
  const [list, setList] = useState([]);
  useEffect(()=>{ if(token) axios.get(API+'/users/discover', { headers:{ Authorization: 'Bearer '+token }}).then(r=>setList(r.data.list)).catch(()=>{}) }, [token]);
  const swipe = async (toId, liked) => { await axios.post(API+'/swipe', { toId, liked }, { headers:{ Authorization: 'Bearer '+token }}); setList(list.filter(l=>l.id!==toId)); }
  if(!list.length) return <div className="bg-white p-4 rounded shadow">Sem usuários para mostrar</div>
  const person = list[0];
  return (<div className="bg-white p-4 rounded shadow">
    <h3 className="font-bold">Descobrir</h3>
    <div className="mt-4">
      <div className="p-4 border rounded">
        <div className="text-lg font-bold">{person.name}</div>
        <div className="text-sm">{person.bio}</div>
        <div className="mt-2">Skills: {person.skills}</div>
      </div>
      <div className="flex gap-2 mt-3">
        <button className="flex-1 p-2 border" onClick={()=>swipe(person.id,false)}>Passar</button>
        <button className="flex-1 p-2 bg-blue-600 text-white" onClick={()=>swipe(person.id,true)}>Curtir</button>
      </div>
    </div>
  </div>)
}
