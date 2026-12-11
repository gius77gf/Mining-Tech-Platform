# Checkpoint — Genesi: censimento degli elementi cliccabili senza id, e giro dei banchi lanciato

## Tipo
unit-complete (censimento, niente da correggere) + giro del browser su Genesi lanciato

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 0e109330)

## Che cosa è stato fatto
- Elementi con `data-*` della pagina (14 valori fra `data-strato`, `data-cam`, `data-spd`, `data-scr`,
  `data-act`): tutti raggiunti da qualche banco. Niente da fare.
- Voci aperte di `docs/RICERCA_GENESI_CAD.md`: tutte fatte, in parte con la ragione, o scelte di prodotto scritte.
- Lanciato `tutti.mjs --solo=genesi-` sulla copia del committato (registro in scratchpad), perché in questo ciclo
  la regola di Esc è stata registrata in cattura su `#scr-design` e `#params`, e tocca molti banchi.

## Prossimo passo atomico
Quando il giro finisce: leggerlo con `leggi-giro.mjs` (prima le righe «non ho guardato» e l'età del giro), poi
ogni KO vero: riprodurlo da solo con `--solo=` e `--porta=` diversa, distinguere banco da prodotto. Finché il giro
gira NON si toccano `apps/genesi/*` né i banchi `genesi-*`: si lavora su ricerca e documenti.

## Blocchi
La correzione del lettore dei numeri vuole il permesso di toccare `shared/`.
