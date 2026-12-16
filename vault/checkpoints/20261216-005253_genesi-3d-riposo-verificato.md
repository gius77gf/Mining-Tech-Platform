# Checkpoint — 2026-12-16T00:52:53Z

## Tipo
unit-complete (verifica)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
5aad8b84 (il commit di questa unità contiene anche questo file)

## Completato
- Scena 3D di Genesi a riposo: già gestita (`aRiposo`, 1 ridisegno ogni 150 ms dopo 2 s senza input): 20 ridisegni in 3 s.
  Niente da cambiare.

## Prossimo passo atomico
Pausa del ciclo quando la pagina non è visibile: rAF si ferma da solo in una scheda nascosta, ma un `setInterval`/
`setTimeout` ricorrente no. Censire in genesi.html e nuvola-poc.html i timer ricorrenti (`setInterval`, `setTimeout` che
si richiama) e misurare se girano con la pagina nascosta (`document.visibilityState` simulato con Playwright).

## Blocchi
Nessuno.
