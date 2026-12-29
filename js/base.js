// Movimento: un solo interruttore per tutta la pagina, più la preferenza del sistema.
const calmo = matchMedia('(prefers-reduced-motion: reduce)');
let fermo = calmo.matches;
const bottoneFerma = document.getElementById('ferma');

// Esegue disegna(tempo) solo quando l'elemento è visibile e il movimento è attivo.
function anima(elemento, disegna) {
  let visibile = false, richiesta = 0;
  const passo = t => { richiesta = 0; disegna(t); if (visibile && !fermo) richiesta = requestAnimationFrame(passo); };
  const avvia = () => { if (visibile && !fermo && !richiesta) richiesta = requestAnimationFrame(passo); };
  new IntersectionObserver(v => { visibile = v[v.length - 1].isIntersecting; avvia(); }).observe(elemento);
  addEventListener('movimento', avvia);
  requestAnimationFrame(disegna);
}

// Adatta il canvas allo schermo e restituisce contesto e misure.
function prepara(canvas, alCambio) {
  const c = canvas.getContext('2d'), m = { w: 0, h: 0 };
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2), r = canvas.getBoundingClientRect();
    m.w = r.width; m.h = r.height; canvas.width = r.width * d; canvas.height = r.height * d;
    c.setTransform(d, 0, 0, d, 0, 0); alCambio && alCambio();
  }).observe(canvas);
  return [c, m];
}

const video = [...document.querySelectorAll('video')];
const occhio = new IntersectionObserver(v => v.forEach(e => { e.target.dataset.v = e.isIntersecting ? 1 : ''; aggiornaVideo(); }), { rootMargin: '100px' });
function aggiornaVideo() { video.forEach(v => v.dataset.v && !fermo ? v.play().catch(() => {}) : v.pause()); }
video.forEach(v => occhio.observe(v));

function applica() {
  document.documentElement.classList.toggle('fermo', fermo);
  bottoneFerma.setAttribute('aria-label', fermo ? 'Riavvia il movimento' : 'Ferma il movimento');
  bottoneFerma.classList.toggle('riprendi', fermo);
  aggiornaVideo(); dispatchEvent(new Event('movimento'));
}
bottoneFerma.onclick = () => { fermo = !fermo; applica(); };
calmo.onchange = () => { fermo = calmo.matches; applica(); };
applica();

// La barra sparisce scendendo e torna salendo, così non copre i testi
let ultimo = 0;
addEventListener('scroll', () => {
  const y = scrollY; if (Math.abs(y - ultimo) < 8) return;
  document.querySelector('.testata').classList.toggle('via', y > ultimo && y > 120); ultimo = y;
}, { passive: true });

document.getElementById('copia').onclick = async e => {
  try { await navigator.clipboard.writeText('gabrio.guastella@gmail.com'); e.target.textContent = 'Copiato'; }
  catch { e.target.textContent = 'Non riuscito'; }
  setTimeout(() => e.target.textContent = 'Copia', 2000);
};
