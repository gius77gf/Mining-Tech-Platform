# Checkpoint — 2026-12-01T07:22:40Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da f7695b7c)

## Completato
- **Aggancio al piede della PERPENDICOLARE** nella pianta 2D (ultima voce CAD «in parte» di G48 fattibile senza
  scelte di prodotto; «centro» resta senza soggetto: nella pianta non ci sono cerchi).
  - Modulo: `piediPerpendicolari(da, profilo, piede, tratti, vicino)` — il piede conta solo DENTRO il segmento
    (su un estremo è un estremo, sul prolungamento tocca una linea che non c'è) e se `da` non sta già sulla
    linea; un `da` illeggibile non ha perpendicolare (`+null` fa 0). Il filtro `vicino` è ora una funzione
    sola (`_segmentiVicini`) per incroci e perpendicolari. `puntoSnapDisegno(…, da)` con un settimo argomento
    facoltativo: estremo → incrocio → perpendicolare → medio. La pagina passa l'ultimo punto del tratto
    APERTO nei due punti che chiamano l'aggancio (click e anteprima). Nell'anteprima una squadretta.
  - Prove run-kpi +2 (3325), cinque iniezioni ognuna con una prova che cade (la quinta ha costretto a
    rifare la prova del `da` illeggibile: col segmento che partiva da 0 il piede cadeva sull'estremo e il
    difetto non si vedeva).
  - Banco `genesi-snap-estremo.mjs` +3 prove, iniezione nuova; sano 16/16, controprova 7 KO voluti uscita 0.
    ⚠️ La controprova ha preso un'iniezione SCADUTA per colpa mia (la riga della pagina che citava aveva
    guadagnato `_da`): riancorata, 4/4.
  - Scatto guardato: la squadretta sta sul piede.

## Stato roadmap
Fase 26/11 solo Genesi, punto 4. Le voci CAD di G48 ora: estremo, medio, incrocio, perpendicolare fatti;
centro senza soggetto. Decisioni aperte 42–47.

## Prossimo passo atomico
**Ortho come interruttore** (voce «ancora assente» della tabella CAD del 30/11): un bottone accanto a
«Griglia» (`#dlSnap`, riga del pannello livelli) che, acceso, costringe il prossimo punto di un TRATTO a stare
in orizzontale o in verticale rispetto all'ultimo punto (si tiene l'asse con lo scarto maggiore). Spento di
default, come la griglia. Funzione pura `puntoOrtho(da, mx, my)` nel modulo; nella pagina va applicato
DOPO l'aggancio a oggetti? — no: un aggancio a un punto esistente vince (è il punto esatto che si cerca),
ortho vale solo quando non si aggancia a niente. Prove, banco, scatto.

## Blocchi
Nessuno. Scena 3D e taratura ferme fino alla decisione 47.
