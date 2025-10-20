import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Login from './components/Login'
import Register from './components/Register'
import SwipeView from './components/SwipeView'
import ProfileEditor from './components/ProfileEditor'
import ChatList from './components/ChatList'

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export default function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  useEffect(()=>{ if(token){ axios.get(API+'/users/me',{ headers:{ Authorization: 'Bearer '+token }}).then(r=>setUser(r.data.user)).catch(()=>{setToken(null); localStorage.removeItem('token')}) } }, [token]);

  if(!token) return (<div className="min-h-screen flex items-center justify-center"> <div className="w-full max-w-md"> <Login onLogin={(t)=>{setToken(t); localStorage.setItem('token', t)}}/> <hr className="my-4"/> <Register onRegister={(t)=>{setToken(t); localStorage.setItem('token', t)}}/> </div></div>)

  return (
    <div className="min-h-screen">
      <header className="p-4 bg-white shadow flex justify-between items-center">
        <h1 className="text-xl font-bold">TINTIN</h1>
        <div>
          <button className="mr-2" onClick={async ()=>{ setToken(null); localStorage.removeItem('token'); }}>Logout</button>
        </div>
      </header>
      <main className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <SwipeView token={token} currentUser={user} />
          </div>
          <aside className="p-4 bg-white rounded shadow">
            <ProfileEditor token={token} user={user} onUpdate={(u)=>setUser(u)} />
            <ChatList token={token} user={user} />
          </aside>
        </div>
      </main>
    </div>
  )
}
