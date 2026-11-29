# Checkpoint — 2026-11-29T06:40:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
d077515c

## Completato
**Genesi — le misure del cumulo scritte a mano danno lo stesso x50 comunque le si separi.**

Misurato dal percorso vero (3D → Parametri → «Misurato sul cumulo», tasti veri):
- «12 18 25 30 45 60» → x50 47,6 cm su 6 campioni, scarto +76%;
- «12,18,25,30,45,60» → x50 33,5 cm su **3** campioni, scarto +24% (ogni virgola fra due cifre era un decimale);
- «120 mm 180 mm» → letto 120 e 180 cm; «12,18» → «servono almeno 2 misure».

Cura: funzione pura `misureScritte(testo)` in `apps/genesi/genesi-data.js` (sopra `x50DaMisure`) →
`{ misure, unaSola, unita, nonLette, nota }`; `_measUpdate` della pagina la usa e mostra la nota accanto ai
campioni. Provata prima in scratchpad su 31 casi. Formule dell'x50 NON toccate.

Prove: `run-kpi` +1 (3303). Banco nuovo `genesi-misure-cumulo.mjs` (porta 9015): 8 prove, senza x50
attesi scritti dentro; controprova 1 iniezione su 1, 4 righe mirate su 4. Registrato in `tutti.mjs`.

**Trovata e riparata una controprova cieca**: `genesi-pannello-3d --controprova` dava 6 righe mirate su 7
(«vento» non cadeva) **dall'unità sui limiti del pannello 3D** (`ac259ce5`): da allora il vento ha due
scrittori (l'HTML e `rimettiParametri3D`) e l'iniezione ne rimetteva uno. Verificato sui due commit
(prima 7/7, dopo 6/7). Ora due iniezioni: 9/9, 7/7.
⚠️ La lezione: il giro di conferma (`spazza.sh`) lancia solo le passate SANE dei banchi di Genesi; una
controprova che si spegne non la vede nessuno fino al giro completo.

## Verifiche
- giro di conferma **wt79 su `a8e03633`: 78 su 78**;
- copia pulita: sintassi-pagine 34/0, run-kpi 3303/0, run-stile 330/0, censimento pagina invariato (162);
- vicini sul vero: misure-cumulo 8/0 (+controprova), pannello-3d 48/0 (+controprova 7/7), mediana-nel-3d 19/0,
  colonna-progetto 71/0, pannello-3d-limiti 9/0, numeri-tranquilli 40/0;
- numeri-nei-documenti 43/0 (522 banchi), iniezioni-fresche 980/980, copertura 11 soggetti a posto,
  giro node 47 comandi a posto (4594).

## Numeri
3.805 prove senza rete (3303 + 330 + 83 + 40 + 9 + 8 + 7 + 3 + 22) · giro 4594 · 522 esecuzioni nel browser
da 240 file · `genesi-data.js` 253/253 · condivisi 427 su 427.

## Prossimo passo atomico
1. Giro di conferma `wt80` sul commit di questa unità (80 banchi), e **questa volta anche le controprove**
   dei banchi di Genesi: aggiungere a `<scratch>/k11/spazza.sh` un secondo passo che lancia
   `--controprova` per ogni banco `genesi-*.mjs` registrato così in `tutti.mjs`, e leggere quante sono
   cieche oggi (potrebbero essercene altre come quella del vento).
2. «Signature-hole» (`#sigOpen` → `#sigModal`, lettore `ondaDaCsv` / `ondaPercheNo` in genesi-data.js):
   leggere PRIMA la destrutturazione del lettore, poi usarla senza file e con un CSV di tre righe.
3. Poi B3 (`node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`; `chi-cita.mjs` prima).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
