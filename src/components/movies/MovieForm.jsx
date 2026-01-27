import React, { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { useAuth } from '../../context/AuthContext'
import { useMovies } from '../../context/MoviesContext'
import SearchMovie from './SearchMovie'
import { getImageUrl } from '../../services/tmdbApi'
import { FiX, FiUpload, FiCheck } from 'react-icons/fi'

export default function MovieForm(){
  const { user } = useAuth()
  const { add, movies } = useMovies()

  const [nombre, setNombre] = useState('')
  const [año, setAño] = useState('')
  const [posterUrl, setPosterUrl] = useState('')
  const [posterFileName, setPosterFileName] = useState('')
  const [prioridad, setPrioridad] = useState('media')
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  function onSelectTmdb(item){
    setNombre(item.title)
    setAño(item.release_date ? item.release_date.slice(0,4) : '')
    setPosterUrl(getImageUrl(item.poster_path) || '')
    setPosterFileName('')
    setError(null)
  }

  function handleFileChange(e){
    const file = e.target.files && e.target.files[0]
    if(!file) return
    
    // Validar tamaño (max 5MB)
    if(file.size > 5 * 1024 * 1024){
      setError('La imagen es muy grande. Máximo 5MB.')
      return
    }
    
    setPosterFileName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      setPosterUrl(reader.result)
    }
    reader.readAsDataURL(file)
  }

  function clearPoster(){
    setPosterUrl('')
    setPosterFileName('')
  }

  async function handleSubmit(e){
    e.preventDefault();
    setError(null)
    setSuccess(false)
    setLoading(true)
    
    if(!nombre || !año){ 
      setError('Nombre y año son obligatorios')
      setLoading(false)
      return 
    }
    
    const yearNum = Number(año)
    if(isNaN(yearNum) || yearNum < 1900 || yearNum > new Date().getFullYear() + 5){ 
      setError('Año inválido')
      setLoading(false)
      return 
    }

    // Validación de duplicados por nombre (case-insensitive) + año
    const exists = movies && movies.some(m => {
      try{
        return String(m.nombre).trim().toLowerCase() === String(nombre).trim().toLowerCase() && Number(m.año) === yearNum
      }catch(e){ return false }
    })
    
    if(exists){ 
      setError('Ya existe una película con ese nombre y año en la lista.')
      setLoading(false)
      return 
    }

    const movie = {
      id: uuidv4(),
      nombre: nombre.trim(),
      año: yearNum,
      posterUrl: posterUrl || null,
      suggeridoPor: user?.id || 'alex',
      prioridad,
      estado: 'pendiente',
      fechaAgregado: Date.now(),
      fechaVista: null,
      calificaciones: { alex: null, paula: null }
    }

    try{
      await add(movie)
      // reset & show success
      setNombre('')
      setAño('')
      setPosterUrl('')
      setPosterFileName('')
      setPrioridad('media')
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    }catch(e){
      setError('Error al agregar la película. Intentá nuevamente.')
    }finally{
      setLoading(false)
    }
  }

  const getPrioridadIcon = (prio) => {
    if(prio === 'alta') return '🔴'
    if(prio === 'media') return '🟡'
    return '🟢'
  }

  return (
    <div className="p-4 pb-32 max-w-3xl mx-auto">
      <div className="mb-6">
        <h3 className="text-3xl font-bold mb-2">➕ Agregar Película</h3>
        <p className="muted">Buscá una película o agregala manualmente</p>
      </div>

      {/* Buscador de películas online */}
      <div className="mb-6 p-4 bg-bgMid rounded-xl border border-bgLight">
        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
          🔍 Buscar en línea
        </h4>
        <SearchMovie onSelect={onSelectTmdb} />
        <p className="text-xs muted mt-2">Los datos se completarán automáticamente</p>
      </div>

      {/* Formulario manual */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="bg-bgMid p-5 rounded-xl border border-bgLight">
          <div className="space-y-4">
            {/* Nombre */}
            <div>
              <label className="block text-sm font-medium mb-2">Nombre de la película *</label>
              <input 
                className="w-full p-3 rounded-lg bg-bgDark border border-bgLight focus:border-primary transition-colors" 
                value={nombre} 
                onChange={e=>setNombre(e.target.value)}
                placeholder="Ej: Inception"
                disabled={loading}
              />
            </div>

            {/* Año */}
            <div>
              <label className="block text-sm font-medium mb-2">Año *</label>
              <input 
                className="w-32 p-3 rounded-lg bg-bgDark border border-bgLight focus:border-primary transition-colors" 
                value={año} 
                onChange={e=>setAño(e.target.value)}
                placeholder="2024"
                type="number"
                min="1900"
                max={new Date().getFullYear() + 5}
                disabled={loading}
              />
            </div>

            {/* Poster */}
            <div>
              <label className="block text-sm font-medium mb-2">Poster de la película</label>
              <input 
                className="w-full p-3 rounded-lg bg-bgDark border border-bgLight focus:border-primary transition-colors mb-3" 
                value={posterUrl} 
                onChange={e=>setPosterUrl(e.target.value)} 
                placeholder="https://ejemplo.com/poster.jpg"
                disabled={loading}
              />

              <div className="flex items-center gap-3">
                <label htmlFor="posterFile" className="cursor-pointer bg-bgDark hover:bg-bgLight px-4 py-2 rounded-lg flex items-center gap-2 transition-colors border border-bgLight">
                  <FiUpload />
                  <span className="text-sm">Subir imagen</span>
                </label>
                <input 
                  type="file" 
                  accept="image/*" 
                  id="posterFile" 
                  onChange={handleFileChange} 
                  className="hidden"
                  disabled={loading}
                />
                {posterFileName && (
                  <div className="text-sm muted flex items-center gap-2">
                    <FiCheck className="text-success" />
                    {posterFileName}
                  </div>
                )}
                {posterUrl && (
                  <button 
                    type="button" 
                    onClick={clearPoster} 
                    className="text-danger hover:bg-danger/10 px-3 py-2 rounded-lg transition-colors"
                    disabled={loading}
                  >
                    <FiX />
                  </button>
                )}
              </div>

              {posterUrl && (
                <div className="mt-3">
                  <img src={posterUrl} alt="preview" className="w-32 h-48 object-cover rounded-lg shadow-lg" />
                </div>
              )}
            </div>

            {/* Prioridad */}
            <div>
              <label className="block text-sm font-medium mb-2">Prioridad</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPrioridad('alta')}
                  disabled={loading}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    prioridad === 'alta' 
                      ? 'bg-danger/20 border-danger text-danger font-semibold' 
                      : 'bg-bgDark border-bgLight hover:border-danger/50'
                  }`}
                >
                  🔴 Alta
                </button>
                <button
                  type="button"
                  onClick={() => setPrioridad('media')}
                  disabled={loading}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    prioridad === 'media' 
                      ? 'bg-warning/20 border-warning text-warning font-semibold' 
                      : 'bg-bgDark border-bgLight hover:border-warning/50'
                  }`}
                >
                  🟡 Media
                </button>
                <button
                  type="button"
                  onClick={() => setPrioridad('baja')}
                  disabled={loading}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    prioridad === 'baja' 
                      ? 'bg-success/20 border-success text-success font-semibold' 
                      : 'bg-bgDark border-bgLight hover:border-success/50'
                  }`}
                >
                  🟢 Baja
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mensajes */}
        {error && (
          <div className="bg-danger/10 border border-danger/30 text-danger p-4 rounded-lg flex items-center gap-2">
            <span>⚠️</span>
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="bg-success/10 border border-success/30 text-success p-4 rounded-lg flex items-center gap-2">
            <FiCheck />
            <span>¡Película agregada exitosamente!</span>
          </div>
        )}

        {/* Submit button */}
        <button 
          type="submit" 
          className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
            loading 
              ? 'bg-bgLight text-textMuted cursor-not-allowed' 
              : 'bg-primary hover:bg-primary/80 text-white shadow-lg hover:shadow-xl'
          }`}
          disabled={loading}
        >
          {loading ? 'Agregando...' : '➕ Agregar Película'}
        </button>
      </form>
    </div>
  )
}
