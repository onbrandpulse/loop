/* =========================================================
   LOOP · ilustraciones
   Garments and products drawn in SVG with fabric textures (fallback when there is no photo).
   ========================================================= */
const Art = (() => {
  let uid = 0;
  const INK = "rgba(22,33,26,.55)";

  const TEXTURAS = {
    denim: (id) => `
      <pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <rect width="5" height="5" fill="#40607F"/>
        <line x1="1" y1="0" x2="1" y2="5" stroke="#6283A6" stroke-width="1.3"/>
        <line x1="3.6" y1="0" x2="3.6" y2="5" stroke="#354F6B" stroke-width=".7"/>
      </pattern>`,
    cotton: (id) => `
      <pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#AFC2A0"/>
        <circle cx="1.5" cy="1.5" r=".55" fill="#C5D4B8"/>
        <circle cx="4.5" cy="4.5" r=".55" fill="#9AB08A"/>
      </pattern>`,
    flannel: (id) => `
      <pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="#A9462F"/>
        <rect y="5" width="16" height="5" fill="rgba(22,33,26,.38)"/>
        <rect x="5" width="5" height="16" fill="rgba(22,33,26,.38)"/>
        <line x1="0" y1="13" x2="16" y2="13" stroke="#E9C9A6" stroke-width=".7"/>
        <line x1="13" y1="0" x2="13" y2="16" stroke="#E9C9A6" stroke-width=".7"/>
      </pattern>`,
    wool: (id) => `
      <pattern id="${id}" width="7" height="6" patternUnits="userSpaceOnUse">
        <rect width="7" height="6" fill="#D2B88E"/>
        <path d="M0 1 L3.5 5 L7 1" fill="none" stroke="#B89A6C" stroke-width="1.3"/>
      </pattern>`,
    linen: (id) => `
      <pattern id="${id}" width="4" height="4" patternUnits="userSpaceOnUse">
        <rect width="4" height="4" fill="#E6DCC6"/>
        <line x1="0" y1="2" x2="4" y2="2" stroke="#D2C4A4" stroke-width=".6"/>
        <line x1="2" y1="0" x2="2" y2="4" stroke="#DACDB0" stroke-width=".5"/>
      </pattern>`,
    silk: (id) => `
      <pattern id="${id}" width="30" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <rect width="30" height="30" fill="#7A4A69"/>
        <rect x="0" width="9" height="30" fill="rgba(255,255,255,.13)"/>
        <rect x="12" width="3" height="30" fill="rgba(255,255,255,.07)"/>
      </pattern>`,
  };

  /* Cada forma recibe f (relleno con la tela) y devuelve SVG en 100x100 */
  const FORMAS = {
    /* --- productos --- */
    tote: (f) => `
      <path d="M37 40 C37 12 63 12 63 40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <path d="M37 40 C37 12 63 12 63 40" fill="none" stroke="${f}" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M20 38 H80 L76 90 H24 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M22 46 H78" stroke="rgba(255,255,255,.35)" stroke-dasharray="2.5 2" stroke-width="1"/>`,
    sleeve: (f) => `
      <rect x="12" y="26" width="76" height="56" rx="9" fill="${f}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M12 38 Q50 62 88 38" fill="none" stroke="${INK}" stroke-width="1.6"/>
      <path d="M16 33 Q50 54 84 33" fill="none" stroke="rgba(255,255,255,.3)" stroke-dasharray="2.5 2"/>
      <circle cx="50" cy="50" r="3.6" fill="#F6F2E8" stroke="${INK}"/>`,
    pouch: (f) => `
      <rect x="16" y="36" width="68" height="42" rx="15" fill="${f}" stroke="${INK}" stroke-width="1.6"/>
      <line x1="26" y1="45" x2="74" y2="45" stroke="${INK}" stroke-width="2" stroke-dasharray="1.5 1.5"/>
      <rect x="72" y="42" width="5" height="11" rx="2" fill="#C8734A"/>`,
    skirt: (f) => `
      <path d="M31 20 H69 L86 84 Q50 93 14 84 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M31 28 H69" stroke="${INK}" stroke-width="1.2"/>
      <path d="M50 28 L50 52" stroke="rgba(255,255,255,.35)" stroke-dasharray="2 2"/>`,
    shorts: (f) => `
      <path d="M22 20 H78 L84 74 H57 L50 42 L43 74 H16 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M22 28 H78" stroke="${INK}" stroke-width="1.2"/>
      <path d="M18 66 H42 M58 66 H82" stroke="rgba(255,255,255,.35)" stroke-dasharray="2 2"/>`,
    top: (f) => `
      <path d="M31 16 H38 Q50 30 62 16 H69 L71 34 Q77 39 77 47 V80 H23 V47 Q23 39 29 34 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M25 74 H75" stroke="rgba(255,255,255,.35)" stroke-dasharray="2 2"/>`,
    scrunchie: (f) => `
      <circle cx="50" cy="52" r="26" fill="none" stroke="${INK}" stroke-width="21"/>
      <circle cx="50" cy="52" r="26" fill="none" stroke="${f}" stroke-width="18"/>
      <circle cx="50" cy="52" r="26" fill="none" stroke="rgba(22,33,26,.25)" stroke-width="18" stroke-dasharray="3 7"/>`,
    cushion: (f) => `
      <path d="M16 18 Q50 27 84 18 Q75 52 84 86 Q50 77 16 86 Q25 52 16 18 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <circle cx="50" cy="52" r="4" fill="#F6F2E8" stroke="${INK}"/>`,
    apron: (f) => `
      <path d="M40 14 Q50 4 60 14" fill="none" stroke="${INK}" stroke-width="2"/>
      <path d="M38 14 H62 V30 L80 36 L76 90 H24 L20 36 L38 30 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <rect x="36" y="56" width="28" height="16" rx="3" fill="none" stroke="${INK}" stroke-width="1.2"/>`,
    jacket: (f) => `
      <path d="M36 14 L50 22 L64 14 L82 22 L91 76 L79 78 L74 44 V88 H26 V44 L21 78 L9 76 L18 22 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M50 22 V88 M36 14 L44 34 L50 22 M64 14 L56 34 L50 22" fill="none" stroke="${INK}" stroke-width="1.2"/>
      <rect x="30" y="50" width="12" height="10" rx="2" fill="none" stroke="${INK}" stroke-width="1.1"/>
      <rect x="58" y="50" width="12" height="10" rx="2" fill="none" stroke="${INK}" stroke-width="1.1"/>`,
    beanie: (f) => `
      <circle cx="50" cy="18" r="8" fill="#F6F2E8" stroke="${INK}" stroke-width="1.4"/>
      <path d="M22 68 Q22 26 50 24 Q78 26 78 68 Z" fill="${f}" stroke="${INK}" stroke-width="1.6"/>
      <rect x="17" y="62" width="66" height="19" rx="5" fill="${f}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M17 71.5 H83" stroke="rgba(22,33,26,.25)" stroke-width="10" stroke-dasharray="1.6 3"/>`,
    backpack: (f) => `
      <path d="M42 22 Q50 10 58 22" fill="none" stroke="${INK}" stroke-width="3"/>
      <rect x="23" y="20" width="54" height="70" rx="15" fill="${f}" stroke="${INK}" stroke-width="1.6"/>
      <path d="M23 40 Q50 52 77 40" fill="none" stroke="${INK}" stroke-width="1.4"/>
      <rect x="34" y="60" width="32" height="20" rx="5" fill="none" stroke="${INK}" stroke-width="1.3"/>`,

    /* --- prendas originales --- */
    tshirt: (f) => `
      <path d="M34 14 Q50 26 66 14 L89 27 L80 44 L72 40 V88 H28 V40 L20 44 L11 27 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M38 16 Q50 24 62 16" fill="none" stroke="${INK}" stroke-width="1.1"/>`,
    jeans: (f) => `
      <path d="M27 10 H73 L81 91 H58 L50 36 L42 91 H19 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M27 18 H73" stroke="${INK}" stroke-width="1.2"/>
      <path d="M50 18 V32 M33 18 Q34 28 42 28 M67 18 Q66 28 58 28" fill="none" stroke="#C8A04A" stroke-width="1" stroke-dasharray="2 1.5"/>`,
    shirt: (f) => `
      <path d="M36 12 L50 20 L64 12 L84 21 L93 72 L82 74 L74 40 V90 H26 V40 L18 74 L7 72 L16 21 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M36 12 L42 26 L50 20 L58 26 L64 12" fill="none" stroke="${INK}" stroke-width="1.2"/>
      <path d="M50 20 V90" stroke="${INK}" stroke-width="1"/>
      <circle cx="53" cy="36" r="1.4" fill="#F6F2E8"/><circle cx="53" cy="52" r="1.4" fill="#F6F2E8"/><circle cx="53" cy="68" r="1.4" fill="#F6F2E8"/>`,
    sweater: (f) => `
      <path d="M36 14 Q50 24 64 14 L84 22 L93 72 L82 74 L74 42 V90 H26 V42 L18 74 L7 72 L16 22 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M38 16 Q50 26 62 16" fill="none" stroke="${INK}" stroke-width="2.5"/>
      <path d="M26 84 H74 M8 69 L19 71 M92 69 L81 71" stroke="rgba(22,33,26,.3)" stroke-width="6" stroke-dasharray="1.4 2"/>`,
    dress: (f) => `
      <path d="M37 10 H43 Q50 20 57 10 H63 L65 34 L85 90 H15 L35 34 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M35 36 Q50 41 65 36" fill="none" stroke="${INK}" stroke-width="1.2"/>`,
    trousers: (f) => `
      <path d="M27 10 H73 L79 91 H57 L50 36 L43 91 H21 Z" fill="${f}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M27 18 H73" stroke="${INK}" stroke-width="1.2"/>
      <path d="M38 18 V88 M62 18 V88" stroke="rgba(22,33,26,.18)" stroke-width="1"/>`,
  };

  /* Typical fabric of each garment */
  const TYPICAL_FABRIC = {
    tshirt: "cotton", jeans: "denim", shirt: "flannel", sweater: "wool",
    jacket: "denim", dress: "silk", trousers: "linen",
  };

  function draw(forma, tela = "cotton", { size, label } = {}) {
    const id = "tx" + ++uid;
    const tex = (TEXTURAS[tela] || TEXTURAS.cotton)(id);
    const body = (FORMAS[forma] || FORMAS.tote)(`url(#${id})`);
    const dim = size ? `width="${size}" height="${size}"` : "";
    const aria = label ? `role="img" aria-label="${label}"` : `aria-hidden="true"`;
    return `<svg viewBox="0 0 100 100" ${dim} ${aria}><defs>${tex}</defs>${body}</svg>`;
  }

  function swatch(tela) {
    const id = "tx" + ++uid;
    return `<svg viewBox="0 0 44 44" aria-hidden="true"><defs>${TEXTURAS[tela](id)}</defs><rect width="44" height="44" fill="url(#${id})"/></svg>`;
  }

  return { draw, swatch, TYPICAL_FABRIC };
})();
