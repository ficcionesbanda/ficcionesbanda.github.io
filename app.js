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

  const lista = document.getElementById('proximas');
  lista.innerHTML = proximas.map((f) => fila(f, false)).join('');
  lista.hidden = !proximas.length;

  document.getElementById('pasadas').innerHTML = pasadas.map((f) => fila(f, true)).join('');
  document.getElementById('pasadas-caja').hidden = !pasadas.length;

  // sin ninguna fecha cargada, se esconde la sección entera y su link del menú
  const sinFechas = !todas.length;
  document.getElementById('fechas').hidden = sinFechas;
  document.querySelectorAll('a[href="#fechas"]').forEach((a) => { a.hidden = sinFechas; });
}

dibujarFechas();

// Merch de merch.js
const INSTAGRAM = 'https://www.instagram.com/ficcionesbanda/';

function dibujarMerch() {
  const lista = (window.MERCH ?? []).filter((m) => m && m.nombre);
  const el = document.getElementById('lista-merch');
  // sin merch cargado, se esconde la sección entera y su link del menú
  const sinMerch = !lista.length;
  document.getElementById('merch').hidden = sinMerch;
  document.querySelectorAll('a[href="#merch"]').forEach((a) => { a.hidden = sinMerch; });
  if (sinMerch) return;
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

// Logo: sigue apenas al mouse por la portada, corriéndose unos px e inclinándose un poco.
function logoQueSigue() {
  const portada = document.querySelector('.portada');
  const logo = document.querySelector('.logo');
  if (!portada || !logo) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!matchMedia('(hover: hover)').matches) return;

  const CORRE = 10;   // px que se corre como mucho
  const INCLINA = 4;  // grados que se inclina como mucho
  const actual = { x: 0, y: 0 };
  const objetivo = { x: 0, y: 0 };
  let cuadro = null;

  function paso() {
    actual.x += (objetivo.x - actual.x) * 0.06;
    actual.y += (objetivo.y - actual.y) * 0.06;
    const quieto = Math.abs(objetivo.x - actual.x) < 0.001 && Math.abs(objetivo.y - actual.y) < 0.001;
    if (quieto) { actual.x = objetivo.x; actual.y = objetivo.y; }
    logo.style.transform =
      `translate(${(actual.x * CORRE).toFixed(2)}px, ${(actual.y * CORRE).toFixed(2)}px) ` +
      `rotateY(${(actual.x * INCLINA).toFixed(2)}deg) rotateX(${(-actual.y * INCLINA).toFixed(2)}deg)`;
    cuadro = quieto ? null : requestAnimationFrame(paso);
  }

  function ir(x, y) {
    objetivo.x = x;
    objetivo.y = y;
    if (!cuadro) cuadro = requestAnimationFrame(paso);
  }

  // posición del mouse respecto al centro del logo, de -1 a 1
  portada.addEventListener('mousemove', (e) => {
    const r = logo.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2);
    const y = (e.clientY - (r.top + r.height / 2)) / (window.innerHeight / 2);
    ir(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
  });
  portada.addEventListener('mouseleave', () => ir(0, 0));
}

logoQueSigue();
