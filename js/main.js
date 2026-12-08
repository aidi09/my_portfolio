const cur = document.getElementById('cur');
const ring = document.getElementById('curRing');
document.addEventListener('mousemove', e => {
  cur.style.left = e.clientX + 'px'; cur.style.top = e.clientY + 'px';
  ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px';
});

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.stat-card, .skill-item, .about-text p, .coffee-card, .yt-wrapper').forEach(el => {
  el.classList.add('fade-up');
  obs.observe(el);
});
