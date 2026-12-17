/*
  TRABAJOS DEL PORTFOLIO
  ======================
  Cada trabajo es un bloque { ... } adentro de la lista. Los primeros salen primero.
  Para agregar uno: copiá el ejemplo de abajo, sacale las barras y completalo.

  - titulo:   nombre del trabajo.
  - tipo:     uno de estos: "web", "logos", "flyers", "portadas", "visuales", "merch".
              (es lo que usa el filtro de "qué hago").
  - anio:     año del trabajo. Opcional.
  - texto:    una o dos líneas contando qué hiciste. Opcional.
  - imagenes: fotos dentro de la carpeta img/trabajos. La primera es la tapa.
              En la grilla se ven en formato 1080x1350 (4:5).
  - link:     si el trabajo está online (una web, un instagram). Opcional.
  - grande:   true si querés que ocupe más lugar en la grilla. Opcional.
  - entero:   true si la tapa no es 4:5 (por ejemplo una portada cuadrada)
              y querés que se vea entera, sin recortar. Opcional.

  Ejemplo:

  {
    titulo: "flyer fecha en la bodega",
    tipo: "flyers",
    anio: 2026,
    texto: "flyer para la fecha de diciembre.",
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
    imagenes: ["img/trabajos/ficciones-tapa.jpg", "img/trabajos/ficciones-1.jpg", "img/trabajos/ficciones-2.jpg"],
    link: "https://ficcionesbanda.github.io/",
  },
  {
    titulo: "gun club: ficciones, gilda manson y leittt",
    tipo: "flyers",
    imagenes: ["img/trabajos/gun-club-1.jpg"],
  },
  {
    titulo: "aniversario de dinorah",
    tipo: "flyers",
    imagenes: ["img/trabajos/dinorah-aniversario-1.jpg", "img/trabajos/dinorah-aniversario-2.jpg"],
  },
  {
    titulo: "día de muertos",
    tipo: "flyers",
    imagenes: ["img/trabajos/dia-de-muertos-1.jpg"],
  },
  {
    titulo: "debut de digitalis",
    tipo: "flyers",
    imagenes: ["img/trabajos/digitalis-debut-1.jpg"],
  },
  {
    titulo: "ileso, peor, courrières y los sentimientos",
    tipo: "flyers",
    imagenes: ["img/trabajos/courrieres-ileso-1.jpg"],
  },
  {
    titulo: "mishta prod",
    tipo: "logos",
    imagenes: ["img/trabajos/mishta-prod-1.jpg", "img/trabajos/mishta-prod-2.jpg"],
  },
  {
    titulo: "ficciones",
    tipo: "logos",
    texto: "logo de la banda.",
    imagenes: ["img/trabajos/logo-ficciones-1.jpg", "img/trabajos/logo-ficciones-2.jpg"],
  },
  {
    titulo: "eqle",
    tipo: "portadas",
    texto: "portada de single.",
    imagenes: ["img/trabajos/eqle-1.jpg"],
    entero: true,
  },
  {
    titulo: "mirándonos, last dance",
    tipo: "portadas",
    texto: "portada de single.",
    imagenes: ["img/trabajos/mirandonos-1.jpg"],
    entero: true,
  },
  {
    titulo: "te perdiste todo",
    tipo: "portadas",
    texto: "portada del ep de ficciones.",
    imagenes: ["img/trabajos/te-perdiste-todo-portada-1.jpg"],
    entero: true,
  },
  {
    titulo: "remera de ficciones",
    tipo: "merch",
    texto: "diseño de remera: frente y espalda.",
    imagenes: ["img/trabajos/remera-ficciones-1.jpg"],
    entero: true,
  },
  {
    titulo: "recital 360",
    tipo: "flyers",
    imagenes: ["img/trabajos/recital-360-1.jpg"],
  },
  {
    titulo: "sombra club con leitt y gilda manson",
    tipo: "flyers",
    imagenes: ["img/trabajos/sombra-club-leitt-1.jpg"],
  },
  {
    titulo: "frenesí y electricistas",
    tipo: "flyers",
    imagenes: ["img/trabajos/frenesi-1.jpg"],
  },
  {
    titulo: "ficciones en biblioteca juventud moderna",
    tipo: "flyers",
    imagenes: ["img/trabajos/biblioteca-juventud-moderna-1.jpg"],
  },
  {
    titulo: "kimera, ficciones, cálamo y placeres",
    tipo: "flyers",
    imagenes: ["img/trabajos/calamo-1.jpg", "img/trabajos/calamo-2.jpg", "img/trabajos/calamo-3.jpg"],
  },
  {
    titulo: "asamblea emocional",
    tipo: "flyers",
    imagenes: ["img/trabajos/asamblea-emocional-1.jpg", "img/trabajos/asamblea-emocional-2.jpg"],
  },
  {
    titulo: "no te me enojes",
    tipo: "visuales",
    imagenes: ["img/trabajos/no-te-me-enojes-1.jpg"],
  },
  {
    titulo: "oceanario",
    tipo: "flyers",
    imagenes: ["img/trabajos/oceanario-1.jpg"],
  },
  {
    titulo: "clamor",
    tipo: "flyers",
    imagenes: ["img/trabajos/clamor-1.jpg"],
  },
  {
    titulo: "viole vecchio y canal 79",
    tipo: "flyers",
    imagenes: ["img/trabajos/viole-vecchio-1.jpg"],
  },
  {
    titulo: "nos fuimos a gaiman",
    tipo: "flyers",
    imagenes: ["img/trabajos/gaiman-1.jpg"],
  },
  {
    titulo: "para establecer un río",
    tipo: "flyers",
    imagenes: ["img/trabajos/establecer-un-rio-1.jpg"],
  },
  {
    titulo: "cursi no muere",
    tipo: "flyers",
    imagenes: ["img/trabajos/cursi-no-muere-1.jpg"],
  },
  {
    titulo: "dinorah en buenos aires",
    tipo: "flyers",
    imagenes: ["img/trabajos/dinorah-bsas-1.jpg"],
  },
  {
    titulo: "dinorah, asalto a la sex shop y las malas lenguas",
    tipo: "flyers",
    imagenes: ["img/trabajos/dinorah-septiembre-1.jpg"],
  },
  {
    titulo: "digitalis, sara salvia y gilda manson",
    tipo: "flyers",
    imagenes: ["img/trabajos/gilda-manson-1.jpg", "img/trabajos/gilda-manson-2.jpg", "img/trabajos/gilda-manson-3.jpg"],
  },
  {
    titulo: "bruxismo, los sentimientos y hay escarcha",
    tipo: "flyers",
    imagenes: ["img/trabajos/bruxismo-1.jpg"],
  },
  {
    titulo: "ana corona: convocados",
    tipo: "flyers",
    imagenes: ["img/trabajos/ana-corona-1.jpg", "img/trabajos/ana-corona-2.jpg", "img/trabajos/ana-corona-3.jpg"],
  },
  {
    titulo: "presentación de «te perdiste todo»",
    tipo: "flyers",
    imagenes: ["img/trabajos/te-perdiste-todo-1.jpg"],
  },
  {
    titulo: "viandas solidarias",
    tipo: "flyers",
    imagenes: ["img/trabajos/viandas-solidarias-1.jpg"],
  },
];
