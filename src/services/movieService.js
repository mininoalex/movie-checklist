// movieService: CRUD helpers for Firebase Realtime Database
import { ref, push, set, update, remove, onValue } from 'firebase/database';
import { getDatabaseInstance } from './firebase';

function moviesRef(){
  const db = getDatabaseInstance();
  if(!db) throw new Error('Firebase not initialized. Call initFirebase() or set env vars.');
  return ref(db, 'movies');
}

export function listenMovies(onChange){
  const r = moviesRef();
  return onValue(r, snapshot => {
    const data = snapshot.val() || {};
    const arr = Object.keys(data).map(k => data[k]);
    onChange(arr);
  });
}

export async function addMovie(movie){
  const r = moviesRef();
  const node = push(r);
  movie.id = node.key;
  await set(node, movie);
  return movie;
}

export async function updateMovie(id, patch){
  const db = getDatabaseInstance();
  const r = ref(db, `movies/${id}`);
  await update(r, patch);
}

export async function removeMovie(id){
  const db = getDatabaseInstance();
  const r = ref(db, `movies/${id}`);
  await remove(r);
}
