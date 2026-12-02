# Checkpoint — 20261202-110218 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
4897e530

## Completato
Importando i referti della legge di sito, una lettura del sismografo che non è scattato («< 0,9», «No Trigger»,
«non scattato», «sotto soglia») non è più contata fra le «righe non valide»: il messaggio la conta a parte
(«N letture sotto la soglia dello strumento — non entrano nella legge»). Resta fuori dalla regressione come prima:
nessun numero della legge cambia. Funzione nuova cellaNonScattata in genesi-data.js (zero, vuoto e parole
qualunque restano «non valide»).
Prove: run-kpi 3341/0 (+1); banco genesi-frasi-limite 42/0 con il caso nuovo, controprova 15/15 difetti rimessi,
uscita 0; iniezioni-fresche 1036/1036; giro node 47/0; documenti aggiornati (3.843 prove, 4650 asserzioni,
genesi-data 275/275, condivisi 449/449).

## Prossimo passo atomico
Domanda aperta scritta nel delta: le letture «non scattate» tolte dalla regressione alzano la legge alle
distanze grandi. Lanciare una ricerca precisa: come la letteratura sulle leggi di attenuazione (scaled distance)
tratta le misure sotto la soglia di attivazione (dati censurati, Tobit, regressione con limite di rilevabilità)?
Solo metà sul mondo; poi decidere se è una decisione per il fondatore.

## Blocchi
Decisioni 42–71 del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
