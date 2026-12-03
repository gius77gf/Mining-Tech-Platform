# Checkpoint — 2026-12-03T18:06:46Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
ad8c6d0c — prima leva della tabella causa-effetto collegata (inclinazione / foro che esce dalla parete)

## Completato (03/12 sera, richieste del fondatore)
- 3D: niente riga scura sul fronte (bordi della parete nuova dentro il blocco), testate chiuse con file sfalsate,
  polvere che si dissolve negli ultimi 3 s (65b6aa53).
- Tabella causa-effetto misurata leva per leva: docs/GENESI_CAUSA_EFFETTO.md, strumento
  tests/browser/genesi-causa-effetto.mjs (6b45cb18). Leve MORTE al 03/12: sottoperforazione, borraggio (lungo e
  corto), diametro; carica e roccia toccano solo la pezzatura (consumo specifico già al tetto 1,5); versi da
  verificare: emulsione (x50 sale), ms fra file (gittata scende); volo max sempre 14,68 m/s.
- Inclinazione COLLEGATA: spallaLungoIlForo, gradino non rotto, velocità ∝ 1/spalla, righe della scheda.
- Ricerche: research_notes/Causa ed effetto nella volata (Roth 1979, Dyno Nobel 2010, Sharma 2019),
  research_notes/Bocche dei fori sul gradone (per disegnare le bocche dei fori).

## Prossimo passo atomico
Collegare la leva successiva della tabella, dal meccanismo e con la ricerca già fatta:
1. BORRAGGIO → proiezioni e cratere (Roth 1979: distanza bocca–cima carica / radice cubica della carica > 0,79 m/kg^1/3
   → lancio minimo dall'alto); oggi il «volo max» viene da `CAL.distacco.flyrockVyM_s` fisso: farlo dipendere dalla
   profondità scalata del borraggio (SDoB, già nel modulo per la gittata?) — cercare prima chi calcola SDoB.
2. SOTTOPERFORAZIONE → piede: con `spallaLungoIlForo` il piede non raggiunto c'è già se L < H; verificare che sub=0
   lasci un piede (in cava la rottura scende un po' sotto il fondo: serve la ricerca sulla rottura sotto la carica).
3. CARICA: il tetto pfN 1,5 satura la gittata già a 0,55 kg/m³ — sostituire con la legge di Roth (u² = k·c/m − c0)?
   ⚠️ è una formula di fisica: proporla come decisione se cambia i numeri di tutte le volate.
4. Disegnare le bocche dei fori sul gradone (cono di detrito, tubo d'innesco) — note in research_notes/Bocche dei fori.
Rilanciare genesi-causa-effetto.mjs dopo ogni leva e aggiornare la tabella.

## Blocchi
Decisioni del fondatore (29–40, 42–79); LAZ (34).
