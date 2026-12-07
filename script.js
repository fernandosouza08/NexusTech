document.getElementById('ano').textContent = new Date().getFullYear();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
  }), {threshold: .15});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
