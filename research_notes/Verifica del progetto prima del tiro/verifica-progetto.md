# Verifica del progetto prima del tiro: come la fanno i software di progettazione volate

Data ricerca: 2026-12-03. Solo metà «mondo», nessun confronto con app nostre.
Marcatura: **[letto]** = pagina primaria aperta con WebFetch; **[seconda mano]** = snippet di WebSearch o fonte terza; **[dedotto]** = inferenza mia.
Limiti: i siti support.blastiq.com (SHOTPlus), hexagon.com, orica.com e scribd hanno risposto 403 o pagina non caricata. Il PDF delle release notes DataBlast 2.10 è un'immagine (non leggibile). Una pagina Vulcan (Hole Clearance Check) è stata aperta ma il corpo non è stato estratto: se ne ha solo lo snippet di ricerca. Nota: la lettura delle pagine passa da un modello piccolo che riassume; ciò che sta scritto «non è coperto dalla pagina» vale per quel riassunto.

## Orica SHOTPlus (Surface / Underground / Tunnel)
- Nessuna pagina trovata che descriva un pannello unico di «validation / design check / warnings» con elenco di regole. Il manuale utente non è indicizzato. Non confermato né smentito.
- «Hole Proximity View»: nell'Analytics view (Drilling > Hole Proximity) si digita una soglia; i fori sotto soglia sono segnalati in pianta e compare il numero di eccezioni; lo strumento di misura permette di controllare la distanza fra i fori evidenziati; vale su dati design e actual. [seconda mano] https://support.blastiq.com/hc/en-us/articles/360020478033-Hole-Proximity-View (403 alla lettura diretta; snippet del motore di ricerca). È uno strumento di analisi della perforazione, non una regola di progetto bloccante. [dedotto]
- Tolleranze configurabili: Redrill Tolerance (sottoperforazione oltre la quale il foro è da riperforare) e Collar XY tolerance (distanza fra collare reale e di progetto oltre cui è «fuori tolleranza»), usate dal reporting di variazione di perforazione. [seconda mano] https://support.blastiq.com/hc/en-us/articles/360043387873 e https://support.blastiq.com/hc/en-us/articles/900006385443 (esistenza di «Hole Type Tolerances» vista solo come titolo/snippet).
- Pagina prodotto: «single-click diagnostics» che mostrano possibili mancate esplosioni o la vicinanza dell'assemblato booster alle interfacce dei decks inerti. [seconda mano] https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus (snippet; pagina 403).
- SHOTPlus Underground: «QA/QC tools» che analizzano e ingegnerizzano progetti per drawbell e volate di massa; nessun elenco di regole pubblicato. [seconda mano] https://magazine.cim.org/en/tools-of-the-trade/better-blasting-en ; https://www.globalminingreview.com/product-news/21012020/orica-launches-underground-blast-design-software/
- Next Gen SHOTPlus: «design review» collaborativo per approvazioni di perforazione e volata. [seconda mano] https://im-mining.com/tag/next-gen-shotplus (snippet).
- Gravità/colori, clic-per-andare-al-foro, ignora con motivazione, blocco export: NON trovato nulla.

