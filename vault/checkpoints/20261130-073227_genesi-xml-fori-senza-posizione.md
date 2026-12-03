# Checkpoint — 2026-11-30T07:32:27Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
9043ea92

## Completato
- Import del piano d'innesco XML (`fileXmlIn`):
  - un `<Hole>` senza posizione leggibile non vale più (0, 0): si lascia fuori e si dice;
  - nessuna posizione leggibile → l'import si ferma;
  - il messaggio conta i fori letti, e dice quanti ne ha la pianta se la maglia rigenerata è diversa;
  - un piano sano: messaggio identico a prima (24 fori).
- Banco `genesi-innesco-xml-roundtrip`:
  - 8 prove (+2), due iniezioni nuove;
  - il conto delle iniezioni ora è per insieme (la pagina servita due volte faceva «2/1»).
- Iniezione di `genesi-frasi-limite` riancorata a `pos.length`.

## Verifiche
- xml-roundtrip 8/0, controprova 3/3; frasi-limite 36/0, controprova 10/10; giro-node 47/0 letto prima del commit.

## Prossimo passo atomico
1. Legge di sito: un CSV con tutte le righe rovinate («100;50;abc», «;;», «200;x;3») non dice niente. Misurare che
   cosa fa `sitoFile.onchange` (quante righe legge, quale frase dovrebbe uscire) e farlo dire, con prova nel banco della
   legge di sito.
2. Decisioni 42 e 43 aspettano il fondatore.

## Blocchi
Decisioni 28, 33–40, 42, 43 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
