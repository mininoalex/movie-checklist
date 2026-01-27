import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function SelectUser(){
  const { user, chooseUser } = useAuth();
  const navigate = useNavigate();

  const pick = (id, name) => {
    chooseUser({ id, name });
    navigate('/');
  }

  if(user) return null;

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-bgDark via-bgMid to-bgDark">
      <div className="w-full max-w-md bg-bgMid p-8 rounded-2xl shadow-2xl border border-bgLight">
        <h1 className="text-3xl font-bold mb-3 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          🎬 Movie Checklist
        </h1>
        <p className="muted mb-8 text-center">¿Quién está usando la app?</p>
        <div className="flex flex-col gap-4">
          <button 
            className="btn-primary text-lg py-4 hover:scale-105 transition-transform font-semibold" 
            onClick={() => pick('alex', 'Alex')}
          >
            👤 Alex
          </button>
          <button 
            className="btn-secondary text-lg py-4 hover:scale-105 transition-transform font-semibold" 
            onClick={() => pick('paula', 'Paula')}
          >
            👤 Paula
          </button>
        </div>
      </div>
    </div>
  )
}
