// ===================================================
// Portfolio Majo — comportamiento
// ===================================================

// 1) Menú hamburguesa en celular
const botonMenu = document.querySelector('.menu-boton');
const menu = document.querySelector('#menu');

botonMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  botonMenu.setAttribute('aria-expanded', abierto);
  botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
});

// Al tocar un link del menú, se cierra
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('abierto');
    botonMenu.setAttribute('aria-expanded', false);
    botonMenu.setAttribute('aria-label', 'Abrir menú');
  });
});

// 2) Línea debajo del encabezado cuando se hace scroll
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  header.classList.toggle('con-sombra', window.scrollY > 10);
});

// 3) Año actual en el pie de página
document.querySelector('#anio').textContent = new Date().getFullYear();

// 4) Cerrar el menú con Escape o tocando fuera
function cerrarMenu() {
  menu.classList.remove('abierto');
  botonMenu.setAttribute('aria-expanded', false);
  botonMenu.setAttribute('aria-label', 'Abrir menú');
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('abierto')) {
    cerrarMenu();
    botonMenu.focus();
  }
});
document.addEventListener('click', (e) => {
  if (menu.classList.contains('abierto') && !menu.contains(e.target) && !botonMenu.contains(e.target)) {
    cerrarMenu();
  }
});
