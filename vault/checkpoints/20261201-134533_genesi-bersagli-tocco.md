# Checkpoint — 2026-12-01T13:45:33Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
6c239f8c

## Completato
Aspetto 7 «uso in campo» della ricerca dell'01/12, bersagli di tocco:
- nuovo strumento `apps/deepwork-id/tests/browser/genesi-bersagli-misura.mjs` (NON VA IN npm test): conta i
  comandi visibili di Home, Progetto 2D (sezioni aperte), Scena 3D e Parametri a 320/390 px; un bottone primo
  controllo della sua <label> si misura col pezzo d'etichetta che lo contiene; i «coperti» si portano al centro e
  si ririchiedono. Prima: 26 sotto 44×44 (10 tendine del 2D a 40 px, 2 righe ⓘ a 16, ⓘ di Parametri falsa accusa
  poi corretta); 0 coperti davvero. Dopo: **0 su 510**; 0 arrivano a ~20 mm (76 px).
- genesi.html, nel blocco `@media(max-width:899px),(pointer:coarse)`: `.dc-f input,.dc-f select{min-height:44px}`,
  `.dc-f > span:has(> .dc-info)` alta 44, `.dl-f > select` a tutta altezza appoggiata a destra (passo griglia e
  passo isocrone erano 30). Scatti guardati: la riga torna dritta, la pillola è un segmentato pulito.
- `genesi-colonna-progetto.mjs`: il righello valeva sempre l'etichetta che avvolge il controllo → le tendine da 40
  passavano per etichette da 56. Ora: campo di testo = etichetta; bottone primo controllo = pezzo d'etichetta;
  tendina = sola lei. Sana 71/0; controprova OK; togliendo SOLO le mie 3 righe cadono 4 prove giuste.
- Decisione 55 (interruttore «Guanti» ~76 px), sezione + indice. Conto asserzioni 4636 → 4637 (file nuovo).

## Prossimo passo atomico
Dopo il commit: `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-` in background con registro nello
scratchpad, e leggerne l'USCITA e le controprove (CLAUDE.md, 29/11). Intanto: aspetto 1 «maglia» o 2 «innesco»
del rapporto, sempre dal meccanismo (chi decide la spalla consigliata? `grep -n "export function" genesi-data.js`
sulle funzioni che la propongono, poi la riga del rapporto sui 25–40 diametri).

## Blocchi
Decisioni 42–55 al fondatore; PR #345 non si unisce senza il suo OK.
