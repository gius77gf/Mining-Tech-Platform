# Checkpoint — 2026-11-28T18:13:26Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Task completato
**Genesi — l'indice di uniformità in un posto solo.** Misurato sullo schermo (volata salvata, carica a mano, un valore
illeggibile): col diametro illeggibile CSV della scheda e foglio stampavano «6 / 28 / 93 cm», «calcolata» (sano:
13 / 28 / 50); col borraggio illeggibile «Non calcolabile — . » senza ragione; con la sottoperforazione illeggibile
«12 / 28 / 53» dichiarati calcolati. La formula di Cunningham era scritta due volte (numeri della volata e simulazione
3D). Ora `indiceUniformita` + `INDICE_SENZA_CONTO` in `apps/genesi/genesi-data.js`, usata da `kpiVolata` e da
`buildSim`; `fragChe` e `frag.che` portano la ragione. Formula non cambiata (0 differenze su 50.000 casi della
simulazione; su 20.000 progetti solo le differenze volute: 1.742 + 955).
`run-kpi` 3283 → 3284 (controprova 14 su 14). Banco nuovo `tests/browser/genesi-indice-uniformita.mjs`, registrato
in `tutti.mjs` con la controprova: PRIMA della cura 9 KO, dopo 23/23; controprova 4/4 iniezioni, 6/6 righe mirate.
Numeri: 3.786 prove senza rete, giro 4554, modulo di Genesi 240/240, condivisi 414/414, 477 esecuzioni nel browser
da 219 file.

## Verifiche
- giro `node`: 47 comandi a posto, 0 caduti (4554). Al primo lancio i documenti dicevano 4553: il banco nuovo
  conta anche come file in un'altra suite. Corretto sul numero misurato.
- browser, albero di lavoro: `genesi-indice-uniformita` 23/0 e `--controprova` (uscita 0, cade dove deve).
- ⏳ I 58 (ora 59) banchi di Genesi sulla copia del committato: DA LANCIARE ADESSO, da soli (worktree `wt61`).
  Coprono `6363e85a`, `c9ee59c8`, `0aefcff4` e questo commit.

## Hash
Il commit di questa unità è quello che contiene questo file. Commit precedente: `0aefcff4`.

## Prossimo passo atomico
1. `git worktree add --detach <scratchpad>/wt61 HEAD` e lanciare tutti i `genesi-*.mjs` con `DW_RADICE` sulla
   copia, UNO ALLA VOLTA e senza nient'altro di pesante in giro; attesi tutti a uscita zero (i banchi vecchi in
   controprova non si lanciano qui). Se ne cade uno: rilanciarlo da solo, poi bisezione fra i quattro commit.
2. Mentre gira (solo `node`, leggero): la voce aperta «la carica automatica conta zero una sottoperforazione
   illeggibile» — leggere `caricaForoDaGeometria` e i suoi chiamanti, misurare da node che cosa cambia con
   `sub: null` (52 kg invece di 58) e preparare su una copia la guardia (stessa distinzione assente/illeggibile di
   `indiceUniformita`); e la ragione sbagliata («la carica per foro» quando manca il diametro).
3. Poi «un prezzo non scritto costa zero»: misurare nel browser (campo del prezzo svuotato → scheda dei costi), e
   se è una scelta di prodotto scriverla in `docs/DECISIONI_WEEKEND.md` invece di implementarla.
4. Poi B3: il prossimo corpo grosso della pagina (`node apps/deepwork-id/tests/chi-cita.mjs` prima di spostare).

## Blocchi
Nessuno nuovo. Ferme al fondatore le decisioni 28, 33, 34, 35, 36, 37 di `docs/DECISIONI_WEEKEND.md`.
