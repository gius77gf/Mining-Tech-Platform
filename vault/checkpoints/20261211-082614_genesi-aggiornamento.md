# Checkpoint — 2026-12-11T08:26:14Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
347b862b

## Completato
**⛔ Dopo ogni aggiornamento chi aveva già aperto Genesi la trovava ferma sullo schermo d'avvio.** Il service worker
(`apps/genesi/genesi-sw.js`, mai toccato dalla creazione del repository) serviva i .js dalla cache per sempre. Misurato
(commit vecchio `c5d97f9d` → oggi): «does not provide an export named 'bloccoSulBordo'». Corretto:
- `genesi-sw.js`: cache `genesi-v4`; pagina, moduli, condivisi e dati dalla rete prima (cache solo senza segnale);
  `vendor/` cache prima; i moduli entrano nella cache all'installazione, uno per uno (`allSettled`);
- `genesi.html`: script classico in testa che, su un import mancato, aspetta il worker nuovo e ricarica UNA volta
  (contrassegno `genesiRicaricaDopoAggiornamento` in sessionStorage, tolto dal modulo quando parte).
Provato e scartato: `clients.navigate` dal worker (ricarica anche pagine sane; sotto Playwright chiude la pagina).
Banco `genesi-aggiornamento.mjs` (porta 9937, 4 prove) con due controprove (`rete`, `ricarica`), 1 KO ciascuna.
Vicini 8/8 a zero, giro-node 47/0. Contatori: 647 esecuzioni, 298 file, giro node 4760.
⚠️ Fuori mandato, scritto in roadmap: i service worker del core e delle altre app possono avere lo stesso disegno — non
misurato.

## Prossimo passo atomico
Seconde passate su Genesi. Candidato: il visore nuvola (`nuvola-poc.html`) passa dal service worker? (è nello stesso
scope: con la rete prima ora si aggiorna anche lui; misurare che senza rete si apra, dopo una visita). Poi: lanciare il
giro dei banchi di Genesi (`tutti.mjs --solo=genesi-`, 2 h: va spezzato con `--da=`) sul commit di oggi. Restano in
attesa del fondatore: permesso per `numeroScritto` in shared/, decisione 96, il file `/ca-contro.log` alla radice.

## Blocchi
Nessuno nuovo.
