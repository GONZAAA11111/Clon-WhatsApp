import { useNavigate } from 'react-router-dom'
import { IconCommunities, IconStatus, IconChats, IconMenu } from './Icons.jsx'
import { useChat } from '../context/ChatContext.jsx'
export default function LeftBar(){
  const nav = useNavigate()
  const { state } = useChat()
  return (
    <div className="leftbar" aria-label="Barra de navegación">
      <img onClick={()=>nav('/profile')} className="avatarBtn" src={state.me.avatar} alt='Mi perfil' title='Mi perfil'/>
      <button className="iconBtn" title="Comunidades" onClick={()=>alert('Comunidades (mock)')}><IconCommunities/></button>
      <button className="iconBtn" title="Estados" onClick={()=>alert('Estados (mock)')}><IconStatus/></button>
      <button className="iconBtn" title="Chats" onClick={()=>nav('/chats')}><IconChats/></button>
      <button className="iconBtn" title="Ajustes" onClick={()=>nav('/settings')}><IconMenu/></button>
    </div>
  )
}