import React, { useState, useEffect, useRef } from 'react'
import debounce from 'lodash.debounce'
import { searchMovies, getImageUrl, isTmdbConfigured } from '../../services/tmdbApi'

export default function SearchMovie({ onSelect }){
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const handler = debounce(async (q) => {
      setError(null)
      if(!q) { setResults([]); setLoading(false); return }
      if(!isTmdbConfigured()){
        setError('TMDB no configurado. Añadí VITE_TMDB_API_KEY en .env y reiniciá el servidor.')
        setResults([])
        setLoading(false)
        return
      }
      setLoading(true)
      try{
        const data = await searchMovies(q)
        setResults((data.results || []).slice(0,8))
      }catch(e){ setResults([]); setError('Error al buscar películas. Revisá la consola.') }
      setLoading(false)
    }, 300)

    handler(query)
    return () => handler.cancel()
  }, [query])

  useEffect(() => {
    function onDoc(e){
      if(containerRef.current && !containerRef.current.contains(e.target)){
        setResults([])
      }
    }
    document.addEventListener('click', onDoc)
    return () => document.removeEventListener('click', onDoc)
  }, [])

  return (
    <div ref={containerRef} className="relative">
      <input
        className="w-full p-2 rounded bg-bgMid"
        placeholder="Buscar película por título..."
        value={query}
        onChange={e => setQuery(e.target.value)}
        aria-label="Buscar película"
      />

      {loading && <div className="absolute right-2 top-2 text-sm muted">Buscando...</div>}
      {error && <div className="text-sm text-warning mt-2">{error}</div>}

      {results.length > 0 && (
        <ul className="absolute z-50 w-full bg-bgMid mt-1 rounded shadow max-h-72 overflow-auto">
          {results.map(r => (
            <li key={r.id} className="flex items-center gap-3 p-2 hover:bg-bgDark cursor-pointer" onClick={() => onSelect(r)}>
              <img src={getImageUrl(r.poster_path)} alt="poster" className="w-10 h-14 object-cover rounded"/>
              <div>
                <div className="font-medium">{r.title}</div>
                <div className="text-sm muted">{r.release_date ? r.release_date.slice(0,4) : '—'}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
