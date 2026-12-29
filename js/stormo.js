// Feathered Fury: gli sprite del gioco volano sul titolo e ci lasciano cadere le uova
{
  const canvas = document.getElementById('stormo'), scena = canvas.parentElement, titolo = scena.querySelector('h2');
  const img = new Image(), sfondi = new Image(); let caricate = 0;
  let uova = [], uccelli = [], prima = 0, topo = null, passo = 0, aquila = { x: -.4, attesa: 5 }, uomo = .5;
  const [c, m] = prepara(canvas, () => { uova = []; disegna(); });
  img.onload = sfondi.onload = () => { if (++caricate === 2) disegna(); }; img.src = 'assets/img/sprite.png'; sfondi.src = 'assets/img/sfondi.png';
  const caso = (a, b) => a + Math.random() * (b - a);
  function nuovo(dentro) { const v = Math.random() < .5 ? 1 : -1; return { x: dentro ? caso(0, 1) : v > 0 ? -.12 : 1.12, y: caso(.05, .36), v: v * caso(.07, .15), blu: Math.random() < .4, f: caso(0, 4), uovo: caso(.5, 5), fuga: 0 }; }
  const sprite = (sx, sy, l, x, y, k, gira) => { c.save(); c.translate(Math.round(x), Math.round(y)); if (gira) c.scale(-1, 1); c.drawImage(img, sx, sy, l, 32, -l * k / 2, -16 * k, l * k, 32 * k); c.restore(); };
  function fascia(i, y, k, sposta) { const l = 80 * k; for (let x = -(sposta % l); x < m.w; x += l) c.drawImage(sfondi, i * 80, 0, 80, 176, Math.floor(x), Math.round(y), l + 1, 176 * k); }

  function disegna(t = 0) {
    if (!m.w || caricate < 2) return;
    const dt = t && prima && !fermo ? Math.min(t - prima, 50) / 1000 : 0; prima = t; passo += dt;
    const k = Math.max(2, Math.round(m.w / 420)), terra = m.h - 14 * k, quanti = m.w <= 600 ? 7 : 12; c.imageSmoothingEnabled = false; c.clearRect(0, 0, m.w, m.h);
    fascia(0, m.h - 152 * k, k, passo * 5 * k); fascia(1, m.h - 164 * k, k, passo * 11 * k); fascia(2, m.h - 164 * k, k, passo * 20 * k);
    c.fillStyle = '#1d6b45'; c.fillRect(0, terra + 8 * k, m.w, 20 * k);
    while (uccelli.length < quanti) uccelli.push(nuovo(true));
    const base = canvas.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(titolo); const righe = [...g.getClientRects()];
    const tetto = x => { const r = righe.find(q => x > q.left - base.left && x < q.right - base.left); return r ? r.top - base.top + r.height * .16 : terra; };

    uccelli.forEach((u, i) => {
      if (topo) { const dx = u.x - topo[0], dy = u.y - topo[1]; if (Math.hypot(dx, dy * .6) < .13) { u.fuga = 1; if (dx * u.v < 0) u.v *= -1; } }
      u.fuga = Math.max(0, u.fuga - dt * .8); u.x += u.v * dt * (1 + u.fuga * 4) * (m.w <= 600 ? 1.5 : 1); u.f += dt * (9 + u.fuga * 14); u.uovo -= dt;
      const x = u.x * m.w, y = u.y * m.h + Math.sin(passo * 2 + i) * 5 * k;
      if (u.uovo < 0 && dt && u.x > .04 && u.x < .96) { u.uovo = caso(3, 8); const giu = tetto(x); uova.push({ x, y: y + 8 * k, v: 0, f: 0, giu: giu > y + 14 * k ? giu : terra }); }
      if (u.x < -.15 || u.x > 1.15) uccelli[i] = nuovo(false);
      sprite((Math.floor(u.f) % 4 + (u.blu ? 4 : 0)) * 32, 0, 32, x, y, k, u.v > 0);
    });
    aquila.attesa -= dt; if (aquila.attesa < 0) { aquila.x += dt * .16; if (aquila.x > 1.3) aquila = { x: -.3, attesa: 9 }; else sprite(Math.floor(passo * 8) % 7 * 64, 32, 64, aquila.x * m.w, m.h * .2 + Math.sin(passo * 1.5) * 12 * k, k, false); }
    for (const e of uova) {
      if (e.f) e.f += dt * 14; else { e.v += dt * 140 * k; e.y += e.v * dt; if (e.y > e.giu - 5 * k) { e.y = e.giu - 5 * k; e.f = .01; } }
      if (e.f < 8) sprite((8 + Math.floor(e.f)) * 32, 0, 32, e.x, e.y, k);
    }
    uova = uova.filter(e => e.f < 8);
    const meta = topo ? topo[0] : .5 + Math.sin(passo * .35) * .32; uomo += (meta - uomo) * Math.min(1, dt * 1.6);
    const ku = k * (m.w <= 600 ? 1 : 1.5); sprite(Math.floor(passo * 4) % 3 * 32, 64, 32, uomo * m.w, terra + 8 * k - 16 * ku, ku);
  }
  scena.onpointermove = e => { const b = canvas.getBoundingClientRect(); topo = [(e.clientX - b.left) / m.w, (e.clientY - b.top) / m.h]; };
  scena.onpointerleave = () => { topo = null; };
  anima(canvas, disegna);
}
