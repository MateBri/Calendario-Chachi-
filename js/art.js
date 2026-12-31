/* ==========================================================================
   art.js  —  Dibujos en SVG: el perrito salchicha y el lirio
   --------------------------------------------------------------------------
   Si querés cambiar los colores del perrito, buscá los códigos #cf9468 (pelaje),
   #8d5330 (oreja) y #9fd3b4 (collar). Para el lirio, #fff7fa (pétalos).
   Se usan con:  ART.dachshund()  y  ART.lily()
   ========================================================================== */
window.ART = (() => {

  const dachshund = () => `
<svg class="art-dachshund" viewBox="0 0 244 122" role="img" aria-label="Perrito salchicha">
  <ellipse cx="128" cy="114" rx="94" ry="5" fill="rgba(70,105,82,.18)"/>
  <!-- cola -->
  <path class="dx-tail" d="M54 56 Q30 46 20 24" fill="none" stroke="#b97a4d" stroke-width="9" stroke-linecap="round"/>
  <!-- patas del fondo -->
  <rect x="82" y="80" width="16" height="28" rx="7" fill="#9c6038"/>
  <rect x="168" y="80" width="16" height="28" rx="7" fill="#9c6038"/>
  <!-- cuerpo -->
  <rect x="44" y="48" width="146" height="46" rx="23" fill="#cf9468"/>
  <path d="M64 57 H168" stroke="#e3b58c" stroke-width="6" stroke-linecap="round" opacity=".65"/>
  <!-- patas del frente -->
  <rect x="58" y="80" width="17" height="29" rx="7.5" fill="#b97a4d"/>
  <rect x="148" y="80" width="17" height="29" rx="7.5" fill="#b97a4d"/>
  <ellipse cx="66.5" cy="108" rx="10" ry="4.6" fill="#a8693f"/>
  <ellipse cx="156.5" cy="108" rx="10" ry="4.6" fill="#a8693f"/>
  <ellipse cx="90" cy="108" rx="9" ry="4.2" fill="#8a532e"/>
  <ellipse cx="176" cy="108" rx="9" ry="4.2" fill="#8a532e"/>
  <!-- collar -->
  <path d="M176 52 Q187 70 180 92" fill="none" stroke="#9fd3b4" stroke-width="9" stroke-linecap="round"/>
  <circle cx="186" cy="92" r="5.4" fill="#f2cf6b" stroke="#d9ac3c" stroke-width="1.6"/>
  <!-- cabeza -->
  <ellipse cx="198" cy="50" rx="22" ry="20" fill="#cf9468"/>
  <ellipse cx="221" cy="58" rx="16" ry="10" fill="#dba579"/>
  <ellipse cx="234" cy="54" rx="5.2" ry="4.4" fill="#3b2a22"/>
  <path d="M217 65 Q225 69 231 63" fill="none" stroke="#3b2a22" stroke-width="2" stroke-linecap="round"/>
  <circle cx="209" cy="57" r="5" fill="#f6b7c8" opacity=".6"/>
  <g class="dx-blink"><circle cx="205" cy="44" r="3.5" fill="#3b2a22"/><circle cx="206.2" cy="42.9" r="1.1" fill="#fff"/></g>
  <!-- oreja -->
  <ellipse cx="189" cy="56" rx="11" ry="20" transform="rotate(12 189 56)" fill="#8d5330"/>
</svg>`;

  const lily = () => `
<svg class="art-lily" viewBox="0 0 100 220" role="img" aria-label="Lirio">
  <path d="M50 220 C50 172 46 132 52 92" fill="none" stroke="#6aa583" stroke-width="5" stroke-linecap="round"/>
  <path d="M50 204 C20 194 6 164 4 132 C30 142 46 168 50 204Z" fill="#8fc4a5"/>
  <path d="M51 184 C80 174 94 146 97 116 C72 128 55 150 51 184Z" fill="#7ab592"/>
  <path d="M52 134 Q70 126 74 108" fill="none" stroke="#6aa583" stroke-width="3.4" stroke-linecap="round"/>
  <ellipse cx="74" cy="98" rx="6.5" ry="13" transform="rotate(14 74 98)" fill="#fdeef2" stroke="#f3b6c6" stroke-width="1.6"/>
  <g transform="translate(52 84) scale(.86)">
    <g stroke="#f3b6c6" stroke-width="1.8" stroke-linejoin="round">
      <path d="M0 0 C-14 -14 -12 -40 0 -58 C12 -40 14 -14 0 0Z" transform="rotate(-72)" fill="#fff7fa"/>
      <path d="M0 0 C-14 -14 -12 -40 0 -58 C12 -40 14 -14 0 0Z" transform="rotate(72)" fill="#fff7fa"/>
      <path d="M0 0 C-14 -14 -12 -40 0 -58 C12 -40 14 -14 0 0Z" transform="rotate(-36)" fill="#fff7fa"/>
      <path d="M0 0 C-14 -14 -12 -40 0 -58 C12 -40 14 -14 0 0Z" transform="rotate(36)" fill="#fff7fa"/>
      <path d="M0 0 C-14 -14 -12 -40 0 -58 C12 -40 14 -14 0 0Z" fill="#ffeef3"/>
    </g>
    <path d="M0 -6 L0 -42" stroke="#f6c6d3" stroke-width="1.4" stroke-linecap="round"/>
    <g stroke="#c99a3a" stroke-width="1.6" stroke-linecap="round">
      <path d="M0 0 L-9 -30"/><path d="M0 0 L-3 -37"/><path d="M0 0 L4 -36"/><path d="M0 0 L10 -29"/>
    </g>
    <g fill="#e9c46a">
      <circle cx="-9" cy="-31" r="2.8"/><circle cx="-3" cy="-38" r="2.8"/><circle cx="4" cy="-37" r="2.8"/><circle cx="10" cy="-30" r="2.8"/>
    </g>
  </g>
</svg>`;

const dachshundKiss = () => `
<svg class="art-dachshund-kiss" viewBox="0 0 420 148" role="img" aria-label="Dos perritos salchicha dándose un besito" tabindex="0">
  <defs>
    <radialGradient id="dxKissGlow" cx="50%" cy="48%" r="48%">
      <stop offset="0%" stop-color="#f5d27a" stop-opacity=".35"/>
      <stop offset="100%" stop-color="#f5d27a" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- sombra y halo de besito -->
  <ellipse cx="210" cy="134" rx="168" ry="6.5" fill="rgba(70,105,82,.18)"/>
  <circle class="dx-kiss-halo" cx="210" cy="64" r="34" fill="url(#dxKissGlow)" opacity="0"/>

  <!-- corazones interactivos -->
  <g class="dx-hearts" aria-hidden="true">
    <path class="dx-heart h1" d="M210 42 C210 35 199 34 199 42 C199 48 210 53 210 58 C210 53 221 48 221 42 C221 34 210 35 210 42 Z" fill="#e56b8a"/>
    <path class="dx-heart h2" d="M192 27 C192 22 185 21 185 27 C185 31 192 35 192 38 C192 35 199 31 199 27 C199 21 192 22 192 27 Z" fill="#f2cf6b"/>
    <path class="dx-heart h3" d="M229 29 C229 24 222 23 222 29 C222 33 229 37 229 40 C229 37 236 33 236 29 C236 23 229 24 229 29 Z" fill="#c084fc"/>
  </g>

  <!-- PERRO IZQUIERDO (canela, mismo estilo que tu dachshund) -->
  <g class="dx-dog dx-dog--left">
    <path class="dx-tail" d="M68 74 Q42 62 31 38" fill="none" stroke="#b97a4d" stroke-width="9" stroke-linecap="round"/>
    <rect x="96" y="98" width="16" height="28" rx="7" fill="#9c6038"/>
    <rect x="158" y="98" width="16" height="28" rx="7" fill="#9c6038"/>
    <rect x="58" y="66" width="132" height="46" rx="23" fill="#cf9468"/>
    <path d="M78 75 H172" stroke="#e3b58c" stroke-width="6" stroke-linecap="round" opacity=".65"/>
    <rect x="74" y="98" width="17" height="29" rx="7.5" fill="#b97a4d"/>
    <rect x="142" y="98" width="17" height="29" rx="7.5" fill="#b97a4d"/>
    <ellipse cx="82.5" cy="126" rx="10" ry="4.6" fill="#a8693f"/>
    <ellipse cx="150.5" cy="126" rx="10" ry="4.6" fill="#a8693f"/>
    <ellipse cx="104" cy="126" rx="9" ry="4.2" fill="#8a532e"/>
    <ellipse cx="166" cy="126" rx="9" ry="4.2" fill="#8a532e"/>
    <path d="M168 70 Q179 88 172 110" fill="none" stroke="#9fd3b4" stroke-width="9" stroke-linecap="round"/>
    <circle cx="178" cy="110" r="5.4" fill="#f2cf6b" stroke="#d9ac3c" stroke-width="1.6"/>
    <g class="dx-head-left">
      <ellipse cx="184" cy="68" rx="22" ry="20" fill="#cf9468"/>
      <ellipse cx="204" cy="76" rx="16" ry="10" fill="#dba579"/>
      <ellipse cx="216" cy="72" rx="5.2" ry="4.4" fill="#3b2a22"/>
      <path d="M201 83 Q208 87 213 81" fill="none" stroke="#3b2a22" stroke-width="2" stroke-linecap="round"/>
      <circle cx="195" cy="75" r="5" fill="#f6b7c8" opacity=".65"/>
      <g class="dx-blink">
        <circle cx="190" cy="62" r="3.5" fill="#3b2a22"/>
        <circle cx="191.2" cy="60.9" r="1.1" fill="#fff"/>
      </g>
      <ellipse cx="176" cy="74" rx="11" ry="20" transform="rotate(12 176 74)" fill="#8d5330"/>
    </g>
  </g>

  <!-- PERRO DERECHO (espejado, tono chocolate/champagne para contrastar) -->
  <g class="dx-dog dx-dog--right">
    <path class="dx-tail" d="M352 74 Q378 62 389 38" fill="none" stroke="#7d4d32" stroke-width="9" stroke-linecap="round"/>
    <rect x="306" y="98" width="16" height="28" rx="7" fill="#6b4029"/>
    <rect x="246" y="98" width="16" height="28" rx="7" fill="#6b4029"/>
    <rect x="230" y="66" width="132" height="46" rx="23" fill="#9c6544"/>
    <path d="M248 75 H342" stroke="#bd8663" stroke-width="6" stroke-linecap="round" opacity=".55"/>
    <rect x="329" y="98" width="17" height="29" rx="7.5" fill="#7d4d32"/>
    <rect x="261" y="98" width="17" height="29" rx="7.5" fill="#7d4d32"/>
    <ellipse cx="337.5" cy="126" rx="10" ry="4.6" fill="#6b4029"/>
    <ellipse cx="269.5" cy="126" rx="10" ry="4.6" fill="#6b4029"/>
    <ellipse cx="314" cy="126" rx="9" ry="4.2" fill="#54311f"/>
    <ellipse cx="254" cy="126" rx="9" ry="4.2" fill="#54311f"/>
    <path d="M252 70 Q241 88 248 110" fill="none" stroke="#d8b4fe" stroke-width="9" stroke-linecap="round"/>
    <circle cx="242" cy="110" r="5.4" fill="#f2cf6b" stroke="#d9ac3c" stroke-width="1.6"/>
    <g class="dx-head-right">
      <ellipse cx="236" cy="68" rx="22" ry="20" fill="#9c6544"/>
      <ellipse cx="216" cy="76" rx="16" ry="10" fill="#b37a57"/>
      <ellipse cx="204" cy="72" rx="5.2" ry="4.4" fill="#2e1f18"/>
      <path d="M219 83 Q212 87 207 81" fill="none" stroke="#2e1f18" stroke-width="2" stroke-linecap="round"/>
      <circle cx="225" cy="75" r="5" fill="#f6b7c8" opacity=".65"/>
      <g class="dx-blink">
        <circle cx="230" cy="62" r="3.5" fill="#2e1f18"/>
        <circle cx="228.8" cy="60.9" r="1.1" fill="#fff"/>
      </g>
      <ellipse cx="244" cy="74" rx="11" ry="20" transform="rotate(-12 244 74)" fill="#5c3622"/>
    </g>
  </g>
</svg>`;

  /* Pone los dibujos en todos los elementos con data-art="dachshund" o data-art="lily" */
  function mount(root = document) {
    root.querySelectorAll('[data-art]').forEach((el) => {
      const fn = ART_API[el.dataset.art];
      if (fn && !el.firstElementChild) el.innerHTML = fn();
    });
  }

  const ART_API = { dachshund, dachshundKiss, lily, mount };
  return ART_API;
})();
