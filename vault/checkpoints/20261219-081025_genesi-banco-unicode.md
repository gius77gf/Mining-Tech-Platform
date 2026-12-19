# Checkpoint — Genesi: il banco del visore apre il file Unicode

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 4ad335d0

## Completato
- `genesi-visore-precisione`: sezione 2b (`csv-da-libreoffice/punti_unicode.txt` dal bottone del visore → 3 punti, nessuno
  scartato), 15 asserzioni, iniezione sul lettore (`parseXYZ(testoDaByte(buf)` → la decodifica UTF-8 di prima).
  Sana 15/0, controprova 14/14 iniezioni, 12/12 righe, uscita 0.

## Prossimo passo atomico
Lanciare il giro 56 (`tutti.mjs --solo=genesi-`) su questo commit e leggerlo con `leggi-giro.mjs` mentre cammina;
nel frattempo non toccare i banchi `genesi-*` che il giro deve ancora lanciare.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
