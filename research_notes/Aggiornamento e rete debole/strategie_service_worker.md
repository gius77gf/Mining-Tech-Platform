# Strategie del service worker per il codice dell'app su rete debole

Data ricerca: 2026-12-11. Solo la metà sul mondo: nessun file del repository è stato aperto o modificato.
Legenda: [letto] = testo primario aperto con WebFetch; [seconda mano] = da risultati di ricerca o fonte secondaria; [dedotto] = ragionamento mio sopra le fonti.

## Sintesi

1. Il codice dell'app (HTML e moduli JS) va messo in precache con revisione di build: un solo insieme coerente, installato nell'evento install e servito dopo activate [letto, workbox-precaching].
2. NetworkFirst con networkTimeoutSeconds serve per le risorse che NON sono nel precache (dati, API, contenuti che cambiano): dopo N secondi usa l'ultima copia in cache [letto, forcing-a-network-timeout].
3. La documentazione Workbox non dà un valore consigliato: dice "it depends" e suggerisce di scegliere in base al 75° percentile di TTFB e FCP dei propri utenti reali [letto].
4. Il rischio di versioni miste esiste se HTML e moduli vengono serviti da fonti diverse (rete per uno, cache vecchia per l'altro) [dedotto]; la documentazione lo accenna solo come rischio dei versioned assets fuori dal precache [letto, web.dev precache].
5. Il ricaricamento pulito si ottiene con skipWaiting su messaggio dalla pagina, un listener controlling, e ricarica: la pagina ricaricata gira con tutti gli asset precache della nuova versione [letto, handling-service-worker-updates].
6. clients.claim() serve a prendere il controllo dei client non controllati; la documentazione avverte che "può essere problematico" [letto, web.dev service-worker-lifecycle].
7. Il tempo di attesa del browser prima di fallire una fetch NON ha una fonte primaria: le fonti trovate danno cifre diverse (30 s, 60 s, 120 s, 300 s) e non sono documentazione [seconda mano]. Si consiglia un timeout esplicito con AbortSignal.timeout() [letto, MDN].
8. Per l'app shell, la documentazione Workbox raccomanda precache della shell all'install e network-first con fallback alla cache per markup e API [letto, app-shell-model]. La "cache-first" dell'Offline Cookbook vale per la maggior parte delle richieste di un'app offline-first [letto, web.dev offline-cookbook].

---

## 1. Workbox NetworkFirst e networkTimeoutSeconds

**Che cosa fa** [letto, https://developer.chrome.com/docs/workbox/forcing-a-network-timeout]:
- La documentazione lo descrive come "the number of seconds the service worker should wait for the network response to arrive". Dopo quel tempo il service worker smette di aspettare e serve l'ultima versione in cache.
- Si applica alle strategie NetworkFirst e NetworkOnly.
- Se scatta il timeout e in cache non c'è nulla per quell'URL, il gestore restituisce una risposta di errore. Si può intervenire con il plugin handlerDidError per fornire un ripiego (per esempio una pagina offline).
- Esempio ufficiale: `new NetworkFirst({ networkTimeoutSeconds: 3, cacheName: 'navigations' })` sulla rotta di navigazione. Il valore 3 è un esempio, non una raccomandazione.

**Valori consigliati nella documentazione ufficiale** [letto, stessa pagina]:
- Non c'è un valore fisso. La pagina dice: "The right answer is 'it depends'."
- Un sito di contenuti che cambia raramente può usare un timeout più corto; un'app interattiva può preferirne uno più lungo, per evitare dati vecchi.
- Per scegliere: guardare il 75° percentile di TTFB e FCP dei dati reali degli utenti.

**Parametro nella reference** [letto, https://developer.chrome.com/docs/workbox/modules/workbox-strategies]: compare solo nell'elenco delle proprietà come "networkTimeoutSeconds number optional". Non sono indicati default né comportamento con risposta tardiva.

**Rischio di versioni miste** [dedotto]:
- La documentazione letta non parla esplicitamente di versioni miste con networkTimeoutSeconds.
- Ragionamento mio: se la pagina HTML è servita dalla cache vecchia (per timeout) ma un modulo viene richiesto dalla rete (nuovo), o viceversa, la pagina può mescolare due versioni. Il timeout aumenta questa possibilità, perché rende normale il ripiego su una copia più vecchia di quella che la rete avrebbe dato.
- La cura che ne discende [dedotto]: il codice (HTML e moduli) non deve passare da NetworkFirst con timeout; deve stare nel precache versionato (sezione 2). NetworkFirst con timeout va limitato a dati e API.

---

## 2. Precache con revisione e aggiornamento

**Revisione nel manifest** [letto, https://developer.chrome.com/docs/workbox/modules/workbox-precaching]:
- Workbox confronta la nuova lista con quella esistente e scarica solo le voci nuove o con revisione cambiata, durante l'evento install del nuovo service worker.
- La revisione è generata dal build (hash del contenuto). Per i file con hash nel nome (per esempio `app.3f9a.js`) si usa `revision: null`, perché l'URL già cambia.
- index.html non ha un hash nell'URL: serve una revisione basata sul contenuto. La pagina avverte di non scrivere le revisioni a mano: devono riflettere il contenuto.
- Le voci non più presenti nel manifest vengono rimosse durante activate. cleanupOutdatedCaches() serve per le vecchie cache in formato incompatibile, non per il normale ricambio.

**Atomicità** [letto + dedotto]:
- Il nuovo service worker non risponde alle richieste finché non arriva activate [letto, dato da web.dev/Workbox].
- Il pacchetto di precache è però un insieme di voci: la documentazione non afferma esplicitamente che l'installazione sia una transazione atomica. Lo dico come mia deduzione: se install fallisce a metà, il nuovo worker non viene attivato, e il vecchio resta. Non ho trovato una citazione che lo dica in modo esplicito [dedotto].

**skipWaiting e clients.claim** [letto, https://developer.chrome.com/docs/workbox/handling-service-worker-updates e https://web.dev/articles/service-worker-lifecycle]:
- Il nuovo worker entra in "waiting" finché il vecchio controlla dei client. La pagina dice: "the updated service worker delays activating until the existing service worker is no longer controlling clients".
- skipWaiting: "activate itself as soon as it enters the waiting phase"; "It doesn't cause your worker to skip installing, just waiting."
- Workbox consiglia di chiamare skipWaiting su messaggio SKIP_WAITING inviato dalla pagina, quando l'utente accetta l'aggiornamento.
- clients.claim(): "You can take control of uncontrolled clients by calling clients.claim() within your service worker once it's activated." La stessa fonte avverte: "clients.claim() can be troublesome" (quando il worker serve pagine diverse dalla rete).
- Già aperte: "skipWaiting() means that your new service worker is likely controlling pages that were loaded with an older version." Per questo serve la ricarica.

**Messaggio "nuova versione, ricarica"** [letto, handling-service-worker-updates]:
- La pagina ascolta lo stato waiting ("Add an event listener to detect when the registered service worker has installed but is waiting to activate").
- Se l'utente accetta, la pagina invia il messaggio di skip waiting.
- La pagina imposta un listener controlling prima di ricaricare; la ricarica "will ensure that the current tab is loaded under the control of the new service worker", e la pagina ricaricata usa "the latest version of all the precached assets".

**Coerenza fra pagina e moduli** [letto, web.dev precache e handling-updates]:
- La fonte avverte: "This can cause situations where versioned assets may change, and a service worker hasn't precached them."
- Per l'HTML precache: "updates to that HTML won't be recognized until the updated service worker takes control."
- Conclusione [dedotto]: una pagina e i suoi moduli sono coerenti se entrambi vengono dallo stesso precache (stessa revisione). Il rischio nasce quando un pezzo è nel precache e un altro no, o quando la pagina è letta da un canale diverso dagli script.

---

## 3. Quanto aspetta il browser una fetch che non risponde

**Nessuna fonte primaria trovata.** La ricerca ha dato solo fonti secondarie e discordanti [seconda mano, risultati di ricerca]:
- Un tutorial cita ~300 secondi per Chrome e ~90 per Firefox (fonte secondaria, non verificata).
- Un messaggio nella lista Chromium riporta che 119 s funzionavano e 121 s davano ERR_EMPTY_RESPONSE: osservazione di una persona, non documentazione.
- Nel contesto delle estensioni MV3 si parla di circa 30 s (fonte: gruppo Chromium extensions).
- WebKit: idle timeout di 60 s, citato come dato di Safari (fonte secondaria, non verificata).

**MDN** [letto, https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static]: su questo punto MDN non dice nulla del default del browser. Dice invece che AbortSignal.timeout(ms) fa scadere la richiesta: "The signal aborts with a TimeoutError DOMException on timeout." Il tempo è di "active time", non di tempo trascorso, e non si può annullare.

**Conclusione** [dedotto da quanto sopra]: non citerei un numero come "il browser aspetta N secondi". Per il progetto la mossa giusta è impostare un timeout esplicito nel codice dell'app, non contare sul default.

---

## 4. Raccomandazioni web.dev / Offline Cookbook e app shell

**Offline Cookbook** [letto, https://web.dev/articles/offline-cookbook]:
- Cache-first (cache, poi rete): "this is how you'll handle the majority of requests" in un'app offline-first.
- Network-first (rete, poi cache): adatto a contenuti che cambiano spesso; avvertimento: con connessione lenta o instabile l'utente può attendere "This can take an extremely long time".
- Stale-while-revalidate: per risorse dove la versione più recente non è essenziale (esempio: avatar).
- La pagina non tratta esplicitamente l'app shell. L'attribuzione del testo a Jake Archibald non l'ho verificata nel testo letto [seconda mano].

**App shell** [letto, https://developer.chrome.com/docs/workbox/app-shell-model]:
- "The application shell and its required assets are what the service worker should precache immediately at install time."
- "repeat visits will pull the application shell from the cache"
- Per markup e API: "combine its precaching functionality with a network-first, falling back to cache strategy for markup or API responses."
- Aggiornamento: "a service worker update should pick up the new application shell and cache it automatically."
- Nota: la pagina dell'app shell non usa il termine "cache-first"; lo descrivo io come "dalla cache alle visite successive" [dedotto].
- Pagina web.dev/articles/app-shell: restituisce 404 al momento della ricerca. Ho usato la versione developer.chrome.com.

**Confronto** [dedotto]: le due fonti non si contraddicono del tutto, ma hanno scopi diversi. Il cookbook è generale (tutte le richieste). La pagina dell'app shell dice di precachare la shell (codice) e di usare network-first per markup e API (dati). Per un'app come questa, il codice va nel precache versionato, e il network-first con timeout resta per i dati. Non ho trovato una fonte che dica di usare network-first per l'HTML della shell: anzi la fonte dice di precacharla.

---

## Fonti

Letti direttamente con WebFetch [letto]:
1. https://developer.chrome.com/docs/workbox/forcing-a-network-timeout
2. https://developer.chrome.com/docs/workbox/caching-strategies-overview
3. https://web.dev/articles/offline-cookbook
4. https://developer.chrome.com/docs/workbox/handling-service-worker-updates
5. https://developer.chrome.com/docs/workbox/modules/workbox-precaching (raggiunta anche via redirect da https://web.dev/articles/precache-with-workbox)
6. https://web.dev/articles/service-worker-lifecycle
7. https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static
8. https://developer.chrome.com/docs/workbox/app-shell-model
9. https://developer.chrome.com/docs/workbox/modules/workbox-strategies (solo elenco proprietà)

Non letti, solo da risultati di ricerca [seconda mano]:
- https://developer.chrome.com/blog/app-shell
- https://web.dev/articles/app-shell (404 al tentativo di lettura)
- Discussioni su timeout di fetch: scrapbox.io/nwtgck (Chrome 300 s), groups.google.com/a/chromium.org/g/chromium-discuss/c/A3mIE1NC-LU (119/121 s), groups.google.com/a/chromium.org/g/chromium-extensions/c/eBtJrgOgCTM (MV3 ~30 s), bugs.webkit.org/show_bug.cgi?id=164542 (60 s)

Numero di fonti lette davvero: 9 pagine primarie (la pagina precache è una sola anche se raggiunta da due URL).
