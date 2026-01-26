import axios from 'axios';

const TMDB_BASE = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const TMDB_KEY = import.meta.env.VITE_TMDB_API_KEY || '';

const api = axios.create({ baseURL: TMDB_BASE });

export function isTmdbConfigured(){
  return !!TMDB_KEY;
}

export async function searchMovies(query, page = 1){
  if(!query || String(query).trim().length === 0) return { results: [] };
  if(!isTmdbConfigured()){
    console.warn('TMDB API key missing. Set VITE_TMDB_API_KEY in .env to enable search.');
    return { results: [] };
  }

  const res = await api.get('/search/movie', { params: { api_key: TMDB_KEY, language: 'es-ES', query, page } });
  return res.data;
}

export function getImageUrl(path){
  const base = import.meta.env.VITE_TMDB_IMAGE_BASE || 'https://image.tmdb.org/t/p/w500';
  return path ? `${base}${path}` : null;
}
