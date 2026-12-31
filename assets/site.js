(() => {
  const root = document.documentElement;
  const button = document.getElementById('theme');
  let saved; try { saved = localStorage.getItem('cida-theme'); } catch (_) {}
  const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = saved === 'dark' || saved === 'light' ? saved : dark ? 'dark' : 'light';
  if (button) {
    button.hidden = false;
    const update = () => {button.textContent = root.dataset.theme === 'dark' ? 'Tema claro' : 'Tema escuro';};
    update(); button.addEventListener('click', () => {root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';try { localStorage.setItem('cida-theme',root.dataset.theme); } catch (_) {} update();});
  }
  const input = document.getElementById('search');
  const entries = Array.from(document.querySelectorAll('#entries .tile'));
  const message = document.getElementById('no-results');
  if (input && entries.length) {
    input.parentElement.hidden = false;
    const norm = x => x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    input.addEventListener('input', () => {const q = norm(input.value.trim());let found=0;entries.forEach(e=>{e.hidden=!norm(e.textContent).includes(q);if(!e.hidden)found++;});if(message)message.hidden=found!==0;});
  }
})();
