# Checkpoint — Genesi: i bottoni che nessuna prova preme, e lo strumento «Piede»

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 62ea5c91)

## Che cosa è stato fatto
- Il passo del checkpoint precedente: tutti i campi di testo che si applicano all'uscita stanno in `#scr-design` o in
  `#params`, dove la regola di Esc c'è (i `change` restanti sono tendine, la Home non ha campi). Niente da fare.
- Censimento: 108 bottoni con `id` in `genesi.html`, cercati in tutte le prove. 7 mai nominati; 6 non sono buchi
  (aprono un campo file usato direttamente dalle prove, o rimandano a un bottone provato). Il settimo, `dtPiede`:
  premuto davvero funziona; banco nuovo `genesi-piede-strumento.mjs` (porta 9923, 4 prove: bottone acceso, tre clic
  → tre punti del piede col fronte intatto e nessun foro nato, Ctrl+Z, errori). Controprova: il bottone accende il
  fronte, cadono tre righe. Il primo righello cercava il suggerimento come testo della pagina: è disegnato nella
  tela, ora si chiede al bottone se è acceso. Registrato in `tutti.mjs`: 637 esecuzioni, 294 file.

## Stato roadmap
Righe nella voce del 10/12 e nel piano (punto 8). Decisioni aperte: 33, 34, 66, 76, 77, 78, 89–96.

## Prossimo passo atomico
Seconde passate su Genesi: lo stesso censimento sugli elementi cliccabili SENZA `id` (`[data-act]`, `[data-cam]`,
`[data-ord]`, `[data-sel]`, le voci della Home): elencare i valori di `data-*` dalla pagina e cercarli nelle prove;
per ogni valore mai nominato, premere e guardare.

## Blocchi
La correzione del lettore dei numeri vuole il permesso di toccare `shared/`.
