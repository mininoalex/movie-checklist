(() => {
  const STORAGE_KEY = 'phase1_movies_v1';
  let movies = [];

  const el = id => document.getElementById(id);

  function load(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      movies = raw ? JSON.parse(raw) : [];
    }catch(e){ movies = []; }
  }

  function save(){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }

  function addMovie(title){
    movies.push({ id: Date.now(), title, viewed: false });
    save(); render();
  }

  function toggleViewed(id){
    movies = movies.map(m => m.id === id ? {...m, viewed: !m.viewed } : m);
    save(); render();
  }

  function removeMovie(id){
    movies = movies.filter(m => m.id !== id);
    save(); render();
  }

  function render(){
    const pending = el('pendingList');
    const viewed = el('viewedList');
    pending.innerHTML = '';
    viewed.innerHTML = '';

    if(movies.length === 0){
      pending.innerHTML = '<li class="muted">Sin películas aún — agregá la primera arriba.</li>';
      viewed.innerHTML = '<li class="muted">Aún no hay vistas.</li>';
      return;
    }

    movies.forEach(m => {
      const li = document.createElement('li');
      const left = document.createElement('div');
      left.className = 'item-left';
      const title = document.createElement('div');
      title.className = 'title';
      title.textContent = m.title;
      left.appendChild(title);

      const actions = document.createElement('div');

      const toggleBtn = document.createElement('button');
      toggleBtn.className = 'small-btn';
      toggleBtn.textContent = m.viewed ? 'Desmarcar' : 'Marcar vista';
      toggleBtn.dataset.action = 'toggle';
      toggleBtn.dataset.id = m.id;

      const delBtn = document.createElement('button');
      delBtn.className = 'small-btn';
      delBtn.textContent = 'Eliminar';
      delBtn.dataset.action = 'delete';
      delBtn.dataset.id = m.id;

      actions.appendChild(toggleBtn);
      actions.appendChild(delBtn);

      li.appendChild(left);
      li.appendChild(actions);

      if(m.viewed) viewed.appendChild(li);
      else pending.appendChild(li);
    });
  }

  // Delegated handlers
  function handleClick(e){
    const btn = e.target.closest('button');
    if(!btn) return;
    const action = btn.dataset.action;
    const id = Number(btn.dataset.id);
    if(action === 'toggle') toggleViewed(id);
    if(action === 'delete') removeMovie(id);
  }

  // Init
  document.addEventListener('DOMContentLoaded', () => {
    load(); render();

    el('addForm').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const input = el('movieInput');
      const v = input.value.trim();
      if(!v) return;
      addMovie(v);
      input.value = '';
      input.focus();
    });

    el('pendingList').addEventListener('click', handleClick);
    el('viewedList').addEventListener('click', handleClick);

    el('clearAll').addEventListener('click', () => {
      if(confirm('Borrar todas las películas?')){
        movies = [];
        save(); render();
      }
    });
  });

})();
