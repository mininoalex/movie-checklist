import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiList, FiStar, FiPlusCircle, FiUser } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

export default function BottomNav(){
  const loc = useLocation();
  const { user, setUser } = useAuth();
  
  const isActive = (path) => loc.pathname === path;

  const changeUser = () => {
    if(window.confirm('¿Querés cambiar de usuario?')) {
      setUser(null);
    }
  };

  const getUserName = () => {
    if(!user) return '';
    return user.name || (user.id === 'alex' ? 'Alex' : user.id === 'paula' ? 'Paula' : user.id);
  };

  if(!user) return null;

  return (
    <>
      {/* User indicator */}
      <div className="fixed top-4 right-4 z-50">
        <button 
          onClick={changeUser}
          className="bg-bgMid hover:bg-bgLight px-4 py-2 rounded-full shadow-lg flex items-center gap-2 border border-bgLight transition-all hover:scale-105"
          title="Cambiar usuario"
        >
          <FiUser className="text-primary" />
          <span className="font-semibold">{getUserName()}</span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-bgMid/95 backdrop-blur-lg border-t border-bgLight z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-around items-center h-16">
            <Link 
              to="/" 
              className={`flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-lg transition-all ${
                isActive('/') 
                  ? 'text-primary bg-primary/10' 
                  : 'text-textMuted hover:text-textLight hover:bg-bgLight'
              }`}
            >
              <FiList className="text-xl" />
              <span className="text-xs font-medium">Checklist</span>
            </Link>
            
            <Link 
              to="/vistas" 
              className={`flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-lg transition-all ${
                isActive('/vistas') 
                  ? 'text-warning bg-warning/10' 
                  : 'text-textMuted hover:text-textLight hover:bg-bgLight'
              }`}
            >
              <FiStar className="text-xl" />
              <span className="text-xs font-medium">Vistas</span>
            </Link>
            
            <Link 
              to="/agregar" 
              className={`flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-lg transition-all ${
                isActive('/agregar') 
                  ? 'text-success bg-success/10' 
                  : 'text-textMuted hover:text-textLight hover:bg-bgLight'
              }`}
            >
              <FiPlusCircle className="text-xl" />
              <span className="text-xs font-medium">Agregar</span>
            </Link>
          </div>
        </div>
      </nav>
    </>
  )
}
