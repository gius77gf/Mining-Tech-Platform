# Checkpoint — 2026-12-09T22:31:53Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
779537b0 — genesi: i riquadri di risultato della pianta tornano nella colonna

## Completato
Secondo passaggio sugli scatti: il pannello dell'import DXF (campione blocco_annidato.dxf) a 320 e 1366 px.
A 1366 i cinque riquadri d2-*-esito andavano da bordo a bordo, fuori dalla colonna da 560 px. Regola unica in
genesi.html accanto a #d2-scheda. Banco nuovo genesi-colonna-esiti.mjs (porta 9817, 7 prove, controprova 5 KO),
registrato in tutti.mjs (589 esecuzioni, 272 file). Giro node 47/0, 4703 asserzioni.
Nota: un giro node con 4658 era il controllo dei numeri caduto (il suo 45 non entra nella somma), non prove perse.

## Prossimo passo atomico
1. Leggere il giro completo di Genesi in corso (scratchpad/giro-genesi3.log, copia di 15445c25; attesa brnwgs138)
   con leggi-giro: i KO sul banco del Tocco possono essere il banco più nuovo della copia.
2. Poi `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-foto` e `--solo=genesi-colonna` sulla copia
   dell'ultimo commit (dopo che il giro completo ha liberato la porta 8823).
3. Proseguire gli scatti di secondo passaggio: i pannelli di risultato degli altri quattro bottoni della pianta
   (obiettivo di pezzatura, confronto spalla, spalla per foro, rilievo deviazioni) a 320 e 1366, guardati.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90.
