# Checkpoint — genesi, valori assenti che non diventano numeri al tocco

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
fcf343b8

## Completato
- «Misura dalla foto» a 1366 e 320 px con tre blocchi tracciati col Tocco: nessuna unità staccata, nessun testo
  fuori, zero errori (sonda in scratchpad; nessun difetto).
- Censimento dei comandi che nessun banco cita: 205 id della pagina, 34 mai citati.
- Difetto 1 (2D): inclinazione e colonna d'acqua assenti diventavano 0° e 0 m al primo tocco di un altro campo e si
  salvavano così → `valoreCampo` in `applyDesign`. `genesi-campi-assenti` ora 18 campi (70 prove).
- Difetto 2 (3D): carica e banco assenti diventavano 10 kg / 6 m al tocco del vento in `liveApply` («PF non
  calcolabile» → «PF 0,09») → `valoreCampo`. Banco nuovo `genesi-3d-valori-assenti` (8 prove), registrato con la
  sua controprova (595 esecuzioni, 275 file).
- Verifiche: run-kpi 3367/0; banchi sani e controprove OK; giro node 47/47 (4708).

## Prossimo passo atomico
Finestra del relief nel 2D (`dlRelLo`/`dlRelHi`, gestore accanto a `['dlRelLo','dlRelHi'].forEach` in genesi.html):
oggi corregge in SILENZIO — limite basso 20 con alto 15 → l'alto diventa 20,5 senza dirlo; «abc», vuoto e 0 tornano
indietro senza una parola. Montare `guardiaVuoto`/`guardiaDecimale` con un `rimetti` che riscrive i due campi, e un
toast quando un limite sposta l'altro (misurato con la sonda `s10.mjs` dello scratchpad). Prima verificare che
`gLeggi`/`nomeCampoD2` conoscano i due id. Banco: nuovo, o una sezione in un banco del 2D esistente.

## Blocchi
Decisioni aperte non toccate: 33, 34, 66, 76, 77, 78, 89, 90, 91.
Nota: un registro di prova è finito per errore in `/ca-contro.log` (fuori dal repository); la rimozione è stata
bloccata dal controllo di sicurezza, va tolto a mano.
