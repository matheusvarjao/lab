import React, { useState } from 'react'
import axios from 'axios'
const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
export default function Register({ onRegister }){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState(''); const [err,setErr]=useState('');
  const submit = async (e)=>{ e.preventDefault(); try{ const r=await axios.post(API+'/auth/register',{ email,password,name }); onRegister(r.data.token);}catch(e){ setErr('Erro ao registrar') }}
  return (<form onSubmit={submit} className="bg-white p-4 rounded shadow mt-4">
    <h2 className="text-lg font-bold">Registrar</h2>
    {err && <div className="text-red-600">{err}</div>}
    <input className="w-full my-2 p-2 border" placeholder="Nome" value={name} onChange={e=>setName(e.target.value)} />
    <input className="w-full my-2 p-2 border" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
    <input type="password" className="w-full my-2 p-2 border" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} />
    <button className="w-full p-2 bg-green-600 text-white">Criar conta</button>
  </form>)
}
