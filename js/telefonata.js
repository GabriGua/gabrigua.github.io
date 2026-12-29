// Segreteria: la telefonata di prova. Senza audio scorre da sola, con "Ascolta" segue la voce.
{
  const BATTUTE = [ // inizio, fine, 1 = agente, testo, dati capiti fino a qui
    [0, 6.9, 0, "Buongiorno, non sono mai venuto da voi. Quanto costa la prima visita? E serve l'impegnativa del medico?", 0],
    [6.9, 12.7, 1, 'Buongiorno. La prima visita valutativa con trattamento dura 1 ora e costa 80 euro.', 1],
    [12.7, 14.9, 0, 'Sì, vorrei prenotare un appuntamento.', 1], [14.9, 18, 1, 'Perfetto. Mi dice il suo nome e cognome?', 1], [18, 19.6, 0, 'Andrea Galli.', 2],
    [19.6, 23.1, 1, 'Grazie. Che giorno e fascia oraria preferisce?', 2], [23.1, 25.2, 0, 'Giovedì nel tardo pomeriggio.', 3],
    [25.2, 32.7, 1, 'Giovedì 1 ottobre è tutto libero. Per il tardo pomeriggio le propongo le 5 o le 6 di sera. Quale preferisce?', 3],
    [32.7, 34.5, 0, 'Mi va bene alle 5.', 4], [34.5, 37.5, 1, "Perfetto, l'appuntamento è confermato.", 5],
    [37.5, 43.3, 0, "Un'ultima cosa: ho mal di schiena da qualche giorno. Secondo lei cosa può essere? Prendo qualcosa nel frattempo?", 5],
    [43.3, 53, 1, 'Capisco. Non posso sostituirmi alla valutazione di un professionista ed è giusto che ne parli direttamente con il terapista giovedì.', 5]];
  const PICCHI = '0496694633975777564694431000123632638555231000003234587984554564220000598998500009692896679777859766996876997536646559665551000004453334245225432210000361651420000894818986798950000026655345444000005650440000157578455777554531220000012644535445653010000057883898368865543664432000077468598768465988268477467534330005764531300000025433332264220000007362440003658875748575431000001233410434431536343256334213335413410244403383422432100000764131000068874563698887585449784444760541058974459668877289659856381477643000000', DURATA = 53;
  const canvas = document.getElementById('voci'), audio = document.getElementById('audio'), tasto = document.getElementById('ascolta');
  const chi = document.getElementById('chi'), frase = document.getElementById('battuta'), dati = [...document.querySelectorAll('.capito li')];
  let ora = 0, prima = 0, attuale = -1, forza = 0; const [c, m] = prepara(canvas, () => disegna());
  function disegna(t = 0) {
    if (!m.w) return;
    if (!audio.paused) ora = audio.currentTime; else if (t && prima && !fermo) ora = (ora + Math.min(t - prima, 50) / 1000) % DURATA;
    prima = t;
    const i = Math.max(0, BATTUTE.findIndex(b => ora < b[1])), b = BATTUTE[i];
    if (i !== attuale) {
      attuale = i; chi.textContent = b[2] ? 'Agente' : 'Chi chiama'; chi.classList.toggle('agente', !!b[2]); frase.textContent = b[3];
      dati.forEach((d, k) => d.classList.toggle('si', k < b[4]));
    }
    forza += ((+PICCHI[Math.floor(ora * 10)] || 0) / 9 - forza) * .18;
    c.clearRect(0, 0, m.w, m.h); c.lineCap = 'round';
    const passo = Math.max(9, m.w / 130), s = t / 1000; c.lineWidth = passo * .5; c.strokeStyle = b[2] ? '#02ff8d' : '#c4b2d7'; c.beginPath();
    for (let x = passo / 2; x < m.w; x += passo) {
      const q = x / m.w, a = Math.abs(Math.sin(q * 21 + s * 3) * .6 + Math.sin(q * 47 - s * 5) * .4) * Math.sin(q * 3.14) * (.06 + forza) * m.h * .47 + 2;
      c.moveTo(x, m.h / 2 - a); c.lineTo(x, m.h / 2 + a);
    }
    c.stroke();
  }
  const scrivi = () => { tasto.textContent = audio.paused ? 'Ascolta la telefonata' : 'Metti in pausa'; };
  tasto.onclick = async () => {
    if (!audio.paused) return audio.pause();
    if (audio.ended) audio.currentTime = 0;
    try { await audio.play(); } catch { tasto.textContent = 'Audio non disponibile'; }
  };
  audio.onplay = audio.onpause = scrivi; audio.onended = () => { ora = 0; scrivi(); }; audio.ontimeupdate = () => { if (fermo) disegna(); };
  anima(canvas, disegna);
}
