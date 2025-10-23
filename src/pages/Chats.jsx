import { Routes, Route, Navigate, useSearchParams } from 'react-router-dom'
import LeftBar from '../components/LeftBar.jsx'
import AppHeader from '../components/AppHeader.jsx'
import SearchBox from '../components/SearchBox.jsx'
import ChatList from '../components/ChatList.jsx'
import ChatWindow from '../components/ChatWindow.jsx'
export default function Chats(){
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  return (<div className="app">
    <LeftBar />
    <aside className="sidebar" aria-label="Lista de chats">
      <AppHeader />
      <SearchBox />
      <ChatList filter={q} />
    </aside>
    <Routes>
<Route
  index
  element={
    <>
      {/* Escritorio: placeholder */}
      <div className="main hideOnMobile">
        <div className="mainHeader" />
        <div className="messages placeholder">
          <div className="logo">🟢</div>
          <div className="title">WhatsApp para la web</div>
          <div className="sub">Enviá y recibí mensajes sin mantener tu teléfono conectado.</div>
        </div>
      </div>
      {/* Móvil: lista de chats a pantalla completa */}
      <div className="mobileListWrap onlyMobile">
        <div className="sidebarHeader">Chats</div>
        <div className="searchWrap">
          <SearchBox />
        </div>
        <ChatList filter={q} />
      </div>
    </>
  }
/>
      <Route path=":chatId" element={<ChatWindow />} />
      <Route path="*" element={<Navigate to=".." replace />} />
    </Routes>
  </div>)
}