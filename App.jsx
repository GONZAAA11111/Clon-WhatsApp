import { Routes, Route, Navigate } from 'react-router-dom'
import { ChatProvider } from './src/context/ChatContext.jsx'
import Chats from './src/pages/Chats.jsx'
import Settings from './src/pages/Settings.jsx'
import Profile from './src/pages/Profile.jsx'
export default function App(){
  const savedTheme = localStorage.getItem('wa-theme') || 'dark'
  if (typeof document !== 'undefined') document.documentElement.setAttribute('data-theme', savedTheme==='light' ? 'light' : 'dark')
  return (<ChatProvider>
    <div className="topbar">WhatsApp</div>
    <Routes>
      <Route path="/" element={<Navigate to="/chats" replace />} />
      <Route path="/chats/*" element={<Chats />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  </ChatProvider>)
}