import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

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

  const chooseUser = (userData) => setUser(userData);

  return (
    <AuthContext.Provider value={{ user, chooseUser, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
