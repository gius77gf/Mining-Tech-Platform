# Checkpoint — 2026-12-17T13:50:06Z

## Tipo
unit-complete (prodotto: frasi del visore dei rilievi)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
855e88ea (l'hash di questa unità è quello del commit che contiene questo file)

## Completato
- `apps/genesi/pointcloud.js`: `nuvolaSenzaPunti(p)` (vuoto / N righe senza X Y Z) e frasi PLY/LAS con il rimedio;
  `nuvola-poc.html` usa la frase del modulo.
- `run-pointcloud`: prova nuova (53), prova sul PLY tutto vuoto aggiornata; controprova in worktree (due difetti, poi il
  solo visore). Prove 4.000, contatori propagati (DEVELOPMENT, STATO, DECISIONI, roadmap; condiviso 553/553).

## ⚠️ In sospeso, da fare per primo
Il banco `genesi-visore-lettore.mjs` pretende ancora «Errore: nessun punto letto»: NON aggiornato perché il giro 37
(su 97156223, prodotto vecchio) non l'ha ancora eseguito. Versione nuova pronta e provata (9/0, controprova OK) in
`/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/banchi/genesi-visore-lettore.nuovo.mjs`. Se lo scratchpad fosse sparito: le quattro sostituzioni sono
import di `nuvolaSenzaPunti`, costante `TESTO_VUOTO`, attesa = "Errore: " + nuvolaSenzaPunti(parseXYZ(TESTO_VUOTO)),
e la riga (3) dell'intestazione.

## Prossimo passo atomico
Guardare nel registro del giro 37 (`grep -n "legge una nuvola grande" $S/forzati/giro-genesi-37.log`) se le tre passate
di `genesi-visore-lettore` sono passate; appena sì, copiare la versione nuova sul banco, rilanciarlo (9/0) e la
controprova, commit. Poi giro 38 sullo stato nuovo.

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109 in attesa del fondatore.
