# Checkpoint — 2026-12-15T22:19:54Z

## Tipo
unit-complete (verifica)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
b1c2e709 (il commit di questa unità contiene anche questo file)

## Completato
- Dopo il riavvio del worker: ramo e commit allineati al remoto, albero pulito, scratchpad intatto.
- Il riavvio ha fermato l'ATTESA in sottofondo ma NON il giro lanciato con `nohup` (giro-genesi-22, PID nel file
  `minusc/giro-genesi-22.pid`): era vivo e scriveva. Un rilancio dei file «rimasti» (giro-genesi-23) si è fermato da
  solo con uscita 2 — «il server sulla porta 8823 non è il mio» — cioè la guardia di `tutti.mjs` ha impedito di misurare
  la copia di un altro commit. Lasciato finire il 22.
- Lezione pratica: dopo un riavvio, prima di rilanciare un giro si guarda se il vecchio è vivo
  (`ps -eo pid,etime,cmd | grep tutti.mjs` e chi tiene la porta), non solo se l'attesa è morta.

## Prossimo passo atomico
A fine giro-genesi-22: `leggi-giro.mjs` sul suo registro; se 0 KO veri e nessuna passata non misurata, la riga «giro
completo» della roadmap diventa [x] sommando 189 (giro 21) + le passate del 22.

## Blocchi
Nessuno.
