# Calendario de diciembre para Priscila (Chachi)

HTML + CSS + JavaScript puro. Sin instalaciones ni frameworks.

## Estructura

```
index.html        la página
css/styles.css    todo el diseño (colores, grilla, animaciones)
js/data.js        ← ACÁ CARGÁS TODO EL CONTENIDO
js/app.js         la lógica (incluye el desbloqueo por fecha, comentado)
js/effects.js     estrellitas, confeti, corazones, fuegos artificiales
js/art.js         los dibujos del perrito salchicha y los lirios
images/           tus fotos
```

## Cómo verlo mientras editás

- Hacé doble clic en `index.html`. Alcanza para casi todo.
- **YouTube** puede mostrar "error de reproducción" si abrís el archivo así (sin servidor). Para probarlo bien:
  abrí una terminal en la carpeta y corré `python3 -m http.server 8000`, y entrá a `http://localhost:8000`.
  Una vez publicado en internet funciona normal.
- Las tipografías vienen de Google Fonts, así que necesitás internet.
- Abrí la consola del navegador (F12): si cambiás tamaños, te avisa si quedó algún hueco en la grilla.

## Cargar un día (js/data.js)

Cada día es un bloque dentro de `DAYS`. Los bloques de `content` se muestran en el orden que los escribas.
Hay ejemplos de todos los tipos en los días 1 al 7, 21 y 31.

| Bloque | Qué hace |
|---|---|
| `letter` | Carta con papel y firma |
| `text` | Texto suelto centrado |
| `quote` | Frase destacada |
| `spotify` | Pegá el link de "Compartir → Copiar enlace" (canción, álbum o playlist) |
| `youtube` | Pegá el link normal del video. `start: 30` empieza en el segundo 30 |
| `photo` / `gallery` | Fotos tipo polaroid, sin recortes. Tocarlas las agranda |
| `voucher` | Vale canjeable |
| `stat` | Número grande ("15 meses juntos") |
| `deco` | `kind: 'dachshund'` (salchicha) o `'lily'` (lirio) |
| `html` | HTML propio |

Si la foto o el link no existen, el calendario muestra un cartelito diciendo qué falta (solo vos lo vas a ver mientras editás).

## Cambiar el tamaño de los regalitos

En cada día, el campo `size`:

- `'sm'` chiquito (1×1) · `'wide'` ancho (2×1) · `'tall'` alto (1×2) · `'big'` grande (2×2)

Para cambiar qué tan grande es cada tipo, editá la tabla `SIZES` al principio de `data.js`.

**Para que no queden huecos:** la suma de casilleros de los 31 regalitos tiene que ser múltiplo de 12
(chiquito = 1, ancho = 2, alto = 2, grande = 4). Hoy suma 48. Si agrandás uno, achicá otro.
Si igual queda un hueco, el navegador lo rellena con un regalito siguiente, y la consola te avisa que cambió el orden.

Columnas de la grilla: en `css/styles.css`, buscá `--cols` (6 en compu, 4 en tablet, 3 en celular).

## Desbloqueo por fecha (viene desactivado)

Mientras editás se pueden abrir todos. Cuando quieras probarlo, en `js/app.js` (sección 2):

1. En `isUnlocked()`: borrá la línea `return true;` y descomentá el bloque de abajo.
2. En `isToday()`: borrá `return false;` y descomentá el bloque (resalta el regalito de hoy con una etiqueta "Hoy").
3. Al final, en `init()`, descomentá el `setInterval` (así se desbloquea solo a medianoche).

Con eso, los días futuros se ven con candadito, se sacuden y avisan cuándo se abren.
Abriendo `index.html?preview` ves todo desbloqueado (para revisar vos, sin que ella lo vea así).
Ojo: usa la fecha del dispositivo de quien lo abre.

## Detalles que podés ajustar

- Textos de bienvenida, nombre, títulos y firma: `CONFIG` en `data.js`.
- Colores de cajas: `mint, sage, pink, lavender, peach, butter, sky, rose, champagne` (campo `color`). Podés crear otros en `styles.css`, sección 1.
- Estilos de letra por día (campo `font`): `romantica, manuscrita, cursiva, antigua, parisina, suave`. Si no ponés nada, rotan solos.
- Temas especiales (campo `theme`): `'love'` (día 21) y `'newyear'` (día 31).
- Guardar qué días ya abrió: `rememberOpened: true` en `CONFIG` (dejalo en `false` mientras probás).
- Apagar los destellitos del cursor: `cursorSparkles: false`. Cantidad de estrellitas: `STARS_CFG` en `effects.js`.
- Si la persona tiene activado "reducir movimiento" en su dispositivo, las animaciones se apagan solas.

## Publicarlo

Subí la carpeta completa a Netlify (arrastrar y soltar), GitHub Pages o similar.
Te da un link que podés mandarle. Revisá que las fotos estén en `images/` y que los nombres coincidan exactamente (mayúsculas incluidas).
