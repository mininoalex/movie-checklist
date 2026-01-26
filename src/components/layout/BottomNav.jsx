import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function BottomNav(){
  const loc = useLocation();
  const active = (p) => loc.pathname === p ? 'text-white' : 'text-textMuted';

  return (
    <nav className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-bgMid px-4 py-2 rounded-full shadow-lg flex gap-4">
      <Link to="/" className={`px-3 py-2 rounded ${active('/')}`}>📋 Checklist</Link>
      <Link to="/vistas" className={`px-3 py-2 rounded ${active('/vistas')}`}>⭐ Vistas</Link>
      <Link to="/agregar" className={`px-3 py-2 rounded ${active('/agregar')}`}>➕ Agregar</Link>
    </nav>
  )
}
