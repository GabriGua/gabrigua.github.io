// Il motore dei quadratini: disegna figure su una griglia e le trasforma una nell'altra.
// Lo usano l'apertura e la chiusura della pagina, ognuna con le sue scene.
const caso = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const dolce = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
function quadratini(canvas, voci, crea) {
  const sezione = canvas.closest('.apertura');
  const L = 64, A = 48, VOLO = 1.25, SOSTA = 5.5, griglia = new Array(L * A), misure = new Float32Array(L * A);
  const punto = (x, y, k, g = 1) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < L && y < A) { griglia[y * L + x] = k; misure[y * L + x] = g; } };
  const rett = (x, y, l, a, k, g) => { for (let j = 0; j < a; j++) for (let i = 0; i < l; i++) punto(x + i, y + j, k, g); };
  const disco = (x, y, r, k, g) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + r * .6) punto(x + i, y + j, k, g); };
  const SCENE = crea({ punto, rett, disco }); // sfondo, testo, disegno (s = secondi dall'arrivo dei quadratini)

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
    if (i === quale && !subito) { attesa = 0; return; }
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
    if (!sopra) attesa += dt; if (attesa > SOSTA) vai((quale + 1) % voci.length);
  }
  voci.forEach((v, i) => {
    v.onpointerenter = e => { if (e.pointerType === 'mouse') { sopra = true; vai(i); } };
    v.onpointerleave = () => { sopra = false; attesa = 0; };
    v.onfocus = () => { if (v.matches(':focus-visible')) { sopra = true; vai(i); } }; v.onblur = () => { sopra = false; };
  });
  canvas.onpointermove = e => { topo = [e.offsetX, e.offsetY]; }; canvas.onpointerleave = canvas.onpointercancel = () => { topo = null; };
  canvas.onclick = () => vai((quale + 1) % voci.length);
  // si parte con i quadratini sparsi
  ultime = Array.from({ length: 700 }, (_, i) => [caso(i) * L, caso(i + 999) * A, '#2c4a3b', .8]); vai(0, true);
  anima(canvas, disegna);
  return vai;
}
