# Checkpoint — Genesi: i banchi aprono la parete in millimetri

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
questo commit (vedi `git log -1`), su 0a4032b0

## Completato
- Giro 56 spento (80 intestazioni, 0 KO veri, su 63d7ffbd); server e banco orfani fermati per PID.
- `genesi-fronte-importato` 12 asserzioni (sana 12/0, controprova uscita 0, la riga di `fronte-mm.obj` cade);
  `genesi-visore-precisione` 16 (sana 16/0, controprova 15 prove, righe mirate tutte cadute, uscita 0).

## Prossimo passo atomico
Lanciare il giro 57 (`tutti.mjs --solo=genesi-`) su questo commit e lasciarlo arrivare in fondo: nel frattempo niente
che tocchi i banchi `genesi-*` o le pagine di Genesi; lavoro su documenti, ricerca, suite `node`.

## Blocchi
Decisioni 36, 44, 67, 88, 105, 107–116 attendono il fondatore.
