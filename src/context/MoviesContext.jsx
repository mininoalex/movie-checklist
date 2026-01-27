import React, { createContext, useContext, useState, useEffect } from 'react';
import * as movieService from '../services/movieService';
import { initFirebase } from '../services/firebase';
import seed20 from '../data/seed20';

const MoviesContext = createContext();

export const MoviesProvider = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try initialize firebase (no-op if env not set)
    initFirebase();
    let unsubscribe = null;
    try{
      unsubscribe = movieService.listenMovies(list => {
        setMovies(list);
        setLoading(false);
      });
    }catch(e){
      // Firebase not configured — fallback to seed20 (so app has initial data)
      setMovies(seed20);
      setLoading(false);
    }

    return () => {
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  const add = async (movie) => {
    try{
      await movieService.addMovie(movie);
    }catch(e){
      console.warn('Add movie failed (firebase missing?), falling back to local push.');
      setMovies(prev => [...prev, movie]);
    }
  };

  const update = async (id, patch) => {
    try{ await movieService.updateMovie(id, patch); }
    catch(e){ setMovies(prev => prev.map(m => m.id===id? {...m,...patch}:m)); }
  };

  const remove = async (id) => {
    try{ await movieService.removeMovie(id); }
    catch(e){ setMovies(prev => prev.filter(m => m.id !== id)); }
  };

  return (
    <MoviesContext.Provider value={{ movies, loading, add, update, remove }}>
      {children}
    </MoviesContext.Provider>
  );
};

export const useMovies = () => useContext(MoviesContext);
