/* Deepwork Genesi — service worker (PWA offline) */
/* ⛔ 11/12 — IL NOSTRO CODICE SI PRENDE DALLA RETE, NON DALLA CACHE. Fino a oggi i file .js venivano serviti dalla cache
   PER SEMPRE (cache-first), mentre la pagina arrivava dalla rete (network-first), e il nome della cache non era mai
   cambiato dal primo giorno del repository (`genesi-v3`). Effetto, misurato aprendo Genesi con i file di una settimana
   prima e poi con quelli di oggi: la pagina NUOVA chiedeva al modulo VECCHIO una funzione che non aveva
   (`bloccoSulBordo`), l'import falliva e Genesi restava sullo schermo d'avvio — per chiunque l'avesse già aperta, a
   ogni aggiornamento che aggiunge una funzione, cioè quasi ogni giorno. Adesso:
     · la pagina si chiede alla RETE per al massimo 3 secondi; se arriva, anche i suoi moduli vengono dalla rete; se
       non arriva (segnale debole, o niente segnale), la pagina E i suoi moduli vengono dalla cache. Così pagina e moduli
       sono sempre della stessa versione, e in cava non si aspetta la rete per ogni file. Misurato con ogni file in
       ritardo di 4 s: «sempre la rete prima» partiva in 22,3 s, il worker vecchio in 6,3, questo in 5,6. (La ricerca
       — `research_notes/Aggiornamento e rete debole/` — dice che il modo canonico è un insieme di file versionato al
       momento della pubblicazione; qui non c'è un passo di pubblicazione che lo stampi, e questo ne è il sostituto.);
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
  /* 12/12 — il visore del rilievo è una pagina a parte e non era fra i file tenuti per lavorare senza rete: chi non
     l'aveva mai aperto con la rete, in cava, toccandolo riceveva la pagina principale di Genesi (il ripiego della
     navigazione) senza una parola. Adesso pagina e lettore sono qui dal primo avvio. Prova: `genesi-visore-senza-rete`. */
  './nuvola-poc.html',
  './pointcloud.js',
  './nuvola-lettore.js',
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
/* DA DOVE È ARRIVATA LA PAGINA, per ogni scheda: i suoi moduli vengono dallo STESSO posto, così pagina e moduli sono
   della stessa versione. La pagina si chiede alla rete per al massimo ATTESA ms: con un segnale debole si apre dalla
   cache (veloce) invece di aspettare la rete per ogni file. */
const ATTESA = 3000;
const origine = new Map();   // id della scheda → 'rete' | 'cache'
const dallaCache = (req) => caches.match(req);
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.includes('/apps/genesi/vendor/')) {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => metti(e.request, resp)))
      .catch(() => new Response('', { status: 504 })));
    return;
  }
  if (e.request.mode === 'navigate') {
    const scheda = e.resultingClientId || '';
    e.respondWith((async () => {
      /* la pagina arrivata dalla rete entra nella cache SOLO se viene usata: se ha perso la corsa, la scheda prende i
         moduli dalla cache, e scriverla lì metterebbe insieme una pagina nuova e moduli vecchi per la volta dopo */
      const rete = fetch(e.request);
      const inCache = await dallaCache(e.request);
      if (!inCache) { origine.set(scheda, 'rete'); return rete.then(resp => metti(e.request, resp)).catch(() => caches.match('./genesi.html').then(r => r || new Response('', { status: 504 }))); }
      const vinta = await Promise.race([rete.then(r => ({ r }), () => null), new Promise(ok => setTimeout(() => ok(null), ATTESA))]);
      if (vinta && vinta.r && vinta.r.ok) { origine.set(scheda, 'rete'); return metti(e.request, vinta.r); }
      origine.set(scheda, 'cache'); return inCache;
    })());
    return;
  }
  /* ⏱️ 16/12 (revisione) — un LAVORATORE (il lettore delle nuvole del visore) è un cliente nuovo: eredita da dove è
     arrivata la pagina che lo crea, se no i suoi file andavano in rete senza limite d'attesa anche con la pagina aperta
     dalla cache (segnale debole), e il visore aspettava 8 s prima di leggere nella pagina. */
  if (e.request.destination === 'worker' && e.resultingClientId) origine.set(e.resultingClientId, origine.get(e.clientId) || 'rete');
  const da = origine.get(e.clientId) || 'rete';
  if (da === 'cache') {
    e.respondWith(dallaCache(e.request).then(r => r || fetch(e.request).then(resp => metti(e.request, resp))).catch(() => new Response('', { status: 504 })));
    return;
  }
  e.respondWith(fetch(e.request).then(resp => metti(e.request, resp))
    .catch(() => dallaCache(e.request).then(r => r || new Response('', { status: 504 }))));
});
