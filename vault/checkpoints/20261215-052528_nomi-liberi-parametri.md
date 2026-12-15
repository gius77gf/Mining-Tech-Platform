# Checkpoint — 2026-12-15T05:25:28Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 34dfb1b9)

## Completato
1. `apps/deepwork-id/tests/nomi-liberi.mjs`: i parametri hanno uno scope (`parametriConScope`: corpo della funzione,
   o fine dell'espressione per una freccia senza graffe, a partire dall'elenco dei parametri); degli script fratelli
   contano solo i nomi al livello più alto. 0 allarmi nuovi su 85.068 + 178.779 riferimenti nudi. Controprova
   permanente col `c.steps` di Genesi (15/12); tolta una qualunque delle tre correzioni, cade.
2. Giro mirato `--solo=sentinella` su 34dfb1b9 (registro `giro-sent-13.log`): i banchi Genesi↔Sentinella a posto;
   **2 KO dentro Sentinella** nel banco «.dwg-tab > summary: bersaglio minimo» («Programma → Andamento per ricettore:
   il bottone «Dati» c'è -> 0», anche nel tema del sole). Sentinella non è stata toccata oggi: è fuori mandato e
   NON indagato; da leggere quando il mandato torna sulle altre app.

Contatori: 3.955 prove (invariato: nomi-liberi non è fra le nove suite); giro-node **4833**, 47/0. CLAUDE.md: un
paragrafo sotto quello del 05/09 («in quante forme un nome può essere LEGATO?»).

## Prossimo passo atomico
1. Secondo passaggio su Genesi: cercare altri traslochi recenti (blocco B3) che possano aver lasciato nomi corti
   avanzati — ora il righello li vede, quindi basta rilanciarlo dopo ogni trasloco (fatto: 0).
2. Riprendere le seconde passate: `genesi-estraibili.mjs --elenco` mostra solo colla d'interfaccia; guardare invece i
   documenti di ricerca (righe aperte di `docs/GENESI_ROADMAP_COMPETITOR.md`) per una funzione consegnata da rifinire.

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
