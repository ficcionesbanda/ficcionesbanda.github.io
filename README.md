# ficciones · web

La página de la banda: fechas, el EP «te perdiste todo» y el merch. Es HTML, CSS y JS sin nada que instalar ni compilar.

## Cargar fechas

Todo se edita en **`fechas.js`**. Copiá el bloque de ejemplo que está comentado, pegalo dentro de `window.FECHAS = [ ... ]` y cambiá los datos:

```js
window.FECHAS = [
  {
    fecha: '2026-12-20',          // AAAA-MM-DD
    hora: '21:00',                // opcional
    lugar: 'nombre del lugar',
    ciudad: 'mar del plata',
    con: 'banda amiga',           // opcional
    entradas: 'https://...',      // opcional: aparece el botón "entradas"
    nota: 'gratis',               // opcional
  },
];
```

Las fechas se ordenan solas. Cuando pasa el día, se mueven a «fechas pasadas», así que no hace falta borrarlas.

## Cargar merch

Se carga igual que las fechas, pero en **`merch.js`**:

```js
window.MERCH = [
  {
    nombre: 'remera te perdiste todo',
    precio: '$15.000',              // opcional, se muestra tal cual
    foto: 'img/merch/remera.jpg',   // opcional: guardá la foto en img/merch/
    detalle: 'negra · talles s m l xl',
    link: 'https://...',            // opcional: si no hay, el botón lleva al instagram
    agotado: false,                 // true lo muestra en gris con la etiqueta "agotado"
  },
];
```

Mientras la lista esté vacía, la sección «merch» y su link del menú no aparecen. Lo mismo pasa con «fechas» si no hay ninguna cargada.

## La estética

La base de la página es neutra (negro y grises) para que sirva en cualquier etapa. El EP es un capítulo aparte que usa los colores de su tapa: el bloque `<section id="ep">` en `index.html` y la parte «capítulo» de `estilo.css`. Cuando salga lo próximo, se agrega otro bloque así, con su propia tapa y sus colores.

## Verla

Abrí `index.html` en el navegador. El reproductor de Spotify solo carga cuando la página está publicada o servida por http, no al abrir el archivo directo.

## Archivos

- `index.html`: el contenido (textos, tracklist, links).
- `fechas.js`: las fechas.
- `merch.js`: el merch.
- `app.js`: dibuja las fechas.
- `estilo.css`: el diseño (colores sacados de la tapa).
- `img/te-perdiste-todo.jpg`: la tapa del EP.
