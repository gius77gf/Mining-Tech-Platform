# Checkpoint — 2026-12-10T00:51:33Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
367ae4f1 — genesi: il nome in alto a sinistra si legge sopra la scena 3D

## Completato
- body.scr-sim #brand con fondo var(--panel) sopra i 631 px, segno a 32 px; contrasto 13,7 / 5,4 (era 1,84 / 1,02).
- Banco nuovo genesi-nome-sulla-scena.mjs (contrasto sui PIXEL veri dietro il testo), 9 prove, controprova 6 KO.
- Conti: 593 esecuzioni, 274 file, giro node 4706.

## Prossimo passo atomico
1. `tutti.mjs --solo=genesi-nome,genesi-hud,genesi-schermo,genesi-camere,genesi-unita` sulla copia dell'ultimo
   commit: il blocco del nome è cambiato nella scena, i banchi della disposizione della scena vanno rivisti.
2. Lo stesso metodo (contrasto sui pixel) sugli altri testi che stanno direttamente sopra la scena senza fondo
   proprio: la scala «20 m»/«5 m» in basso a destra e la rosa dei venti. Censirli prima (testo foglia sopra il canvas
   con antenati trasparenti), poi misurare.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90.
