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

     { type: 'quiz',    questions: [
       { question: '¿Pregunta?', options: { A: 'Respuesta A', B: 'Respuesta B' }, correct: 'A' },
       { question: '¿Otra pregunta?', options: { A: 'Respuesta A', B: 'Respuesta B' }, correct: 'B' },
       { question: '¿Última pregunta?', options: { A: 'Respuesta A', B: 'Respuesta B' }, correct: 'A' },
     ], success: '¡Felicitaciones! Respondiste todo bien.' }
         Juego de tres preguntas A/B. Cambiá "correct" por "A" o "B".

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
    title: 'Para que lo uses sabiamente',
    subtitle: 'Canjealo cuando quieras',
    content: [
      { type: 'voucher', title: 'Vale por una petición a la que no me puedo negar', note: 'Sin fecha de vencimiento',
        text: 'Ojito porque NO me puedo negar 😛' },
    ],
  },

  {
    day: 7, size: 'sm', color: 'peach', font: 'cursiva',
    title: 'Para mi princesita',
    content: [
      { type: 'deco', kind: 'dachshund' },
      { type: 'quote', text: 'Si el mundo fuera una plazita, yo te elegiría igual.', author: 'Matu, todos los días' },
    ],
  },

  /* ── Días sin contenido todavía (solo tamaño y color) ───────────────── */

  { day: 8,  size: 'wide', color: 'sage',     title: 'Día 8',  content: [
    {
      type: 'letter', signature: 'Siempre tuyo, Chachi', text: `Mi amorcito. Quería aprovechar este regalito y estos momentos que estamos compartiendo juntitos desde lejos para recordarte una vez más el amor que siento por vos.
      En todos estos, ya casi 15 mesesitos juntitos, no he hecho más que enamorarme cada días más de vos. Es como si cada parte de vos me hipnotizara y me volviera un tontito que solo tiene ojos para apreciarte mi amorcito.
      Todas las cosas que me contas que te pasan en tus días, los datazos que me das a veces jeje, la forma en que me miras cuando nos vemos, tu manera de hablar y hasta incluso tus expresiones ya forman parte de mi vida y me hacen tan feliz, porque significan que vos seguís eligiendome.
      En este punto de mi vida, no hay nada que quiera más en el mundo que estar con vos, pegaditos (aunque por el calor no te guste jeje) y darte besitos todos los días.`
    }
    ] },

  { day: 9,  size: 'sm',   color: 'pink',     title: 'Día 9',
    title:'Como olvidarme...', subtitle: 'La primera cancioncita que me hiciste escuchar jeje',content: [
    {
      type: 'text', text: 'Desde ese día que me hiciste escucharla, no solo me seguí volviendo adicto a compartir cositas con vos, sino que conocí tu banda favorita y eso me hizo muy feliz. Amo seguir compartiendo cositas juntitos <3'
    },
      {type: 'spotify', url: 'https://open.spotify.com/intl-es/track/2uKWInHih8UkVBwgH6zuUm?si=68f834fb70b648db'
    }
  ] },

  { day: 10, size: 'big',  color: 'mint',     title: 'Día 10',title: 'YA LLEVAMOS A UN TERCIO DE MES MAMO!!', content: [
    {type: 'quote', text:'Mamocito, ya llevo 10 días juntito a vos en este calendario y me hace muy feliz que te estén gustando los regalitos que te hago (eso espero jeje). Es como nosotros, me hace hiper mega feliz saber que me elegís todos los días para seguir a tu ladito y me casi me hace llorar cuando me decís cositas lindas. Sos mi debilidad mi princesita pechocha, espero que con cada muestrita de afecto que te hago acá te vayas dando cuentita de lo mucho que significás para mi.', author:'Te quero mutito Mi Chachi hermosa'},
    {type:'photo', src:'images/dia-10.jpg', caption:'Nosotros siendo felices juntitos jeje <3' },
  ] },

  { day: 11, size: 'sm',   color: 'sky',      title: 'Una flor para mi Fiore', subtitle: 'Te extraño muchito mi amor', content: [

  {
    type: 'letter', text: `Gracias mi amorcito por todas las sonrisas que me regalás,
    No te hacés una idea de lo mucho que me alegrás,
    Cuando me expresás eso que parece tan fugaz,
    Pero que me hace sentir que sos feliz, y que me deseás.
    
    Para serte sincero, cuando decís que me amás... <3`, signature: 'Matete 😘'
  },
  {type: 'deco', kind: 'lily'},

  ] },

  { day: 12, size: 'sm',   color: 'sage', font: 'romantica', signature:'Tu papita 😚',   title: 'Te amo muchisímo mamo', content: [

  {type:'voucher', title:'Vale por un súper besito gigante', text:'Para que lo uses cuando quieras y lo necesites, mi princesita. Te amodoro muchitito y quero abrazarte tamién jeje.', note:`Te quedan: ♾️ usos`},

  ] },

  { day: 13, size: 'tall', color: 'lavender', title: 'Día 13', subtitle: 'Siempre estás en todo, hasta en mis playlists', content: [

  {type: 'text', text:'Yo sé que no es lo mejor para expresar mis sentimientos, pero quiero que sepas mi amorcito, que para mí, esta canción tiene tu nombre grabado en ella. Siempre que la escucho, siento estar escuchandome a mi relatar mis sentimientos cuando no estas cerquita ;c'} ,
  {type: 'spotify', url:'https://open.spotify.com/intl-es/track/5yjukPh2zR0Xl34VVV570r?si=2aa602392bf64248'}

  ] },

  {
    day: 14, size: 'sm', color: 'butter', font: 'manuscrita',
    title: 'Un jueguito para vos',
    subtitle: 'Contestá las tres preguntitas',
    content: [
      {
        type: 'quiz',
        questions: [
          {
            question: '¿Cuál es mi color favorito... 🤨?',
            options: { A: 'El violeta', B: 'El de las medias que tenes puestas 😛' },
            correct: 'A',
          },
          {
            question: '¿Qué fué lo que te dí para proponerte ser noviecitos?',
            options: { A: 'Una nalgada', B: 'Una cartita victoriana' },
            correct: 'B',
          },
          {
            question: '¿Desde cuando te amo?',
            options: { A: 'Desde que te conocí mi amor', B: 'Es una pregunta capciosa, ya que mi amor es eterno por lo que no tiene principio ni fin y al mismo tiempo estás aceptando que te amo muchísimo más de lo que vos me amás a mí jeje' },
            correct: 'B',
          },
        ],
        success: '¡Felicitaciones, mi amorcitoo! Pudiste responder todas bien porque sos super pro y quiero que sepas que te amodoro muchísisimo jeje. Por cierto, muhcas gracias por admitir que yo siempre te amé/amaré más jejeje 😚',
      },
    ],
  },

  { day: 15, size: 'sm',   color: 'mint',     title: 'Te extrañamos mamo :c', content: [

  {type:'photo', src:'images/dia-15.jpg', caption:'Yo con nuestro bebecin, te etaniamos muto'},

  ] },

  { day: 16, size: 'sm',   color: 'pink',     title: 'Día 16', content: [

  { type: 'letter', signature: 'Tu tonoto anteojudo 😚', text:`Hola mi princesita hermosa! Hoy es un día muy especial para mí no solo porque me egreso del cole sino porque me doy cuenta de que fue eso que me ayudo para dar el ultimo pasito y terminar esta carrera.
    Exacto, vos mi amorcito, fuiste la motivación que me hacia falta para seguir adelante y tratar de cumplir mis metas. Ahora se viene una etapa nueva y muy dura JAJAJAJ pero sé que voy a estar bien, porque vos vas a estar ahí para no soltar mi manito.
    Quería recordarte una vez más cuanto te amo, todavía no puedo creer que hayan pasado ya más de 1 año y 3 meses desde ese "Q onda" que me cambio la vida y me dió todo lo que me hacía falta para apreciar lo que me queda de existencia, una bella muchachita que me hace sentir el hombre más feliz del universo entero, que me ama, que me aguanta, que me entiende y que me trata super bien a pesar de estar molesta o enojada conmigo jeje.
    Enserio mi vidita preciosa, sos lo mejor que alguna vez pude haber implorado a los dioses de los cuales no sé su existencia, quiero que sepas que cada "te amo", si bien puede sonar repetitivo, sale desde lo más profundo de mi alma. 
    Ahí en donde estás vos, mi amor puro y eterno, sos mi todo y no sé que haría sin vos mi pincesita. Te amodoro muchísimo mi tiquitita linda 💖`}

  ] },

  { day: 17, size: 'sm',   color: 'sage',     title: 'Te amo tanto mi amorcito...', content: [

  {type:'letter', signature:'Tu bebé 😛', text:`Gracias mi tiquitita pechocha por el día tan hermoso que me regalaste ayer. Me hiciste muy feliz desde el primer segundito en que te ví, hasta el último besito que nos dimos. Muchisimas gracias por todo mi princesita hermosa, por los regalitos, la verdad no me los esperaba jeje pero me encantaron. 
    El regalo que más valoro es el que me hiciste yendo y estando ahí conmigo, demostrarme tu amor de la manera más pequeña como puede ser apoyandome en mi graduación ya me hace sentir que no me equivoqué en elegir a mi futura esposa 😁. No tengo palabras para describir la manera en la que te extrañe cuando te fuiste pero muy prontito nos veremos y te podré dar todos los besitos que me faltaron darte.
    
    Te amodoro con toda mi alma linda y gracias una vez más por amarme y dejarme amarte mi princesita! Sos la mejor noviecita que jamás pude haber deseado.
    
    PD: Estabas increiblemente preciosa jejeje, te quedan hermosas las botitas con ese oufis. Te voy a llenar de besitos cuando te vea hermosa!!!`}

  ] },

  { day: 18, size: 'big',  color: 'pink',     title: 'Que tontitos que somos', subtitle:'Pero al menos nos divertimos jeje', content: [

  {type:'text', text:`Yo sé que es un video viejito pero que lindo que la pasamos ese día. Ultimamente estoy mirando muchos las cositas nuestras en mi galería porque te extraño mutito mamo y encontré esta joyita. Encima nos ponemos a boludear JAJAJAJ me pone muy feliz cuando nos ponemos ati super autistas JAJAJAJ.
    Somos los más graciosos y divertidos del universo mi princesita hermosa, te amo muchito mi lelita 💖`},  
  {type:'youtube', url:'https://youtu.be/yMxQIbiT9-k'}

  ] },

  { day: 19, size: 'sm',   color: 'peach',    title: 'Más difícil esta vez...', subtitle:'A ver si podés ahora muejeje', content: [

  {
        type: 'quiz',
        questions: [
          {
            question: '¿Cuando empezamos a hablar mamocito?',
            options: { A: 'El 23 de agosto del 2025', B: 'El 21 de septiembre del 2025' },
            correct: 'A',
          },
          {
            question: '¿Cuál fue la primera comidita que comimos juntitos?',
            options: { A: 'Unos ricos ñoquis caseros', B: 'Los super panchos de Mirana con cebollita' },
            correct: 'A',
          },
          {
            question: '¿Cuando nos sacamos nuestras primeras fotitos juntos?',
            options: { A: 'En la placita Larrazabal', B: 'En la maquinita para sacar fotitos del Abasto' },
            correct: 'A',
          },
        ],
        success: 'Uhhh mamorcitoo! Casi casi lo haces perfecto, yo sé que te equivocaste en la ultima mi princesita jejeje o capaz sos muy pro y no te equivocaste en ninguna, mandame un mensajito despues para contarme que me da curiosidad. Te amodoro muchito mi princesita bella y tiquitita <3',
      },

  ] },

    {
    day: 20, size: 'sm', color: 'mint', font: 'suave',
    title: 'La cajita de razones de hoy',
    content: [
      {
        type: 'html',
        html: `
          <div id="chachi-roulette" style="text-align:center;padding:1.2rem;background:#fffdf8;border-radius:18px;border:1.5px dashed var(--accent-soft);box-shadow:0 12px 26px -18px rgba(70,105,82,.45);">
            <p id="chachi-reason" style="margin:0 0 1rem;font-family:var(--f-text);font-size:calc(var(--t-text)*1.08);color:var(--ink);min-height:3.2em;display:grid;place-items:center;transition:opacity .14s ease;">
              Un par de razones por las que quiero muchísisisimo a mi princesitaa.
            </p>
            <button type="button" id="chachi-spin" data-chachi-spin style="padding:.7rem 1.4rem;border:0;border-radius:999px;background:var(--accent);color:#fff;font:700 .95rem var(--f-ui);cursor:pointer;box-shadow:0 10px 20px -12px rgba(60,100,80,.6);">
              Tocá acá ✨
            </button>
            <p id="chachi-counter" style="margin:.85rem 0 0;font:600 .82rem var(--f-ui);color:var(--ink-soft);">0 / 6 descubiertas</p>
            <div id="chachi-teaser" hidden style="margin-top:.9rem;padding-top:.8rem;border-top:1px dashed var(--accent-soft);font:600 .92rem var(--f-ui);color:var(--accent-d);">
              Spoiler: se viene algo importante y este Chachi ya tiene correa jeje 🐾💖
            </div>
          </div>
        `,
      },
      { type: 'deco', kind: 'dachshund' },
    ],
  },



  /* ── DÍA 21 · 15 meses juntos (tema de corazones) ───────────────────── */

  {
    day: 21, size: 'big', color: 'rose', theme: 'love', font: 'romantica',
    badge: '15 meses',
    title: 'Feliz 21 mamocitoo',
    subtitle: 'Hoy cumplimos otro mes más juntitos, ouyea',
    content: [
      { type: 'stat', value: '15', label: 'mesesotes juntitos' },
      { type: 'letter', signature: 'Con muchos besitos, tu nerdsito', text:
`Mi queridísima princesita hermosa:

Primero que nada, te amo, para ser sincero no tengo mejor manera de empezar a escribir esto sin decirlo, porque es cierto, te amo, y te amo muchísimo, amo cada partecita de tu personalidad, tu manera de mirar, como me acaricias cuando nos acostamos, tu manera de pensar las cosas de la vida (la cual me parece fascinante muchas veces), la manera en la que siempre estás atenta a mí y a lo que me pasa, más cuando ni yo sé que me esta pasando.
Que decirte mi amor, el haber podido disfrutar de tu compañía durante todos estos meses solo me dan ganas de seguir y seguir pasando el resto de mi vida con vos, las cosas que hacemos (que si bien, no siempre son las más divertidas), siempre las terminas volviendo únicas solo por estar ahí conmigo. Me encantas todos los días y quiero aprovechar para decirte que cuando me mandas una fotito tuia así de la nada, DIOSA, me matas de amor, haces que se me pare mucho más que el corazón por un segundo.
Y aparte de disfrutar mucho tu compañía estos meses, también disfruto muchito el pensamiento de que cada día estamos más cerquita de empezar nuestras viditas juntitos, para poder estar juntitos más tiempito, para salir a lugares super lindos y divertidos, para hacer cosas super cools con nuestra platita, y para ir formando ese futuro tan hermoso con el que sueño desde el primer día que te ví mi amor.
Y yo sé que tu hermosura no puede ser descripta (por más de que vos a veces digas lo contrario 🙄) pero si tuviera que explicarle a alguien lo preciosa que sos ante mis ojos le pondría este solo jeje, y si tuviera que describirle lo que sos para mí, serías el resto del tema mamo.
No sabes lo dificil que esta siendo escribir esto, me emociono tanto que no puedo ver casi JAJAJAJA. Pero nada mi princesita, esto es, como te vengo diciendo todos los días, una formita más que estoy tratando de llevar para hacerte aunque sea un poquitito más feliz cada día, yo con eso estoy más que satisfecho. Porque saber que estás feliz es una de las cositas que más feliz me ponen a mí 🦦

Te amodorito a pasito de tortuguita de mi corazón hasta más allá del infinito mi Pitilita, por siempre y para siempre Chachis juntitos 💞` },
      { type: 'spotify', url: 'https://open.spotify.com/intl-es/track/4eCrF1FgVL4se3AkHOnLDL?si=7f7468881e5b45bc' },
      { type: 'deco', kind: 'dachshund' },
    ],
  },

  { day: 22, size: 'tall', color: 'sage',     title: 'Un recuerdito...', content: [

  {type:'letter', text:`Para la nenita más preciosa de todo el universo:
    
    Me gustaría recordarte que te amodoro muchito más porque yo gané antes de ayer jejejeje 😜`},
  {type:'photo', src:'images/dia-22.jpg', caption:'pipipi'}
  ] },
   
  { day: 23, size: 'sm',   color: 'lavender', title: 'Día 23', content: [

  {type:'letter', text:
    `Mi amor, esto mucho más que un halago
    Pero sin haberlo esperado
    El mejor regalo, ya me lo han dado
    Y fue que nuestros caminos se hayan cruzado...
    
    Ya estamos cada vez más cerca de pasar nuestra 2da navidad juntitos mi princesita hermosa, no tengo más para decirte que mi mejor regalo fuiste, sos y vas a seguir siendo vos.
    Por toda la felicidad que me das y los lindos momentos que pasamos, pero por sobre todas las cosas, por el amor que me hiciste conocer y al cual nunca más voy a dejar ir. 
    Te amo mi Chachi 🥰`},

  ] },
   
  {
    day: 24, size: 'wide', color: 'mint', font: 'parisina', theme: 'love',
    badge: 'Nochebuena',
    title: 'Otra vez Nochebuena',
    subtitle: 'Un regalito para mi tiquitita',
    content: [
      { type: 'letter',
        signature: 'Matu',
        text: `Mi Chachi pechocha:
        
        Espero esta nochecita la pases lindo en tu casita o por lo menos que la pases tranquilita, sin estres ni nada, yo por mi parte, aunq diga que esté con mi mamá o haciendo lo que sea, la verdad es que voy a pasar mi nochebuena de la mejor manera que paso cada segundo de mi vidita. 
        Pensando en mi hermosisima noviecita y en todo lo feliz que me hace, porque ella es el regalo que siempre deseé, sos todo lo que siempre necesite mamocito y voy ser el hombre más feliz de todo el universo siempre y cuando vos sigas a mi ladito mamo.
        
        Te amo muchisisisimo mi princesita emosa!! jejeje ya quiero verte de nuevo 🤠`
      },
      {
        type: 'voucher',
        title: 'Vale por una meriendita jeje',
        text: 'Canjeable por una meriendita en algún lugarcito lindo cuando tenga platita mamo 😛.',
        note: 'Un solo uso eh'
      },
      { type: 'deco', kind: 'lily' },
    ],
  },

  { day: 25, size: 'tall', color: 'butter', badge:'Navidad',  title: 'Feliz navidad mi amorcito', content: [

  {type:'letter', text:`Espero estés o hayas pasado muy linda noche con tu mami y Stefy pero anda pensando que son las ultimas que vamos a pasar separaditos jeje, cuando tengamos nuestro departamento vamos a estar juntitos para siempre.
    Y vamos a ver muchas pelis y a tomar muchitas cosas que nos gusten para brindar, y sobretodo vamos a emborracharnos de besitos jejejeje despues de habernos dado nuestros regalitos super pensados.
    Perdón por no poderte dar tu regalito hoy mamocito, pero estoy muy seguro de que te va a gustar muchito cuando lo tengas 😛 y espero papa noel nos traiga algo que me hace muchita ilusión, toda la eternidad juntitos y felices tomaditos de las manos, el mejor de los regalos sin duda alguna...
    
    Te amodorito muchito mi princesita y te deseo una super preciosa navidad, dentro de poquito nos vemos hermosa! 🥳`, signature:'Tu Mateton'},
  {type:'spotify', url:'https://open.spotify.com/intl-es/track/0oPdaY4dXtc3ZsaG17V972?si=4ebaca7f00be471a'},
  {type:'deco', kind:'dachshund'}

  ] },
   
  { day: 26, size: 'sm',   color: 'pink',     title: 'Más cerquita del futuro...', content: [

  {
        type: 'html',
        html: `
          <div style="position:relative;text-align:center;padding:1.45rem 1.4rem 1.25rem;background:rgba(255,253,248,.94);border-radius:20px;border:1.5px dashed var(--accent-soft);box-shadow:0 14px 30px -18px rgba(70,105,82,.45);">
            <p style="margin:0 0 .5rem;font-family:var(--f-title);font-size:calc(var(--t-title)*.58);line-height:1.12;color:var(--accent-d);">
              YA CASI EMPEZAMOS OTRO AÑO JUNTITOS
            </p>
            <p style="margin:0;font-family:var(--f-text);font-size:var(--t-text);line-height:var(--lh-text);color:var(--ink);">
              Faltan nada más unos días para cambiar de añito y me encanta que este 2026 haya tenido tu nombre en absolutamente todo. Gracias por cada charla, cada risita tonta y por hacer que entrar al 2027 con vos me dé tanta ilusión y me haga tan feliz, mi Chachichita.
            </p>
            <p style="margin:.75rem 0 0;font:700 .88rem var(--f-ui);color:var(--ink-soft);">
              ✨ Chachis unidos por siempre, mi princesitaa ✨
            </p>
          </div>
        `,
      },

  ] },
   
  { day: 27, size: 'sm',   color: 'sky',      title: 'A ver si me conoces jeje', subtitle:'Espero que mi princesita me conozca al 100%', content: [

  {type:'quiz', questions:[
    {question:'Quién es la personita que más feliz me hace en el universo entero, habido y por haber?', options:{A:'Mi Papá', B:'Mi princesita hermosa tiquitita pechocha'}, correct:'B'},
    {question:'Cuál de todos los pokemones que hay es mi favorito?', options:{A:'Mi niñita linda, mi fiel compañera de la vida', B:'Psyduck, el mejor de todos los pokemones'}, correct:'A'},
    {question:'Cuál es mi, 100% y sin ningín lugar a duda, pelicula favorita?', options:{A:'La que estamos viviendo mi amor, que tuvo un muy precioso, bellisimo, hermoso comienzo y la cual nunca tendrá final', B:'It'}, correct:'A'},
  ], success:'Espero que, no tan solo con estas respuestas, sino que también con todo lo que trato de hacer para vos mi princesita hermosa, aunque a veces no sea lo más lindo siempre trato de que sea lo mejor posible para tí. Te vayas dando cuenta de que vos no sos algo en mi vida que vino para irse en algún punto, viniste para quedarte, para conquistarme y seguir a mi ladito todos los días. No sos ni una opción ni un camino, sos mi destino mi amor!'},

  ], },

  { day: 28, size: 'sm',   color: 'sage',     title: 'Antes del final del año...', subtitle:'Te amo tanto mi tiquitita pechocha', content: [
  
  {type:'spotify', url:'https://open.spotify.com/intl-es/track/0T6LafTkz8hb7oKHzzSFgg?si=b1c63d47b26c4a4b'},
  {type:'text', text:'Ya se acerca un año nuevo y lo que me hace más feliz es que sé que lo voy a pasar con vos mi amorcito! Total ya me arrancaste el corazón preciosa. TE AMODORO MUCHITO MI AMOR! 😻'}

  ] },
   
  {
    day: 29, size: 'sm', color: 'peach', font: 'parisina',
    badge: 'Cápsula 2027',
    title: 'Nuestra cápsula antes del brindis',
    subtitle: 'Me gustaría que me contarás que te gustó de nuestro primer año completo juntitos y como empezar el añito que viene mi princesita hermosa',
    content: [
      {
        type: 'html',
        html: `
          <div id="chachi-capsule" style="text-align:center;padding:1.25rem 1.1rem;background:rgba(255,253,248,.95);border-radius:20px;border:1.5px dashed var(--accent-soft);box-shadow:0 14px 30px -18px rgba(70,105,82,.42);">
            <div id="cap-form">
              <p style="margin:0 0 .5rem;font:700 .8rem var(--f-ui);color:var(--ink-soft);text-transform:uppercase;letter-spacing:.05em;">1. Nuestro momento favorito del 2026</p>
              <input id="cap-moment-custom" type="text" maxlength="90" placeholder="O escribí otro momento que te haya quedado guardado..." style="width:100%;padding:.58rem .8rem;border-radius:12px;border:1px solid var(--accent-soft);background:#fff;font:500 .9rem var(--f-ui);color:var(--ink);margin-bottom:1rem;">

              <p style="margin:0 0 .5rem;font:700 .8rem var(--f-ui);color:var(--ink-soft);text-transform:uppercase;letter-spacing:.05em;">2. Plan estrella para el 2027</p>
              <div style="display:flex;flex-wrap:wrap;gap:.42rem;justify-content:center;margin-bottom:.95rem;">
                <button type="button" class="cap-chip" data-cap-wish="Más placitas, charlas largas y mates" style="padding:.4rem .78rem;border-radius:999px;border:1px solid var(--accent-soft);background:#fff;color:var(--ink);font:600 .82rem var(--f-ui);cursor:pointer;">🌿 Placitas y mates</button>
                <button type="button" class="cap-chip" data-cap-wish="Maratón de pelis, risas y mimos" style="padding:.4rem .78rem;border-radius:999px;border:1px solid var(--accent-soft);background:#fff;color:var(--ink);font:600 .82rem var(--f-ui);cursor:pointer;">🎬 Pelis y mimos</button>
                <button type="button" class="cap-chip" data-cap-wish="Aventuras nuevas y fotos para el álbum" style="padding:.4rem .78rem;border-radius:999px;border:1px solid var(--accent-soft);background:#fff;color:var(--ink);font:600 .82rem var(--f-ui);cursor:pointer;">📸 Salidas y fotos</button>
              </div>

              <label for="cap-note" style="display:block;margin-bottom:.38rem;font:700 .8rem var(--f-ui);color:var(--ink-soft);text-transform:uppercase;letter-spacing:.05em;">3. Un mensajito para el 1 de enero</label>
              <input id="cap-note" type="text" maxlength="120" placeholder="Ej: Que nunca nos falte este amor..." style="width:100%;padding:.62rem .85rem;border-radius:12px;border:1px solid var(--accent-soft);background:#fff;font:500 .93rem var(--f-ui);color:var(--ink);margin-bottom:.95rem;">

              <button type="button" data-chachi-seal style="padding:.72rem 1.5rem;border:0;border-radius:999px;background:var(--accent);color:#fff;font:700 .95rem var(--f-ui);cursor:pointer;box-shadow:0 10px 20px -12px rgba(60,100,80,.6);">
                Sellar cápsula 2027 ✨
              </button>
            </div>

            <div id="cap-sealed" hidden style="padding:.4rem .2rem;">
              <div id="cap-ticket" style="padding:1rem .9rem;background:#fff;border-radius:16px;border:1.5px solid var(--accent-soft);box-shadow:0 12px 24px -16px rgba(70,105,82,.35);margin-bottom:.9rem;transition:transform .35s var(--ease),opacity .35s ease;">
                <span style="display:inline-block;padding:.2rem .75rem;border-radius:999px;background:var(--accent-soft);color:var(--accent-d);font:700 .74rem var(--f-ui);letter-spacing:.06em;text-transform:uppercase;">Sellada · 29/12/2026</span>
                <p id="cap-summary-moment" style="margin:.65rem 0 .25rem;font:700 .88rem var(--f-ui);color:var(--ink-soft);"></p>
                <p id="cap-summary-wish" style="margin:.15rem 0 .35rem;font-family:var(--f-title);font-size:calc(var(--t-title)*.54);line-height:1.15;color:var(--accent-d);"></p>
                <p id="cap-summary-note" style="margin:0;font-family:var(--f-text);font-size:var(--t-text);color:var(--ink);"></p>
              </div>

              <div id="cap-sending-anim" hidden style="padding:.75rem 0 .5rem;">
                <div class="cap-plane" aria-hidden="true">💌</div>
                <p style="margin:.35rem 0 .5rem;font:700 .9rem var(--f-ui);color:var(--accent-d);">Enviando tu cápsula al corazón de Matu...</p>
                <div style="width:80%;height:6px;margin:0 auto;background:var(--accent-soft);border-radius:99px;overflow:hidden;">
                  <div class="cap-bar"></div>
                </div>
              </div>

              <div id="cap-actions" style="display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;">
                <button type="button" data-chachi-mail style="padding:.58rem 1.2rem;border:0;border-radius:999px;background:var(--accent);color:#fff;font:700 .88rem var(--f-ui);cursor:pointer;box-shadow:0 10px 20px -12px rgba(60,100,80,.6);">Mandarle a Matute 💌😛</button>
                <button type="button" data-chachi-reset style="padding:.58rem 1rem;border-radius:999px;border:1px solid var(--accent-soft);background:#fff;color:var(--ink-soft);font:700 .84rem var(--f-ui);cursor:pointer;">Cambiar</button>
              </div>
              <p id="cap-copied" style="min-height:1.3em;margin:.6rem 0 0;font:700 .86rem var(--f-ui);color:var(--accent-d);"></p>
            </div>
          </div>
        `,
      },
      { type: 'deco', kind: 'dachshund' },
    ],
  },
   
   {day: 30, size: 'sm', color: 'gold', font: 'parisina',
    title: 'Nuestro vinilo para cerrar el año',
    content: [
      {type:'letter', text:`Holis mi princesita, SE ESTÁ TERMINANDO EL AÑO! 
        Y nada, yo quise tratar de hacerte algo diferente este año para que lo termines viendo estos mini mensajitos que te voy dejando jeje, espero te hayan gustado, algunos más que otros imagino AJAJAJA pero que al fin y al cabo te hayan sacado una sonrisita, ese siempre es mi cometido. 
        Ya van a haber otros tipos de regalitos los años siguientes jeje, solo espera y disfrutemos de la eternidad que nos queda juntitos.`},
      {
        type: 'html',
        html: `
          <div id="chachi-vinyl" class="d30-vinyl">
            <div class="d30-vinyl__stage">
              <div class="d30-disc" id="d30-disc" aria-hidden="true">
                <div class="d30-disc__label">
  <img src="images/vinilo-centro.png" alt="Foto de nosotros en el vinilo"/></div>
              </div>
              <div class="d30-tonearm" id="d30-tonearm" aria-hidden="true"></div>
            </div>

            <div class="d30-tracks" role="tablist" aria-label="Tracks del vinilo">
              <button type="button" class="d30-track is-active" data-track="0"
                data-spotify="https://open.spotify.com/embed/track/2Yr4uOmBLMepYXQbhOVNTO?si=4ce8dbf519a24d62"
                data-note="La escuché los primeros días que nos conocíamos y desde entonces habla de vos para siempre. Me hace sentir completamente loco y rendido a tus pies (porque lo estoy jeje)"
                data-excerpt="Creo que sufro parálisis estando dormido | Porque estar con vos es un sueño | Ya no me importa extrañar tu calor por las noches | Porque el amor es más fuerte">
                <b>01</b><span>A VOS</span>
              </button>

              <button type="button" class="d30-track" data-track="1" 
                data-spotify="https://open.spotify.com/embed/track/64jPaowHilisdi3N2Wco5V?si=68007f00f71740f7"
                data-note="Me siento super representado con este tema, sigo poniendome malito cuando estamos lejitos por mucho tiempo, no soporto un solo segundito sin vos mi princesita. Te extraño muchito."
                data-excerpt="Kilómetros en mi cabeza se convierten en ganas de tenerte | No me importa tener que sufrir a veces para poder verte | Sentirte dentro mío te necesito, el calor sin ti se vuelve frío ">
                <b>02</b><span>Distancia</span>
              </button>

              <button type="button" class="d30-track" data-track="2"
                data-spotify="https://open.spotify.com/embed/track/3pMo77B4r1NwwIK78lO4xf?si=c56858944f724de9"
                data-note="NUNCA voy a dejar de cantar este estribillo sin pensar en nosotros jejeje, simplemente somos mi amorcito..."
                data-excerpt="Yo no quiero dejarte ir por ahí | Sin que, en algún instante pienses en mí | Y no es por egoísmo, es justa razón | Yo no tengo un instante hueco de vos">
                <b>03</b><span>Me Gusta</span>
              </button>

              <button type="button" class="d30-track" data-track="3"
                data-audio="images/cierre-2026.m4a"
                data-note="Sos lo mejor que me pudo haber pasado en la vida mi amorcito, sos todos mi deseos de cumple hechos realidad, amo pasar tiempito juntitos y amo haber pasado todo el año abrazaditos jeje por así decirlo. Te amodorito mi Chachichita pechocha! 😛💖"
                data-excerpt="Te amo tanto mi tiquitita, prometo tratar de hacerte infinitamente más feliz este 2027, aunque sea un poquito parecido a lo feliz que me hiciste vos este 2026, perdón por ser tan tontito y prometo que ni bien tenga platita te voy a hacer regalitos mejores para los fines de año jeje">
                <b>04</b><span>Sorpresita...</span>
              </button>
            </div>

            <div class="d30-panel">
              <p id="d30-track-note" class="d30-track-note">La escuché los primeros días que nos conocíamos y desde entonces habla de vos para siempre. Me hace sentir completamente loco y rendido a tus pies (porque lo estoy jeje)</p>
              <div id="d30-media">
                <iframe id="d30-spotify" title="Spotify" height="152" loading="lazy"
                  src="https://open.spotify.com/embed/track/2Yr4uOmBLMepYXQbhOVNTO?si=4ce8dbf519a24d62"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
                <audio id="d30-audio" controls preload="metadata" hidden></audio>
              </div>
              <blockquote id="d30-excerpt" class="d30-excerpt">Creo que sufro parálisis estando dormido <br> Porque estar con vos es un sueño <br> Ya no me importa extrañar tu calor por las noches <br> Porque el amor es más fuerte</blockquote>
            </div>
          </div>
        `,
      },
    ],
  },


  /* ── DÍA 31 · Año nuevo (tema dorado con fuegos artificiales) ───────── */

  {
    day: 31, size: 'wide', color: 'champagne', theme: 'newyear', font: 'parisina',
    badge: 'Feliz año nuevo!',
    title: 'Llegó el último día del año',
    subtitle: 'Un brindis por todo lo que vivimos y lo que nos queda por vivir mi amorcito!',
    content: [
      { type: 'letter', signature: 'Con todo mi amor', text:
`Mi Princesita:

Ya llegamos al final del año 2026, el primer añito que vivimos de principio a fin, y para serte sincero no habría pedido que nada pasase diferente a como pasó, porque gracias a todo lo bueno que tuvimos y a todo lo "mal" que nos sentimos pudimos construir este amor, mucho más fuerte y más lindo de lo que fue en 2025. OJO! No estoy diciendo que nuestro 2025 haya sido malo pero solo quiero decirte que estoy extremandamente contento de nuestro añito.
El primero de todos los que nos quedan, en los que nos vamos a ver crecer y a ayudar a mejorar entre los 2, agarraditos de las manitos como siempre decimos jeje, no hay cosa que me ponga más feliz ahora mismo que saber que voy a empezar mi 2027 junto a la mejor parte de mi 2026. Amé muchitas cositas de este añito pero si tuviera que elegir mi favorita, creo que diría el haber podido ir a tu muestrita jejeje y ya estar más consagrados como parejita 😛.
No te puedo explicar lo majestousa y hermosa que sos todos los días pero mucho más arriba de la tela, mi acrobata favorita 😘.
Enserio no te haces una idea de lo hermoso que fue pasar todos estos días contigo mamorchis, simplemente no puedo ni voy a poder explicarte nunca lo lindo que es tenerte a mi lado, trato de demostrartelo con estas cositas que te hago y espero te gusten aunque sea un poquito. Sos la nenita más preciosa, la que más me hace reir y para la única que siempre voy a tener ojos y tiempo. Te amo con todo mi corazón y mi alma mi Pichi, tanto como los numeritos racionales entre el 1 y el 2 jejeje.

Gracias por haber formado parte del que por ahora fue, sin dudas, el mejor año de mi vida, solo porque estás vos en su completitud. Me gustaría que el añito que viene sigamos conociendonos y amandonos todos los días tal y como prometimos jeje, de hoy para siempre mi tiquitita...

Y colorín colorado, este calendario se ha terminado, pero lo que nunca va a haber finalizado es el amor que te tiene este nerdcito enamorado! 🦦🥰
Feliz añito nuevo mi Chachichita pechochaa!!! 
TE AMODORO MUCHITIMOO 🤭`, signature: 'Con lágrimitas de felicidad, Tute'},
{ type: 'deco', kind: 'dachshundKiss'},
{type:'text', text:'SOMOS NOSOTROS MAMOCITOO JEJE'}
    ],
  },
];
