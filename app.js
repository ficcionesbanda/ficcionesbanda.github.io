// Dibuja las fechas de fechas.js: las próximas arriba, las pasadas en un desplegable.

const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function leerFecha(texto) {
  const [a, m, d] = String(texto).split('-').map(Number);
  if (!a || !m || !d) return null;
  return new Date(a, m - 1, d);
}

function fila(f, pasada) {
  const d = leerFecha(f.fecha);
  const dia = `<span class="dia">${DIAS[d.getDay()]}</span><span class="num">${d.getDate()}</span><span class="mes">${MESES[d.getMonth()]}${d.getFullYear() !== new Date().getFullYear() ? ` ${d.getFullYear()}` : ''}</span>`;
  const detalle = [f.hora && `${esc(f.hora)} h`, f.con && `con ${esc(f.con)}`, f.nota && esc(f.nota)].filter(Boolean).join(' · ');
  const boton = !pasada && f.entradas
    ? `<a class="entradas" href="${esc(f.entradas)}" target="_blank" rel="noopener">entradas ↗</a>`
    : '';
  return `<li class="fecha${pasada ? ' vieja' : ''}">
    <time datetime="${esc(f.fecha)}">${dia}</time>
    <div class="donde"><b>${esc(f.lugar)}</b><span>${esc(f.ciudad)}</span>${detalle ? `<small>${detalle}</small>` : ''}</div>
    ${boton}
  </li>`;
}

function dibujarFechas() {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const todas = (window.FECHAS ?? []).filter((f) => f && leerFecha(f.fecha));
  const proximas = todas.filter((f) => leerFecha(f.fecha) >= hoy).sort((a, b) => leerFecha(a.fecha) - leerFecha(b.fecha));
  const pasadas = todas.filter((f) => leerFecha(f.fecha) < hoy).sort((a, b) => leerFecha(b.fecha) - leerFecha(a.fecha));

  document.getElementById('proximas').innerHTML = proximas.length
    ? proximas.map((f) => fila(f, false)).join('')
    : '<li class="vacio">por ahora no hay fechas. pronto anunciamos, seguinos en <a href="https://www.instagram.com/ficcionesbanda/" target="_blank" rel="noopener">instagram</a>.</li>';

  document.getElementById('pasadas').innerHTML = pasadas.map((f) => fila(f, true)).join('');
  document.getElementById('pasadas-caja').hidden = !pasadas.length;
}

dibujarFechas();
