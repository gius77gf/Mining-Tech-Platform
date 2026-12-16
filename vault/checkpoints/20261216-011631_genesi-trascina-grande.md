# Checkpoint — Genesi: il foro trascinato su una volata grande

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log`)

## Completato
- Profilo dell'avvio del visore della nuvola (`nuvola-poc.html`), telefono simulato a processore ×4: primo disegno a
  132 ms, pagina pronta a 337 ms. Niente da correggere.
- Visto (misurato) che un progetto modificato e non salvato si perde ricaricando la pagina: è già la **decisione 78**
  (bozza salvata da sola), non riaperta.
- **Difetto vero, corretto**: su 180 fori (30 × 6) trascinare un foro rifaceva tutta la scheda a ogni movimento, con
  dentro la stima della precisione di perforazione (300 volate). 13,7 s per 30 movimenti a processore ×4. Ora
  `schedaDopoIlGesto()` mette la scheda in attesa (180 ms) e `d2Up` la rifà subito (`schedaSeInAttesa`);
  `renderScheda2D` toglie quella in attesa. Stesso per i punti del fronte/piede.
- Banco nuovo `genesi-trascina-grande.mjs` (porta 9402; `--difetto=1|2`), registrato in `tutti.mjs` con la controprova.
  Prova node sul sorgente in `run-kpi.mjs` (3463). Contatori: 3.971 prove, 672 esecuzioni, 309 file di banco; tabella
  di `genesi-estraibili` in DEVELOPMENT (184 funzioni, 101 «una o due», 106 su 184).
- 13 banchi che trascinano sulla pianta: tutti verdi.

## Prossimo passo atomico
Seconde passate sulle prestazioni con la volata grande (180 fori), dove la sonda è già pronta
(`$S/unforo/grande.mjs`, CDP con profilo): misurare l'apertura del 3D (costruzione della scena e simulazione) e il
cambio di un parametro (~0,4 s a ×4, dentro c'è di nuovo la stima a 300 volate: valutare se la stima si può
memorizzare per firma del progetto). Poi altre famiglie.

## Blocchi
Nessuno. Decisioni aperte del fondatore invariate (102, 101, 100, 99, 98, 92, 81, 78, 65…, 34).
