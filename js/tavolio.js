// Tavolio: una serata in sala. Prenotazioni, arrivi, tavoli che si uniscono.
{
  const canvas = document.getElementById('sala'), cursore = document.getElementById('ora'), orologio = document.getElementById('orologio'), esito = document.getElementById('esito');
  // posizione su schermo largo, posizione su telefono, posti
  const TAVOLI = [
    [.2, .2, .28, .115, 2], [.36, .2, .72, .115, 2], [.55, .2, .28, .31, 4], [.76, .2, .72, .31, 4],
    [.3, .52, .3, .5, 4], [.45, .52, .7, .5, 4], [.68, .52, .28, .69, 4], [.87, .52, .72, .69, 2],
    [.24, .84, .28, .885, 2], [.5, .84, .72, .885, 6]];
  // persone, inizio, durata, tavoli, colore, prenotato
  const GRUPPI = [
    [2, 19.4, 1.7, [0], 0, 1], [4, 19.7, 1.4, [2], 1, 1], [2, 19.9, 1.4, [8], 2, 1], [3, 20.1, 1.9, [6], 3, 1], [6, 20.3, 2.3, [9], 0, 1], [2, 20.5, 1.5, [1], 1, 1],
    [7, 20.75, 2, [4, 5], 2, 1], [2, 21, 1.7, [7], 0, 0], [4, 21.2, 1.9, [3], 3, 1], [2, 21.6, 1.6, [8], 1, 1], [2, 21.45, 1.5, [0], 2, 1], [3, 22.1, 1.4, [2], 0, 1]];
  const FATTI = [[19, "I tavoli tratteggiati sono già prenotati, con l'ora di arrivo."], [19.4, 'Arrivano i primi due. Il loro tavolo li aspettava.'], [20.1, 'La sala si riempie: ogni gruppo ha un tavolo della misura giusta.'],
    [20.5, 'Alle 20:45 arrivano in sette: due tavoli si uniscono.'], [21, "Entrano in due senza prenotare: c'è un tavolo libero per loro."], [21.4, 'Un tavolo si è liberato e arriva subito un altro gruppo.'], [22.3, 'Chi ha finito va via e i tavoli tornano liberi.'], [23.5, 'Fine servizio.']];
  const TINTE = ['#02ff8d', '#ffffff', '#ffd447', '#48c0dc'], NERO = '#221a2c', VIA = .22;
  let ora = 20.6, prima = 0, mano = 0; const [c, m] = prepara(canvas, () => disegna());
  const dolce = x => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
  const scrivi = h => { const t = Math.round(h * 60); return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };

  function disegna(t = 0) {
    if (!m.w) return;
    if (t && prima && !fermo && t > mano) { ora += Math.min(t - prima, 50) / 1000 * .17; if (ora >= 24) ora = 19; cursore.value = ora; }
    prima = t;
    const tel = m.w <= 560, u = tel ? m.w / 11.5 : Math.min(m.w / 24, m.h / 10.5), unione = dolce((ora - 20.45) / .2) * (1 - dolce((ora - 23) / .2));
    c.clearRect(0, 0, m.w, m.h); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#b39fca'; c.beginPath(); c.roundRect(0, 0, m.w, m.h, 22); c.fill();
    const porta = tel ? [m.w / 2, m.h + u] : [-u, m.h * .52];
    c.fillStyle = '#c4b2d7'; tel ? c.fillRect(m.w / 2 - u * 1.4, m.h - 8, u * 2.8, 8) : c.fillRect(0, m.h * .52 - u * 1.4, 8, u * 2.8);

    const pos = TAVOLI.map((v, i) => {
      const p = v[4], l = p > 4 ? u * 3.1 : p > 2 ? u * 2 : u * 1.5; let x = v[tel ? 2 : 0] * m.w; const y = v[tel ? 3 : 1] * m.h;
      if (i === 4 || i === 5) { const meta = (TAVOLI[4][tel ? 2 : 0] + TAVOLI[5][tel ? 2 : 0]) / 2 * m.w; x += (meta + (i === 4 ? -l / 2 : l / 2) - x) * unione; }
      return { x, y, l, a: u * 1.5, p };
    });
    const pieni = new Set(), attesi = new Map();
    for (const [, h, d, ts, , pr] of GRUPPI) for (const k of ts) {
      if (ora >= h + VIA && ora < h + d) pieni.add(k); else if (pr && ora < h + VIA && ora > h - 1.1 && !attesi.has(k)) attesi.set(k, h);
    }
    pos.forEach((q, i) => {
      const uniti = unione > .97; if (uniti && i === 5) return; // due tavoli accostati diventano uno
      c.beginPath(); c.roundRect(q.x - q.l / 2, q.y - q.a / 2, uniti && i === 4 ? q.l * 2 : q.l, q.a, q.p === 2 ? q.a / 2 : 12);
      const pieno = pieni.has(i), h = attesi.get(i);
      c.fillStyle = pieno ? NERO : '#d9cbe8'; c.fill();
      if (h && !pieno) { c.strokeStyle = NERO; c.lineWidth = 2.5; c.setLineDash([6, 6]); c.stroke(); c.setLineDash([]); }
    });
    // le ore dopo i tavoli, così il tavolo accanto non le copre
    pos.forEach((q, i) => {
      const h = attesi.get(i); if (!h || pieni.has(i) || (i === 5 && unione > .5)) return;
      c.fillStyle = NERO; c.font = `700 ${Math.max(12, u * .46)}px Figtree,sans-serif`; c.fillText(scrivi(h), q.x + (i === 4 && unione > .5 ? q.l / 2 : 0), q.y);
    });
    for (const [n, h, d, ts, k] of GRUPPI) {
      if (ora < h || ora > h + d + VIA) continue;
      const a = pos[ts[0]], b = pos[ts[ts.length - 1]], x = (a.x + b.x) / 2, l = ts.length > 1 ? b.x - a.x + a.l : a.l, su = Math.ceil(n / 2);
      for (let i = 0; i < n; i++) {
        const sopra = i < su, j = sopra ? i : i - su, tot = sopra ? su : n - su;
        const sx = x + ((j + .5) / tot - .5) * l, sy = a.y + (sopra ? -1 : 1) * (a.a / 2 + u * .5);
        const q = ora < h + d ? dolce((ora - h - i * .012) / (VIA - .08)) : 1 - dolce((ora - h - d - i * .012) / (VIA - .08));
        const px = porta[0] + (sx - porta[0]) * q, py = porta[1] + (sy - porta[1]) * q + (tel ? 0 : Math.sin(q * 3.14) * (sopra ? -1 : 1) * u * .5);
        c.beginPath(); c.arc(px, py, u * .36, 0, 7); c.fillStyle = TINTE[k]; c.fill(); c.lineWidth = 2.5; c.strokeStyle = NERO; c.stroke();
      }
    }
    orologio.textContent = scrivi(ora);
    const f = FATTI.findLast(x => ora >= x[0])[1]; if (esito.textContent !== f) esito.textContent = f;
  }
  cursore.oninput = () => { ora = +cursore.value; mano = performance.now() + 4000; disegna(); };
  cursore.value = ora; anima(canvas, disegna);
}
