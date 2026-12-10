# Checkpoint — 2026-12-10T01:06:59Z

## Tipo
unit-complete (verifica)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
36e1887d

## Completato
- Giro mirato (genesi-nome, -hud, -schermo, -camere, -unita) sulla copia di 36e1887d: 18 a posto, 0 da guardare.
  I KO nel registro sono tutti delle controprove (rosso voluto), separati con leggi-giro.
- Censimento dei testi senza fondo sopra la scena 3D (390 e 1366): oltre al nome (curato) c'è solo la scala
  (hudScala), misurata 1,43–1,45 SENZA contare la sua ombra (text-shadow 0 1px 2px). Allo scatto ingrandito si legge
  (grassetto + ombra); a 390 sta sopra il pannello scuro. Non toccata: il righello non sa misurare l'ombra.

## Prossimo passo atomico
1. Righello che conti l'ombra: misurare il contrasto della scala con il testo TRASPARENTE ma l'ombra visibile
   (color:transparent lascia disegnare text-shadow), prendendo i pixel sotto il glifo. Se < 3:1 per testo grassetto
   piccolo, rinforzare l'alone (es. 0 0 3px rgba(0,0,0,.9)) e misurare di nuovo.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90.
