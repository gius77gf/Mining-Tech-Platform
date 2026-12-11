/* Deepwork Genesi — service worker (PWA offline) */
/* ⛔ 11/12 — IL NOSTRO CODICE SI PRENDE DALLA RETE, NON DALLA CACHE. Fino a oggi i file .js venivano serviti dalla cache
   PER SEMPRE (cache-first), mentre la pagina arrivava dalla rete (network-first), e il nome della cache non era mai
   cambiato dal primo giorno del repository (`genesi-v3`). Effetto, misurato aprendo Genesi con i file di una settimana
   prima e poi con quelli di oggi: la pagina NUOVA chiedeva al modulo VECCHIO una funzione che non aveva
   (`bloccoSulBordo`), l'import falliva e Genesi restava sullo schermo d'avvio — per chiunque l'avesse già aperta, a
   ogni aggiornamento che aggiunge una funzione, cioè quasi ogni giorno. Adesso:
     · la pagina, i moduli di Genesi, i file condivisi e i dati: RETE PRIMA, la cache solo senza segnale (in cava si
       apre lo stesso, con l'ultima versione vista);
     · `vendor/` (three.js, che non cambia mai): cache prima, come prima;
     · il nome della cache cambia, così la cache vecchia viene buttata;
     · la prima apertura dopo il passaggio è ancora servita dal worker VECCHIO ed è morta: la ricarica la fa la pagina
       (uno script classico in testa a `genesi.html` riconosce l'import mancato e ricarica una volta). Non il worker
       con `navigate`, che ricaricherebbe anche le pagine che funzionano, con un progetto aperto e non salvato.
   Prova: `genesi-aggiornamento.mjs` (una settimana fa → oggi, e poi senza rete). */
const CACHE = 'genesi-v4';
const CORE = [
  './genesi.html',
  './genesi-data.js',
  './genesi-formato.js',
  '../../shared/dw-app-ui.js',
  '../../shared/dw-ponti.js',
  '../../shared/deepwork-id-client/dw-shell.js',
  './calibrazione.json',
  './esplosivi.json',
  './vendor/build/three.module.js',
  './vendor/examples/jsm/controls/OrbitControls.js',
  './vendor/examples/jsm/loaders/OBJLoader.js',
  './vendor/examples/jsm/loaders/GLTFLoader.js',
  './vendor/examples/jsm/utils/BufferGeometryUtils.js',
  './vendor/examples/jsm/postprocessing/EffectComposer.js',
  './vendor/examples/jsm/postprocessing/Pass.js',
  './vendor/examples/jsm/postprocessing/RenderPass.js',
  './vendor/examples/jsm/postprocessing/ShaderPass.js',
  './vendor/examples/jsm/postprocessing/MaskPass.js',
  './vendor/examples/jsm/postprocessing/UnrealBloomPass.js',
  './vendor/examples/jsm/postprocessing/OutputPass.js',
  './vendor/examples/jsm/shaders/CopyShader.js',
  './vendor/examples/jsm/shaders/LuminosityHighPassShader.js',
  './vendor/examples/jsm/shaders/OutputShader.js'
];
self.addEventListener('install', e => {
  /* uno per uno: con `addAll` un solo file che manca faceva fallire TUTTO, e il `catch` lo taceva */
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const metti = (req, resp) => { if (resp && resp.ok) { const c = resp.clone(); caches.open(CACHE).then(ca => ca.put(req, c)); } return resp; };
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;   // niente cache cross-origin (risposte opache gonfiano la quota)
  // librerie di terze parti in vendor/: non cambiano mai, cache prima
  if (url.pathname.includes('/apps/genesi/vendor/')) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => metti(e.request, resp)))
      .catch(() => new Response('', { status: 504 })));
    return;
  }
  // tutto il resto (pagina, moduli, file condivisi, dati): rete prima, la cache solo senza segnale
  const navigazione = e.request.mode === 'navigate';
  e.respondWith(
    fetch(e.request).then(resp => metti(e.request, resp))
      .catch(() => caches.match(e.request).then(r => r || (navigazione ? caches.match('./genesi.html') : null) || new Response('', { status: 504 })))
  );
});
