import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function SelectUser(){
  const { user, authenticate, USERS } = useAuth();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(USERS[0].id);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  if(user) return null;

  const submit = (e) => {
    e.preventDefault();
    const res = authenticate(selected, password);
    if(!res.ok){
      setError(res.message);
      return;
    }
    navigate('/');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-bgDark via-bgMid to-bgDark">
      <form onSubmit={submit} className="w-full max-w-md bg-bgMid p-8 rounded-2xl shadow-2xl border border-bgLight">
        <h1 className="text-3xl font-bold mb-3 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          🔒 Iniciar sesión
        </h1>
        <p className="muted mb-6 text-center">Seleccioná usuario e ingresá la contraseña</p>

        <label className="block mb-2 text-sm">Usuario</label>
        <select value={selected} onChange={e => setSelected(e.target.value)} className="w-full mb-4 p-2 rounded bg-bgLight">
          {USERS.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
        </select>

        <label className="block mb-2 text-sm">Contraseña</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full mb-4 p-2 rounded bg-bgLight" />

        {error && <p className="text-sm text-danger mb-2">{error}</p>}

        <div className="flex gap-2">
          <button type="submit" className="btn-primary flex-1">Entrar</button>
        </div>
      </form>
    </div>
  )
}
