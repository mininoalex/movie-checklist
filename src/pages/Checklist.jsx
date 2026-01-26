import React from 'react';
import { useMovies } from '../context/MoviesContext';

export default function Checklist(){
  const { movies, loading } = useMovies();

  const pendientes = movies.filter(m => m.estado !== 'vista');

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold">Checklist</h2>
      {loading && <p className="muted">Cargando...</p>}
      {!loading && pendientes.length === 0 && <p className="muted">No hay películas pendientes.</p>}
      <ul className="mt-4 space-y-3">
        {pendientes.map(m => (
          <li key={m.id} className="p-3 bg-bgMid rounded-lg">
            <div className="flex justify-between">
              <div>
                <div className="font-medium">{m.nombre} <span className="text-sm muted">({m.año})</span></div>
                <div className="text-sm muted">Sugerido por: {m.suggeridoPor}</div>
              </div>
              <div className="text-sm muted">{m.prioridad}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
