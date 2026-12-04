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

// 5) Formulario de contacto: se envía a Netlify sin salir de la página
const formulario = document.querySelector('.formulario');
if (formulario) {
  const estado = formulario.querySelector('.formulario__estado');
  const boton = formulario.querySelector('button[type="submit"]');

  formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    boton.disabled = true;
    boton.textContent = 'Enviando…';
    estado.textContent = '';

    try {
      const respuesta = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(formulario)).toString(),
      });
      if (!respuesta.ok) throw new Error(respuesta.status);
      formulario.reset();
      estado.textContent = '¡Gracias! Recibí tu mensaje y te respondo a la brevedad.';
    } catch {
      estado.textContent = 'No se pudo enviar. Escribime directo a majoandrada18@gmail.com.';
    } finally {
      boton.disabled = false;
      boton.textContent = 'Enviar mensaje';
    }
  });
}

// 6) Paginación de proyectos: muestra de a 2 tarjetas por página
const grillaProyectos = document.querySelector('.grilla--proyectos');
const paginacion = document.querySelector('.paginacion');
if (grillaProyectos && paginacion) {
  const POR_PAGINA = 2;
  const tarjetas = [...grillaProyectos.querySelectorAll('.proyecto')];
  const totalPaginas = Math.ceil(tarjetas.length / POR_PAGINA);

  function mostrarPagina(pagina, desplazar) {
    tarjetas.forEach((tarjeta, i) => {
      tarjeta.hidden = Math.floor(i / POR_PAGINA) !== pagina - 1;
    });
    paginacion.querySelectorAll('[data-pagina]').forEach((boton) => {
      const actual = Number(boton.dataset.pagina) === pagina;
      boton.classList.toggle('activa', actual);
      if (actual) boton.setAttribute('aria-current', 'page');
      else boton.removeAttribute('aria-current');
    });
    paginacion.querySelector('.paginacion__anterior').disabled = pagina === 1;
    paginacion.querySelector('.paginacion__siguiente').disabled = pagina === totalPaginas;
    paginacion.dataset.actual = pagina;

    // Si la grilla quedó arriba de la pantalla, vuelve a mostrarla
    if (desplazar && grillaProyectos.getBoundingClientRect().top < 0) {
      grillaProyectos.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  if (totalPaginas > 1) {
    const boton = (texto, clase, etiqueta) =>
      `<button type="button" class="paginacion__boton ${clase}" aria-label="${etiqueta}">${texto}</button>`;
    let html = boton('←', 'paginacion__anterior', 'Página anterior');
    for (let p = 1; p <= totalPaginas; p++) {
      html += `<button type="button" class="paginacion__boton" data-pagina="${p}" aria-label="Página ${p}">${p}</button>`;
    }
    html += boton('→', 'paginacion__siguiente', 'Página siguiente');
    paginacion.innerHTML = html;
    paginacion.hidden = false;

    paginacion.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const actual = Number(paginacion.dataset.actual);
      if (b.dataset.pagina) mostrarPagina(Number(b.dataset.pagina), true);
      else if (b.classList.contains('paginacion__anterior')) mostrarPagina(actual - 1, true);
      else mostrarPagina(actual + 1, true);
    });

    mostrarPagina(1, false);
  }
}
