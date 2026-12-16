# Checkpoint — il lettore del giro e le superfici, fine della passata sui colori forzati

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- `apps/deepwork-id/tests/browser/leggi-giro.mjs`: il conto dei commit «sulle superfici» usava percorsi relativi alla
  cartella da cui si lancia; dalla cartella dei banchi dava 0 e stampava «i KO valgono ancora» su un giro superato.
  Ancorati con `:(top)`; autoverifica nuova (lanciata dalla propria cartella, col difetto rimesso cade); singolare.
  Fuori da Genesi, ma è lo strumento con cui si leggono i giri di Genesi.
- Colori forzati: finestre, mappa energia e 3D guardati, niente da correggere.
- `giro-genesi-24` (su a002cfc9) in corso: alla lettura di metà, 105 passate, 0 KO veri (184 KO voluti di controprove).

## Prossimo passo atomico
Leggere `giro-genesi-24` a fine corsa (`$S/forzati/giro-genesi-24.log`, pid in `$S/forzati/giro.pid`) con
`node apps/deepwork-id/tests/browser/leggi-giro.mjs <log>`; un KO di `genesi-colori-forzati` sui «pallini» è previsto
(banco esteso dopo la partenza). Poi un'altra famiglia di seconde passate su Genesi: lo zoom del browser al 200%
(testo ingrandito, WCAG 1.4.4) sulle tre schermate e le finestre.

## Blocchi
Nessuno. Decisioni aperte: 103, 102, 101, 100, 99, 98, 92, 81, 78, 65…, 34.
