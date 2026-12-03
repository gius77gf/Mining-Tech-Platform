# Checkpoint — 20261202-103127 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
83ebc1bd

## Completato
Il foglio della volata scrive l'inclinazione con il suo riferimento e la direzione: «0° (verticale)» o
«N° dalla verticale, piede verso il fronte» (helper _inclFoglio in genesi-data.js; L118 App. 2 chiede
inclinazione e direzione). Illeggibile resta «—°». Nessun numero cambiato.
Prove: run-kpi 3340/0 (attese aggiornate), controprova (riga vecchia → 2 cadute); banco
genesi-indice-uniformita 35/0 con l'iniezione riancorata su _inclFoglio, controprova 9/9 righe mirate cadute,
uscita 0; iniezioni-fresche 1035/1035; giro node 47/0.

## Prossimo passo atomico
Seconda passata sul delta del piano di tiro, lato «dopo lo sparo»: il rapporto trova che un sismografo che
non scatta si scrive «Less than 0.900 mm/s», non zero. Domanda dal meccanismo: come Genesi legge un referto di
vibrazione SENZA valore o sotto soglia di attivazione nella legge di sito (sitoImportaConferma, _sitoMappaColonne,
sitoFit)? Un «non scattato» entra come PPV = 0, viene scartato, o rompe il logaritmo? Comporre un CSV con una
riga vuota / «< 0,9» / «No Trigger» e leggere che cosa fa il lettore (prima leggere la sua destrutturazione).

## Blocchi
Decisioni 42–71 del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
