# Checkpoint — 2026-12-15T12:36:31Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
7acd03ce

## Completato
- `fraseNessunForoLibero` nel modulo: su una volata di un foro solo con la sua carica la pagina diceva «Tutti i 1 foro
  ha una carica propria»; ora «L'unico foro ha già una carica propria (… kg)». Prova node con controprova.
- Contatore del giro node corretto a 4838 (il commit c9868a45 l'aveva lasciato a 4836).

## Stato roadmap
Seconde passate su Genesi. Tutti i file che escono sono funzioni del modulo; i messaggi che contano sono stati letti uno
per uno (righe in roadmap).

## Prossimo passo atomico
Cercare nella pagina di Genesi le frasi composte con `plurale(` / `_ricPlur(` FUORI dai `toast(` (innerHTML dei
pannelli, `textContent` di riepiloghi) che fanno «i N …» / «tutti i N …» / «gli altri N …», e per ognuna chiedersi
che cosa dice quando N è 1. Si corregge solo dove la frase con 1 è sbagliata in italiano, spostando la frase nel modulo
con la sua prova.

## Blocchi
Decisioni aperte del fondatore: 99, 98, 92, 81, 65/49/50/46/87/43, 34.
