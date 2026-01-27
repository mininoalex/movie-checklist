import React, { useState } from 'react';
import { useMovies } from '../context/MoviesContext';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import { FiTrash2, FiStar } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

export default function Vistas(){
  const { movies, loading, update, remove } = useMovies();
  const { user } = useAuth();
  const [ratingMovie, setRatingMovie] = useState(null);
  
  const vistas = movies.filter(m => m.estado === 'vista');
  const sortedVistas = [...vistas].sort((a, b) => (b.fechaVista || 0) - (a.fechaVista || 0));

  const eliminarPelicula = async (id) => {
    if(window.confirm('¿Seguro que querés eliminar esta película?')) {
      await remove(id);
    }
  };

  const calificar = async (movie, rating) => {
    const calificaciones = { ...(movie.calificaciones || {}) };
    calificaciones[user.id] = { estrellas: rating, comentario: (calificaciones[user.id]?.comentario) || '', fechaCalificacion: Date.now() };
    await update(movie.id, { calificaciones });
    setRatingMovie(null);
  };

  const getPromedioCalificacion = (movie) => {
    if(!movie.calificaciones) return null;
    const stars = Object.values(movie.calificaciones).map(r => (r && typeof r === 'object' ? r.estrellas : r)).filter(Boolean);
    if(stars.length === 0) return null;
    return (stars.reduce((a, b) => a + b, 0) / stars.length).toFixed(1);
  };

  const getUserRating = (movie, userId) => {
    return movie.calificaciones?.[userId] || 0;
  };

  const getUserLabel = (userId) => {
    if(userId === 'alex') return 'Alex';
    if(userId === 'paula') return 'Paula';
    return userId;
  };

  const StarRating = ({ movie, userId, isCurrentUser }) => {
    const rating = getUserRating(movie, userId);
    const [hover, setHover] = useState(0);
    
    return (
      <div className="flex items-center gap-1">
        <span className="text-xs muted mr-1">{getUserLabel(userId)}:</span>
        {[1, 2, 3, 4, 5].map(star => (
          <button
            key={star}
            disabled={!isCurrentUser}
            onClick={() => isCurrentUser && calificar(movie, star)}
            onMouseEnter={() => isCurrentUser && setHover(star)}
            onMouseLeave={() => isCurrentUser && setHover(0)}
            className={`${isCurrentUser ? 'cursor-pointer' : 'cursor-default'} transition-transform ${isCurrentUser && 'hover:scale-110'}`}
          >
            {(hover || rating) >= star ? (
              <FaStar className={`${isCurrentUser && hover >= star ? 'text-secondary' : 'text-warning'} text-sm`} />
            ) : (
              <FiStar className="text-textMuted text-sm" />
            )}
          </button>
        ))}
        {rating > 0 && <span className="text-xs muted ml-1">({rating})</span>}
      </div>
    );
  };

  return (
    <div className="p-4 pb-32 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold">⭐ Películas Vistas</h2>
          <p className="text-sm muted mt-1">
            {sortedVistas.length} {sortedVistas.length === 1 ? 'película vista' : 'películas vistas'}
          </p>
        </div>
      </div>

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="muted mt-4">Cargando películas...</p>
        </div>
      )}

      {!loading && sortedVistas.length === 0 && (
        <div className="text-center py-12 bg-bgMid rounded-xl">
          <p className="text-4xl mb-4">⭐</p>
          <p className="text-xl font-semibold mb-2">No hay películas vistas</p>
          <p className="muted">¡Marcá una película como vista para empezar!</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedVistas.map(movie => {
          const promedio = getPromedioCalificacion(movie);
          const alexRating = getUserRating(movie, 'alex');
          const paulaRating = getUserRating(movie, 'paula');
          
          return (
            <div key={movie.id} className="bg-bgMid rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-bgLight">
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
                {promedio && (
                  <div className="absolute top-2 right-2 bg-warning/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <FaStar className="text-white" />
                    <span className="text-white">{promedio}</span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1 line-clamp-2">{movie.nombre}</h3>
                <div className="flex items-center gap-2 text-sm muted mb-2">
                  <span>📅 {movie.año}</span>
                  <span>•</span>
                  <span>👤 {getUserLabel(movie.suggeridoPor)}</span>
                </div>
                
                {movie.fechaVista && (
                  <p className="text-xs muted mb-3">
                    Vista: {format(new Date(movie.fechaVista), "d/M/yyyy")}
                  </p>
                )}

                {/* Calificaciones */}
                <div className="mb-3 p-3 bg-bgDark rounded-lg space-y-2">
                  <StarRating movie={movie} userId="alex" isCurrentUser={user?.id === 'alex'} />
                  <StarRating movie={movie} userId="paula" isCurrentUser={user?.id === 'paula'} />
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => eliminarPelicula(movie.id)}
                    className="flex-1 bg-danger/20 hover:bg-danger/30 text-danger px-3 py-2 rounded-lg transition-colors flex items-center justify-center gap-2 font-medium"
                  >
                    <FiTrash2 /> Eliminar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
