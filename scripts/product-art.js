// Local vector artwork: no image requests, so the offline edition stays portable.
let productArtSequence = 0;

export function productArt(id) {
  const uid = `product-${id}-${++productArtSequence}`;
  const paint = name => `url(#${uid}-${name})`;
  const defs = `<defs>
    <linearGradient id="${uid}-shell" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#56615b"/><stop offset=".35" stop-color="#303a35"/><stop offset="1" stop-color="#19211e"/></linearGradient>
    <linearGradient id="${uid}-dark" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3f4943"/><stop offset=".55" stop-color="#202823"/><stop offset="1" stop-color="#111a15"/></linearGradient>
    <linearGradient id="${uid}-metal" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e1e3d9"/><stop offset=".25" stop-color="#c3c9bc"/><stop offset=".8" stop-color="#a5afa0"/><stop offset="1" stop-color="#8e9b89"/></linearGradient>
    <linearGradient id="${uid}-bone" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f3f0e3"/><stop offset="1" stop-color="#c2c4b1"/></linearGradient>
    <radialGradient id="${uid}-soft"><stop stop-color="#2c3e32" stop-opacity=".2"/><stop offset="1" stop-color="#2c3e32" stop-opacity="0"/></radialGradient>
    <filter id="${uid}-shadow" x="-30%" y="-40%" width="160%" height="200%"><feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#17251d" flood-opacity=".16"/></filter>
  </defs>`;
  const floor = '<ellipse cx="202" cy="210" rx="129" ry="19" fill="' + paint('soft') + '"/>';
  let drawing = '';

  if (id === 'keyboard') {
    const key = (x, y, width = 17, tone = 'dark') => {
      const colors = { dark: ['#202a24', '#414d43'], bone: ['#bdc3ac', '#e7e8d9'], sage: ['#73886d', '#b9c7a6'] }[tone];
      return `<rect x="${x}" y="${y + 2}" width="${width}" height="18" rx="3" fill="${colors[0]}"/><rect x="${x}" y="${y}" width="${width}" height="17" rx="3" fill="${colors[1]}" stroke="#0d1912" stroke-opacity=".28"/><path d="M${x + 4} ${y + 4}h${Math.min(5, width - 8)}" stroke="${tone === 'dark' ? '#c2cbbb' : '#4b5f42'}" stroke-width="1" opacity=".6"/>`;
    };
    let keys = '';
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 13; col++) {
        keys += key(12 + col * 20, 12 + row * 21, col === 12 ? 22 : 17,
          row === 0 && col === 0 ? 'sage' : col === 12 ? 'bone' : 'dark');
      }
    }
    keys += key(12, 96, 26, 'bone') + key(41, 96, 26) + key(70, 96, 122, 'bone') + key(195, 96, 25) + key(223, 96, 25) + key(251, 96, 23, 'sage');
    drawing = `<g transform="translate(76 69) rotate(-7 143 65) skewX(-12)" filter="${paint('shadow')}">
      <rect y="7" width="288" height="127" rx="12" fill="#202c23"/>
      <rect width="288" height="126" rx="12" fill="${paint('metal')}"/>
      <rect x="5" y="5" width="278" height="117" rx="8" fill="#28382d"/>
      ${keys}
      <path d="M12 128h264" stroke="#eef0e7" stroke-opacity=".45"/>
    </g>`;
  } else if (id === 'mouse') {
    drawing = `<g transform="rotate(-17 201 132)" filter="${paint('shadow')}">
      <path d="M201 40c-44 0-64 36-63 84l2 26c3 42 25 68 61 68s59-27 62-68l1-26c1-48-19-84-63-84Z" fill="#18241c"/>
      <path d="M201 35c-43 0-62 35-61 82l2 26c3 41 24 66 59 66s56-25 59-66l2-26c1-47-18-82-61-82Z" fill="${paint('shell')}"/>
      <path d="M201 37v84m-59 0c36-5 80-5 118 0" stroke="#111b15" stroke-width="1.5" fill="none"/>
      <path d="M151 90c7-28 20-43 38-47" stroke="#bdc8b7" stroke-opacity=".22" fill="none"/>
      <rect x="193" y="64" width="16" height="36" rx="8" fill="#121b15"/>
      <rect x="196" y="67" width="10" height="28" rx="5" fill="${paint('metal')}"/>
      <path d="M197 73h8m-8 5h8m-8 5h8m-8 5h8" stroke="#84947c" stroke-width="1.2"/>
      <circle cx="201" cy="145" r="2.4" fill="#c7d8a6"/>
      <path d="M141 138v20m-1-22v13" stroke="#b1bda6" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  } else if (id === 'headphones') {
    drawing = `<g transform="rotate(-9 202 132)" filter="${paint('shadow')}">
      <path d="M124 142V111c0-54 29-83 78-83s78 29 78 83v31" stroke="#202c23" stroke-width="18" fill="none"/>
      <path d="M127 131v-21c0-51 27-78 75-78s75 27 75 78v21" stroke="${paint('metal')}" stroke-width="10" fill="none"/>
      <path d="M135 91c8-35 29-52 67-52s59 17 67 52" stroke="#29392d" stroke-width="13" stroke-linecap="round" fill="none"/>
      <path d="M125 119v47m154-47v47" stroke="#75846f" stroke-width="7" fill="none"/>
      <g transform="rotate(-8 128 170)"><rect x="102" y="128" width="44" height="80" rx="22" fill="#101b13"/><rect x="111" y="125" width="45" height="81" rx="22" fill="${paint('shell')}"/><rect x="119" y="134" width="31" height="64" rx="15" fill="#3e4e40"/><path d="M125 147v38" stroke="#9cac91" stroke-opacity=".28" stroke-linecap="round"/></g>
      <g transform="rotate(8 277 170)"><rect x="256" y="128" width="44" height="80" rx="22" fill="#101b13"/><rect x="246" y="125" width="45" height="81" rx="22" fill="${paint('shell')}"/><rect x="250" y="134" width="32" height="64" rx="15" fill="#3e4e40"/><path d="M275 147v38" stroke="#9cac91" stroke-opacity=".28" stroke-linecap="round"/></g>
    </g>`;
  } else if (id === 'monitor') {
    drawing = `<g filter="${paint('shadow')}">
      <path d="m186 171-4 40h37l-5-40" fill="${paint('metal')}"/>
      <path d="m169 207-27 12c-4 2-3 6 2 6h113c5 0 6-4 2-6l-27-12Z" fill="${paint('metal')}"/>
      <rect x="61" y="35" width="279" height="153" rx="8" fill="#1b271e"/>
      <rect x="64" y="38" width="273" height="147" rx="6" fill="${paint('shell')}"/>
      <rect x="70" y="44" width="261" height="130" rx="2" fill="#dfddca"/>
      <path d="M70 44h261v130H70Z" fill="#d6dac3"/>
      <path d="M70 130c57-87 106-25 148-53 35-24 70-26 113-33v130H70Z" fill="#809780"/>
      <path d="M70 155c62-37 92 22 156-18 40-24 63-47 105-47v84H70Z" fill="#526e58"/>
      <path d="M70 173c53-3 102-42 162-14 42 19 63-8 99-30v45Z" fill="#294d3e"/>
      <circle cx="200" cy="180" r="1.7" fill="#a2b78e"/>
      <path d="M69 39h263" stroke="#d0d8c7" stroke-opacity=".3"/>
    </g>`;
  } else if (id === 'speaker') {
    drawing = `<defs><pattern id="${uid}-weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1h5M1 0v5" stroke="#96a28c" stroke-width=".7" opacity=".3"/><circle cx="3.6" cy="3.6" r=".65" fill="#111e15"/></pattern><clipPath id="${uid}-grille"><rect x="123" y="57" width="154" height="137" rx="28"/></clipPath></defs>
    <g transform="rotate(-6 200 130)" filter="${paint('shadow')}">
      <path d="M261 61c28-18 34 17 20 39" stroke="#7f8d75" stroke-width="6" fill="none"/>
      <rect x="117" y="48" width="167" height="159" rx="35" fill="#24352a"/>
      <rect x="120" y="46" width="162" height="153" rx="32" fill="${paint('shell')}"/>
      <rect x="123" y="57" width="154" height="137" rx="28" fill="#435342"/>
      <rect x="123" y="57" width="154" height="137" fill="url(#${uid}-weave)" clip-path="url(#${uid}-grille)"/>
      <path d="M146 52h106" stroke="#bac4ac" stroke-opacity=".35"/>
      <rect x="174" y="151" width="53" height="21" rx="4" fill="#c8cebb"/>
      <path d="M183 161h35m-30-4v8m7-8v8m7-8v8m7-8v8" stroke="#5a6e52" stroke-width="1"/>
      <path d="M175 50v5m25-6v6m25-5v5" stroke="#a3b196" stroke-width="2" stroke-linecap="round"/>
      <circle cx="251" cy="52" r="1.8" fill="#d4e6af"/>
    </g>`;
  } else if (id === 'hub') {
    drawing = `<g filter="${paint('shadow')}">
      <path d="M269 126c20-6 44-13 47-36 3-20-19-27-29-37" stroke="#4c5a4b" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path d="M269 123c20-6 44-13 47-36" stroke="#7d8d74" stroke-width="3" fill="none"/>
      <g transform="rotate(-27 282 50)"><rect x="272" y="31" width="20" height="35" rx="6" fill="${paint('dark')}"/><rect x="276" y="21" width="12" height="15" rx="3" fill="${paint('metal')}"/><rect x="279" y="22" width="6" height="2" rx="1" fill="#4f5d4a"/></g>
      <g transform="rotate(-10 192 145)">
        <path d="M90 109h193v71c0 10-8 18-18 18H108c-10 0-18-8-18-18Z" fill="#71816b"/>
        <rect x="90" y="96" width="193" height="91" rx="16" fill="${paint('metal')}"/>
        <path d="M105 100h163" stroke="#edf0e2" stroke-opacity=".75"/>
        <rect x="105" y="145" width="36" height="17" rx="3" fill="#34472f"/>
        <rect x="110" y="149" width="26" height="5" rx="1" fill="#8d9d7e"/>
        <rect x="151" y="145" width="36" height="17" rx="3" fill="#34472f"/>
        <rect x="156" y="149" width="26" height="5" rx="1" fill="#8d9d7e"/>
        <rect x="201" y="149" width="25" height="10" rx="5" fill="#34472f"/>
        <rect x="239" y="147" width="28" height="14" rx="2" fill="#34472f"/>
        <path d="M245 151h16v5h-16Z" fill="#64785a"/>
        <circle cx="253" cy="118" r="2.4" fill="#536c43"/>
        <path d="M101 184h170" stroke="#718768" stroke-opacity=".6"/>
      </g>
    </g>`;
  }

  return `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${defs}${floor}${drawing}</svg>`;
}
