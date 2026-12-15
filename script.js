document.getElementById('ano').textContent = new Date().getFullYear();
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
  }), {threshold: .15});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
const formOrcamento = document.getElementById('form-orcamento');
if (formOrcamento) {
  formOrcamento.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const projeto = document.getElementById('projeto').value.trim();
    const texto = `Olá! Meu nome é ${nome}. Meu WhatsApp é ${whatsapp}. Quero um orçamento para: ${projeto}`;
    window.open(`https://wa.me/5511925302313?text=${encodeURIComponent(texto)}`, '_blank');
  });
}
