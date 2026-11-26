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

// Merch de merch.js
const INSTAGRAM = 'https://www.instagram.com/ficcionesbanda/';

function dibujarMerch() {
  const lista = (window.MERCH ?? []).filter((m) => m && m.nombre);
  const el = document.getElementById('lista-merch');
  if (!lista.length) {
    el.innerHTML = `<li class="vacio">pronto. mientras tanto, preguntanos por <a href="${INSTAGRAM}" target="_blank" rel="noopener">instagram</a>.</li>`;
    return;
  }
  el.innerHTML = lista.map((m) => {
    const link = m.link || INSTAGRAM;
    const foto = m.foto
      ? `<a class="foto" href="${esc(link)}" target="_blank" rel="noopener"><img src="${esc(m.foto)}" alt="${esc(m.nombre)}" loading="lazy"></a>`
      : '';
    const accion = m.agotado
      ? '<span class="etiqueta">agotado</span>'
      : `<a class="comprar" href="${esc(link)}" target="_blank" rel="noopener">${m.link ? 'comprar ↗' : 'pedilo por instagram ↗'}</a>`;
    return `<li class="prenda${m.agotado ? ' agotado' : ''}">
      ${foto}
      <b>${esc(m.nombre)}</b>
      ${m.precio ? `<span class="precio">${esc(m.precio)}</span>` : ''}
      ${m.detalle ? `<small>${esc(m.detalle)}</small>` : ''}
      ${accion}
    </li>`;
  }).join('');
}

dibujarMerch();
