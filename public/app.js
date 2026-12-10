/* app.js – Tempelporten. Hinduism och buddhism, religionskunskap åk 4–6
   (Lgr22 RE.4-6.1.4, RE.4-6.1.5). Föremålet ligger i korgen och barnet trycker
   på det hus där det hör hemma. Allt ritas i kod, ingen bildfil och ingen
   talsyntes – bara förinspelade mp3-filer via window.__rost. */
(function () {
'use strict';
const D = window.LF;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0, klar: false,
  ljud: true, ratt: false, flyg: null, puls: null, skak: null
};

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
let duk, ctx, scen, smutsig = true, senaste = 0;
function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  smutsig = true;
  rita(r.width, r.height);
  placeraKnappar(r.width, r.height);
}

function text(t, x, y, storlek, farg, justering, vikt) {
  ctx.fillStyle = farg || '#2C2A26';
  ctx.font = (vikt || 700) + ' ' + Math.round(storlek) + 'px system-ui, sans-serif';
  ctx.textAlign = justering || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, x, y);
}

function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

/* ---------- husen ---------- */
function ritaHindu(x, y, w, h, markerad) {
  const u = Math.min(w, h);
  const bx = x + w * 0.16, bw = w * 0.68;
  const bas = y + h * 0.86;
  ctx.save();
  /* sockel */
  ctx.fillStyle = '#E7C79B'; ctx.strokeStyle = '#A87A44'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(bx, bas - h * 0.18, bw, h * 0.18, u * 0.02); ctx.fill(); ctx.stroke();
  /* trappstegstorn (shikhara) */
  const steg = 4;
  for (let k = 0; k < steg; k++) {
    const f = 1 - k * 0.18;
    const tw = bw * f * 0.92, tx = bx + (bw - tw) / 2;
    const th = h * 0.16;
    const ty = bas - h * 0.18 - (k + 1) * th * 0.92;
    ctx.fillStyle = k % 2 ? '#E2A85E' : '#EDBB77';
    ctx.beginPath(); ctx.roundRect(tx, ty, tw, th, u * 0.015); ctx.fill(); ctx.stroke();
  }
  /* krona och flagga */
  const kx = bx + bw / 2, ky = bas - h * 0.18 - steg * h * 0.147;
  ctx.fillStyle = '#D2553F';
  ctx.beginPath(); ctx.arc(kx, ky, u * 0.045, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8A5A1E'; ctx.lineWidth = Math.max(2, u * 0.012);
  ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx, ky - h * 0.13); ctx.stroke();
  ctx.fillStyle = '#F2A03C';
  ctx.beginPath();
  ctx.moveTo(kx, ky - h * 0.13); ctx.lineTo(kx + u * 0.09, ky - h * 0.10);
  ctx.lineTo(kx, ky - h * 0.06); ctx.closePath(); ctx.fill();
  /* port och små ljus */
  ctx.fillStyle = '#8A5A33';
  ctx.beginPath();
  ctx.moveTo(kx - u * 0.06, bas);
  ctx.lineTo(kx - u * 0.06, bas - h * 0.10);
  ctx.quadraticCurveTo(kx, bas - h * 0.17, kx + u * 0.06, bas - h * 0.10);
  ctx.lineTo(kx + u * 0.06, bas); ctx.closePath(); ctx.fill();
  for (let k = -1; k <= 1; k += 2) {
    ctx.fillStyle = '#F2C94C';
    ctx.beginPath(); ctx.ellipse(kx + k * bw * 0.34, bas - h * 0.05, u * 0.018, u * 0.030, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function ritaBuddha(x, y, w, h) {
  const u = Math.min(w, h);
  const cx = x + w / 2, bas = y + h * 0.86;
  ctx.save();
  /* kvadratisk sockel */
  ctx.fillStyle = '#EFE7D8'; ctx.strokeStyle = '#B3A48C'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(cx - w * 0.30, bas - h * 0.16, w * 0.60, h * 0.16, u * 0.02); ctx.fill(); ctx.stroke();
  /* kupol */
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.26, bas - h * 0.16);
  ctx.quadraticCurveTo(cx - w * 0.26, bas - h * 0.52, cx, bas - h * 0.52);
  ctx.quadraticCurveTo(cx + w * 0.26, bas - h * 0.52, cx + w * 0.26, bas - h * 0.16);
  ctx.closePath(); ctx.fillStyle = '#FBF6EC'; ctx.fill(); ctx.stroke();
  /* harmika */
  ctx.fillStyle = '#E4D6BC';
  ctx.beginPath(); ctx.roundRect(cx - u * 0.05, bas - h * 0.58, u * 0.10, h * 0.07, u * 0.012); ctx.fill(); ctx.stroke();
  /* spira med ringar */
  ctx.strokeStyle = '#C9A227'; ctx.lineWidth = Math.max(2.5, u * 0.016);
  ctx.beginPath(); ctx.moveTo(cx, bas - h * 0.58); ctx.lineTo(cx, bas - h * 0.82); ctx.stroke();
  ctx.lineWidth = Math.max(2, u * 0.012);
  for (let k = 0; k < 3; k++) {
    const yy = bas - h * (0.62 + k * 0.06);
    ctx.beginPath(); ctx.ellipse(cx, yy, u * 0.045 - k * u * 0.008, u * 0.014, 0, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.fillStyle = '#E8B94A';
  ctx.beginPath(); ctx.arc(cx, bas - h * 0.84, u * 0.022, 0, Math.PI * 2); ctx.fill();
  /* port */
  ctx.fillStyle = '#9A7B4F';
  ctx.beginPath(); ctx.roundRect(cx - u * 0.045, bas - h * 0.13, u * 0.09, h * 0.13, u * 0.012); ctx.fill();
  /* bönflaggor till vänster */
  ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(x + w * 0.06, bas - h * 0.62); ctx.quadraticCurveTo(cx - w * 0.34, bas - h * 0.52, cx - w * 0.24, bas - h * 0.44); ctx.stroke();
  const fl = ['#4A7FB5', '#E8E1CF', '#D2553F', '#6E9B5A', '#E8B94A'];
  for (let k = 0; k < 5; k++) {
    const t = (k + 1) / 6;
    const fx = x + w * 0.06 + (cx - w * 0.24 - (x + w * 0.06)) * t;
    const fy = bas - h * 0.62 + (bas - h * 0.44 - (bas - h * 0.62)) * t + Math.sin(t * Math.PI) * h * 0.04;
    ctx.fillStyle = fl[k];
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + u * 0.05, fy); ctx.lineTo(fx + u * 0.04, fy + u * 0.06); ctx.lineTo(fx + u * 0.01, fy + u * 0.06); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function ritaBada(x, y, w, h) {
  const u = Math.min(w, h);
  const cx = x + w / 2, bas = y + h * 0.86;
  ctx.save();
  /* gemensam port: två pelare och ett valv */
  ctx.fillStyle = '#E9DFCC'; ctx.strokeStyle = '#A99A80'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(x + w * 0.16, bas - h * 0.16, w * 0.68, h * 0.16, u * 0.02); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + w * 0.20, bas - h * 0.16);
  ctx.quadraticCurveTo(cx, bas - h * 0.62, x + w * 0.80, bas - h * 0.16);
  ctx.lineTo(x + w * 0.80, bas - h * 0.16);
  ctx.strokeStyle = '#C4B49A'; ctx.lineWidth = Math.max(4, u * 0.03); ctx.stroke();
  /* två överlappande ringar */
  ctx.lineWidth = Math.max(3, u * 0.018);
  ctx.strokeStyle = '#D08A3A';
  ctx.beginPath(); ctx.arc(cx - u * 0.075, bas - h * 0.30, u * 0.085, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#4A7FB5';
  ctx.beginPath(); ctx.arc(cx + u * 0.075, bas - h * 0.30, u * 0.085, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}

function ritaHus(zon, x, w, h, markerad) {
  if (markerad) {
    ctx.save();
    ctx.fillStyle = 'rgba(232,185,74,0.22)';
    ctx.beginPath(); ctx.roundRect(x + w * 0.06, h * 0.06, w * 0.88, h * 0.82, 20); ctx.fill();
    ctx.strokeStyle = '#E8B94A'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(x + w * 0.06, h * 0.06, w * 0.88, h * 0.82, 20); ctx.stroke();
    ctx.restore();
  }
  if (zon === 'hinduism') ritaHindu(x, 0, w, h);
  else if (zon === 'buddhism') ritaBuddha(x, 0, w, h);
  else ritaBada(x, 0, w, h);
  text(D.ZONNAMN[zon], x + w / 2, h * 0.945, Math.max(15, Math.min(26, h * 0.075)), '#3E4A42');
}

/* ---------- föremålen ---------- */
function diya(x, y, s) {
  ctx.fillStyle = '#B96B44';
  ctx.beginPath(); ctx.moveTo(x - s * 0.34, y); ctx.quadraticCurveTo(x, y + s * 0.30, x + s * 0.34, y); ctx.quadraticCurveTo(x, y + s * 0.06, x - s * 0.34, y); ctx.fill();
  ctx.fillStyle = '#D98B5C';
  ctx.beginPath(); ctx.ellipse(x, y, s * 0.34, s * 0.10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#F2C94C';
  ctx.beginPath(); ctx.ellipse(x, y - s * 0.20, s * 0.075, s * 0.17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#E07A2C';
  ctx.beginPath(); ctx.ellipse(x, y - s * 0.16, s * 0.035, s * 0.09, 0, 0, Math.PI * 2); ctx.fill();
}
function dharmahjul(x, y, s) {
  const r = s * 0.34;
  ctx.strokeStyle = '#3E6E8E'; ctx.lineWidth = Math.max(3, s * 0.055);
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = Math.max(2, s * 0.032);
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.stroke();
  }
  ctx.fillStyle = '#3E6E8E';
  ctx.beginPath(); ctx.arc(x, y, s * 0.06, 0, Math.PI * 2); ctx.fill();
}
function ko(x, y, s) {
  ctx.fillStyle = '#F2EDE2'; ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = 2.5;
  /* kropp */
  ctx.beginPath(); ctx.ellipse(x, y, s * 0.30, s * 0.18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  /* huvud */
  ctx.beginPath(); ctx.ellipse(x + s * 0.30, y - s * 0.10, s * 0.13, s * 0.10, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  /* horn och öra */
  ctx.strokeStyle = '#C9A227'; ctx.lineWidth = Math.max(2, s * 0.030);
  ctx.beginPath(); ctx.moveTo(x + s * 0.26, y - s * 0.18); ctx.lineTo(x + s * 0.24, y - s * 0.28); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + s * 0.36, y - s * 0.19); ctx.lineTo(x + s * 0.39, y - s * 0.28); ctx.stroke();
  /* ben */
  ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = Math.max(3, s * 0.045);
  [-0.18, -0.04, 0.12, 0.22].forEach(function (k) {
    ctx.beginPath(); ctx.moveTo(x + s * k, y + s * 0.14); ctx.lineTo(x + s * k, y + s * 0.30); ctx.stroke();
  });
  /* svans */
  ctx.beginPath(); ctx.moveTo(x - s * 0.28, y - s * 0.04); ctx.quadraticCurveTo(x - s * 0.42, y + s * 0.06, x - s * 0.36, y + s * 0.20); ctx.stroke();
  /* fläckar */
  ctx.fillStyle = '#B0876A';
  ctx.beginPath(); ctx.ellipse(x - s * 0.10, y - s * 0.05, s * 0.07, s * 0.05, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + s * 0.10, y + s * 0.04, s * 0.05, s * 0.04, 0, 0, Math.PI * 2); ctx.fill();
  /* öga */
  ctx.fillStyle = '#2C2A26';
  ctx.beginPath(); ctx.arc(x + s * 0.34, y - s * 0.12, s * 0.020, 0, Math.PI * 2); ctx.fill();
}
function stupa(x, y, s) {
  ctx.fillStyle = '#F6F0E4'; ctx.strokeStyle = '#B3A48C'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(x - s * 0.28, y + s * 0.10, s * 0.56, s * 0.14, s * 0.03); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - s * 0.24, y + s * 0.10);
  ctx.quadraticCurveTo(x - s * 0.24, y - s * 0.22, x, y - s * 0.22);
  ctx.quadraticCurveTo(x + s * 0.24, y - s * 0.22, x + s * 0.24, y + s * 0.10);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#C9A227'; ctx.lineWidth = Math.max(2.5, s * 0.035);
  ctx.beginPath(); ctx.moveTo(x, y - s * 0.22); ctx.lineTo(x, y - s * 0.40); ctx.stroke();
  ctx.fillStyle = '#E8B94A';
  ctx.beginPath(); ctx.arc(x, y - s * 0.42, s * 0.045, 0, Math.PI * 2); ctx.fill();
}
function bodhitrad(x, y, s) {
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = Math.max(4, s * 0.06);
  ctx.beginPath(); ctx.moveTo(x, y + s * 0.30); ctx.lineTo(x, y - s * 0.06); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - s * 0.02); ctx.lineTo(x - s * 0.16, y - s * 0.16); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - s * 0.02); ctx.lineTo(x + s * 0.16, y - s * 0.16); ctx.stroke();
  /* hjärtformade blad i tre klungor */
  function blad(bx, by, r, farg) {
    ctx.fillStyle = farg;
    ctx.beginPath();
    ctx.moveTo(bx, by + r * 0.9);
    ctx.bezierCurveTo(bx - r * 1.3, by - r * 0.2, bx - r * 0.5, by - r * 1.2, bx, by - r * 0.35);
    ctx.bezierCurveTo(bx + r * 0.5, by - r * 1.2, bx + r * 1.3, by - r * 0.2, bx, by + r * 0.9);
    ctx.fill();
  }
  blad(x, y - s * 0.26, s * 0.15, '#4F7A45');
  blad(x - s * 0.20, y - s * 0.16, s * 0.12, '#5F8C50');
  blad(x + s * 0.20, y - s * 0.16, s * 0.12, '#5F8C50');
  blad(x - s * 0.09, y - s * 0.32, s * 0.10, '#6E9B5A');
  blad(x + s * 0.10, y - s * 0.33, s * 0.10, '#6E9B5A');
}
function holi(x, y, s) {
  const f = ['#D2553F', '#E8B94A', '#6E9B5A', '#4A7FB5', '#A6532F'];
  for (let k = 0; k < 5; k++) {
    const a = k * Math.PI * 2 / 5 - 0.5;
    ctx.fillStyle = f[k];
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * s * 0.16, y + Math.sin(a) * s * 0.16, s * (0.11 + (k % 2) * 0.03), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#F7EDE4';
  ctx.beginPath(); ctx.arc(x, y, s * 0.07, 0, Math.PI * 2); ctx.fill();
  for (let k = 0; k < 9; k++) {
    const a = k * Math.PI * 2 / 9;
    ctx.fillStyle = f[k % 5];
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * s * 0.40, y + Math.sin(a) * s * 0.40, s * 0.035, 0, Math.PI * 2); ctx.fill();
  }
}
function bonflaggor(x, y, s) {
  ctx.strokeStyle = '#8A7A5E'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - s * 0.40, y - s * 0.18); ctx.quadraticCurveTo(x, y + s * 0.02, x + s * 0.40, y - s * 0.18); ctx.stroke();
  const f = ['#4A7FB5', '#E8E1CF', '#D2553F', '#6E9B5A', '#E8B94A'];
  for (let k = 0; k < 5; k++) {
    const t = (k + 0.5) / 5;
    const fx = x - s * 0.40 + s * 0.80 * t;
    const fy = y - s * 0.18 + Math.sin(t * Math.PI) * s * 0.13;
    ctx.fillStyle = f[k];
    ctx.beginPath();
    ctx.moveTo(fx - s * 0.07, fy); ctx.lineTo(fx + s * 0.07, fy);
    ctx.lineTo(fx + s * 0.055, fy + s * 0.19); ctx.lineTo(fx - s * 0.055, fy + s * 0.19);
    ctx.closePath(); ctx.fill();
  }
}
function ganga(x, y, s) {
  ctx.fillStyle = '#7FB6D4';
  for (let k = 0; k < 4; k++) {
    ctx.beginPath();
    ctx.moveTo(x - s * 0.44, y + s * (0.02 + k * 0.09));
    ctx.quadraticCurveTo(x - s * 0.18, y - s * (0.06 - k * 0.09), x, y + s * (0.03 + k * 0.09));
    ctx.quadraticCurveTo(x + s * 0.18, y + s * (0.12 + k * 0.09), x + s * 0.44, y + s * (0.02 + k * 0.09));
    ctx.lineWidth = Math.max(4, s * 0.055); ctx.strokeStyle = k % 2 ? '#5E9BBC' : '#8FC3DC';
    ctx.lineCap = 'round'; ctx.stroke();
  }
  ctx.fillStyle = '#E8F2F7';
  ctx.beginPath(); ctx.arc(x + s * 0.16, y - s * 0.22, s * 0.07, 0, Math.PI * 2); ctx.fill();
}
function meditationskudde(x, y, s) {
  ctx.fillStyle = '#9C6B4F'; ctx.strokeStyle = '#6E4A36'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(x, y + s * 0.10, s * 0.36, s * 0.15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(x, y + s * 0.02, s * 0.34, s * 0.14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#7A5540'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x - s * 0.30, y + s * 0.02); ctx.quadraticCurveTo(x, y + s * 0.12, x + s * 0.30, y + s * 0.02); ctx.stroke();
  ctx.fillStyle = '#C9A227';
  ctx.beginPath(); ctx.arc(x, y - s * 0.02, s * 0.035, 0, Math.PI * 2); ctx.fill();
}
function pujafat(x, y, s) {
  ctx.fillStyle = '#C9A87A'; ctx.strokeStyle = '#8A6A3E'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(x, y + s * 0.16, s * 0.40, s * 0.11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  /* blommor */
  ['#D2553F', '#E8B94A', '#C97BA6'].forEach(function (f, k) {
    const bx = x + (k - 1) * s * 0.20, by = y - s * 0.02;
    ctx.fillStyle = f;
    for (let p = 0; p < 5; p++) {
      const a = p * Math.PI * 2 / 5;
      ctx.beginPath(); ctx.arc(bx + Math.cos(a) * s * 0.055, by + Math.sin(a) * s * 0.055, s * 0.045, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#F2C94C';
    ctx.beginPath(); ctx.arc(bx, by, s * 0.030, 0, Math.PI * 2); ctx.fill();
  });
  /* frukt till höger */
  ctx.fillStyle = '#E8A33C';
  ctx.beginPath(); ctx.arc(x + s * 0.30, y + s * 0.06, s * 0.07, 0, Math.PI * 2); ctx.fill();
  /* liten lampa till vänster */
  ctx.fillStyle = '#F2C94C';
  ctx.beginPath(); ctx.ellipse(x - s * 0.32, y + s * 0.04, s * 0.035, s * 0.06, 0, 0, Math.PI * 2); ctx.fill();
}
function lotus(x, y, s) {
  ctx.fillStyle = '#F3B8CB';
  for (let k = -2; k <= 2; k++) {
    const a = k * 0.38;
    ctx.save(); ctx.translate(x, y + s * 0.14); ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-s * 0.10, -s * 0.30, 0, -s * 0.42);
    ctx.quadraticCurveTo(s * 0.10, -s * 0.30, 0, 0);
    ctx.fill(); ctx.restore();
  }
  ctx.fillStyle = '#E88FA9';
  for (let k = -1; k <= 1; k++) {
    ctx.save(); ctx.translate(x, y + s * 0.14); ctx.rotate(k * 0.28);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-s * 0.07, -s * 0.24, 0, -s * 0.33);
    ctx.quadraticCurveTo(s * 0.07, -s * 0.24, 0, 0);
    ctx.fill(); ctx.restore();
  }
  ctx.fillStyle = '#E8B94A';
  ctx.beginPath(); ctx.ellipse(x, y + s * 0.12, s * 0.10, s * 0.05, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7FB6D4';
  ctx.beginPath(); ctx.ellipse(x, y + s * 0.24, s * 0.34, s * 0.06, 0, 0, Math.PI * 2); ctx.fill();
}
function mandala(x, y, s) {
  const ringar = [[0.40, '#D2553F'], [0.30, '#E8B94A'], [0.20, '#4A7FB5'], [0.10, '#6E9B5A']];
  ctx.lineWidth = Math.max(2.5, s * 0.035);
  ringar.forEach(function (r) {
    ctx.strokeStyle = r[1];
    ctx.beginPath(); ctx.arc(x, y, s * r[0], 0, Math.PI * 2); ctx.stroke();
  });
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6;
    ctx.fillStyle = k % 2 ? '#D2553F' : '#E8B94A';
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * s * 0.35, y + Math.sin(a) * s * 0.35, s * 0.038, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#A6532F';
  ctx.beginPath(); ctx.arc(x, y, s * 0.055, 0, Math.PI * 2); ctx.fill();
}
function radband(x, y, s) {
  ctx.strokeStyle = '#8A5A33'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, s * 0.36, s * 0.30, 0, 0, Math.PI * 2); ctx.stroke();
  for (let k = 0; k < 18; k++) {
    const a = k * Math.PI * 2 / 18;
    ctx.fillStyle = k % 3 === 0 ? '#A6532F' : '#C9A87A';
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * s * 0.36, y + Math.sin(a) * s * 0.30, s * 0.042, 0, Math.PI * 2); ctx.fill();
  }
  /* tassel */
  ctx.strokeStyle = '#A6532F'; ctx.lineWidth = Math.max(2, s * 0.025);
  ctx.beginPath(); ctx.moveTo(x, y + s * 0.30); ctx.lineTo(x, y + s * 0.44); ctx.stroke();
}
function rokelse(x, y, s) {
  ctx.strokeStyle = '#8A6A3E'; ctx.lineWidth = Math.max(3, s * 0.04);
  ctx.beginPath(); ctx.moveTo(x, y + s * 0.34); ctx.lineTo(x + s * 0.10, y - s * 0.20); ctx.stroke();
  ctx.fillStyle = '#E07A2C';
  ctx.beginPath(); ctx.arc(x + s * 0.10, y - s * 0.22, s * 0.032, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(140,130,120,0.55)'; ctx.lineWidth = Math.max(3, s * 0.04); ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    ctx.beginPath();
    ctx.moveTo(x + s * 0.10, y - s * 0.28 - k * s * 0.02);
    ctx.bezierCurveTo(x + s * (0.26 + k * 0.05), y - s * 0.40, x - s * (0.10 + k * 0.04), y - s * 0.48, x + s * 0.06, y - s * 0.62);
    ctx.stroke();
  }
  /* hållare */
  ctx.fillStyle = '#C9A87A';
  ctx.beginPath(); ctx.ellipse(x - s * 0.02, y + s * 0.36, s * 0.14, s * 0.05, 0, 0, Math.PI * 2); ctx.fill();
}
function klocka(x, y, s) {
  ctx.fillStyle = '#C9A227'; ctx.strokeStyle = '#8A6A1E'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x - s * 0.24, y + s * 0.18);
  ctx.quadraticCurveTo(x - s * 0.22, y - s * 0.26, x, y - s * 0.30);
  ctx.quadraticCurveTo(x + s * 0.22, y - s * 0.26, x + s * 0.24, y + s * 0.18);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8C25A';
  ctx.beginPath(); ctx.ellipse(x, y + s * 0.18, s * 0.24, s * 0.06, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#8A6A1E'; ctx.lineWidth = Math.max(3, s * 0.035);
  ctx.beginPath(); ctx.moveTo(x, y + s * 0.20); ctx.lineTo(x, y + s * 0.34); ctx.stroke();
  ctx.fillStyle = '#8A6A1E';
  ctx.beginPath(); ctx.arc(x, y + s * 0.36, s * 0.045, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#E8C25A';
  ctx.beginPath(); ctx.arc(x, y - s * 0.33, s * 0.05, 0, Math.PI * 2); ctx.fill();
}
const BILD = { diya: diya, dharmahjul: dharmahjul, ko: ko, stupa: stupa, bodhitrad: bodhitrad,
  holi: holi, bonflaggor: bonflaggor, ganga: ganga, meditationskudde: meditationskudde,
  pujafat: pujafat, lotus: lotus, mandala: mandala, radband: radband, rokelse: rokelse, klocka: klocka };

function ritaForemål(namn, x, y, s) {
  if (BILD[namn]) BILD[namn](x, y, s);
}

/* ---------- scenen ---------- */
function rita(w, h) {
  if (!ctx) return;
  ctx.clearRect(0, 0, w, h);
  const zoner = niva().zoner;
  /* himmel och mark */
  ctx.fillStyle = '#EAF2F6'; ctx.fillRect(0, 0, w, h * 0.86);
  ctx.fillStyle = '#DCE6CF';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.80);
  ctx.quadraticCurveTo(w * 0.5, h * 0.76, w, h * 0.82);
  ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

  const zonB = w / zoner.length;
  zoner.forEach(function (z, k) {
    ritaHus(z, k * zonB, zonB, h * 0.86, S.puls === z);
    if (k) {
      ctx.strokeStyle = '#D9CDB8'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(k * zonB, h * 0.10); ctx.lineTo(k * zonB, h * 0.80); ctx.stroke();
    }
  });

  /* korg med föremålet */
  const u = uppgift();
  const kx = w * 0.5, ky = h * 0.955;
  if (!S.flyg) {
    ctx.fillStyle = '#C9A87A'; ctx.strokeStyle = '#8A6A3E'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(kx - w * 0.13, h * 0.90);
    ctx.lineTo(kx + w * 0.13, h * 0.90);
    ctx.lineTo(kx + w * 0.10, h * 0.995);
    ctx.lineTo(kx - w * 0.10, h * 0.995);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#B08B5A'; ctx.lineWidth = 2;
    for (let k = 1; k < 4; k++) {
      const yy = h * (0.90 + k * 0.024);
      ctx.beginPath(); ctx.moveTo(kx - w * 0.125 + k * w * 0.008, yy); ctx.lineTo(kx + w * 0.125 - k * w * 0.008, yy); ctx.stroke();
    }
    ritaForemål(u.bild, kx, h * 0.845, Math.min(h * 0.30, w * 0.13));
  } else {
    const t = Math.min(1, (performance.now() - S.flyg.t0) / 520);
    const e = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    const fx = S.flyg.x0 + (S.flyg.x1 - S.flyg.x0) * e;
    const fy = S.flyg.y0 + (S.flyg.y1 - S.flyg.y0) * e;
    const fs = S.flyg.s0 + (S.flyg.s1 - S.flyg.s0) * e;
    ritaForemål(u.bild, fx, fy, fs);
    if (t >= 1) S.flyg = null;
    smutsig = true;
  }
  /* kotten nere till höger, utanför zonytan */
  if (h > 210) {
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.restore();
  }
}

/* ---------- tryckytor ovanpå scenen ---------- */
function placeraKnappar(w, h) {
  const box = $('#zoner');
  box.innerHTML = '';
  const zoner = niva().zoner;
  const zonB = w / zoner.length;
  zoner.forEach(function (z, k) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'zon';
    b.dataset.zon = z;
    b.style.left = (k * zonB) + 'px';
    b.style.width = zonB + 'px';
    b.style.height = (h * 0.86) + 'px';
    b.setAttribute('aria-label', 'Lägg föremålet i ' + D.ZONNAMN[z]);
    b.addEventListener('click', function () { tryck(z); });
    box.appendChild(b);
  });
}

function visaPrickar() {
  const box = $('#prickar');
  box.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i || (k === S.i && S.klar)) i.className = 'gjord';
    else if (k === S.i) i.className = 'nu';
    box.appendChild(i);
  });
}

function startaBild(tyst) {
  const u = uppgift();
  S.fel = 0; S.klar = false; S.ratt = false; S.flyg = null; S.puls = null;
  $('#fragText').textContent = u.q;
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  $('#nastarad').hidden = true;
  const kk = $('#kotte');
  kk.innerHTML = kotten('tanker');
  kk.className = 'kotte liten';
  visaPrickar();
  layout();
  if (!tyst) tala(u.q);
}

function startaNiva(nr, tyst) {
  S.niva = nr; S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function tryck(zon) {
  if (S.klar || S.flyg) return;
  const u = uppgift();
  if (zon === u.ratt) {
    S.klar = true; S.ratt = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    /* föremålet flyger in i huset */
    const r = scen.getBoundingClientRect();
    const zoner = niva().zoner, k = zoner.indexOf(zon);
    const zonB = r.width / zoner.length;
    S.flyg = { t0: performance.now(), x0: r.width * 0.5, y0: r.height * 0.845,
      x1: k * zonB + zonB / 2, y1: r.height * 0.30,
      s0: Math.min(r.height * 0.30, r.width * 0.13), s1: Math.min(r.height * 0.16, r.width * 0.07) };
    S.puls = zon;
    $('#svarText').textContent = u.bra;
    $('#svarText').className = 'ratt';
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'kotte liten hopp';
    tala(u.bra);
    skicka('round_done', Math.round(((S.niva * 5 + S.i + 1) / D.ANTAL) * 100));
    visaPrickar();
    smutsig = true;
    visaNasta();
    return;
  }
  S.fel += 1;
  const b = document.querySelector('.zon[data-zon="' + zon + '"]');
  if (b) { b.classList.add('felval'); setTimeout(function () { b.classList.remove('felval'); }, 600); }
  if (S.fel === 1) {
    $('#svarText').textContent = niva().fel1;
    $('#svarText').className = '';
    tala(niva().fel1);
    return;
  }
  S.klar = true;
  $('#svarText').textContent = u.fel2;
  $('#svarText').className = '';
  tala(u.fel2);
  skicka('hint');
  S.puls = u.ratt;
  Array.prototype.forEach.call(document.querySelectorAll('.zon'), function (x) { x.disabled = true; });
  visaPrickar();
  smutsig = true;
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills barnet trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  layout();
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' + D.ANTAL + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function slinga(ts) {
  if (smutsig || S.flyg) {
    const r = scen.getBoundingClientRect();
    if (r.width && r.height) rita(r.width, r.height);
    smutsig = false;
    senaste = ts;
  }
  requestAnimationFrame(slinga);
}

function init() {
  duk = $('#duk'); ctx = duk.getContext('2d'); scen = $('#scen');
  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', starta);
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  $('#nasta').addEventListener('click', function () {
    if (!S.klar) return;
    if (window.__rostStopp) window.__rostStopp();
    stegaVidare();
  });
  $('#rutaKnapp').addEventListener('click', function () {
    const sista = S.niva === D.nivaer.length - 1;
    if (sista) { S.stjarnor = [0, 0, 0]; startaNiva(0); }
    else startaNiva(S.niva + 1);
  });
  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length);
  });
  window.addEventListener('resize', layout);
  window.addEventListener('orientationchange', function () { setTimeout(layout, 150); });
  window.__game = { S: S, startaNiva: startaNiva, tryck: tryck, niva: niva, uppgift: uppgift, layout: layout };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
  requestAnimationFrame(slinga);
}
document.addEventListener('DOMContentLoaded', init);
})();
