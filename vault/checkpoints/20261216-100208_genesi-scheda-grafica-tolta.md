# Checkpoint — 2026-12-16T10:02:08Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è 94693391)

## Completato
Avvisi su webglcontextlost/restored nella scena di Genesi (toast) e nel visore (#err, SCHEDA_TOLTA). Banco
genesi-scheda-grafica-tolta.mjs (porta 9478, 8 prove, pixel letti in una pagina a parte) con controprova; 686
esecuzioni, 315 file di banco, 4.868 asserzioni.

## Prossimo passo atomico
giro-genesi-27 gira su 94693391 (pid scratchpad/forzati/giro27.pid, registro scratchpad/forzati/giro-genesi-27.log):
leggerlo quando finisce (~2h30 dalle 09:4x). Nel frattempo NON toccare i banchi già nell'elenco che non ha ancora
fatto. Seconda passata possibile: l'avviso della scheda tolta è un toast che sparisce — valutare se tenerlo finché la
scheda non torna (come il core fa per i messaggi persistenti? cercare nel core un toast che resta).

## Blocchi
Nessuno.
