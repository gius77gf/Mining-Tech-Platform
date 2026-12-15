# Checkpoint — 2026-12-15T01:42:14Z

## Tipo
unit-complete (verifiche, nessun difetto trovato)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
54dd7299 (codice invariato da lì)

## Completato
- Scatti della scheda a 390 px con la resistenza della roccia a zero (`genesi-scatti-scheda.mjs --d=ucs:0`): 29 righe,
  0 con qualcosa che esce dal suo spazio. Righe «Brillabilità» e «Curva KCO» guardate. Lo scatto suggeriva «MPa(quella»
  senza spazio: misurato nel font vero, lo spazio c'è (2,81 px) — nessun difetto.
- Schede di approfondimento di esplosivi (14) e inneschi (4): nessuna voce del catalogo stampa «undefined» / «NaN» /
  «null»; i campi numerici assenti (pentolite, Nonel) sono già saltati dalla funzione.
- Sonda delle controprove «solo pagina» su tutti i banchi di Genesi (`scratchpad/simperf/scan-cieche.mjs`): 89
  candidati, quasi tutti testi attesi letti dal modulo apposta; il verdetto lo dà il giro `giro-genesi-11` col lettore
  nuovo (vede le controprove che non sanno fallire).

## Prossimo passo atomico
1. Leggere `giro-genesi-11` (intero, su 54dd7299, partito alle 01:39Z) con `leggi-giro.mjs`: prima le righe «non ho
   guardato» (adesso comprendono le controprove cieche), poi i KO.
2. Se è pulito: scriverlo nella roadmap (riga del giro completo) e portare avanti la cartella viva.

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
