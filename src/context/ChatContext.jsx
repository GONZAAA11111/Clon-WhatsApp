import React, { createContext, useContext, useMemo } from 'react'
const ChatContext = createContext(null)
function msg(id, from, text, ts, status){ return { id, from, text, ts, status, starred:false } }
export const STORAGE_KEY = 'wa-ultimate-v8'
const seed = {
  me: { id:'me', name:'Yo', about:'Disponible', avatar:'https://randomuser.me/api/portraits/men/81.jpg', online:true },
  chats: [
    { id:'susi', name:'Susi', avatar:'https://randomuser.me/api/portraits/women/45.jpg', lastSeen:'hoy 08:05', pinned:true, muted:false, unread:0, messages:[ msg('s1','susi','Dejé los papeles en el escritorio.', Date.now()-1000*60*80, 'seen') ] },
    { id:'luis', name:'Luis', avatar:'https://randomuser.me/api/portraits/men/55.jpg', lastSeen:'hoy 07:52', pinned:false, muted:false, unread:1, messages:[ msg('l1','luis','¿Sale asado?', Date.now()-1000*60*10, 'delivered') ] },
    { id:'pedro', name:'Pedro', avatar:'https://randomuser.me/api/portraits/men/75.jpg', lastSeen:'hoy 10:12', pinned:false, muted:false, unread:0, messages:[ msg('p1','me','Hola Juan, como estas?', Date.now()-1000*60*40, 'seen'), msg('p2','pedro','Hola', Date.now()-1000*60*35, 'delivered') ] },
    { id:'juana', name:'Juana', avatar:'https://randomuser.me/api/portraits/women/12.jpg', lastSeen:'en línea', typing:true, pinned:false, muted:false, unread:2, messages:[ msg('j1','juana','¿Trajiste los apuntes?', Date.now()-1000*60*48, 'delivered'), msg('j2','juana','Estoy abajo', Date.now()-1000*60*45, 'delivered') ] },
    { id:'mama', name:'Mama', avatar:'https://randomuser.me/api/portraits/women/68.jpg', lastSeen:'hoy 10:12', pinned:false, muted:false, unread:0, messages:[ msg('a1','mama','Juan', Date.now()-1000*60*61, ''), msg('a2','mama','Hola, todo bien. Vos?', Date.now()-1000*60*60, 'delivered') ] },
    { id:'lorenza', name:'Lorenza', avatar:'https://randomuser.me/api/portraits/women/22.jpg', lastSeen:'hoy 09:40', pinned:false, muted:false, unread:0, messages:[] },
    { id:'ramona', name:'Ramona', avatar:'https://randomuser.me/api/portraits/women/19.jpg', lastSeen:'ayer', pinned:false, muted:true, unread:0, messages:[] },
    { id:'mariano', name:'Mariano', avatar:'https://randomuser.me/api/portraits/men/14.jpg', lastSeen:'hoy 11:22', pinned:false, muted:false, unread:0, messages:[] },
    { id:'juan', name:'Juan', avatar:'https://randomuser.me/api/portraits/men/3.jpg', lastSeen:'en línea', pinned:false, muted:false, unread:0, messages:[] },
    { id:'fatima', name:'Fátima', avatar:'https://randomuser.me/api/portraits/women/30.jpg', lastSeen:'hoy 09:04', pinned:false, muted:false, unread:0, messages:[] },
  ]
}
function safeLoad(){ try{ const raw=localStorage.getItem(STORAGE_KEY); return raw? JSON.parse(raw) : seed }catch{ return seed } }
function save(s){ try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(s)) }catch{} }
function lastActivity(chat){ return chat.messages.length? chat.messages[chat.messages.length-1].ts : 0 }
function reducer(state, action){
  switch(action.type){
    case 'SEND': {
      const { chatId, text } = action
      const chats = state.chats.map(c => c.id===chatId? { ...c, messages:[...c.messages, { id:String(Math.random()).slice(2), from:'me', text, ts:Date.now(), status:'sent' }] } : c)
      const next={...state,chats}; save(next); return next
    }
    case 'SET_STATUS': {
      const { chatId, messageId, status } = action
      const chats = state.chats.map(c => c.id===chatId? { ...c, messages: c.messages.map(m => m.id===messageId? { ...m, status } : m) } : c)
      const next={...state,chats}; save(next); return next
    }
    case 'MARK_READ': {
      const { chatId } = action
      const chats = state.chats.map(c => c.id===chatId? { ...c, lastUnreadCount:c.unread, unread:0 } : c)
      const next={...state,chats}; save(next); return next
    }
    case 'TOGGLE_PIN': {
      const { chatId } = action
      const chats = state.chats.map(c => c.id===chatId? { ...c, pinned:!c.pinned } : c)
      const next={...state,chats}; save(next); return next
    }
    case 'STAR': {
      const { chatId, messageId, starred } = action
      const chats = state.chats.map(c => c.id===chatId? { ...c, messages: c.messages.map(m => m.id===messageId? { ...m, starred } : m) } : c)
      const next={...state,chats}; save(next); return next
    }
    case 'DELETE_MSG': {
      const { chatId, messageId } = action
      const chats = state.chats.map(c => c.id===chatId? { ...c, messages: c.messages.filter(m => m.id!==messageId) } : c)
      const next={...state,chats}; save(next); return next
    }
    case 'TOGGLE_MUTE': {
      const { chatId } = action
      const chats = state.chats.map(c => c.id===chatId? { ...c, muted:!c.muted } : c)
      const next={...state,chats}; save(next); return next
    }
    case 'UPDATE_ME': {
      const { name, about, avatar } = action
      const next = { ...state, me: { ...state.me, ...(name!==undefined?{name}:{}), ...(about!==undefined?{about}:{}), ...(avatar!==undefined?{avatar}:{}) } }
      save(next); return next
    }
    default: return state
  }
}
export function ChatProvider({ children }){
  const [state, dispatch] = React.useReducer(reducer, undefined, safeLoad)
  const value = useMemo(()=>({state, dispatch, lastActivity}), [state])
  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}
export function useChat(){ const ctx=useContext(ChatContext); if(!ctx) throw new Error('useChat must be used inside provider'); return ctx }
