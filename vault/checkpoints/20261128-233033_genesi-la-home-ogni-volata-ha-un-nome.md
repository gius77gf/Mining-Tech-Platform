# Checkpoint — Genesi: nella Home ogni volata salvata ha un nome che si legge

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
d09438a7 (il commit di questa unità è quello che contiene questo file)

## Che cosa è stato completato
Seconda passata sulla Home con sei volate salvate di forme diverse (nome
lungo, nome senza spazi, nome vuoto, data assente, data che non esiste):
scatti guardati a 430 e 320 px, poi misurati. Due difetti:
1. i nomi lunghi tagliati su una riga coi puntini, accanto al bottone che
   elimina: ora su due righe, le parole lunghe si spezzano, e il nome intero
   sta anche nel `title`;
2. una volata col nome vuoto usciva senza nome («senza data · » e tre
   bottoni): ora «Volata senza nome» (in corsivo, stesso colore del nome), e
   sotto solo i pezzi che ci sono, senza separatori appesi.
Cura: `rigaVolataSalvata(v, dataScritta)` nel modulo; nella pagina il foglio
della Home e la riga che la costruiva.

Cercati anche gli altri lettori `parseFloat` della pagina (la famiglia della
virgola troncata): leggono file (JSON, CSV, XML), non campi scritti a mano —
quello dello strumento inverso era l'unico.

## Verifiche
- `run-kpi.mjs` 3296 passati, 0 falliti (+1; la prova del 05/09 che fissava
  la riga vecchia aggiornata alla forma nuova);
- banco NUOVO `genesi-home-volate.mjs`: 12 asserzioni; controprova 4
  iniezioni su 4, 3 righe mirate su 3; registrato in `tutti.mjs`;
- `genesi-autore-volata.mjs`: iniezione scaduta per questa modifica (presa da
  `iniezioni-fresche`) riancorata; 6 su 6 e controprova a posto;
- altri sei banchi che guardano la Home sull'albero di lavoro: tutti a uscita
  0; `iniezioni-fresche` 933 su 933;
- scatto della riga col nome lungo a 320 px guardato: due righe, intero;
- `giro-node.mjs`: 47 comandi a posto, 0 caduti, 4571 asserzioni;
- numeri: 3.798 prove senza rete, 488 esecuzioni nel browser da 224 file,
  `genesi-data.js` 248 su 248, condivisi 422 su 422.

## Passata di conferma in corso
Su una copia di `d09438a7` (worktree `wt67`, 63 banchi): al momento di questo
checkpoint 29 fatti, 0 non a zero. Va LETTA: `<scratchpad>/wt67-esito.txt`.

## Prossimo passo atomico
1. Leggere l'esito di `wt67`; poi passata su una copia del commit di questa
   unità (`wt68`, 64 banchi attesi a uscita 0).
2. Seconda passata, stessa forma, sull'ISPETTORE DEL FORO nel 2D (toccare un
   foro: la scheda coi suoi valori propri) e sulla tabella dei fori: scatti a
   430 e 320 px, valori con la virgola, ingressi illeggibili, righe tagliate.
3. B3, fetta successiva: `genesi-estraibili.mjs --dimmi` fra le 49.

## Blocchi
Nessuno tecnico. Fermi al fondatore: decisioni 28, 33, 34, 35, 36, 37, 38 in
`docs/DECISIONI_WEEKEND.md`; e la voce aperta su «Numero fori» nel pannello 3D.
