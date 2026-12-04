/* ==========================================================================
   data.js  —  ACÁ EDITÁS TODO EL CONTENIDO DEL CALENDARIO
   --------------------------------------------------------------------------
   Este es el único archivo que necesitás tocar para cargar textos, canciones,
   fotos y videos. El resto (app.js, styles.css, effects.js) es la maquinaria.

   Índice:
     1) CONFIG  → nombre, textos de bienvenida, opciones generales
     2) SIZES   → los 4 tamaños de regalito (podés cambiar sus proporciones)
     3) DAYS    → los 31 regalitos (tamaño, color, fuente y contenido de cada uno)

   Colores de caja disponibles (campo "color"):
     mint · sage · pink · lavender · peach · butter · sky · rose · champagne

   Estilos de letra disponibles (campo "font"):
     romantica  → Great Vibes + Cormorant (caligrafía elegante)
     manuscrita → Caveat (letra a mano, informal)
     cursiva    → Dancing Script (cursiva alegre)
     antigua    → Playfair Display itálica (romántico de libro antiguo)
     parisina   → Parisienne + Cormorant (postal francesa)
     suave      → Satisfy + Quicksand (cursiva moderna y limpia)
     Si no ponés "font", se va rotando solo para que no sea siempre la misma.

   Temas especiales (campo "theme"):
     'default' · 'love' (corazones, rosa) · 'newyear' (dorado, fuegos artificiales)
   ========================================================================== */


/* ──────────────────────────────────────────────────────────────────────────
   1) CONFIG
   ────────────────────────────────────────────────────────────────────────── */
const CONFIG = {
  herName: 'Priscila',
  nickname: 'Chachi',

  // Año y mes del calendario (se usan para los textos y para el desbloqueo por fecha)
  year: 2026,
  month: 12,

  // true  → los regalitos que ya abrió quedan con la tapa corrida (se guarda en su navegador)
  // false → siempre aparecen cerrados. Dejalo en false mientras editás y probás.
  rememberOpened: false,

  // true → en la consola del navegador (F12) avisa si la grilla quedó con huecos
  debug: true,

  // true → destellitos suaves que siguen al cursor (solo en computadora). Ponelo en false para apagarlos.
  cursorSparkles: true,

  // Pantalla de bienvenida
  welcome: {
    enabled: true,
    title: 'Estamos otra vez en diciembre',
    lines: [
      'Esta vez te preparé algo diferente que me costó un poquito.', 
    ],
    button: 'Abrir mi calendario',
  },

  // Encabezado de la página
  header: {
    title: 'Para mi Chachi',
    subtitle: '31 regalitos, todos tuyos mi amor',
    hint: 'Tocá un regalito para abrirlo',
  },

  footer: 'Hecho con mucho amor para mi Princesita',

  // Firma que aparece al pie de cada regalito (se puede cambiar en cada día con "signature")
  signature: 'Te amodoro mamo',

  // Texto que se muestra si un día todavía no tiene contenido
  emptyDay: {
    title: 'Todavía se está preparando',
    text: 'Este regalito aún no está listo, pero va a valer la pena esperar.',
  },
};


/* ──────────────────────────────────────────────────────────────────────────
   2) SIZES  —  TAMAÑOS DE LOS REGALITOS
   --------------------------------------------------------------------------
   Cada tamaño se mide en "casilleros" de la grilla:
     cols = cuántas columnas ocupa,  rows = cuántas filas ocupa.

   Para cambiar el tamaño de UN regalito: andá a su línea en DAYS y cambiá
   size: 'sm' por 'wide', 'tall' o 'big'.

   Para cambiar qué tan grande es cada tipo: modificá los números de acá abajo.
   Ejemplo: big: { cols: 3, rows: 2 } hace los grandes más anchos.

   ⚠ Regla de oro para que no queden huecos: la suma de casilleros de los 31
   regalitos tiene que ser múltiplo de 12 (hoy suma 48). Cada tamaño aporta
   cols × rows casilleros: sm = 1, wide = 2, tall = 2, big = 4.
   Si cambiás un tamaño, compensalo con otro. Con "debug: true", la consola del
   navegador te avisa cuántos huecos quedaron.

   La cantidad de columnas de la grilla (6 en compu, 4 en tablet, 3 en celular)
   se cambia en css/styles.css, buscá "--cols".
   ────────────────────────────────────────────────────────────────────────── */
const SIZES = {
  sm:   { cols: 1, rows: 1 },   // chiquito
  wide: { cols: 2, rows: 1 },   // ancho
  tall: { cols: 1, rows: 2 },   // alto
  big:  { cols: 2, rows: 2 },   // grande
};


