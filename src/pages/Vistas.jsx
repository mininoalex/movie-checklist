import React from 'react';
import { useMovies } from '../context/MoviesContext';

export default function Vistas(){
  const { movies, loading } = useMovies();
  const vistas = movies.filter(m => m.estado === 'vista');

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold">Vistas</h2>
      {loading && <p className="muted">Cargando...</p>}
      {!loading && vistas.length === 0 && <p className="muted">No hay películas vistas aún.</p>}
      <ul className="mt-4 space-y-3">
        {vistas.map(m => (
          <li key={m.id} className="p-3 bg-bgMid rounded-lg">
            <div className="flex justify-between">
              <div>
                <div className="font-medium">{m.nombre} <span className="text-sm muted">({m.año})</span></div>
                <div className="text-sm muted">Visto el: {m.fechaVista || '-'}</div>
              </div>
              <div className="text-sm muted">Promedio: {/* placeholder */} {m.calificaciones? '—' : '—'}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
