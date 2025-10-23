import { Link, useLocation } from 'react-router-dom'
import { useChat } from '../context/ChatContext.jsx'
function timeFrom(ts){ if(!ts) return ''; const d=new Date(ts); return d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }
export default function ChatList({ filter='' }){
  const { state, lastActivity } = useChat()
  const loc = useLocation()
  const current = loc.pathname.split('/').pop()
  const items = [...state.chats].filter(c => c.name.toLowerCase().includes(filter.toLowerCase())).sort((a,b)=> (b.pinned-a.pinned) || (lastActivity(b)-lastActivity(a)))
  return (<div className="chatList" role="list">
    {items.map(c => { const last=c.messages[c.messages.length-1]; const previewIcon= last? (last.from==='me' ? (last.status==='seen'?'✓✓':last.status==='delivered'?'✓✓':'✓') : '') : ''; const previewText = last? last.text.replace(/^↪.*\n/, '↪ ') : c.lastSeen;
      return (<Link key={c.id} to={`/chats/${c.id}`} className="row" aria-current={current===c.id? 'page' : undefined}>
        <img className="avatar" src={c.avatar} alt={`Avatar de ${c.name}`} />
        <div className="rowMain">
          <div className="name">{c.name}</div>
          <div className="preview"><span className="tick">{previewIcon}</span><span style={{overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{previewText}</span></div>
        </div>
        <div className="meta">
          <div className="time">{timeFrom(lastActivity(c))} {c.pinned && <span className='pin' title='Fijado'>📌</span>} {c.muted && <span className='muted' title='Silenciado'>🔕</span>}</div>
          {c.unread>0 && <div className="badge" aria-label={`${c.unread} sin leer`}>{c.unread}</div>}
        </div>
      </Link>) })}
    {items.length===0 && <div className="preview" style={{padding:'12px'}}>Sin resultados</div>}
  </div>)
}