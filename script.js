// Rolagem suave já é feita pelo CSS; aqui só destacamos o link da seção atual no menu.
const links = document.querySelectorAll('nav a');
const obs = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.style.color = a.hash === '#' + e.target.id ? 'var(--blue)' : '');
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => obs.observe(s));
