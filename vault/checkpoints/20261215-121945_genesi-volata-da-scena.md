# Checkpoint — 2026-12-15T12:19:45Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
c9868a45

## Completato
- `volataDaScena` nel modulo di Genesi: il `.volata.json` della scena 3D non si compone più nel gestore di «Esporta».
  Prova node con controprova (4 difetti, 4 cadute); il file entra in `documenti-dimostrazione` (353 documenti).
- Preso da `nomi-liberi` PRIMA del commit: il messaggio dopo il download leggeva `fori`/`_fileScena`, saliti nel
  modulo (il gestore moriva dopo aver scaricato). Rimesso apposta, lo prende anche `genesi-documenti-che-escono`.
- Giro completo `giro-genesi-16` su 24b3278e: 308/308, 0 KO veri, 0 «non ho guardato». Riga in roadmap.

## Stato roadmap
Seconde passate su Genesi. In Genesi resta un solo `new Blob` nella pagina, e il suo testo lo compone già il modulo
(`testoIlleggibili`). Tutti i file che escono da Genesi sono ora funzioni del modulo.

## Prossimo passo atomico
Continuare le seconde passate: cercare nella pagina di Genesi altri punti dove la pagina COMPONE una frase di
riepilogo con numeri che il modulo sa già (la domanda di CLAUDE.md «chi decide i numeri di ciò che esce?»), partendo
dai `toast(` che contengono `_ricPlur(` con una variabile locale della pagina. Fuori da Genesi non si tocca niente.

## Blocchi
Decisioni aperte del fondatore: 99, 98, 92, 81, 65/49/50/46/87/43, 34.
