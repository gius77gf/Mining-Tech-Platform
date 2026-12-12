# Checkpoint — 2026-12-12T04:06:19Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
6f2c6b53 — Genesi: il visore del rilievo si apre senza rete anche la prima volta

## Completato
- `genesi-sw.js`: `nuvola-poc.html` e `pointcloud.js` nell'elenco `CORE` (prima, senza rete e senza una visita
  precedente, l'indirizzo del visore apriva la pagina principale). Banco nuovo `genesi-visore-senza-rete` 4/0,
  controprova 2 KO; `genesi-aggiornamento` 7/0 e controprove «registra» e «rete» OK. giro-node 47/0 (4770), numeri 45/0.

## Prossimo passo atomico
In attesa della risposta del fondatore sul giro dei banchi del visore fermato l'11/12 alle 15:4x
(`tutti.mjs --solo=genesi-visore,genesi-home-rilievi,genesi-spazio-pieno,genesi-locale,quota-base-reale,punti-nuvola,genesi-file-sbagliati`).
Poi seconde passate su Genesi: altre pagine a parte che Genesi apre (cercare ogni `href=`/`window.open` verso file
dell'app) e se sono nella copia senza rete.
In attesa del fondatore anche: permesso per `numeroScritto` in shared/, decisioni 36 (aggiunta 12/12), 96 e 97,
il file `/ca-contro.log`.

## Blocchi
Giro del browser fermato dal fondatore: in attesa di indicazioni.
