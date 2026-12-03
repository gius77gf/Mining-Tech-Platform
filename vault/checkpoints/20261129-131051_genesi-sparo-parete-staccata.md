# Checkpoint — 2026-11-29T13:10:51Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
101b8eb7

## Completato
**Estetica dello sparo, nona parte: la parete nuova non attraversa il blocco del banco.** `backWall` stava a 5 cm dalla
faccia del blocco (`DPT-0.05`) con rilievo ±25 cm (±6 presplit) contro ±17,5 del blocco: stacco minimo misurato
**−0,37 m** → mimetica a due toni (in Base a tutta parete). Ora `_staccoParete = amp/2 + 0,175 + 0,02` e `zWall` dei
mezzi fori segue (+0,03 come prima): stacco **+0,025 m**. Getter `scena3d.solidi.staccoParete`.
Diagnosi: spente le ombre del sole → identico (non erano ombre); nascosta la parete → la faccia del blocco dietro.

Prima di questa unità: banchi mirati del 3D su 101b8eb7 (ottava parte) — **26/26 a posto** comprese le controprove.

## Verifiche
- giro-node 47/0; sintassi 34/0; banco sano 19/0, controprova OK 16/16 (15 righe); sola iniezione parete 18/1;
- scatti: `<scratch>/est/m20/` (Base, drone), `<scratch>/est/parete-cfr.png`, `<scratch>/est/p25/` (Piena drone e laterale).

## Prossimo passo atomico
1. Banchi mirati del 3D sul committato (stesso comando del checkpoint precedente) e leggere le uscite.
2. Mandare al fondatore `<scratch>/est/parete-cfr.png`.
3. Giro completo `--solo=genesi-` a fine blocco, da lasciar finire (oltre 3 ore: lanciarlo presto).

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
