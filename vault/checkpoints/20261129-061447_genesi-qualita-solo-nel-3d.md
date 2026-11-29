# Checkpoint — 2026-11-29T06:14:47Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
a8e03633

## Completato
**Genesi — il regolatore della qualità misura solo il 3D.**

`fpsTick` era chiamato in fondo a `loop()` in ogni schermata. Misurato con un disegno lento (un fotogramma
ogni 125 ms) su Home e progetto 2D: a ~5 s «Qualità ridotta a Media per fluidità», a ~9 s «…a Base» — col 3D
che non si disegna nemmeno. Due danni: la frase copre le altre (è l'accusa falsa trovata dal giro wt78), e il
3D si apre già al minimo per una lentezza non sua, senza risalire.

Cura in `apps/genesi/genesi.html`: `fpsTick(dt, inScena)` — fuori dal 3D azzera i tre contatori ed esce;
`loop()` gli passa `document.body.classList.contains('scr-sim')`. Censimento della pagina invariato (162).

Banco nuovo `genesi-qualita-solo-nel-3d.mjs` (porta 9014), nei DUE versi: fuori tace (Home, progetto 2D),
dentro il 3D lento la qualità scende ancora e lo dice, contando dall'ingresso (4,9 s). 5 prove; sul vero non
curato 2 su 5; controprova 1 iniezione su 1, 2 righe mirate su 2. Registrato in `tutti.mjs`.

## Verifiche
- copia pulita: sintassi-pagine 34/0, run-kpi 3302/0, run-stile 330/0;
- vicini sul vero: qualita-non-ferma 22/0 (+ controprova ok), pannello-3d-limiti 9/0, pannello-3d 48/0,
  timeline-play-scrub 13/0, camere-3d 12/0, mediana-nel-3d 19/0;
- numeri-nei-documenti 43/0 (520 banchi), iniezioni-fresche 978/978, giro node 47 comandi a posto (4592).

## Giudicati e lasciati come sono (censimento dei lettori deboli)
- «Obiettivo x50» e «Confronta burden» (`#modal-campo`, in cm): il punto delle migliaia non è plausibile,
  vuoto e testo sono rifiutati con la loro frase; passa solo «1e2» come 100. Non è un difetto che un cliente
  incontra: non toccati.

## Numeri
3.804 prove senza rete (invariato) · giro 4592 · 520 esecuzioni nel browser da 239 file.

## Prossimo passo atomico
1. Leggere il giro di conferma `wt79` (su `a8e03633`, 78 banchi) e lanciare `wt80` sul commit di questa unità.
2. **MISURARE: le misure del cumulo scritte con la virgola come separatore.** `_measUpdate` (campo
   `#meas-in`, pannello del 3D) estrae i numeri con `/[\d]+(?:[.,][\d]+)?/g`: «12,18,25,30,45,60» (sei misure
   separate da virgole SENZA spazio, come si scrive sul telefono) dovrebbe leggersi come tre numeri
   — 12,18 · 25,30 · 45,60 — e dare un x50 su «3 campioni». Digitarlo dal percorso vero e leggere
   `#meas-res`. Se confermato: decidere il separatore in un posto solo nel modulo (funzione pura
   `misureScritte(testo)` → `{ misure, ambiguo }`), dichiarare l'ambiguità invece di indovinare, prova in
   run-kpi + banco (porta 9015).
3. Poi «Signature-hole» (`#sigModal`: leggere PRIMA la destrutturazione del lettore) e B3.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
