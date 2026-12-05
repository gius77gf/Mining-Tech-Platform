# Checkpoint — 2026-12-05T21:28:50Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
4146711f — Genesi visore nuvola: il modello si inquadra nella parte che il pannello lascia libera

## Completato
- Seconda passata sul visore nuvola con `mesh-da-trimesh/fronte.glb`: sul telefono il pannello copriva
  l'80 % della vista (iPhone SE) e il fronte usciva ai lati (distanza fissa, angolo orizzontale ≈ 32° in
  verticale); sul computer il pannello copriva il capo sinistro.
- Cura: foglio in basso sotto i 560 px (≤ 46 % dello schermo, scorre al riepilogo dopo il caricamento),
  `incornicia()` sposta la proiezione nella parte libera misurando il pannello, distanza della camera
  adattata alla parte libera (mai minore di prima).
- Banco `genesi-visore-inquadra.mjs` (11 + controprova 7 KO), registrato; runner sulla copia del commit
  per visore, genesi-locale, quota-base-reale e home-rilievi: 13 a posto, 0 da guardare.
- Conti: 567 esecuzioni / 262 file di banco, giro node 4677 (47/47).

## Stato roadmap
Seconde passate (punto 4) in corso: Home ✅ (barra elenchi), visore ✅ (inquadratura).

## Prossimo passo atomico
Controllare se il fondatore ha risposto a una decisione. Se no: seconda passata sul visore con una
NUVOLA (LAS di laspy, `campioni/las-da-laspy`) al telefono — il ritaglio mosso coi cursori: la scatola
gialla segue? «Ritaglio: … (unità nuvola)» si aggiorna? «Esporta ritaglio» si raggiunge nel foglio?
Scatti guardati, sonda per ogni sospetto.

## Blocchi
Decisioni 33, 65, 66, 80–86 e LAZ (34) in attesa del fondatore.
