import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useChat } from '../context/ChatContext.jsx'
export default function Profile(){
  const { state, dispatch } = useChat()
  const nav = useNavigate()
  const [name, setName] = useState(state.me.name || '')
  const [about, setAbout] = useState(state.me.about || '')
  const [avatar, setAvatar] = useState(state.me.avatar || '')
  function onSubmit(e){
    e.preventDefault()
    dispatch({ type:'UPDATE_ME', name, about, avatar })
    nav('/chats')
  }
  return (<main style={{display:'grid',placeItems:'start center',padding:'24px 16px'}}>
    <section style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:16,padding:20,width:'min(680px, 100%)',display:'grid',gap:16}}>
      <h2 style={{margin:0}}>Mi perfil</h2>
      <div style={{display:'flex',alignItems:'center',gap:16}}>
        <img src={avatar} alt="Mi avatar" style={{width:96,height:96,borderRadius:999,objectFit:'cover',border:'2px solid var(--border)'}}/>
        <div style={{color:'var(--text-dim)'}}>Este avatar aparece en tus chats</div>
      </div>
      <form onSubmit={onSubmit} style={{display:'grid',gap:12}}>
        <label style={{display:'grid',gap:6}}><span>Nombre</span><input value={name} onChange={e=>setName(e.target.value)} style={{height:40,border:'1px solid var(--border)',borderRadius:10,background:'transparent',color:'var(--text)',padding:'0 10px'}}/></label>
        <label style={{display:'grid',gap:6}}><span>Info</span><input value={about} onChange={e=>setAbout(e.target.value)} style={{height:40,border:'1px solid var(--border)',borderRadius:10,background:'transparent',color:'var(--text)',padding:'0 10px'}}/></label>
        <label style={{display:'grid',gap:6}}><span>URL del avatar</span><input value={avatar} onChange={e=>setAvatar(e.target.value)} placeholder="https://..." style={{height:40,border:'1px solid var(--border)',borderRadius:10,background:'transparent',color:'var(--text)',padding:'0 10px'}}/></label>
        <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:8}}>
          <button type="button" onClick={()=>nav(-1)} style={{height:36,background:'transparent',border:'1px solid var(--border)',borderRadius:8,color:'var(--text)'}}>Cancelar</button>
          <button type="submit" style={{height:36,background:'var(--accent)',border:'none',borderRadius:8,color:'#07341a',padding:'0 14px',fontWeight:700}}>Guardar</button>
        </div>
      </form>
    </section>
  </main>)
}