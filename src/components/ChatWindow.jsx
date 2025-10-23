import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useChat } from '../context/ChatContext.jsx'
import HeaderChat from './HeaderChat.jsx'
function t(ts){ const d=new Date(ts); return d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }
function Tick({ status }){ if(!status) return null; const sym=status==='sent'?'✓':status==='delivered'?'✓✓':'✓✓'; const cls='tick ' + (status==='seen'?'seen':''); return <span className={cls}>{sym}</span> }
function partsFrom(text){ if(text && text.startsWith('↪ ')){ const idx=text.indexOf('\n'); return { quote:text.slice(2, idx>=0?idx:text.length), body: idx>=0? text.slice(idx+1) : '' } } return { quote:null, body:text } }
export default function ChatWindow(){
  const { chatId } = useParams()
  const { state, dispatch } = useChat()
  const chat = state.chats.find(c=>c.id===chatId)
  const [context, setContext] = useState(null)
  const [replyTo, setReplyTo] = useState(null)
  const sectionRef = useRef(null)
  useEffect(()=>{ if(chat) dispatch({type:'MARK_READ', chatId}) }, [chatId])
  useEffect(()=>{ sectionRef.current?.lastElementChild?.scrollIntoView({behavior:'smooth'}) }, [chat?.messages.length])
  if(!chat) return <div className="main"><div className="mainHeader"/><div className="messages"/></div>
  function onSend(e){
    e.preventDefault(); const fd=new FormData(e.currentTarget); const text=(fd.get('text')??'').toString().trim(); if(!text) return
    const final = replyTo ? `↪ ${replyTo.text.split('\n')[0]}\n${text}` : text
    dispatch({type:'SEND', chatId, text: final}); setReplyTo(null); e.currentTarget.reset()
    setTimeout(()=>{ const last=state.chats.find(c=>c.id===chatId)?.messages.slice(-1)[0]; if(last) dispatch({type:'SET_STATUS', chatId, messageId:last.id, status:'delivered'}); setTimeout(()=> last && dispatch({type:'SET_STATUS', chatId, messageId:last.id, status:'seen'}), 700)}, 400)
  }
  function onContext(e,m){ e.preventDefault(); setContext({x:e.clientX,y:e.clientY,id:m.id}) }
  function act(action){ if(!context) return; if(action==='reply'){ setReplyTo(chat.messages.find(m=>m.id===context.id)) } else if(action==='copy'){ navigator.clipboard.writeText(chat.messages.find(m=>m.id===context.id)?.text||'') } else if(action==='star'){ const m=chat.messages.find(m=>m.id===context.id); const value=!m.starred; dispatch({type:'STAR', chatId, messageId:context.id, starred:value}) } else if(action==='delete'){ dispatch({type:'DELETE_MSG', chatId, messageId:context.id}) } setContext(null) }
  useEffect(()=>{ const close=()=>setContext(null); window.addEventListener('click', close); return ()=>window.removeEventListener('click', close) }, [])
  return (<div className="main">
    <HeaderChat chat={chat} />
    <section className="messages" ref={sectionRef}>
      {(()=>{ const res=[]; let lastDay=null; const unread=chat.lastUnreadCount||0; const msgs=chat.messages; const cutIndex=unread>0? msgs.length-unread : -1
        msgs.forEach((m, idx)=>{ const d=new Date(m.ts); const day=d.toDateString(); if(day!==lastDay){ lastDay=day; res.push(<div key={'sep-'+idx} className="separator"><span>{d.toLocaleDateString()}</span></div>) }
          if(idx===cutIndex && unread>0){ res.push(<div key={'unread'} className="separator"><span className="unread">Nuevos mensajes</span></div>) }
          const parts=partsFrom(m.text||'')
          res.push(<div key={m.id} className={'msg ' + (m.from==='me'?'me':'')} onContextMenu={(e)=>onContext(e,m)} data-msg-text={m.text}>
            {parts.quote && <div className={'quote ' + (m.from==='me'?'me':'')} style={{borderLeft:'3px solid #53bdeb',paddingLeft:8,marginBottom:6,fontSize:13,color:'#2a3d44'}}>{parts.quote}</div>}
            <div>{parts.body}</div>
            <div className="metaLine"><time dateTime={new Date(m.ts).toISOString()}>{t(m.ts)}</time>{m.from==='me' && <Tick status={m.status}/>} {m.starred && <span title="Destacado">⭐</span>}</div>
          </div>) }); return res })()}
    </section>
    <div className="inputBar">
      {replyTo && <div style={{background:'#0f1a20',border:'1px solid var(--border)',borderRadius:8,padding:'6px 8px',fontSize:12,color:'var(--text-dim)'}}>Respondiendo a: “{replyTo.text.slice(0,80)}{replyTo.text.length>80?'…':''}”</div>}
      <form onSubmit={onSend} style={{display:'contents'}}>
        <div className="textbox">
          <button aria-label="Emoji" className="toolBtn">🙂</button>
          <input name="text" placeholder="Escribe un mensaje"/>
          <button aria-label="Adjuntar" className="toolBtn">📎</button>
          <button aria-label="Sticker" className="toolBtn">🎟️</button>
        </div>
        <button className="fab" title="Enviar">➤</button>
      </form>
    </div>
    {context && (<div className="context" style={{position:'absolute',left:context.x,top:context.y,background:'#122027',border:'1px solid var(--border)',borderRadius:8,padding:6,display:'grid',gap:4}} role="menu">
      <button style={{background:'none',border:'none',color:'var(--text)',textAlign:'left',padding:'6px 8px',borderRadius:6,cursor:'pointer'}} onClick={()=>act('reply')}>Responder</button>
      <button style={{background:'none',border:'none',color:'var(--text)',textAlign:'left',padding:'6px 8px',borderRadius:6,cursor:'pointer'}} onClick={()=>act('copy')}>Copiar</button>
      <button style={{background:'none',border:'none',color:'var(--text)',textAlign:'left',padding:'6px 8px',borderRadius:6,cursor:'pointer'}} onClick={()=>act('star')}>Destacar</button>
      <button style={{background:'none',border:'none',color:'var(--text)',textAlign:'left',padding:'6px 8px',borderRadius:6,cursor:'pointer'}} onClick={()=>act('delete')}>Eliminar</button>
    </div>)}
  </div>)
}