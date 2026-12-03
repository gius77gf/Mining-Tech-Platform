# Checkpoint — 20261202-132111 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
81638345

## Completato
Censimento dei bottoni di Genesi mai premuti da un banco: 90 con id, 10 mai citati; otto sono rimandi a un selettore
di file che i banchi usano direttamente, uno è solo «live» (riconCampoOrg). Restano due veri:
- `dtPiede` (strumento Piede della pianta): NON bancato di proposito — il significato del piede disegnato in pianta è
  la decisione 35 aperta, e un banco lo fisserebbe;
- `btnHelp` (guida rapida del 3D): aperta a 320 e 1280 px con uno scatto guardato. Si apre, sta nello schermo,
  «Chiudi» si preme (44 px, nessuno sopra), zero errori. Difetto trovato: la guida diceva «inclina insieme i fori e
  il fronte», mentre dal 25/07 (scelta del fondatore, scritta nella pagina) l'inclinazione muove solo i fori. Frase
  corretta: «inclina i fori, col piede verso il fronte libero; il fronte resta com'è». Comportamento non toccato.
Giro node 47/0; sintassi delle pagine 34/0. Il giro dei banchi di Genesi gira sulla copia (impronta sulla copia).

## Prossimo passo atomico
Leggere il registro del giro di Genesi quando finisce (scratchpad/giro-genesi-0212.log, PID 17790) con
node apps/deepwork-id/tests/browser/leggi-giro.mjs: prima la sezione 0 (quanto è vecchio) e le righe «non ho
guardato», poi i KO veri. Ogni KO va riprodotto da solo prima di aprire un cantiere.

## Blocchi
Decisioni del fondatore (35 per il piede); LAZ (decisione 34); merge PR #345 senza OK.
