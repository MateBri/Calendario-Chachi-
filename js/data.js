
const CONFIG = {
  herName: 'Priscila',
  nickname: 'Chachi',


  year: 2026,
  month: 12,


  rememberOpened: false,


  debug: true,


  cursorSparkles: true,


  welcome: {
    enabled: true,
    title: 'Estamos otra vez en diciembre',
    lines: [
      'Esta vez te preparé algo diferente que me costó un poquito.', 
    ],
    button: 'Abrir mi calendario',
  },


  header: {
    title: 'Para mi Chachi',
    subtitle: '31 regalitos, todos tuyos mi amor',
    hint: 'Tocá un regalito para abrirlo',
  },

  footer: 'Hecho con mucho amor para mi Princesita',

  signature: 'Te amodoro mamo',


  emptyDay: {
    title: 'Todavía se está preparando',
    text: 'Este regalito aún no está listo, pero va a valer la pena esperar.',
  },
};


const SIZES = {
  sm:   { cols: 1, rows: 1 },   // chiquito
  wide: { cols: 2, rows: 1 },   // ancho
  tall: { cols: 1, rows: 2 },   // alto
  big:  { cols: 2, rows: 2 },   // grande
};


const DAYS = [

 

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
        { src: 'images/dia-05-a.jpg', caption: 'Vas a' },
        { src: 'images/dia-05-b.jpg', caption: 'Ser' },
        { src: 'images/dia-05-c.jpg', caption: 'Mi super princesita' },
        { src: 'images/dia-05-d.jpg', caption: 'Por siempre <3' },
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
    {type: 'quote', text:'Mamocito, ya llevo 10 días juntito a vos en este calendario y me hace muy feliz que te estén gustando los regalitos que te hago (eso espero jeje). Es como nosotros, me hace hiper mega feliz saber que me elegís todos los días para seguir a tu ladito y casi me hace llorar cuando me decís cositas lindas. Sos mi debilidad mi princesita pechocha, espero que con cada muestrita de afecto que te hago acá te vayas dando cuentita de lo mucho que significás para mi.', author:'Te quero mutito Mi Chachi hermosa'},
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
