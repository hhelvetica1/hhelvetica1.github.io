// Dibuja los trabajos de trabajos.js y hace que las letras de "helvetica" cambien de tipografía.

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const TIPOS = { web: 'web', logos: 'logos', flyers: 'flyers', visuales: 'visuales', merch: 'merch' };
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tactil = matchMedia('(hover: none)').matches;

// ---------- Las letras ----------

// Tipografías que se "prueba" cada letra. Se cargan solo con las letras de "helvetica".
const FUENTES = [
  { familia: "'Bungee'", peso: 400, estilo: 'normal' },
  { familia: "'Climate Crisis'", peso: 400, estilo: 'normal' },
  { familia: "'Fraunces'", peso: 900, estilo: 'italic' },
  { familia: "'Instrument Serif'", peso: 400, estilo: 'italic' },
  { familia: "'Major Mono Display'", peso: 400, estilo: 'normal' },
  { familia: "'Monoton'", peso: 400, estilo: 'normal' },
  { familia: "'Pirata One'", peso: 400, estilo: 'normal' },
  { familia: "'Rubik Mono One'", peso: 400, estilo: 'normal' },
];

function ponerFuente(letra, fuente) {
  letra.style.fontFamily = fuente ? fuente.familia : '';
  letra.style.fontWeight = fuente ? fuente.peso : '';
  letra.style.fontStyle = fuente ? fuente.estilo : '';
}

function otraFuente(letra) {
  let f;
  do f = FUENTES[Math.floor(Math.random() * FUENTES.length)];
  while (FUENTES.length > 1 && letra.style.fontFamily === f.familia);
  return f;
}

async function letrasQueCambian() {
  const nombre = document.querySelector('.nombre');
  const letras = [...nombre.querySelectorAll('span')];

  // Cada letra guarda el ancho que tiene en Helvetica, así la palabra no salta.
  letras.forEach((l) => {
    const px = parseFloat(getComputedStyle(nombre).fontSize);
    l.style.width = `${l.getBoundingClientRect().width / px}em`;
  });

  const cargas = FUENTES.map((f) => document.fonts.load(`${f.estilo} ${f.peso} 1em ${f.familia}`, 'helvetica'));
  await Promise.race([Promise.allSettled(cargas), new Promise((r) => setTimeout(r, 1500))]);

  const vuelta = new Map();
  const cambiar = (l, ms) => {
    ponerFuente(l, otraFuente(l));
    clearTimeout(vuelta.get(l));
    vuelta.set(l, setTimeout(() => ponerFuente(l, null), ms));
  };

  letras.forEach((l) => {
    l.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') cambiar(l, 1400); });
    l.addEventListener('pointerdown', () => cambiar(l, 1800));
  });

  // Una sola vez al entrar: cada letra pasa por varias tipografías y vuelve a Helvetica.
  if (!sinMovimiento) {
    letras.forEach((l, i) => {
      for (let paso = 0; paso < 6; paso++) {
        setTimeout(() => ponerFuente(l, paso === 5 ? null : otraFuente(l)), 300 + i * 70 + paso * 90);
      }
    });
  }

  document.getElementById('pista').textContent = tactil ? 'tocá las letras' : 'pasá el mouse por las letras';
}

// ---------- Trabajos ----------

const trabajos = (window.TRABAJOS || []).filter((t) => t && t.titulo && t.imagenes?.length);
const grilla = document.getElementById('grilla');
const filtros = document.getElementById('filtros');
let filtro = 'todo';

function dibujarFiltros() {
  const hay = [...new Set(trabajos.map((t) => t.tipo))].filter((t) => TIPOS[t]);
  const opciones = ['todo', ...Object.keys(TIPOS).filter((t) => hay.includes(t) || t === filtro)];
  filtros.innerHTML = opciones.map((t) => `
    <button data-filtro="${t}" aria-pressed="${t === filtro}">${t === 'todo' ? 'todo' : TIPOS[t]}</button>`).join('');
}

function dibujarTrabajos() {
  const vistos = trabajos.filter((t) => filtro === 'todo' || t.tipo === filtro);
  grilla.innerHTML = vistos.map((t) => `
    <li class="${t.grande ? 'grande' : ''}">
      <button class="trabajo" data-i="${trabajos.indexOf(t)}">
        <img src="${esc(t.imagenes[0])}" alt="${esc(t.titulo)}" loading="lazy">
        <span class="t-titulo">${esc(t.titulo)}</span>
        <span class="t-meta">${esc(TIPOS[t.tipo] || t.tipo)}${t.anio ? `, ${esc(t.anio)}` : ''}</span>
      </button>
    </li>`).join('') || `
    <li class="vacio">todavía no subí trabajos de esto. si querés uno, <a href="https://instagram.com/hhelvetica1" target="_blank" rel="noopener">escribime</a>.</li>`;
  dibujarFiltros();
}

function filtrar(tipo) {
  filtro = tipo;
  dibujarTrabajos();
}

filtros.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-filtro]');
  if (b) filtrar(b.dataset.filtro);
});

document.querySelector('.servicios').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-tipo]');
  if (!b) return;
  filtrar(b.dataset.tipo);
  document.getElementById('trabajos').scrollIntoView({ behavior: sinMovimiento ? 'auto' : 'smooth' });
});

// ---------- Visor de un trabajo ----------

const visor = document.getElementById('visor');

function abrir(t) {
  document.getElementById('visor-fotos').innerHTML = t.imagenes
    .map((src, i) => `<img src="${esc(src)}" alt="${esc(t.titulo)}, imagen ${i + 1}">`).join('');
  document.getElementById('visor-titulo').textContent = t.titulo;
  document.getElementById('visor-meta').textContent = `${TIPOS[t.tipo] || t.tipo}${t.anio ? `, ${t.anio}` : ''}`;
  document.getElementById('visor-texto').textContent = t.texto || '';
  const link = document.getElementById('visor-link');
  link.hidden = !t.link;
  if (t.link) link.href = t.link;
  visor.showModal();
  visor.querySelector('.visor-fotos').scrollTop = 0;
}

grilla.addEventListener('click', (e) => {
  const b = e.target.closest('button.trabajo');
  if (b) abrir(trabajos[Number(b.dataset.i)]);
});
document.getElementById('cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });

dibujarTrabajos();
letrasQueCambian();
