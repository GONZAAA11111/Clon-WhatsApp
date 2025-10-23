import { useEffect, useState } from 'react'
export default function Settings(){
  const [theme, setTheme] = useState( () => localStorage.getItem('wa-theme') || 'dark' )
  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme==='light' ? 'light' : 'dark')
    localStorage.setItem('wa-theme', theme)
  }, [theme])
  return (<main style={{padding:16}}>
    <h2 style={{margin:'8px 0'}}>Ajustes</h2>
    <section style={{background:'var(--surface)',border:'1px solid var(--border)',borderRadius:12,padding:16,display:'grid',gap:10,maxWidth:460}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div><div style={{fontWeight:700}}>Tema</div><div style={{fontSize:12,color:'var(--text-dim)'}}>Claro u oscuro</div></div>
        <select value={theme} onChange={e=>setTheme(e.target.value)} style={{background:'transparent',color:'var(--text)',border:'1px solid var(--border)',borderRadius:8,padding:'6px 10px'}}>
          <option value="dark">Oscuro</option><option value="light">Claro</option>
        </select>
      </div>
    </section>
  </main>)
}