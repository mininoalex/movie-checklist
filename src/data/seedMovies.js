// Seed data: 10 movies (mix clásicos y modernos).
// Poster URLs use placeholder images with title (replace with real poster URLs if desired).
const basePlaceholder = (title, year) => `https://via.placeholder.com/400x600.png?text=${encodeURIComponent(title+' ('+year+')')}`;

export const seedMovies = [
  {
    id: 'seed-1', nombre: 'Inception', año: 2010,
    posterUrl: basePlaceholder('Inception',2010), suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*10, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-2', nombre: 'The Matrix', año: 1999,
    posterUrl: basePlaceholder('The Matrix',1999), suggeridoPor: 'paula', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*20, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-3', nombre: 'Parasite', año: 2019,
    posterUrl: basePlaceholder('Parasite',2019), suggeridoPor: 'alex', prioridad: 'media', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*5, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-4', nombre: 'The Godfather', año: 1972,
    posterUrl: basePlaceholder('The Godfather',1972), suggeridoPor: 'paula', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*200, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-5', nombre: 'Casablanca', año: 1942,
    posterUrl: basePlaceholder('Casablanca',1942), suggeridoPor: 'alex', prioridad: 'baja', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*500, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-6', nombre: 'Pulp Fiction', año: 1994,
    posterUrl: basePlaceholder('Pulp Fiction',1994), suggeridoPor: 'paula', prioridad: 'media', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*150, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-7', nombre: 'Spirited Away', año: 2001,
    posterUrl: basePlaceholder('Spirited Away',2001), suggeridoPor: 'alex', prioridad: 'media', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*90, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-8', nombre: 'The Shawshank Redemption', año: 1994,
    posterUrl: basePlaceholder('The Shawshank Redemption',1994), suggeridoPor: 'paula', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*300, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-9', nombre: 'The Dark Knight', año: 2008,
    posterUrl: basePlaceholder('The Dark Knight',2008), suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*60, fechaVista: null, calificaciones: { alex: null, paula: null }
  },
  {
    id: 'seed-10', nombre: 'Citizen Kane', año: 1941,
    posterUrl: basePlaceholder('Citizen Kane',1941), suggeridoPor: 'paula', prioridad: 'baja', estado: 'pendiente', fechaAgregado: Date.now()-1000*60*60*24*1000, fechaVista: null, calificaciones: { alex: null, paula: null }
  }
];

export default seedMovies;
