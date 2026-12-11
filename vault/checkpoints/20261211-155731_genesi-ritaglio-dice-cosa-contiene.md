# Checkpoint — 2026-12-11T15:57:31Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
6634c9d0 (canarino) — l'unità è 4f87937f «Genesi: il file del ritaglio del visore dice che cosa contiene»

## Completato
- `testoRitaglio` (pointcloud.js): il file del ritaglio ha coordinate vere, colore 0…255 solo se veniva dal file,
  vertici di una superficie una volta sola; accanto al bottone una nota dice se è un campione («1 ogni N, M in tutto»)
  o i soli vertici. Prova pura (controprova 5/5), banco nuovo `genesi-visore-ritaglio` 9/0 (controprova 4 KO),
  scatti a 1280 e 390 px guardati. giro-node 47/0, numeri 45/0.

## NON verificato
- Il giro dei banchi vicini del visore su 4f87937f è stato **fermato dal fondatore** a metà (15:4x UTC) e non è stato
  rilanciato: rilanciarlo è stato bloccato come azione che il fondatore aveva interrotto. Il banco nuovo e la sua
  controprova sono stati lanciati a mano prima del commit (verdi); i banchi vicini no.

## Prossimo passo atomico
Chiedere al fondatore se rilanciare il giro dei banchi del visore
(`tutti.mjs --solo=genesi-visore,genesi-home-rilievi,genesi-spazio-pieno,genesi-locale,quota-base-reale,punti-nuvola,genesi-file-sbagliati`).
Poi seconde passate su Genesi (candidato: il ritaglio a piena densità è rimandato; guardare il foglio stampato e i
file della volata con lo stesso metodo «premere il bottone e aprire il file»).
In attesa del fondatore: permesso per `numeroScritto` in shared/, decisioni 96 e 97, il file `/ca-contro.log`.

## Blocchi
Il giro del browser: fermato dal fondatore, in attesa di indicazioni.
