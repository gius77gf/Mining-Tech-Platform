# Checkpoint — 2026-12-06T06:38:35Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
2838829b (correzione: 8edf2740)

## Completato
- **Terzo giro completo dei banchi di Genesi** sulla copia di `02645ac0`: 223 passate, 1h43, **0 KO veri**,
  nessuna riga «non ho guardato».
- **Il report stampato su A4** (mai stampato davvero da nessun banco): la pagina 1 finiva col titolo «PREVISIONI
  (PREVISTO — NON MISURA)» e la sua tabella stava sulla 2; spostando i salti 27 volte, 19 salti su 62 sbagliati
  (titoli soli, firme spezzate). Correzione in `foglioReportVolata` (`genesi-data.js`): in stampa titolo e
  riga introduttiva attaccati a ciò che segue, righe/disegni/avvisi/firme non tagliati. Banco nuovo
  `genesi-foglio-pagine.mjs` (+ controprova) in `tutti.mjs`. Banchi del foglio sulla copia del commit: 6/6.
- Le righe del banco riscritte per non sembrare «non guardato» a `leggi-giro` (dicevano «salto» e «0 su N»).
- Numeri: 581 esecuzioni, 268 file di banco, giro node 4686 (+1 dalla suite che conta i file).

## Stato roadmap
Voce «report stampato lasciava un titolo da solo» ✅ 06/12. Decisioni del fondatore ancora aperte: 33, 38, 65, 66,
80–88, 34 (LAZ). Nessuna risposta nuova in DECISIONI_WEEKEND.

## Prossimo passo atomico
Seconda passata su un'altra superficie di Genesi mai provata «come esce davvero»: il **CSV del piano di carico**
e il **.volata.json** aperti da un programma diverso (fogli di calcolo: LibreOffice non c'è — provare con Python
`csv` in modalità `-I` sui file scaricati premendo i bottoni veri, come fatto per XML/DXF), poi lo **scatto a
320 px della scheda validatori** se non già guardato oggi. Prima di cominciare: `git log --format='%an %s' -3 --
docs/DECISIONI_WEEKEND.md` per vedere se il fondatore ha risposto.

## Blocchi
Nessuno.
