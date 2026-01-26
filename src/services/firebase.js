// Firebase initialization helper (template).
// Fill values in a .env file and restart dev server.
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
};

let app = null;
let database = null;

export function initFirebase() {
  if (!app) {
    if (!firebaseConfig.apiKey) {
      console.warn('Firebase API key not found. Please set VITE_FIREBASE_API_KEY in .env');
      return null;
    }
    app = initializeApp(firebaseConfig);
    database = getDatabase(app);
  }
  return { app, database };
}

export function getDatabaseInstance(){
  if(!database) initFirebase();
  return database;
}
