# Checkpoint — 2026-12-07T07:21:54Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
5e4ba6d8 (visore fra le superfici: b2b89e97; controprova di pagine-vive: 5e4ba6d8)

## Completato
- Canarino del ciclo 07/12 06:45 (d370bd53). Nessuna risposta del fondatore.
- **Il visore nuvola entra in `SUPERFICI`** (`giro.mjs`): era scusato in `FUORI_GIRO` di `run-stile` come «pagina che un
  cliente non apre», falso dal 25/07 (bottone «Apri il visore nuvola» nella Home). Misure col `--solo` sulla pagina
  vuota: contrasto 0 KO su 6 testi, fuori-schermo, maiuscole, barra, note di stato puliti; si apre in `pagine-vive`.
  ⚠️ Limite dichiarato: i banchi aprono la pagina VUOTA (578 caratteri); col file caricato la coprono solo i banchi
  `genesi-visore-*`.
- **`pagine-vive` · controprova era rossa a ogni giro completo dal 01/08**: dentro `tutti.mjs` riceveva la porta del
  giro e usciva 2 («vuole la copia»). Ora la controprova si fa sempre la sua copia: `tutti --solo=pagine-vive.mjs` →
  2 a posto, 0 da guardare (Scudo rotto visto dalla controprova).

## Trovati e NON toccati (fuori dal mandato «solo Genesi»)
- `tendine-nelle-finestre · controprova`: l'iniezione su `#vf-esito` di Scudo non fa più cadere i 320 px (verdetto
  «col testo lungo cade a 320 px -> []»), le altre cinque sì.
- `interi-superfici`: crolla in Campo, `locator.fill` su `#senza-id-1` scaduto a 30 s (dopo che `senza-id-0` passa).
  Non so ancora se è intermittente.

## Prossimo passo atomico
Controllare le risposte del fondatore. Poi, se il mandato lo consente o i due difetti qui sopra bloccano un giro
completo, rilanciare `tutti.mjs --solo=interi-superfici.mjs` due volte per capire se il crollo di Campo è stabile.

## Blocchi
Decisioni aperte: 33, 38, 65, 66, 80–89, 34 (LAZ).