/* ──────────────────────────────────────────────────────────────────────────
   3) DAYS  —  LOS 31 REGALITOS
   --------------------------------------------------------------------------
   Campos de cada día:
     day        número del día (1 a 31)
     size       'sm' | 'wide' | 'tall' | 'big'
     color      color de la caja (ver lista arriba)
     font       estilo de letra (opcional)
     theme      'default' | 'love' | 'newyear' (opcional)
     badge      etiqueta chiquita sobre la caja, ej: '15 meses' (opcional)
     title      título grande al abrirlo
     subtitle   frase debajo del título (opcional)
     signature  firma al final (opcional)
     content    lista de bloques. Se muestran en el orden en que los escribas.

   Bloques disponibles dentro de "content":

     { type: 'letter',  text: `Texto…`, signature: 'Tuyo' }
         Carta. Los saltos de línea se respetan; una línea en blanco separa párrafos.

     { type: 'text',    text: `Texto suelto, sin formato de carta` }

     { type: 'quote',   text: 'Una frase', author: 'Quien la dijo' }

     { type: 'spotify', url: 'https://open.spotify.com/track/XXXX' }
         Pegá el link de "Compartir → Copiar enlace" de Spotify. Sirve para
         canciones, álbumes y playlists. Opcional: height: 152 (compacto) o 352.

     { type: 'youtube', url: 'https://www.youtube.com/watch?v=XXXX', start: 30 }
         Pegá el link normal del video. "start" (segundos) es opcional.

     { type: 'photo',   src: 'images/dia-04.jpg', caption: 'Pie de foto' }
         La foto va en la carpeta images/. Se muestra completa, sin recortes.

     { type: 'gallery', images: [ { src: 'images/a.jpg', caption: '…' }, … ] }

     { type: 'voucher', title: 'Vale por una cena', text: '…', note: 'Sin vencimiento' }

     { type: 'stat',    value: '15', label: 'meses juntos' }

     { type: 'deco',    kind: 'dachshund' }     // o 'lily' (el perrito salchicha y el lirio)

     { type: 'html',    html: '<p>HTML propio si querés algo especial</p>' }

   Si dejás "content: []" se muestra el mensaje de CONFIG.emptyDay.
   ────────────────────────────────────────────────────────────────────────── */
