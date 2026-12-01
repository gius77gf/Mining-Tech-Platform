# Checkpoint — 2026-12-01T07:45:20Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da 5177a41e)

## Completato
- **Interruttore «Ortogonale»** nella pianta 2D (voce «ancora assente» della tabella CAD del 30/11, ora
  aggiornata in docs/RICERCA_GENESI_CAD.md).
  - Modulo: `puntoOrtogonale(da, mx, my)` → `{x, y, asse}`: si tiene l'asse dello scarto maggiore (a pari
    scarto l'orizzontale), l'altra coordinata è quella di `da`, esatta; `null` se `da` o il cursore sono
    illeggibili.
  - Pagina: `D2.ortho:false`; bottone `#dlOrto` accanto a «Griglia» con icona ad angolo retto nel colore del
    testo; toast acceso/spento. Nel click di un tratto: l'aggancio a un punto esistente vince; senza aggancio
    l'ortogonale fissa una coordinata e la griglia (se accesa) aggancia SOLO quella libera. Anteprima: linea
    tratteggiata dall'ultimo punto a dove cadrebbe il prossimo (`d2HoverOrto`, esposta in `__genesi`).
  - Prove run-kpi +2 (3327); due prove che contavano 10 chiamate `_snapXY(D2,` ora ne contano 14 (i quattro
    dell'ortogonale, dichiarati nel testo).
  - Banco `genesi-snap-estremo.mjs` +5 prove (bottone, anteprima, orizzontale, verticale, l'aggancio vince);
    sano 21/21; controprova 9 KO voluti uscita 0. ⚠️ Seconda iniezione scaduta per colpa mia nello stesso
    banco (la riga del click era cambiata): riancorata, 5/5.
  - Scatti guardati: anteprima tratteggiata; riga dei livelli a 320/360/430/1366 px nessun bottone fuori
    schermo (a 360 px la riga passa da due a tre file).
  - DEVELOPMENT: tabella del cantiere 31→30 / 11→12 (una funzione del disegno legge anche l'anteprima).
  - Numeri: 3.829 prove, 4627 asserzioni, condivisi 442/442, genesi-data 268/268.

## Stato roadmap
Fase 26/11 solo Genesi, punto 4. Voci CAD rimaste assenti: griglia nascondibile, colore per layer, array di
un oggetto, quotature come strumento, blocchi riusabili, DWG. Decisioni aperte 42–47.

## Prossimo passo atomico
Leggere l'esito della ricerca in sottofondo sulle QUOTE nei programmi di volata e nei CAD (solo metà sul
mondo). Poi delta dal meccanismo: esiste già in Genesi qualcosa che misura sulla pianta (cercare chi
calcola distanze fra due punti cliccati: `measureGeom2D`, la riga «vicino» della scheda del foro, la scala
in metri)? Se lo strumento manca e la forma è una scelta di prodotto (quota che resta nel disegno ed esce nei
documenti, o righello temporaneo) → riga in docs/DECISIONI_WEEKEND.md, non costruzione d'iniziativa.

## Blocchi
Nessuno. Scena 3D e taratura ferme fino alla decisione 47.
