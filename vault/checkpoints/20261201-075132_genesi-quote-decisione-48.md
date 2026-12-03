# Checkpoint — 2026-12-01T07:51:32Z

## Tipo
unit-complete (ricerca + delta, solo documenti)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 7e0842e3)

## Completato
- Ricerca in sottofondo sulle QUOTE e la misura sulla pianta nei programmi di volata e nei CAD: metà sul
  mondo in docs/RICERCA_CONTINUA_GENESI.md (voce del 01/12), con fonti e marcatura; SHOTPlus tutto di
  seconda mano (403 del sito Orica).
- Delta dal meccanismo: le distanze del mestiere Genesi le calcola già (misuraGeom2D, distanzaDaSpezzata,
  scheda del foro, strato Relief) — la stessa forma dei programmi di volata; manca solo un righello fra due
  punti qualsiasi. ⚠️ La prima ricerca nel codice rispondeva 10 per colpa di «measuregeom» nel comando (è il
  nome della nostra funzione): la trappola della parola cercata, presa prima di scrivere «c'è».
- Decisione 48 in docs/DECISIONI_WEEKEND.md (riga d'indice + sezione): A solo righello (consigliato),
  B anche quote che restano ed escono nel PDF/DXF, C niente.
- Prima, nello stesso ciclo: tabella CAD corretta (griglia nascondibile c'era già per scelta G34; colore per
  layer = scelta di prodotto) — commit 7e0842e3.

## Prossimo passo atomico
Decisioni 42–48 aperte (47 e 48 le più utili). Nel frattempo, seconde passate su Genesi fuori dalla scena:
voce CAD «array di un oggetto» — prima verificare dal meccanismo se esiste già (generaMaglia crea la maglia
di fori; per i tratti c'è copia/rifletti?) e se la forma è una scelta di prodotto, scriverla come decisione.

## Blocchi
Nessuno. Scena 3D e taratura ferme fino alla decisione 47; righello fermo fino alla 48.
