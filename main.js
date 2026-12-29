// Amplia a tela clicada. Sem JavaScript, o link abre a imagem direto.
const zoom = document.getElementById('zoom');
if (zoom.showModal) {
  const img = zoom.querySelector('img');
  const telas = [...document.querySelectorAll('.gal a')];
  let atual = 0;
  const mostrar = (i) => {
    atual = (i + telas.length) % telas.length;
    img.src = telas[atual].href;
    img.alt = telas[atual].querySelector('img').alt;
  };
  telas.forEach((a, i) => a.addEventListener('click', (e) => {
    e.preventDefault();
    mostrar(i);
    zoom.showModal();
  }));
  zoom.addEventListener('click', () => zoom.close());
  zoom.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') mostrar(atual + 1);
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
  });
}
