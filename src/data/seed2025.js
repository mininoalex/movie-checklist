// Seed list provided by user: 10 popular 2025 titles with image search URLs.
// NOTE: the provided URLs are Google image search pages (not direct image URLs).
// Image rendering requires direct image URLs; we store the provided links as posterUrl.

const seed2025 = [
  { id: '2025-1', nombre: 'Superman', año: 2025, posterUrl: 'https://www.google.com/search?q=Superman+2025+pelicula+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-2', nombre: 'Weapons', año: 2025, posterUrl: 'https://www.google.com/search?q=Weapons+2025+movie+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-3', nombre: 'Los pecadores (Sinners)', año: 2025, posterUrl: 'https://www.google.com/search?q=Los+pecadores+2025+pelicula+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-4', nombre: 'One Battle After Another', año: 2025, posterUrl: 'https://www.google.com/search?q=Una+batalla+tras+otra+2025+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-5', nombre: 'Jurassic World: El renacer', año: 2025, posterUrl: 'https://www.google.com/search?q=Jurassic+World+El+renacer+2025+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-6', nombre: 'Frankenstein', año: 2025, posterUrl: 'https://www.google.com/search?q=Frankenstein+2025+pelicula+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-7', nombre: 'Happy Gilmore 2', año: 2025, posterUrl: 'https://www.google.com/search?q=Happy+Gilmore+2+2025+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-8', nombre: 'Thunderbolts', año: 2025, posterUrl: 'https://www.google.com/search?q=Thunderbolts+2025+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-9', nombre: 'Mission: Impossible – The Final Reckoning', año: 2025, posterUrl: 'https://www.google.com/search?q=Mission+Impossible+The+Final+Reckoning+2025+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
  { id: '2025-10', nombre: 'F1: La película (F1)', año: 2025, posterUrl: 'https://www.google.com/search?q=F1+the+movie+2025+poster&tbm=isch', suggeridoPor: 'alex', prioridad: 'alta', estado: 'pendiente', fechaAgregado: Date.now(), fechaVista: null, calificaciones: { alex: null, paula: null } },
];

export default seed2025;
