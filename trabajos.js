/*
  TRABAJOS DEL PORTFOLIO
  ======================
  Cada trabajo es un bloque { ... } adentro de la lista. Los primeros salen primero.
  Para agregar uno: copiá el ejemplo de abajo, sacale las barras y completalo.

  - titulo:   nombre del trabajo.
  - tipo:     uno de estos: "web", "logos", "flyers", "visuales", "merch".
              (es lo que usa el filtro de "qué hago").
  - anio:     año del trabajo.
  - texto:    una o dos líneas contando qué hiciste. Opcional.
  - imagenes: fotos dentro de la carpeta img/trabajos. La primera es la tapa.
              Mejor en .jpg y de menos de 2000 px de ancho, así carga rápido.
  - link:     si el trabajo está online (una web, un instagram). Opcional.
  - grande:   true si querés que ocupe más lugar en la grilla. Opcional.

  Ejemplo:

  {
    titulo: "flyer fecha en la bodega",
    tipo: "flyers",
    anio: 2026,
    texto: "flyer y versión historia para la fecha de diciembre.",
    imagenes: ["img/trabajos/bodega-1.jpg", "img/trabajos/bodega-2.jpg"],
    link: "https://instagram.com/...",
    grande: false,
  },
*/

window.TRABAJOS = [
  {
    titulo: "ficciones",
    tipo: "web",
    anio: 2026,
    texto: "la web de la banda: el ep «te perdiste todo», sus temas, fechas y merch. hecha a mano y pensada para el celu.",
    imagenes: ["img/trabajos/ficciones-1.jpg", "img/trabajos/ficciones-2.jpg"],
    link: "https://ficcionesbanda.github.io/",
    grande: true,
  },
];
