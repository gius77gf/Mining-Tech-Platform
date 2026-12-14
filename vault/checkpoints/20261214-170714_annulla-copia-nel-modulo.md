# Checkpoint — «Annulla»: la copia del progetto nel modulo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Completato
- `istantaneaProgetto` (era il corpo di `d2Snap`) e `daIstantanea` (la metà-dati di `d2ApplySnap`) in `genesi-data.js`;
  la pagina le chiama, il ridisegno resta nella pagina.
- Prove (+2, 3398 in run-kpi): copia indipendente nei due versi, tutti i campi portati (valore del foro,
  `origine:'dxf'`), andata e ritorno identico, la rimessa non si appoggia alla copia, elenchi mancanti → vuoti.
- Controprove 5/5 su worktree. Banchi dell'annulla verdi (d2-undo 8, drag-annulla 7, dxf-import 37, tratti 11).
- Numeri: 3.906 prove, 4781 asserzioni, condivisi 504/504 (genesi-data 322/322). giro-node 47/0, numeri 45/0.

## Prossimo passo atomico
Continuare il trasloco delle piccole funzioni che leggono solo `D2` e non toccano lo schermo, con lo stesso schema
(modulo + prova + controprova + banchi vicini): `_chiFori(indici)` → `chiForiDi(holes, indici)` (la frase «Foro N» /
«N fori», usa `seq`+1 o l'indice), `fraseGraviExport()` → dal `D2._sintesi` (controllare dove sta `_ricPlur`).
Lista: `node apps/deepwork-id/tests/genesi-estraibili.mjs --elenco`, sezione «una o due», senza «scrive nel DOM».

## Blocchi
- Rosa di decisioni al fondatore (65, 49, 50, 46, 87, 43): nessuna risposta.
- 34 (gltfpack).
