# Checkpoint — isocrone: il passo scelto deve cambiare il disegno

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; precedente ca375ffe)

## Completato
- `genesi-isocrone-etichette.mjs`: prova nuova per larghezza (curve a 10 > 20 > 50 ms) e difetto nuovo in
  controprova (tendina del passo staccata). Con la sola tendina staccata il banco di prima restava 26/26 verde; ora
  cadono le due prove nuove. 28 prove; controprova 4/4 iniezioni, 14 KO. Il banco era già passato nel giro 33.
- Il censimento dei comandi scoperti è chiuso: restano solo i campi del pannello letti in blocco (provati dai banchi
  che salvano e riaprono).

## Prossimo passo atomico
Leggere giro-genesi-33 con leggi-giro quando il pid 22569 muore; poi lanciare il giro 34 (con i quattro banchi nuovi o
allargati di oggi). Poi: lo stesso censimento al rovescio sui banchi — cercare altri `selectOption(...).catch(() => {})`
o `.click(...).catch(() => {})` nei banchi di Genesi dove nessuna prova verifica che la scelta abbia avuto effetto.

## Blocchi
Nessuno.
