# Checkpoint — 2026-12-01T12:41:16Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
698d0620

## Completato
- Ricerca «Estetica di altri concorrenti» (reports/, commit 698d0620) tradotta in **due prototipi** dello sparo 3D di
  Genesi, costruiti FUORI dall'app (worktree nello scratchpad), comandati da `?stile=tecnico|realistico`:
  - **tecnico**: fondo grigio, fronte grigio a facce, ciglio rosso / piede blu (tubi lungo la prima fila), griglia
    sul piazzale, sassi colorati per velocità (0–20 m/s, blu→rosso) con legenda, polvere/getti/nuvole nascosti.
  - **realistico**: colature ruggine sulla sola faccia (texture colorata, chiave `faccia`), cappellaccio bruno +
    velo d'erba secca, detrito al piede (InstancedMesh), piazzale più chiaro, luce radente, getti bianchi.
  - Movimento, tempi e taratura NON toccati (decisione 47 resta aperta).
- Scatti a confronto (prima / tecnico / realistico × 3 camere × 4 istanti) mandati al fondatore in conversazione.
  Restano nello scratchpad (`riferimenti-visivi/confronto-c0..2.png`), non nel repository.
- Prototipo salvato in modo durevole: `docs/prototipi/genesi-estetica-tecnico-realistico.patch` (si applica a HEAD
  con `git apply --check`).
- **Decisione 52** in docs/DECISIONI_WEEKEND.md (sezione + riga nell'indice): tecnico / realistico / tutt'e due
  (consigliato) / lasciare com'è.
- Giro node: 47 comandi a posto, 0 caduti (il primo giro era caduto su numeri-nei-documenti: la 52 mancava nell'indice).

## Prossimo passo atomico
Aspettare la scelta del fondatore sulla 52. Se sceglie: `git apply docs/prototipi/genesi-estetica-tecnico-realistico.patch`,
poi trasformare `?stile=` in un interruttore vero (tendina «Aspetto» nel pannello 3D, salvato in localStorage),
banco Playwright che pretende: legenda visibile solo in tecnico, ciglio/piede presenti, nessun errore di pagina, e
controprova. Nel frattempo: delta dal meccanismo di «Genesi come migliorare ogni aspetto» (Ordine di servizio/MIC
tetto, legge di sito N/R² mediana/95%, bersagli 20 mm per i guanti).

## Blocchi
Decisioni 42–52 al fondatore; PR #345 non si unisce senza il suo OK.
