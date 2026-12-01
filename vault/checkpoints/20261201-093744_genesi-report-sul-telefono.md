# Checkpoint — 2026-12-01T09:37:44Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 86ab5705)

## Completato
- Seconda passata sui documenti che escono, guardati sul telefono. **Difetto**: il report della volata
  (`foglioReportVolata`, l'unico foglio di Genesi che si apre in una finestra nuova) non aveva
  `<meta name="viewport">`: su un telefono la finestra si impaginava larga 980 px e si rimpiccioliva al 40%
  (testo da 13 px illeggibile), mentre la pianta era già disegnata sulla larghezza del telefono. Aggiunta la
  riga: a 390 px il foglio è largo 390, niente sporge, la tabella dei fori ci sta. Scatti guardati.
- Prova: run-kpi (dentro la prova del foglio, il conto resta 3331) — una sola meta viewport, dentro la testa;
  controprova: tolta la riga, cade.
- **Il banco era cieco per costruzione**: `genesi-foglio-in-cava.mjs` apriva il foglio come un computer.
  Adesso lo apre anche come un telefono (`isMobile`, 390 px) su tutti e due i fogli che misura (+2 prove,
  57/57) e ha un'iniezione nuova che toglie la riga: controprova 14/14 iniezioni, uscita 0.
- Giro node 47/47, 0 caduti; numeri nei documenti a posto.
- ⚠️ Osservazione fuori ambito (le altre app sono ferme per scelta del fondatore, non toccate): un grep grezzo
  trova in `apps/campo/index.html` e `apps/sentinella/index.html` almeno un foglio stampabile con
  `<head><meta charset…><title>` senza viewport — da misurare il giorno in cui si riapre il loro cantiere.

## Prossimo passo atomico
Seconde passate su Genesi fuori dalla scena: i file che escono (CSV, DXF, XML) sono coperti da
documenti-dimostrazione e dai lettori di riferimento; resta da guardare il visore della nuvola di punti
(`nuvola-poc.html`) a 390 px, fetta per fetta, con la stessa domanda (si legge? esce? si tocca?).

## Blocchi
Nessuno. Decisioni aperte 42–50.
