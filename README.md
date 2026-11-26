# ficciones · web

La página de la banda: fechas y el EP «te perdiste todo». Es HTML, CSS y JS sin nada que instalar ni compilar.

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

## Verla

Abrí `index.html` en el navegador. El reproductor de Bandcamp solo carga cuando la página está publicada o servida por http, no al abrir el archivo directo.

## Archivos

- `index.html`: el contenido (textos, tracklist, links).
- `fechas.js`: las fechas.
- `app.js`: dibuja las fechas.
- `estilo.css`: el diseño (colores sacados de la tapa).
- `img/te-perdiste-todo.jpg`: la tapa del EP.