## Maptek BlastLogic
- Non è un software di progettazione pattern: «BlastLogic does not support drill/blast pattern design», si progetta in Vulcan e si importa da CSV/DGD. [letto] https://help.maptek.com/blastlogic/2022/topics/getting-started/getting-started.htm
- La «validazione» è sulla perforazione eseguita contro il progetto (non sul progetto). [letto] https://help.maptek.com/blastlogic/2023/topics/menus-and-tools/drilling/validation.htm :
  - i dati di perforazione (CSV, tablet, BLIS) sono associati al foro di progetto entro un «Search radius» (con ripiego sull'ID foro); un solo evento per foro;
  - tolleranze configurabili in Site Setup > Validation settings, applicate solo ai dati importati; i dati da tablet o inseriti a desktop sono sempre considerati validi;
  - colori dello stato «Validated»: verde = tutto in tolleranza; rosso = almeno un valore fuori e non validato a mano; arancione = fuori ma validato manualmente; celle dei valori colorate allo stesso modo; il numero fra parentesi sulla scheda Validation dice quanti fori richiedono/hanno fallito la validazione; colori dei turni: rosso nulla validato, giallo parziale, verde tutto;
  - azioni: «Force validate» in blocco, «Ignore invalid data» / checkbox «Ignore Invalid» per accettare fori fuori tolleranza; la pagina NON dice se serve una motivazione (la riperforazione invece richiede un commento obbligatorio);
  - «Process tolerances» segnalano outlier (rosso/arancione) senza influire sulla validità;
  - un dato non valido non viene riconosciuto per il suo foro finché non è validato.
  - La pagina non dice se i dati non validati blocchino export o tiro.
- Cariche: nel pannello «Create Charge Sheet» si impostano tolleranze opzionali: massa di carica (%), lunghezza carica (m), lunghezza borraggio (m) fra pianificato e caricato. Cosa accade al superamento, approvazioni, blocchi: non descritto. [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/charging/charging-action.htm
- Charge rule: una regola accorcia il deck quando il foro non ha spazio o è raggiunta la massa target; anteprima del piano di carica prima di applicare. [seconda mano] https://help.maptek.com/blastlogic/2023/topics/menus-and-tools/charging/design/edit-charge-rule.htm (snippet)
- Marketing: soglie e tolleranze per sito per il processo di validazione automatica; «red flags» sui fori problematici con tolleranze personalizzate (slide 2011). [seconda mano] https://www.e-mj.com/departments/operating-strategies/looking-at-blastlogic-now-one-year-old/ ; https://www.slideshare.net/PieterMoller/blastlogic-overview-slidesv5
- Pubblicazione: il blast va «published» per essere salvato nel database; viene creato uno snapshot di riferimento del progetto; tie-up pubblicabile come draft/design/actual. [letto] getting-started (URL sopra); snapshot [seconda mano] help.maptek.com/blastlogic/2022/.../validation.htm.

## Maptek Vulcan (Drill & Blast), aggiunto perché alimenta BlastLogic
- «Hole Clearance Check» (2026): segnala i fori di un blast non separati da una distanza minima impostata; marker di separazione minima, etichetta per fori paralleli, override della profondità di borraggio; i fori troppo corti per il borraggio sono saltati e riportati nella finestra di report. [seconda mano] https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Analysis_and_Reporting/DrillandBlast_Hole_Clearance_Check.htm (pagina aperta ma corpo non estratto; contenuto da snippet).

## Datamine DataBlast (Pro)
- Burden Check (distanza minima dalla colonna esplosiva al profilo triangolato del fronte, in qualsiasi direzione): soglie configurabili in «Advanced Mine Site Settings» come multipli del diametro: Default Stemming Multiplier, Minimum Design Face Burden Multiplier, Maximum Burden Multiplier. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.10/D-Design-Module/Burden-Checking.htm
- Presentazione: ogni foro colorato rosso = corto (sotto minimo), verde = fra min e max, blu = lungo; durante la revisione si usa Check Previous/Next Hole che zooma sul foro con diagramma di proiezione; poi «Save Changes». Si lancia a mano. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.10/D-Design-Module/Run-a-Burden-Check.htm
- Burden Report stampabile: riepilogo di quanti fori sono entro specifica, corti, lunghi + diagramma per foro; template personalizzabili; prima va eseguito il burden check e salvato il pattern. Non descritto come siano marcati i singoli fori fuori limite. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/D-Design-Module/Generate-and-Print-a-Burden-Report.htm
- Bootleg Check (collari che stanno sopra le punte dei fori dello strato precedente): cerchi verdi = ok, rossi = non ok; correzione manuale spostando i fori; nessuna soglia numerica dichiarata. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.9/D-Design-Module/Run-a-Bootleg-Check.htm
- Initiation analysis: decks per delay e carica istantanea per ritardo, entro una finestra configurabile attorno a un ritardo scelto; la pagina dice di confrontare il totale con la MIC del sito/prodotti, ma NON descrive soglie automatiche, colori o avvisi per questi due. Necessario che ogni foro abbia un timing per i sistemi elettronici. Relief rate (ms per metro di burden apparente), contorni di tempo, simulazione di sparo. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/H-Initiation-Module/Initiation-Analysis.htm
- 2.10: opzione «Process Firing Radius» in Decks Per Delay: evidenzia i fori che sparano nella stessa finestra di ritardo E entro un raggio dato (rossi; fuori raggio blu), «per valutare la sicurezza»/rischio flyrock. [letto per la descrizione breve] https://dataminesoftware.com/datablast-2-10-public-release/ ; colori rosso/blu [seconda mano] snippet delle release notes https://docs.dataminesoftware.com/DataBlast/DataBlast%202.10%20Release%20Notes.pdf (PDF illeggibile).
- Drill processing: opzione per ignorare coordinate GPS di collare/punta non valide. [letto] pagina 2.10 sopra.
- Esiste anche «Drillhole Break Through and Proximity Warnings» nei prodotti Studio (altro prodotto Datamine, non DataBlast). [seconda mano] https://docs.dataminesoftware.com/StudioUG/3.2/COMMON/Borehole_Warning_Report.htm (solo titolo).
- Elenco unificato di errori con gravità, clic sul problema, ignora con motivazione, blocco export: NON trovato nei risultati.

## Kirra (open source, Brent Buffham)
- Avviso di coincidenza all'inserimento di un foro sullo stesso XY di un altro foro dello stesso blast («Hole Proximity Warning»): scelte Skip / Ignore / Skip All / Cancel; i fori di altri blast non sono controllati. Altri controlli: Blast Name o Hole Type vuoti, ID duplicato (sostituito con uno libero), lunghezza zero di default. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/adding-holes.html
- «Coincident Holes Check» (Check + Relocate, annullabile con Ctrl+Z): trova fori troppo vicini a un altro blast o a un disegno e li sposta. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/holes-toolbar.html
- Tempi: un foro senza catena di tie fino a un punto di innesco non ha tempo; Kirra dice quanti sono; verifica manuale con «Hole Time» e controllo delle linee di tie incrociate. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html
- Lo snippet di ricerca attribuisce alla stessa pagina una tabella di avvisi (Duplicate delay, fori non assegnati, catene circolari, ritardo negativo) con indicatori sui fori e nel log panel; riaperta la pagina due volte NON ho ritrovato quella tabella. Quindi [seconda mano], non confermato: https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html
- Analisi: con troppi deck per il modello chiede «Run anyway / Let me reduce it»; senza dati di carica assume carica sul 70 % del foro. [letto] https://brentbuffham.github.io/kirra-docs/analysis/overview.html
- Statistiche in tempo reale (fori totali/caricati/non caricati). [seconda mano] snippet, pagina statistics-voronoi.
- Nessun pannello di validazione unico, nessun blocco export trovato. Il codice sorgente GitHub non è stato letto (github.com: 403 non testato a fondo).

## O-Pitblast
- Suite con strumento di pianificazione timing per detonatori non elettrici/elettrici/elettronici; O-PitAnalytics traccia deviazioni dal piano (lunghezza di borraggio, colonna di carica, riperforazioni, azioni fuori piano). [seconda mano] https://www.mining-technology.com/products/o-pitanalytics-data-management/ ; https://www.mining-technology.com/products/blasting-software/
- Nessuna documentazione di regole/avvisi di progetto trovata.

## Hexagon (MinePlan Blast / i-Blast)
- Pagine prodotto: template di progetto/carica, zone di esclusione sicurezza, riconciliazione pianificato/reale; nessuna descrizione di avvisi o limiti. [seconda mano] https://hexagon.com/solutions/mine-blast-design (snippet; pagina 403).
- i-Blast (Thierry Bernard Technologie): il sommario di un manuale di 342 pagine (copia Scribd non verificata) elenca «blast loading audits», «drilling audits», «hole loading», «timing and wiring patterns»; nulla sul contenuto. [seconda mano] https://www.scribd.com/document/634067990/Untitled

## Deswik (OPDB, surface)
- Nessuna pagina sotto il nome «Deswik.Blast»; il modulo si chiama Deswik.OPDB. Citati: catalogo esplosivi, charge standards, tie-up, analisi, piani di carica/load sheet. Nessuna validazione descritta. [seconda mano] https://deswik.com/products/opdb ; https://www.mining.sandvik/en/digital-solutions/mine-planning-and-optimization/design-and-reporting-for-drilling-and-blasting/

## Dyno Nobel (Nobel Fire, ViewShot)
- Nobel Fire: piattaforma con modello di frammentazione e vibrazioni, confronto progetto/risultato, import pattern da API/CSV; ViewShot per i tempi con detonatori elettronici. Nessuna validazione descritta. [seconda mano] https://dynonobel.com/apac/our-services/software-services ; https://www.dynonobel.com/our-services/software-services

## MAXAM
- Piattaforma Blast Center / RIOBLAST (progetto e simulazione); X-BLASTERGUIDE ha una checklist di sicurezza prima/durante/dopo lo sparo. Nessuna validazione del progetto descritta. [seconda mano] https://www.miningweekly.com/article/maxam-presents-the-x-blasterguide-its-new-mobile-application-to-help-improve-producitivity-and-safety-in-blasting-operations-2019-06-12
- BME BLASTMAP (non richiesto, per confronto): simulazione della sequenza di innesco per verificare l'ordine e scoprire sparo fuori sequenza. [seconda mano] https://bme.co.za/tds/blastmap-surface/

## JKSimBlast
- Nessuna fonte trovata sui controlli di progetto. Dyno Nobel lo descrive solo come sistema generale di simulazione e gestione informazioni. [seconda mano] vedi Dyno Nobel sopra.

## Ricorrenze
1. **Controlli a strumenti separati, non un pannello unico.** Dove la documentazione è leggibile (DataBlast, Kirra, Vulcan, SHOTPlus) i controlli sono comandi distinti, lanciati a mano: burden check, bootleg check, proximity, clearance, coincident holes, firing radius. Un elenco unico «errori/avvisi/info» non è documentato in nessuna fonte aperta. [letto + seconda mano; assenza = [dedotto] da ricerca incompleta]
2. **Presentazione dominante: colore sul foro in pianta, non lista.** Rosso/verde/blu (burden, DataBlast), cerchi verdi/rossi (bootleg), rosso/blu (firing radius), rosso/arancione/verde (validazione BlastLogic), contatore di eccezioni (SHOTPlus proximity). [letto per DataBlast e BlastLogic, seconda mano per il resto]
3. **Soglie in unità relative al diametro o per sito.** Burden min/max e borraggio come multipli del diametro (DataBlast); tolleranze di validazione per sito (BlastLogic); soglia di prossimità e tolleranze redrill/collare (SHOTPlus); distanza minima e raggio di sparo scelti dall'utente (Vulcan, DataBlast). [letto per DataBlast/BlastLogic, seconda mano per gli altri]
4. **Controlli sul progetto reale ≠ controlli sul progetto teorico.** Metà dei «validation» documentati (BlastLogic, SHOTPlus tolleranze, O-PitAnalytics) confrontano il perforato/caricato con il progetto, non verificano il progetto stesso. [letto + seconda mano]
5. **Accettare un fuori-tolleranza è previsto, la motivazione non è documentata.** BlastLogic ha «Force validate» e «Ignore Invalid» con stato arancione «fuori ma validato»; Kirra ha Ignore/Skip. Obbligo di commento documentato solo per la riperforazione (BlastLogic). [letto]
6. **Navigazione al problema: solo in DataBlast burden (Check Next/Previous Hole con zoom).** Per gli altri non documentata. [letto per DataBlast]
7. **Blocco di export o stampa: non documentato in nessuna fonte letta.** L'unico vincolo trovato è procedurale (DataBlast: burden report richiede burden check e pattern salvato; BlastLogic: pubblicare il blast). Nessun «export bloccato finché ci sono errori» trovato. [letto per DataBlast/BlastLogic; assenza altrove = non trovato, non provato]
8. **Carica massima per ritardo (MIC): si calcola ma il confronto è lasciato all'utente.** DataBlast calcola la carica istantanea per finestra di ritardo e dice di confrontarla con la MIC del sito; nessun avviso automatico descritto. [letto]
9. **Ritardi doppi / fori senza tempo: l'unica fonte è Kirra** (fori senza tempo contati: [letto]; duplicate/negative delay con log: solo [seconda mano] e non ritrovato alla rilettura).
10. **Lacune di questa ricerca:** SHOTPlus, Hexagon, Deswik, Dyno Nobel, MAXAM, JKSimBlast, i-Blast: manuali non accessibili (403 o non indicizzati). Per queste «non trovato» NON equivale a «non esiste».
