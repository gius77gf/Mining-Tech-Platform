# Checkpoint — 2026-12-11T07:42:04Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
53acd59f

## Completato
Le scritture di Genesi che non passano dalla porta, con lo spazio pieno. La bozza per Sentinella (`_sentSave`) è una
comodità che non promette niente: lasciata com'è, con la ragione scritta in roadmap. Il visore nuvola
(`apps/genesi/nuvola-poc.html`) perdeva il rilievo dallo storico della Home senza una parola: ora il riepilogo porta
la riga «Home — non entra nell'elenco dei rilievi» con la ragione (`_storicoNo`). Banco `genesi-spazio-pieno` a 7
prove (controprova 4 KO: porta e visore). Il banco svuota il campo file prima di ricaricare lo stesso file (se no
niente `change`). Vicini del visore 6/6 a zero, giro-node 47/0. Scatto del pannello guardato.

## Prossimo passo atomico
Seconde passate su Genesi. Idee misurabili: (1) navigazione privata/archiviazione bloccata (`localStorage` che
solleva già in lettura: la pagina parte?); (2) il report stampato e i file che escono con una volata da 180 fori e
nomi lunghi già fatti — guardare invece il comportamento SENZA rete del primo caricamento del service worker
(`genesi-sw.js`). Restano in attesa del fondatore: permesso per `numeroScritto` in shared/, decisione 96, il file
`/ca-contro.log` alla radice del disco.

## Blocchi
Nessuno nuovo.
