# Checkpoint — voce dei cursori del ritaglio; ricerca e delta su ritaglio e volume

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit
787ac00a — i cursori del ritaglio dicono la misura a chi non vede lo schermo
f35270c1 — ricerca su ritaglio e volume, delta, decisione 114

## Completato
- `nuvola-poc.html`: `aria-valuetext` sui sei cursori del ritaglio (misura, unità, da dove si conta), nella parte
  veloce di `updateCrop`. Banco nuovo `genesi-visore-cursori-voce.mjs` (porta 9517, 5 prove, controprova 4 KO).
  Contatori: 738 esecuzioni, 338 file di banco, 4919 asserzioni. Vicini del visore riprovati sulla copia: uscita 0.
- Ricerca in sottofondo (solo il mondo) su ritaglio e volume in CloudCompare, Pix4D, Metashape, DJI Terra e altri,
  in coda a `docs/RICERCA_CONTINUA_GENESI.md`, col delta dal meccanismo: 4 domande su 5 reggono; la base del volume
  è la decisione 114.
- Misura senza modifiche: tocco sulla foto del cumulo da 12 MP = 12–29 ms di calcolo (33–69 con CPU ×4), contro 0–5
  con 2 MP. Resta così: abbassare la risoluzione della tela toglierebbe dettaglio allo zoom, ed è una scelta di prodotto.

## Stato
Giro 45 (PID 20018, su 9182a96c, registro `$S/forzati/giro-genesi-45.log`) in corso; attesa in sottofondo.
Il banco della voce dei cursori non è nel giro 45: entrerà nel 46.

## Prossimo passo atomico
Quando il giro 45 finisce, leggerlo con `node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro>` e scriverne la
riga; poi lanciare il giro 46 sull'ultimo commit. Nel frattempo altre seconde passate su Genesi in una worktree.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–114 attendono il fondatore.
