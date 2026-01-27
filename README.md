# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Fase 1 — Versión local (HTML + CSS + JS)

He añadido una maqueta funcional local en `phase1/` para practicar la lógica básica sin React ni backend.

- Archivos: [phase1/index.html](phase1/index.html), [phase1/style.css](phase1/style.css), [phase1/app.js](phase1/app.js)
- Funcionalidad: agregar película (texto), lista de pendientes, marcar como vista, lista de vistas, eliminar, persistencia local (`localStorage`).

Para probarla, abre el archivo [phase1/index.html](phase1/index.html) en tu navegador.

---

## Configuración local del proyecto (desarrollo)

1. Copiá el archivo `.env.example` a `.env` y completá las variables necesarias:

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_DATABASE_URL=https://your_project_id-default-rtdb.firebaseio.com

VITE_TMDB_API_KEY=your_tmdb_key
VITE_TMDB_BASE_URL=https://api.themoviedb.org/3
VITE_TMDB_IMAGE_BASE=https://image.tmdb.org/t/p/w500
```

2. Instalar dependencias (ya ejecutado en este repo):

```bash
npm install
```

3. Iniciar servidor de desarrollo:

```bash
npm run dev
```

4. Si usás Firebase: creá un proyecto en https://console.firebase.google.com/ y pegá las credenciales en `.env`.

5. El primer acceso pedirá elegir `Usuario 1` o `Usuario 2` — esa selección se guarda en `localStorage`.

6. Para subir cambios a GitHub ya hay un remoto configurado. Si querés crear otro remoto, ejecutá:

```bash
git remote add origin https://github.com/TU-USUARIO/movie-checklist.git
git push -u origin main
```


