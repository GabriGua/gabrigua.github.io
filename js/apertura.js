// Apertura: gli stessi quadratini si ricompongono in ognuno dei progetti
{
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

  quadratini(document.getElementById('figura'), [...document.querySelectorAll('#inizio .voci a')], ({ punto, rett, disco }) => [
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
    }]]);
}
