(function () {
  'use strict';

  const apiBaseUrl = 'http://127.0.0.1:3001';
  const botonInicializar = document.querySelector('#btnInicializar');
  const estadoInicializacion = document.querySelector('#estadoInicializacion');
  const botonBuscarCursos = document.querySelector('#btnBuscarCursos');
  const estadoBusqueda = document.querySelector('#estadoBusqueda');
  const listaCursos = document.querySelector('#listaCursos');
  const overlayDemo = document.querySelector('#overlayDemo');
  const botonCerrarOverlay = document.querySelector('#btnCerrarOverlay');
  const botonAccionProtegida = document.querySelector('#btnAccionProtegida');
  const estadoAccionProtegida = document.querySelector('#estadoAccionProtegida');

  window.setTimeout(() => {
    botonInicializar.disabled = false;
    estadoInicializacion.textContent = 'Interfaz lista para procesar.';
  }, 500);

  botonInicializar.addEventListener('click', () => {
    estadoInicializacion.textContent = 'Estado procesado correctamente.';
  });

  botonBuscarCursos.addEventListener('click', async () => {
    estadoBusqueda.hidden = false;
    estadoBusqueda.textContent = 'Cargando cursos...';
    listaCursos.replaceChildren();

    const response = await fetch(`${apiBaseUrl}/api/cursos?tecnologia=Azure`);
    const body = await response.json();

    for (const curso of body.data.slice(0, 3)) {
      const item = document.createElement('li');
      item.textContent = curso.titulo;
      listaCursos.append(item);
    }

    estadoBusqueda.hidden = true;
  });

  botonCerrarOverlay.addEventListener('click', () => {
    overlayDemo.hidden = true;
  });

  botonAccionProtegida.addEventListener('click', () => {
    estadoAccionProtegida.textContent = 'Acción protegida ejecutada.';
  });
}());
