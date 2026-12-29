// Apertura: gli stessi quadratini si ricompongono in ognuno dei progetti
{
  const canvas = document.getElementById('figura'), sezione = canvas.closest('section'), voci = [...document.querySelectorAll('.voci a')];
  const L = 64, A = 48, VOLO = 1.25, SOSTA = 5.5, griglia = new Array(L * A), misure = new Float32Array(L * A);
  const punto = (x, y, k, g = 1) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < L && y < A) { griglia[y * L + x] = k; misure[y * L + x] = g; } };
  const rett = (x, y, l, a, k, g) => { for (let j = 0; j < a; j++) for (let i = 0; i < l; i++) punto(x + i, y + j, k, g); };
  const disco = (x, y, r, k, g) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * .6) punto(x + i, y + j, k, g); };
  const caso = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
  const dolce = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };

  // orbita a otto dei tre corpi, calcolata una volta
  const orbita = []; {
    const a = -.93240737, b = -.86473146, p = [[.97000436, -.24308753, -a / 2, -b / 2], [-.97000436, .24308753, -a / 2, -b / 2], [0, 0, a, b]], dt = 6.3259 / 1200;
    const spinta = h => { for (const q of p) for (const r of p) if (q !== r) { const x = r[0] - q[0], y = r[1] - q[1], d = Math.hypot(x, y) ** 3; q[2] += x / d * h; q[3] += y / d * h; } };
    for (let i = 0; i < 1200; i++) { orbita.push([p[2][0], p[2][1]]); spinta(dt / 2); for (const q of p) { q[0] += q[2] * dt; q[1] += q[3] * dt; } spinta(dt / 2); }
  }
  const TINTE = { a: '#000000', b: '#d34040', c: '#ac3232', d: '#cbdbfc', e: '#ffffff', f: '#fbf236', g: '#d3cc3a' };
  const UCCELLO = ['............................./............................./............................./............................./............................./.......aaaaaa................/.....aaabbbbaaaaaaaaaaa....../.....acddbbbbbbbbbbbbbbaaaaa./aaaaaacdecccbbbbbbbbbbbbbbba./afggggccccccacccccccccccccaa./affffgaaaaaaaaccccaaaaaaaa.../aaaaaa....acaaaccccaaafga..../..........aaccaaaccccaaffa.../...........aaaa.aaccccaaa..../.................aaaaaa....../.............................',
    '............................./............................./............................./............................./............................./........aaaaaaaa.aaaaaaaaaa../......aaabbbbaaaaacccccccaa../......acddbbbbbaacccccaaaaaa./.aaaaaacdecccbbaccccccaaabba./.afggggccccccaaccccccaccccaa./.affffgaaaaaaaaccccaaaaaaaaa./.aaaaaa.......aaaaaafffga..../....................afgga..../.....................aaa...../............................./.............................',
    '............................./.........aaaaaaa.aaaaaaaaa.../.........accccaaaaccccccca.../..........accccaacccccaaaa.../...........accaacccccca....../.......aaaaaaaacccccca......./.....aaabbbbaacccccaaaaaaaa../.....acddbbbbbaaaaaabbbbbbaa./aaaaaacdecccbbbbbbbbbbbbbbba./afggggccccccaaccccccccccccaa./affffgaaaaaaaaaaaccccccaaaaa./aaaaaa...........aaaaaaafga../.....................affgga../......................aaaa.../............................./.............................',
    '............................./............................./............................./............................./............................./........aaaaaaaa.aaaaaaaaaa../......aaabbbbaaaaacccccccaa../......acddbbbbbaacccccaaaaaa./.aaaaaacdecccbbaccccccaaabba./.afggggccccccaaccccccaccccaa./.affffgaaaaaaaaccccaaaaaaaaa./.aaaaaa.......aaaaaafffga..../....................afgga..../.....................aaa...../............................./.............................'];
  const TAVOLI = [[6, 9, 12, 6], [27, 9, 12, 6], [48, 9, 12, 6], [10, 32, 18, 6], [40, 32, 12, 6]];
  const VIE = [[0, 8, 64, 15], [0, 34, 64, 26], [14, 0, 20, 48], [44, 0, 36, 48], [0, 46, 40, 18]];
  const LOCALI = Array.from({ length: 70 }, (_, i) => [2 + i * .7548777 % 1 * 60, 2 + i * .5698403 % 1 * 44]);
  const SENZA = new Set(Array.from({ length: 18 }, (_, i) => i * 3 + 5));

  // sfondo, testo, disegno (s = secondi dall'arrivo dei quadratini)
  const SCENE = [
    ['#0b0f12', '#d6f8f6', s => {
      for (let i = 0; i < 1200; i += 10) punto(32 + orbita[i][0] * 27, 24 + orbita[i][1] * 38, '#2c4a3b', .45);
      ['#02ff8d', '#c4b2d7', '#48c0dc'].forEach((k, n) => {
        const o = Math.floor(s * 200 + n * 400);
        for (let i = 200; i > 0; i -= 4) { const [x, y] = orbita[(o - i + 1200) % 1200]; disco(32 + x * 27, 24 + y * 38, i < 90 ? 1 : 0, k, .35 + .6 * (1 - i / 200)); }
        const [x, y] = orbita[o % 1200]; disco(32 + x * 27, 24 + y * 38, 4, k);
      });
    }],
    ['#48c0dc', '#10231d', s => {
      const f = s * 1.5 % 1, h = Math.sin(f * Math.PI), su = Math.round(h * 9), giu = Math.round((1 - h) ** 3 * 3), y = 15 - su + giu, a = 24 - giu, l = 30 + giu * 2, x = 32 - l / 2;
      rett(17 + h * 5, 41, 30 - h * 10, 2, '#1d7f98');
      for (let j = 0; j < a; j++) for (let i = 0; i < l; i++) { const r = 6, p = Math.max(r - i, i - l + 1 + r, 0), q = Math.max(r - j, j - a + 1 + r, 0); if (p * p + q * q <= r * r + 4) punto(x + i, y + j, i < 3 || j > a - 4 ? '#12935a' : j < 4 ? '#8dffce' : '#1fd186'); }
      const chiusi = s % 3 > 2.85; for (const o of [22, 37]) { rett(o, y + 7 + (chiusi ? 3 : 0), 5, chiusi ? 1 : 6, '#10231d'); if (!chiusi) rett(o + 1, y + 8, 2, 2, '#ffffff'); }
      rett(24, y + 16, 16, 2, '#10231d'); rett(22, y + 15, 3, 2, '#10231d'); rett(39, y + 15, 3, 2, '#10231d');
    }],
    ['#c4b2d7', '#221a2c', s => {
      TAVOLI.forEach(([x, y, l, a], n) => {
        const t = (s * .22 + .62 + n * .19) % 1, q = dolce(t / .16) * (1 - dolce((t - .84) / .16)), k = ['#02ff8d', '#ffffff', '#ffd447', '#48c0dc', '#ffffff'][n], posti = l > 12 ? 3 : 2;
        rett(x, y, l, a, q > .95 ? '#221a2c' : '#8f78ab');
        for (let i = 0; i < posti * 2; i++) { const sx = x + (i % posti + .5) * l / posti, sy = i < posti ? y - 4 : y + a + 3; if (q > .02) disco(-4 + (sx + 4) * q, 23 + (sy - 23) * q, 2, k); }
      });
    }],
    ['#10231d', '#d6f8f6', s => {
      for (const [x, y, u, v] of VIE) for (let i = 0; i <= 90; i++) punto(x + (u - x) * i / 90, y + (v - y) * i / 90, '#2c5a47', .5);
      const cx = 32 + Math.cos(s * .8 + 2) * 19, cy = 24 + Math.sin(s * 1.3 + 2) * 12;
      LOCALI.forEach(([x, y], i) => { const v = Math.hypot(x - cx, y - cy) < 10; SENZA.has(i) ? disco(x, y, v ? 2 : 1, '#02ff8d') : punto(x, y, v ? '#ffffff' : '#a3c2b8', .9); });
      for (let i = 0; i < 80; i++) punto(cx + Math.cos(i * .0785) * 11, cy + Math.sin(i * .0785) * 11, '#d6f8f6', .9);
      for (let i = 0; i < 7; i++) disco(cx + 8.5 + i, cy + 8.5 + i, 1, '#d6f8f6');
    }],
    ['#1f3027', '#d6f8f6', s => {
      const agente = s % 4 > 1.8, forza = .5 + .5 * Math.abs(Math.sin(s * 3.1) * Math.sin(s * 1.7 + 1));
      for (let i = 0; i < 16; i++) {
        const q = (i + .5) / 16, h = Math.max(1, Math.round(22 * Math.sin(q * 3.1416) * forza * (.35 + .65 * Math.abs(Math.sin(i * 1.9 + s * 6)))));
        for (let j = -h; j < h; j++) { punto(i * 4, 24 + j, agente ? '#02ff8d' : '#c4b2d7'); punto(i * 4 + 1, 24 + j, agente ? '#02ff8d' : '#c4b2d7'); }
      }
    }],
    ['#d6f8f6', '#10231d', s => {
      const giro = Math.floor(s * 5), alza = Math.round(5 * (1 - dolce((s - .5) * 2.5)));
      for (let j = 0; j < 18; j++) for (let i = 0; i < 24; i++) { const d = Math.hypot(i - 11.5, j - 11.5); if ((j < 12 ? d < 12 && d > 7.6 : i < 4 || i > 19)) punto(20 + i, 3 + j - alza + (alza ? 1 : 0), '#2c4a3b'); }
      for (let j = 0; j < 25; j++) for (let i = 0; i < 38; i++) { const n = j * 38 + i, r = caso(n + Math.floor((giro + caso(n) * 9) / 9) * 31); punto(13 + i, 21 + j, r < .6 ? '#10231d' : r < .74 ? '#02b868' : r < .87 ? '#8f78ab' : '#48c0dc'); }
      disco(32, 31, 4, '#d6f8f6'); rett(31, 34, 3, 7, '#d6f8f6');
    }],
    ['#72d5ea', '#10231d', s => {
      const y0 = Math.round(1 + Math.sin(s * 2.4) * 2), righe = UCCELLO[Math.floor(s * 8) % 4].split('/'), c = s % 1.9;
      const uovo = 24 + c * c * 24; if (uovo < 41) { disco(36, uovo, 3, '#000000'); disco(36, uovo, 2, '#e0a878'); punto(35, uovo - 1, '#ffffff'); }
      else if (c < 1.3) { rett(31, 45, 11, 2, '#e0a878'); rett(34, 44, 5, 1, '#ffd447'); for (const [i, h] of [[-3, 5], [-1, 9], [2, 7], [4, 4]]) disco(36 + i * (c - .8) * 11, 43 - h * Math.sin((c - .8) * 6), 1, '#ffffff'); }
      righe.forEach((r, j) => [...r].forEach((k, i) => k !== '.' && rett(3 + i * 2, y0 + j * 2, 2, 2, TINTE[k])));
    }]];

  const [c, m] = prepara(canvas, () => disegna());
  let quale = 0, da = null, volo = [], ultime = [], ora = 0, prima = 0, attesa = 0, sopra = false, topo = null;
  function celle(s) {
    griglia.fill(0); SCENE[quale][2](s); const r = [];
    for (let i = 0; i < griglia.length; i++) if (griglia[i]) r.push([i % L, Math.floor(i / L), griglia[i], misure[i]]);
    return r;
  }
  function vesti() {
    sezione.style.backgroundColor = SCENE[quale][0]; sezione.style.color = SCENE[quale][1]; sezione.style.setProperty('--fondo', SCENE[quale][0]);
    voci.forEach((v, i) => v.classList.toggle('ora', i === quale));
  }
  function vai(i, subito) {
    if (i === quale && !subito) return;
    quale = i; attesa = 0; vesti();
    if (fermo) { da = null; volo = []; ora = 1; return disegna(); }
    const ordina = v => v.map(p => [p[0] + caso(p[0] * 7 + p[1] * 13) * 16, p]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
    const a = ordina(ultime), b = ordina(celle(0)), n = Math.max(a.length, b.length); volo = [];
    for (let k = 0; k < n; k++) volo.push([a[Math.floor(k * a.length / n)], b[Math.floor(k * b.length / n)], caso(k)]);
    da = 0; ora = 0;
  }
  function disegna(t = 0) {
    if (!m.w) return;
    const dt = t && prima && !fermo ? Math.min(t - prima, 50) / 1000 : 0; prima = t;
    const u = Math.min(m.w / L, m.h / A), ox = (m.w - u * L) / 2, oy = (m.h - u * A) / 2;
    c.clearRect(0, 0, m.w, m.h);
    const quadro = (x, y, k, g) => {
      let px = ox + (x + .5) * u, py = oy + (y + .5) * u;
      if (topo) { const dx = px - topo[0], dy = py - topo[1], d = Math.hypot(dx, dy) || 1, r = u * 9; if (d < r) { const f = (1 - d / r) * u * 5; px += dx / d * f; py += dy / d * f; } }
      const l = u * .88 * g; c.fillStyle = k; c.fillRect(px - l / 2, py - l / 2, l, l);
    };
    if (da !== null) {
      da += dt; ultime = [];
      for (const [a, b, r] of volo) {
        const q = dolce((da - r * .3) / (VOLO - .3)), arco = Math.sin(q * 3.1416) * (r - .5) * 14;
        const p = [a[0] + (b[0] - a[0]) * q + arco * .5, Math.max(0, Math.min(A - 1, a[1] + (b[1] - a[1]) * q + arco)), q < .5 ? a[2] : b[2], a[3] + (b[3] - a[3]) * q];
        ultime.push(p); quadro(...p);
      }
      if (da >= VOLO) { da = null; volo = []; }
      return;
    }
    ora += dt; ultime = celle(ora); for (const p of ultime) quadro(...p);
    if (!sopra) attesa += dt; if (attesa > SOSTA) vai((quale + 1) % SCENE.length);
  }
  voci.forEach((v, i) => {
    v.onpointerenter = e => { if (e.pointerType === 'mouse') { sopra = true; vai(i); } };
    v.onpointerleave = () => { sopra = false; attesa = 0; };
    v.onfocus = () => { if (v.matches(':focus-visible')) { sopra = true; vai(i); } }; v.onblur = () => { sopra = false; };
  });
  canvas.onpointermove = e => { topo = [e.offsetX, e.offsetY]; }; canvas.onpointerleave = canvas.onpointercancel = () => { topo = null; };
  canvas.onclick = () => vai((quale + 1) % SCENE.length);
  // si parte con i quadratini sparsi
  ultime = Array.from({ length: 700 }, (_, i) => [caso(i) * L, caso(i + 999) * A, '#2c4a3b', .8]); vai(0, true);
  anima(canvas, disegna);
}
