import { useChat } from '../context/ChatContext.jsx'
import { IconSearch, IconPhone, IconVideo, IconPin, IconBell, IconBellOff } from './Icons.jsx'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
export default function HeaderChat({ chat }){
  const { dispatch } = useChat()
  const nav = useNavigate()
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => { const mq = () => setIsMobile(window.matchMedia('(max-width: 880px)').matches); mq(); window.addEventListener('resize', mq); return () => window.removeEventListener('resize', mq) }, [])
  function handleSearch(e){
    const q = (e.target.value || '').toLowerCase()
    const nodes = document.querySelectorAll('[data-msg-text]')
    nodes.forEach(n => {
      const t = (n.getAttribute('data-msg-text') || '').toLowerCase()
      n.style.outline = (q && t.includes(q)) ? '2px solid #23a559' : 'none'
    })
  }
  return (<div className="mainHeader">
    {isMobile && <button className="headerIcon onlyMobile" aria-label="Volver" onClick={()=>nav('/chats')}>←</button>}
    <img className="avatar" src={chat.avatar} alt={`Avatar de ${chat.name}`} />
    <div><div className="chatTitle" style={{fontSize:20,fontWeight:800}}>{chat.name}</div>
      <div className="chatSub" style={{fontSize:12,color:'var(--text-dim)'}}>{chat.typing? 'en línea…' : chat.lastSeen}</div></div>
    <div className="spacer" style={{flex:1}} />
    <button className="headerIcon" title="Fijar chat" onClick={()=>dispatch({type:'TOGGLE_PIN', chatId:chat.id})}><IconPin/></button>
    <div className="headerSearchWrap hideOnMobile"><IconSearch/><input className="headerSearch" placeholder="Buscar en el chat" onChange={handleSearch}/></div>
    <button className="headerIcon" title="Llamar" onClick={()=>alert('Llamada (mock)')}><IconPhone/></button>
    <button className="headerIcon" title="Videollamada" onClick={()=>alert('Videollamada (mock)')}><IconVideo/></button>
    <button className="headerIcon" title="Silenciar / Activar" onClick={()=>dispatch({type:'TOGGLE_MUTE', chatId:chat.id})}>{chat.muted? <IconBellOff/> : <IconBell/>}</button>
    <button className="headerIcon" title="Más">⋮</button>
  </div>)
}