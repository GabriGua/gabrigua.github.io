// Chiusura: stessa grafica dell'apertura. Una busta, l'indirizzo da copiare, i rami di Git
{
  const scrivi = document.querySelectorAll('.scrivi'), indirizzo = document.getElementById('indirizzo'), avviso = document.getElementById('avviso');
  const CHIOCCIOLA = ['..#######..', '.##.....##.', '##..###..##', '#..##.##..#', '#..#...#..#', '#..#...#..#', '#..##.##.##', '##..###.##.', '.##........', '..########.'];
  const vai = quadratini(document.getElementById('busta'), [...document.querySelectorAll('#contatti .voci > *')], ({ punto, rett, disco }) => [
    ['#0b0f12', '#d6f8f6', s => {
      // la busta si apre, esce la lettera, poi rientra
      const t = s % 6, su = dolce((t - .5) / .9) * (1 - dolce((t - 4.6) / .8)), y0 = 21 + Math.round(Math.sin(s * 1.6) * 1.2), lembo = Math.round(-13 + 26 * (1 - su));
      if (su > .5) for (let i = 0; i < 48; i++) { const h = Math.round((1 - Math.abs(i - 23.5) / 23.5) * -lembo); for (let j = 0; j < h; j++) punto(8 + i, y0 - 1 - j, '#1a9c66'); }
      const alza = Math.round(su * 17);
      rett(14, y0 + 2 - alza, 36, 20, '#d6f8f6');
      for (let r = 0; r < 4; r++) { const scritto = Math.round(dolce((t - 1.5 - r * .5) / .5) * [26, 22, 27, 12][r]); rett(18, y0 + 5 - alza + r * 3, scritto, 1, r === 3 ? '#8f78ab' : '#10231d'); }
      for (let j = 0; j < 24; j++) for (let i = 0; i < 48; i++) {
        const bordo = Math.abs(i - 23.5) / 23.5 * 13; // la tasca lascia un taglio a V
        if (13 - bordo > j) continue;
        const piega = Math.abs(j - (13 - bordo)) < 1.2 || (j > 12 && Math.abs((j - 12) - (Math.abs(i - 23.5) - 10) * .82) < .7 && Math.abs(i - 23.5) > 10);
        punto(8 + i, y0 + j, piega ? '#0a7a4b' : '#02ff8d');
      }
      if (su <= .5) for (let i = 0; i < 48; i++) { const h = Math.round((1 - Math.abs(i - 23.5) / 23.5) * lembo); for (let j = 0; j < h; j++) punto(8 + i, y0 + j, j > h - 2 ? '#0a7a4b' : '#1fd186'); }
    }],
    ['#c4b2d7', '#221a2c', s => {
      // un foglio con la chiocciola, e la copia che si sfila da dietro
      const fuori = Math.round(dolce(s % 3.4 / .8) * (1 - dolce((s % 3.4 - 2.8) / .5)) * 9);
      const foglio = (x, y, sfondo, segno) => { rett(x, y, 28, 34, '#221a2c'); rett(x + 1, y + 1, 26, 32, sfondo); CHIOCCIOLA.forEach((r, j) => [...r].forEach((k, i) => k === '#' && rett(x + 3 + i * 2, y + 6 + j * 2, 2, 2, segno))); };
      foglio(18 + fuori, 7 - Math.round(fuori / 2), '#02ff8d', '#10231d'); foglio(18 - fuori, 7 + Math.round(fuori / 2), '#ffffff', '#221a2c');
    }],
    ['#48c0dc', '#10231d', s => {
      // tre rami che crescono, si staccano e si riuniscono
      const q = dolce(s / 2.6) * 64, linea = (f, da, a, k) => { for (let x = da; x <= Math.min(a, q); x += .5) rett(Math.round(x), Math.round(f(x)), 2, 2, k); };
      const ramo = (da, a, alto) => x => 24 + alto * dolce((x - da) / 9) * (1 - dolce((x - a + 9) / 9));
      const sopra = ramo(10, 46, -15), sotto = ramo(22, 60, 15);
      linea(sopra, 10, 46, '#ffffff'); linea(sotto, 22, 60, '#221a2c'); linea(() => 24, 0, 63, '#10231d');
      const nodi = [[6, () => 24, '#02ff8d'], [22, sopra, '#ffd447'], [33, sopra, '#ffd447'], [18, () => 24, '#02ff8d'], [35, sotto, '#c4b2d7'], [47, sotto, '#c4b2d7'], [46, () => 24, '#02ff8d'], [59, () => 24, '#02ff8d']];
      nodi.forEach(([x, f, k], i) => { if (q < x) return; const r = 3 + (Math.sin(s * 3 - i) > .75 ? 1 : 0); disco(x, f(x) + .5, r, '#10231d'); disco(x, f(x) + .5, r - 1, k); });
    }],
    ['#02ff8d', '#10231d', s => {
      // copiato: una spunta che respira
      const g = 6 + Math.round(Math.max(0, Math.sin(s * 5)) * 1.4);
      for (let i = 0; i < 44; i++) { const y = i < 14 ? 24 + i : 37 - (i - 14); rett(9 + i, y - 2, g, g, '#10231d'); }
    }]]);

  async function copia() {
    try { await navigator.clipboard.writeText('gabrio.guastella@gmail.com'); avviso.textContent = 'Indirizzo copiato.'; vai(3); }
    catch { avviso.textContent = 'Copialo da qui sopra.'; }
  }
  document.getElementById('copia').onclick = copia;
  // Su telefono si apre l'app di posta. Su computer spesso non ce n'è una: si apre Gmail, e l'indirizzo si copia
  if (matchMedia('(hover: none) and (pointer: coarse)').matches) scrivi.forEach(a => { a.href = indirizzo.href; a.removeAttribute('target'); });
  else indirizzo.onclick = e => { e.preventDefault(); copia(); };
}
