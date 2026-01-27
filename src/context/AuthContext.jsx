import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

// Simple local user store with passwords (for local/dev only)
const USERS = [
  { id: 'alex', name: 'Alex', password: 'alex123' },
  { id: 'paula', name: 'Paula', password: 'paula123' },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('moviecheck_user');
    if (raw) setUser(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('moviecheck_user', JSON.stringify(user));
    else localStorage.removeItem('moviecheck_user');
  }, [user]);

  // Authenticate by id and password. Returns { ok, message }
  const authenticate = (id, password) => {
    const found = USERS.find(u => u.id === id);
    if (!found) return { ok: false, message: 'Usuario no encontrado' };
    if (found.password !== password) return { ok: false, message: 'Contraseña incorrecta' };
    const userData = { id: found.id, name: found.name };
    setUser(userData);
    return { ok: true };
  };

  const chooseUser = (userData) => setUser(userData);

  return (
    <AuthContext.Provider value={{ user, chooseUser, setUser, authenticate, USERS }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