const DAYS = [

  /* ── Días de ejemplo (reemplazalos por los tuyos) ───────────────────── */

  {
    day: 1, size: 'wide', color: 'mint', font: 'romantica',
    title: 'Bienvenida, Chachi',
    subtitle: 'El primer regalito',
    content: [
      { type: 'letter', signature: 'Con todo mi corazoncito tiquitito', text:
`Chachi:

Armé este calendario para estar con vos cada día de diciembre. Cada día vas a encontrar alguna que otra cosita que me hizo pensar en vos o tengo ratito queriendo mostrarte solo q no encontraba la forma jeje.

No seas ansiosa. Abrí uno por día y el resto los verás despues, van a estar esperándote.

Gracias por ser mi lugar favorito y lo que más amo en el universo Mamor!` },
    ],
  },

  {
    day: 2, size: 'tall', color: 'pink', font: 'manuscrita',
    title: 'Nuestra canción',
    subtitle: 'Dale play',
    content: [
      { type: 'text', text: 'Siempre suena en mi cabecita cuando pienso en nosotros.' },
      { type: 'spotify', url: 'https://open.spotify.com/intl-es/track/0IHJlE1R2wmJDdhmH63qon?si=03bd474a40aa4969' },
    ],
  },

  {
    day: 3, size: 'sm', color: 'sage', font: 'cursiva',
    title: 'Mirá',
    subtitle: 'Te acordas de esto?',
    content: [
      { type: 'text', text: 'De las primeras cosas que me hicieron pensar en que habia elegido a la nena correcta JAJAJAJA, fue muy divertido seguir viendo cositas como esta junto a vos mi princesita.' },
      { type: 'text', text: 'Fué precioso cuando me los recitaste de memoria, me sorprendió muchito jeje' },
      { type: 'youtube', url: 'https://www.youtube.com/watch?v=3HRkKznJoZA' },
    ],
  },

  {
    day: 4, size: 'sm', color: 'butter', font: 'antigua',
    title: 'Un recuerdito jeje',
    content: [
      { type: 'photo', src: 'images/dia-04.jpg', caption: 'Nosotros al principio, en la placita' },
      { type: 'text', text: 'Todavía me acuerdo de lo feliz que me hizo que pasaramos ese ratito en la placita juntitos y hablaramos de la vida.' },
      { type: 'text', text: 'Fue un moemntito tan lindo de cuando nos conociamos todavía.' },
    ],
  },

  {
    day: 5, size: 'sm', color: 'lavender', font: 'parisina',
    title: 'Cuatro fotitos',
    subtitle: 'Mis favoritas',
    content: [
      { type: 'gallery', images: [
        { src: 'images/dia-05-a.jpg', caption: 'Uno' },
        { src: 'images/dia-05-b.jpg', caption: 'Dos' },
        { src: 'images/dia-05-c.jpg', caption: 'Tres' },
        { src: 'images/dia-05-d.jpg', caption: 'Cuatro' },
      ] },
    ],
  },

  {
    day: 6, size: 'sm', color: 'mint', font: 'suave',
    title: 'Un vale',
    subtitle: 'Para canjear cuando quieras',
    content: [
      { type: 'voucher', title: 'Vale por una cena', note: 'Sin fecha de vencimiento',
        text: 'Elegí vos el lugar y yo me ocupo de todo lo demás.' },
    ],
  },

  {
    day: 7, size: 'sm', color: 'peach', font: 'cursiva',
    title: 'Para vos',
    content: [
      { type: 'deco', kind: 'dachshund' },
      { type: 'quote', text: 'Si el mundo fuera una plaza, yo te elegiría igual.', author: 'Yo, cualquier día' },
    ],
  },

  /* ── Días sin contenido todavía (solo tamaño y color) ───────────────── */

  { day: 8,  size: 'wide', color: 'sage',     title: 'Día 8',  content: [] },
  { day: 9,  size: 'sm',   color: 'pink',     title: 'Día 9',  content: [] },
  { day: 10, size: 'big',  color: 'mint',     title: 'Día 10', content: [] },
  { day: 11, size: 'sm',   color: 'sky',      title: 'Día 11', content: [] },
  { day: 12, size: 'sm',   color: 'sage',     title: 'Día 12', content: [] },
  { day: 13, size: 'tall', color: 'lavender', title: 'Día 13', content: [] },
  { day: 14, size: 'sm',   color: 'butter',   title: 'Día 14', content: [] },
  { day: 15, size: 'sm',   color: 'mint',     title: 'Día 15', content: [] },
  { day: 16, size: 'sm',   color: 'pink',     title: 'Día 16', content: [] },
  { day: 17, size: 'sm',   color: 'sage',     title: 'Día 17', content: [] },
  { day: 18, size: 'big',  color: 'pink',     title: 'Día 18', content: [] },
  { day: 19, size: 'sm',   color: 'peach',    title: 'Día 19', content: [] },
  { day: 20, size: 'sm',   color: 'mint',     title: 'Día 20', content: [] },


  /* ── DÍA 21 · 15 meses juntos (tema de corazones) ───────────────────── */

  {
    day: 21, size: 'big', color: 'rose', theme: 'love', font: 'romantica',
    badge: '15 meses',
    title: 'Quince meses',
    subtitle: 'Hoy cumplimos otro mes juntos',
    content: [
      { type: 'stat', value: '15', label: 'meses juntos' },
      { type: 'letter', signature: 'Tuyo', text:
`Chachi:

Quince meses y todavía me sorprende lo fácil que es quererte. Me gusta cómo te reís, cómo te enojás cuando no tenés razón y cómo me abrazás cuando la tengo.

Gracias por cada día de estos quince meses. Quiero muchos más.` },
      { type: 'spotify', url: 'PEGÁ ACÁ EL LINK DE SPOTIFY' },
      { type: 'deco', kind: 'dachshund' },
    ],
  },

  { day: 22, size: 'tall', color: 'sage',     title: 'Día 22', content: [] },
  { day: 23, size: 'sm',   color: 'lavender', title: 'Día 23', content: [] },
  { day: 24, size: 'wide', color: 'mint',     title: 'Día 24', content: [] },
  { day: 25, size: 'tall', color: 'butter',   title: 'Día 25', content: [] },
  { day: 26, size: 'sm',   color: 'pink',     title: 'Día 26', content: [] },
  { day: 27, size: 'sm',   color: 'sky',      title: 'Día 27', content: [] },
  { day: 28, size: 'sm',   color: 'sage',     title: 'Día 28', content: [] },
  { day: 29, size: 'sm',   color: 'peach',    title: 'Día 29', content: [] },
  { day: 30, size: 'sm',   color: 'mint',     title: 'Día 30', content: [] },


  /* ── DÍA 31 · Año nuevo (tema dorado con fuegos artificiales) ───────── */

  {
    day: 31, size: 'wide', color: 'champagne', theme: 'newyear', font: 'antigua',
    badge: 'Año nuevo',
    title: 'Último día del año',
    subtitle: 'Brindemos por lo que viene',
    content: [
      { type: 'letter', signature: 'Con todo mi amor', text:
`Chachi:

Terminamos el año juntos y eso ya lo hace un buen año. Gracias por lo que construimos, por lo que aprendimos y por lo que todavía nos queda por hacer.

Para el año que viene te pido poco: que sigamos eligiéndonos todos los días.

¡Feliz año nuevo!` },
      { type: 'youtube', url: 'PEGÁ ACÁ EL LINK DE YOUTUBE' },
    ],
  },
];
