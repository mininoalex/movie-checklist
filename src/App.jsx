import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { MoviesProvider } from './context/MoviesContext'
import Checklist from './pages/Checklist'
import Vistas from './pages/Vistas'
import AgregarEditar from './pages/AgregarEditar'
import BottomNav from './components/layout/BottomNav'
import './App.css'

export default function App(){
  return (
    <AuthProvider>
      <MoviesProvider>
        <BrowserRouter>
          <div className="min-h-screen pb-24">
            <Routes>
              <Route path="/" element={<Checklist/>} />
              <Route path="/vistas" element={<Vistas/>} />
              <Route path="/agregar" element={<AgregarEditar/>} />
            </Routes>
            <BottomNav />
          </div>
        </BrowserRouter>
      </MoviesProvider>
    </AuthProvider>
  )
}
