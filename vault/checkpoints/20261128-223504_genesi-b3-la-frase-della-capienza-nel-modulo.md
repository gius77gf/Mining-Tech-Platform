# Checkpoint — Genesi, B3: la frase della capienza nel modulo

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
75e8cae1 (il commit di questa unità è quello che contiene questo file)

## Passata di conferma sul commit di due unità fa
I 62 banchi `genesi-*.mjs`, da soli, su una copia di `c6f4e021` (worktree
`wt65`): **62 a uscita 0**. Il commit `75e8cae1` (3D: precisione dell'innesco
e conta dei fori) è stato guardato da tredici banchi sull'albero di lavoro,
non ancora dalla passata intera.

## Che cosa è stato completato
B3, una fetta: `capienzaFrase(q, soggetto)` — tre righe, pura — è salita dalla
pagina a `apps/genesi/genesi-data.js` com'era. I suoi cinque punti di chiamata
nella pagina usano adesso quella del modulo. Nessun comportamento cambiato.
Prima del trasloco: `chi-cita.mjs` sul corpo → zero iniezioni e zero
asserzioni sul sorgente da riancorare.

## Verifiche
- `run-kpi.mjs` 3293 passati, 0 falliti (+1: la frase esatta su tre righe, i
  valori mancanti senza parole del codice, composta sulla riga vera di
  `capienzaFori`). La prima stesura della prova indovinava la forma
  dell'uscita di `capienzaFori`: corretta leggendo la funzione;
- sei banchi che mostrano quella frase o la struttura della pagina,
  sull'albero di lavoro: tutti a uscita 0;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4566 asserzioni;
- numeri: 3.795 prove senza rete; `genesi-data.js` 247 su 247, condivisi 421
  su 421; la pagina scende a 160 funzioni (49 che leggono una o due
  variabili, 58 estraibili senza rifare lo stato, 102 il resto).

## Prossimo passo atomico
1. Passata di conferma su una copia del commit di questa unità (`wt66`, 62
   banchi attesi a uscita 0: copre anche `75e8cae1`).
2. Seconde passate su Genesi, schermata 3D: aprire il pannello «Parametri» su
   una volata a due file e GUARDARE gli scatti a 430 e 320 px (riquadro in
   alto, granulometria, strumento inverso, confronto con le misure): cercare
   testo tagliato, numeri che si contraddicono fra 2D e 3D (il «12 fori» era
   lì), bersagli di tocco sotto 44 px.
3. B3, fetta successiva: `capienzaD2()` (una riga che lega lo stato) è il
   candidato naturale — misurare con `genesi-estraibili.mjs --dimmi` quali
   restano fra le 49.

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`.
