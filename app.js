// --- 1. MARCAR PENDIENTES COMO "C" ---
function marcarTodosConformes() {
  if (!Array.isArray(window.CHECKLIST_ITEMS) && typeof CHECKLIST_ITEMS === 'undefined') {
    return;
  }
  const items = typeof CHECKLIST_ITEMS !== 'undefined' ? CHECKLIST_ITEMS : window.CHECKLIST_ITEMS;

  if (typeof estadoChecklist === 'object' && estadoChecklist !== null) {
    items.forEach((item, idx) => {
      const key = item.id || idx;
      if (!estadoChecklist[key]) {
        estadoChecklist[key] = 'C';
      }
    });
  }

  if (typeof renderChecklist === 'function') {
    renderChecklist();
  }
  if (typeof actualizarProgreso === 'function') {
    actualizarProgreso();
  }
  if (typeof verificarBloqueoCritico === 'function') {
    verificarBloqueoCritico();
  }
}

// --- 2. LIENZO DE FIRMA TÁCTIL ---
(function initFirmaTactil() {
  const canvas = document.getElementById('sig-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let dibujando = false;

  function ajustarTamanoCanvas() {
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const imagenPrevia = canvas.width > 0 && canvas.height > 0
      ? ctx.getImageData(0, 0, canvas.width, canvas.height)
      : null;

    canvas.width = Math.round(rect.width);
    canvas.height = Math.round(rect.height);

    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a';

    if (imagenPrevia) {
      ctx.putImageData(imagenPrevia, 0, 0);
    }
  }

  function obtenerCoordenadas(e) {
    const rect = canvas.getBoundingClientRect();
    const punto = e.touches && e.touches.length > 0
      ? e.touches[0]
      : (e.changedTouches && e.changedTouches.length > 0 ? e.changedTouches[0] : e);

    return {
      x: punto.clientX - rect.left,
      y: punto.clientY - rect.top
    };
  }

  function empezarTrazo(e) {
    if (e.cancelable) e.preventDefault();
    ajustarTamanoCanvas();
    const { x, y } = obtenerCoordenadas(e);
    dibujando = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
  }

  function moverTrazo(e) {
    if (!dibujando) return;
    if (e.cancelable) e.preventDefault();
    const { x, y } = obtenerCoordenadas(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function terminarTrazo(e) {
    if (!dibujando) return;
    if (e && e.cancelable) e.preventDefault();
    dibujando = false;
    ctx.closePath();
  }

  canvas.style.touchAction = 'none';
  ajustarTamanoCanvas();
  window.addEventListener('resize', ajustarTamanoCanvas);

  canvas.addEventListener('touchstart', empezarTrazo, { passive: false });
  canvas.addEventListener('touchmove', moverTrazo, { passive: false });
  window.addEventListener('touchend', terminarTrazo, { passive: false });
  window.addEventListener('touchcancel', terminarTrazo, { passive: false });

  canvas.addEventListener('mousedown', empezarTrazo);
  canvas.addEventListener('mousemove', moverTrazo);
  window.addEventListener('mouseup', terminarTrazo);

  window.limpiarFirma = function limpiarFirma() {
    ajustarTamanoCanvas();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
})();
