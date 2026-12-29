// Panimator: lo schermo segue il puntatore
{
  const s = document.querySelector('.p-pan'), f = s.querySelector('.inclina');
  s.onpointermove = e => { if (fermo) return; f.style.setProperty('--rx', (e.clientX / innerWidth - .5) * 16); f.style.setProperty('--ry', (.5 - e.clientY / innerHeight) * 10); };
}

// Locali senza sito: un cerchio esplora la mappa, restano accesi in 18
{
  const canvas = document.getElementById('mappa'), conto = document.getElementById('conto'), TROVATI = 18;
  let seme = 7, inizio = 0, punti = [];
  const caso = () => (seme = seme * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 260; i++) { const a = caso() * 6.283, r = Math.sqrt(caso()); punti.push({ a, r, buono: false }); }
  punti.sort((p, q) => p.r - q.r); for (let i = 0; i < TROVATI; i++) punti[6 + i * 14].buono = true;
  const strade = Array.from({ length: 13 }, () => [caso() * 3.14, caso() * 1.6 - .8]);
  const [c, m] = prepara(canvas, () => disegna());
  function disegna(t = 0) {
    if (!m.w) return;
    if (t && !inizio) inizio = t;
    const q = fermo || !t ? 1 : Math.min(1, (t - inizio) / 5200), piccolo = m.w <= 900;
    const x0 = piccolo ? m.w / 2 : m.w * .68, y0 = piccolo ? m.w * .5 : m.h / 2, R = piccolo ? m.w * .62 : Math.max(m.h * .62, m.w * .36);
    c.clearRect(0, 0, m.w, m.h);
    c.strokeStyle = '#1f3d32'; c.lineWidth = 10;
    for (const [a, d] of strade) { const cx = x0 + Math.cos(a + 1.57) * d * R, cy = y0 + Math.sin(a + 1.57) * d * R, l = Math.sqrt(1 - d * d) * R * 1.05; c.beginPath(); c.moveTo(cx - Math.cos(a) * l, cy - Math.sin(a) * l); c.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l); c.stroke(); }
    const onda = q * 1.08; let n = 0;
    if (q < 1) { c.strokeStyle = '#02ff8d'; c.lineWidth = 3; c.beginPath(); c.arc(x0, y0, onda * R, 0, 7); c.stroke(); c.fillStyle = '#02ff8d12'; c.fill(); }
    for (const p of punti) {
      const x = x0 + Math.cos(p.a) * p.r * R, y = y0 + Math.sin(p.a) * p.r * R, visto = p.r < onda, da = visto ? Math.min(1, (onda - p.r) * 9) : 0;
      c.beginPath();
      if (p.buono && visto) { n++; const b = 1 + Math.sin(da * 3.14) * 1.4 + (fermo ? 0 : Math.sin(t / 500 + p.a * 9) * .12); c.fillStyle = '#02ff8d'; c.arc(x, y, (piccolo ? 6 : 9) * b, 0, 7); c.fill(); }
      else { c.fillStyle = visto ? '#35594b' : '#a3c2b8'; c.arc(x, y, visto ? 2.6 : 4.5, 0, 7); c.fill(); }
    }
    if (conto.textContent !== String(n)) conto.textContent = n;
  }
  document.getElementById('cerca').onclick = () => { inizio = 0; if (fermo) disegna(); };
  anima(canvas, disegna);
}

// PWault: cifratura vera nel browser
{
  const campo = document.getElementById('testo'), griglia = document.getElementById('byte'), N = 48;
  griglia.innerHTML = '<i></i>'.repeat(N); const celle = [...griglia.children], u8 = s => new TextEncoder().encode(s);
  const TINTE = [['#10231d', '#d6f8f6'], ['#02ff8d', '#10231d'], ['#c4b2d7', '#10231d'], ['#2c4a3b', '#d6f8f6'], ['#48c0dc', '#10231d']];
  let giro = 0;
  async function cifra() {
    const io = ++giro;
    try {
      const sale = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
      const base = await crypto.subtle.importKey('raw', u8('dimostrazione'), 'PBKDF2', false, ['deriveKey']);
      const chiave = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sale, iterations: 20000 }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
      const dati = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, chiave, u8(campo.value.padEnd(32).slice(0, 32))));
      if (io !== giro) return;
      celle.forEach((e, i) => { const v = dati[i % dati.length], [f, k] = TINTE[v % 5]; e.textContent = v.toString(16).padStart(2, '0'); e.style.cssText = `background:${f};color:${k};border-radius:${v % 3 ? 8 : 40}px`; });
    } catch { griglia.textContent = 'Questo browser non permette la cifratura in questa pagina.'; }
  }
  campo.oninput = cifra; cifra();
}
