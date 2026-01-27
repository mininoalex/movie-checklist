import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { MoviesProvider } from './context/MoviesContext'
import Checklist from './pages/Checklist'
import Vistas from './pages/Vistas'
import AgregarEditar from './pages/AgregarEditar'
import SelectUser from './pages/SelectUser'
import BottomNav from './components/layout/BottomNav'
import './App.css'

export default function App(){
  return (
    <AuthProvider>
      <MoviesProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-bgDark">
            <AppRoutes />
            <BottomNav />
          </div>
        </BrowserRouter>
      </MoviesProvider>
    </AuthProvider>
  )
}

function AppRoutes(){
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/select" element={<SelectUser/>} />
      {!user ? (
        <Route path="*" element={<SelectUser/>} />
      ) : (
        <>
          <Route path="/" element={<Checklist/>} />
          <Route path="/vistas" element={<Vistas/>} />
          <Route path="/agregar" element={<AgregarEditar/>} />
        </>
      )}
    </Routes>
  )
}
