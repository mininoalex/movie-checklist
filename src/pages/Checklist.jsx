import React, { useState } from 'react';
import { useMovies } from '../context/MoviesContext';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { FiTrash2, FiCheck, FiFilter } from 'react-icons/fi';
import Modal from '../components/common/Modal'
import RatingStars from '../components/movies/RatingStars'
import seedMovies from '../data/seedMovies';
import seed2025 from '../data/seed2025';

export default function Checklist(){
  const { movies, loading, add, update, remove } = useMovies();
  const { user } = useAuth();
  const [filter, setFilter] = useState('todas'); // todas, alta, media, baja

  const pendientes = movies.filter(m => m.estado !== 'vista');
  
  const filtered = filter === 'todas' 
    ? pendientes 
    : pendientes.filter(m => m.prioridad === filter);

  const sortedMovies = [...filtered].sort((a, b) => {
    const prioOrder = { alta: 1, media: 2, baja: 3 };
    return prioOrder[a.prioridad] - prioOrder[b.prioridad];
  });

  const [modalOpen, setModalOpen] = useState(false);
  const handleLoad2025 = async () => {
    // Add each 2025 seed movie; ensure priority 'alta'
    for (const s of seed2025) {
      const movie = { ...s, id: `${s.id}-${Date.now()}-${Math.floor(Math.random()*1000)}`, prioridad: 'alta' };
      await add(movie).catch(() => {});
    }
  };

  const [modalMovie, setModalMovie] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const marcarVista = (movie) => {
    setModalMovie(movie);
    setRating(0);
    setComment('');
    setModalOpen(true);
  };

  const confirmMarkAsViewed = async () => {
    if(!modalMovie) return;
    const calificaciones = { ...(modalMovie.calificaciones || {}) };
    if(rating > 0) calificaciones[user.id] = { estrellas: rating, comentario: comment || '', fechaCalificacion: Date.now() };

    await update(modalMovie.id, { estado: 'vista', fechaVista: Date.now(), calificaciones });
    setModalOpen(false);
    setModalMovie(null);
  };

  const skipMarkAsViewed = async () => {
    if(!modalMovie) return;
    await update(modalMovie.id, { estado: 'vista', fechaVista: Date.now() });
    setModalOpen(false);
    setModalMovie(null);
  };

  const eliminarPelicula = async (id) => {
    if(window.confirm('¿Seguro que querés eliminar esta película?')) {
      await remove(id);
    }
  };

  const getPrioridadColor = (prioridad) => {
    if(prioridad === 'alta') return 'bg-danger/20 text-danger border-danger/30';
    if(prioridad === 'media') return 'bg-warning/20 text-warning border-warning/30';
    return 'bg-success/20 text-success border-success/30';
  };

  const getUserLabel = (userId) => {
    if(userId === 'alex') return 'Alex';
    if(userId === 'paula') return 'Paula';
    return userId;
  };

  return (
    <div className="p-4 pb-32 max-w-6xl mx-auto">
      <div className="flex justify-end mb-4 space-x-2">
        <button
          onClick={async () => {
            if(!window.confirm('Cargar 10 películas de ejemplo? Esto las añadirá a la lista actual.')) return;
            for(const s of seedMovies){
              // ensure unique id when adding locally
              const movie = { ...s, id: `${s.id}-${Date.now()}-${Math.floor(Math.random()*1000)}` };
              await add(movie).catch(() => {});
            }
          }}
          className="small-btn"
        >Cargar 10 películas</button>
        <button
          onClick={async () => {
            if(!window.confirm('Cargar 10 películas 2025? Esto las añadirá a la lista actual con prioridad ALTA.')) return;
            await handleLoad2025();
          }}
          className="small-btn bg-primary text-white px-3 py-2 rounded"
        >Cargar 10 películas 2025 (alta)</button>
      </div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold">📋 Checklist</h2>
          <p className="text-sm muted mt-1">
            {sortedMovies.length} {sortedMovies.length === 1 ? 'película pendiente' : 'películas pendientes'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <FiFilter className="text-textMuted" />
          <select 
            className="bg-bgMid px-3 py-2 rounded-lg border border-bgLight text-sm"
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="todas">Todas</option>
            <option value="alta">Alta prioridad</option>
            <option value="media">Media prioridad</option>
            <option value="baja">Baja prioridad</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="muted mt-4">Cargando películas...</p>
        </div>
      )}

      {!loading && sortedMovies.length === 0 && (
        <div className="text-center py-12 bg-bgMid rounded-xl">
          <p className="text-4xl mb-4">🎬</p>
          <p className="text-xl font-semibold mb-2">No hay películas {filter !== 'todas' ? `con prioridad ${filter}` : 'pendientes'}</p>
          <p className="muted">¡Agregá una película para empezar!</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedMovies.map(movie => (
          <div key={movie.id} className="bg-bgMid rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-bgLight hover:border-primary/50">
            {/* Poster */}
            <div className="relative h-64 bg-gradient-to-br from-bgLight to-bgDark overflow-hidden">
              {movie.posterUrl ? (
                <img 
                  src={movie.posterUrl} 
                  alt={movie.nombre}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '';
                    e.target.style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl">
                  🎬
                </div>
              )}
              <div className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-semibold border ${getPrioridadColor(movie.prioridad)}`}>
                {movie.prioridad.toUpperCase()}
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <h3 className="font-bold text-lg mb-1 line-clamp-2">{movie.nombre}</h3>
              <div className="flex items-center gap-2 text-sm muted mb-3">
                <span>📅 {movie.año}</span>
                <span>•</span>
                <span>👤 {getUserLabel(movie.suggeridoPor)}</span>
              </div>
              
              {movie.fechaAgregado && (
                <p className="text-xs muted mb-3">
                  Agregada: {format(new Date(movie.fechaAgregado), "d 'de' MMMM", { locale: es })}
                </p>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => marcarVista(movie)}
                  className="flex-1 bg-success hover:bg-success/80 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors font-medium"
                >
                  <FiCheck /> Visto
                </button>
                <button
                  onClick={() => eliminarPelicula(movie.id)}
                  className="bg-danger/20 hover:bg-danger/30 text-danger px-3 py-2 rounded-lg transition-colors"
                  title="Eliminar"
                >
                  <FiTrash2 />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={modalMovie?.nombre}>
        {modalMovie && (
          <div>
            <div className="flex gap-4">
              {modalMovie.posterUrl ? <img src={modalMovie.posterUrl} alt="poster" className="w-24 h-32 object-cover rounded" /> : <div className="w-24 h-32 bg-bgLight rounded flex items-center justify-center">🎬</div>}
              <div className="flex-1">
                <p className="muted">{modalMovie.año} • Sugerido por {modalMovie.suggeridoPor}</p>
                <div className="mt-3"><RatingStars initial={0} onChange={v => setRating(v)} /></div>
                <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Comentario (opcional)" className="w-full mt-2 p-2 rounded bg-bgMid" />
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button onClick={confirmMarkAsViewed} className="btn-primary flex-1">Confirmar y calificar</button>
              <button onClick={skipMarkAsViewed} className="btn-secondary">Marcar sin calificar</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
