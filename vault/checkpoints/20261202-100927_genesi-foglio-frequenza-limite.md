# Checkpoint — 20261202-100927 (UTC, da date -u)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questo
715646c1

## Completato
Il foglio della volata (foglioReportVolata, quello che si porta in cava) scriveva «limite 15,0, DIN
residenziale» senza la frequenza su cui il limite è stato scelto, mentre il CSV della scheda e il file per
Sentinella scrivono «DIN residenziale @ 25 Hz» (normaConFrequenza) e la scheda a schermo «@ 25 Hz». Ora il
foglio usa la stessa funzione. Nessuna soglia toccata. Trovato preparando il delta della ricerca sul piano di
tiro (leggendo il foglio della dimostrazione come lo leggerebbe un fochino).
Prove: run-kpi 3340/0 con due asserzioni nuove (9,6 Hz all'italiana, «frequenza non indicata» quando manca,
stesse parole del CSV); controprova con la riga vecchia rimessa → 1 caduta. Giro node 47/0.

## Prossimo passo atomico
Le tre ricerche «Contenuto del piano di tiro» (italia.md, estero.md, software.md in research_notes/) sono
tornate: lanciare lo scrittore del rapporto, poi fare il delta DAL MECCANISMO su foglioReportVolata
(identificazione della volata: cava/fronte/data/codice che Genesi conosce già nella modale Sentinella ma il
foglio non stampa; orari e segnali; distanze dai recettori; profilo del fronte; mancati).

## Blocchi
Decisioni 42–70 del fondatore; LAZ (decisione 34); merge PR #345 senza OK.
