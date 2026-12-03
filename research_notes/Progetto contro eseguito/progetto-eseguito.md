# Progetto contro eseguito nei software di volata (solo metà sul mondo)

Data: 03/12/2026. Strumenti: WebSearch + WebFetch. Nessun confronto con app nostre.
Marcatura: [letto] = pagina aperta con WebFetch (NB: WebFetch riassume la pagina con un modello piccolo, quindi il «letto» è un riassunto della pagina, non una citazione letterale); [seconda mano] = snippet di WebSearch o fonte terza; [dedotto] = inferenza mia.
Pagine che hanno rifiutato (403/404, NON lette): support.blastiq.com (articoli singoli), orica.com case study PDF, hexagon.com, e-mj.com, womp-int.com, dynonobel brochure (404), mining.com. Quello che si sa di loro viene dagli snippet di ricerca (seconda mano). Il PDF Maptek benefit study e quello RESPEC sono stati scaricati binari; RESPEC estratto con pdftotext (letto); Maptek PDF senza testo estraibile (non letto, ma lo stesso studio è nell'articolo Forge, letto).
Limiti dichiarati: nessun testo primario su SHOTPlus, O-PitBlast/O-PitAnalytics, MAXAM, DynoConsult/Nobel Insights, Kirra (la doc Kirra letta NON descrive alcun confronto progetto/eseguito).

---

## 1. Grandezze confrontate (per foro e per volata)

**Orica BlastIQ (Insights)**
- Collare: scostamento posizionale XY fra collare di progetto e collare reale, per foro. [seconda mano] https://support.blastiq.com/hc/en-us/articles/8846192058649 (snippet WebSearch)
- Lunghezza/profondità: confronto «Length Difference» fra lunghezza misurata/perforata e lunghezza di progetto (o «Drill Adjusted Design Length»); opzioni di confronto: Length After Backfill, Drill Actual Length, First Measured Length, Measured Length. [seconda mano] https://support.blastiq.com/hc/en-us/articles/4411838604313 e .../17492160351385 (snippet)
- Carica: peso caricato per deck in tre stati (progetto, progetto adattato, reale); fattore di carica kg/m³ negli stessi tre stati. [seconda mano] https://support.blastiq.com/hc/en-us/articles/19045209187225 (snippet; la pagina ha dato 403)
- Foro classificato «compliant / overloaded / underloaded» a seconda del confronto scelto. [seconda mano] stesso snippet.
- Non trovato: inclinazione/azimut e ritardo nei dashboard BlastIQ (non nei risultati).

**Maptek BlastLogic**
- Cinque parametri: posizione collare, profondità, carica, borraggio (stemming), eccezioni. [letto] https://www.maptek.com/forge/march_2019/blastlogic_benchmarking_drill_and_blast/
- Rapporti di perforazione: errore di profondità, errore collare (X e Y), errore di setup, calibrazione (differenza fra profondità perforata e profondità «dip» del primo foro del turno per perforatrice). Nessun confronto sull'angolo nelle pagine lette. [letto] https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/drilling/drilling-report.htm
- Per volata/a valle: vibrazione e sovrapressione (carica massima istantanea, PPV, dB), durezza di perforazione e fattore di carica vs produttività di scavo, densità da block model, dig rate, granulometria, produttività frantoio/mulino, collegati al record del foro («planned vs actual»). [letto] https://www.maptek.com/forge/june_2018/blastlogic_reconciling_post_blast_performance/

**Datamine DataBlast Pro**
- Profondità perforata vs profondità di progetto; collare progetto (o setout) vs collare as-built; punta (toe) progetto vs as-built. Angolo e azimut: non citati nella pagina. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.7/E-Drill-Module/Drilled-Hole-Data-Analysis.htm (stessa struttura nella 2.14: https://docs.dataminesoftware.com/DataBlast/Pro/2.14/E-Drill-Module/Drilled-Hole-Data-Analysis.htm [letto])

**Trimble (modulo foratura, ex-Trimble Business Center; non nell'elenco richiesto, utile come confronto)**
- Foro pianificato vs foro as-drilled: delta punto di partenza e di arrivo, differenze di orientamento e inclinazione, vettore di errore, tempo di perforazione e velocità di penetrazione. [letto] https://help.fieldsystems.trimble.com/tbc/12660.htm
- Test di qualità: punti di progetto, lunghezza minima, tipi di foro, tolleranza di diametro. [letto] stessa pagina.

**Strayos**
- Posizione collari rilevata da immagini drone post-foratura vs collari di progetto (sovrapposizione al design). [letto] https://blog.strayos.com/3-reasons-to-use-post-drill-quality-control-for-blast-optimization/
- «Drill QA/QC Report» che confronta fori pianificati e perforati e analizza la performance di perforazione (modulo Smart-Drill); «Collar Deviation AI» che stima burden rivisti dalle posizioni reali. [seconda mano] snippet WebSearch su help.strayos.com e blog.strayos.com (https://help.strayos.com/portal/en/kb/articles/welcome-to-strayos-product-releases)
- Boretracking con sonda (pitch/roll a intervalli prefissati) per la traiettoria in foro. [seconda mano] https://blog.strayos.com/how-drone-data-is-empowering-boretracking-operations/

**Hexagon (MinePlan Blast, MineMeasure Blast Control)**
- Dopo foratura e caricamento si importano i risultati reali per seguire KPI piano-vs-reale: conformità orizzontale, verticale, profondità, carica. [seconda mano] https://hexagon.com/solutions/mine-production-drilling (snippet; pagina 403). Anche «D&B Plan Compliance» in MineMeasure Blast Control, con il design pubblicato, inviato come shot design e restituito come dati as-drilled. [seconda mano] https://hexagon.com/products/hxgn-minemeasure-blast-control
- Importatore di granulometria e «slope compare» per la riconciliazione fra frammentazione/scarpata pianificata e reale. [seconda mano] https://hexagon.com/products/hexagon-mineplan-op-engineering-operational

**O-PitBlast / O-PitAnalytics**
- «Rapporti con relazioni fra valori teorici e reali: volume abbattuto, fattore di carica, perforazione e carica specifiche.» [seconda mano] https://www.mining-technology.com/products/analytics/ (snippet). Formato del rapporto non trovato.

**Dyno Nobel (Nobel Fire)**
- «Confrontare i parametri di progetto con i risultati reali della volata»; modello di frammentazione (Fracture Density Model) calibrato automaticamente sulla geologia del sito con qualunque misura granulometrica. [seconda mano] snippet su https://www.dynonobel.com/~/media/Files/Dyno/ResourceHub/Brochures/North America/Nobel Fire Brochure_final.pdf (la URL diretta ha dato 404). DynoConsult / Nobel Insights: nessun testo trovato.

**MAXAM**
- Trovato solo che «Blast Center» è una piattaforma cloud che integra strumenti digitali per progettare ed eseguire; nessuna indicazione di confronto progetto/eseguito. [seconda mano] risultato WebSearch (mining.com / sito MAXAM, non aperto).

**Kirra (open source)**
- La doc letta elenca 11 modelli di analisi (PPV, Heelan, pressione, fattore di carica volumetrico, ecc.) calcolati sulla volata «come caricata»; nessuno confronta progetto ed eseguito. [letto] https://brentbuffham.github.io/kirra-docs/analysis/overview.html . La presentazione ISEE non descrive alcuna riconciliazione. [letto] https://brentbuffham.github.io/kirra-docs/ISEE-presentation/kirra-presentation.html

**Ricerca accademica (miniera sotterranea)**
- Dati reali da perforatrici o strumenti di deviazione confrontati col progetto teorico con proiezione vettoriale: inclinazione, azimut, collare, lunghezza, deviazione spaziale; include lunghezza di pulizia del foro e lunghezze reali di caricamento. [letto] https://papers.acg.uwa.edu.au/p/2645_16_Henriquez/

## 2. Come si presenta

- **BlastIQ**: dashboard con percentuale di conformità per volata; area per foro colorata per entità dello scostamento del collare reale dal progetto; etichette per foro «Within Tolerance / Exceeding Tolerance / No Data». [seconda mano] https://support.blastiq.com/hc/en-us/articles/8846192058649 (snippet). Punteggio: Compliance Score (%) = 100 × W / M, con W = fori entro tolleranza, M = overloaded + underloaded + entro tolleranza. [seconda mano] snippet su articoli «Overview» (es. https://support.blastiq.com/hc/en-us/articles/17492160351385). Nota [dedotto]: i fori «No Data» restano fuori dal denominatore M in quella formula.
- **BlastLogic**: tabelle per errore (profondità, collare, setup, calibrazione) con celle colorate secondo la scheda «Report setup» del sito; stampa in PDF; rapporto produttività esportabile in PDF/CSV; heatmap a livello di foro o di volata; viste di riconciliazione per volata, banco, cava o mese; tendenze nel tempo. [letto] https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/drilling/drilling-report.htm e https://www.maptek.com/forge/june_2018/blastlogic_reconciling_post_blast_performance/
- **BlastLogic, validazione**: celle rosse = fuori dalle variazioni di validazione e non validate; arancioni = fuori ma validate a mano; stato «Drilled» e «Validated» automatici; «Load by shift» rosso/giallo/verde (niente/parte/tutto validato). [letto] https://help.maptek.com/blastlogic/2022/topics/menus-and-tools/drilling/validation.htm
- **DataBlast**: mappa profondità in 2D/3D con rosso = corto, verde = entro tolleranza, blu = lungo; grafici a bussola (compass plot) per direzione e distanza dell'errore di collare/punta; rapporto stampabile con conteggi «in specifica / corti / lunghi» in tabella e istogramma, e grafico di accuratezza collare e punta; la mappa profondità non è esportabile (solo stampa). [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.7/E-Drill-Module/Drilled-Hole-Data-Analysis.htm
- **Trimble**: stato per foro Pass (verde), Fail (rosso), Action (arancione); foglio Excel con scheda Summary (tolleranze, totali, penetrazione media) e scheda Hole Data (per foro, ordinato per tipo e ID). [letto] https://help.fieldsystems.trimble.com/tbc/12660.htm
- **Strayos**: fori rilevati sovrapposti al progetto, fasce di scostamento verde/giallo/rosso; soglia regolabile per cosa mostrare; rapporto «auto-generato» scaricabile con grafica. [letto] https://blog.strayos.com/3-reasons-to-use-post-drill-quality-control-for-blast-optimization/
- **UWA (sotterranea)**: grafici e tabelle riassuntive con semafori su «criteri di tolleranza predefiniti». [letto] https://papers.acg.uwa.edu.au/p/2645_16_Henriquez/
- Hexagon, O-PitBlast, Dyno, MAXAM, SHOTPlus: nessun dettaglio di presentazione trovato.

## 3. Tolleranze e chi le fissa

- **Valori numerici tipici (±0,5 m collare, ±0,3 m profondità, ±5% carica): NON trovati in nessuna fonte.** Gli esempi della domanda restano ipotesi non confermate. Una ricerca esplicita su «0,5 m / 10% del burden» non ha restituito alcun valore numerico. [seconda mano] risultato WebSearch (HSA, RESPEC, Langefors).
- Chi le fissa:
  - BlastIQ: tolleranza XY del collare per tipo di foro, importata da SHOTPlus (Blast Properties > Hole tolerances); se manca, il valore di sito «XY Position Reporting Tolerance» nell'Admin Portal; analogamente tolleranze di lunghezza sopra/sotto (over/under drill) da SHOTPlus o dal sito. [seconda mano] https://support.blastiq.com/hc/en-us/articles/8846192058649 e .../4411838604313 (snippet). Altra pagina di snippet: https://support.blastiq.com/hc/en-us/articles/900006385443 (non aperta).
  - BlastLogic: tolleranze di processo in Home > Setup > Site > scheda «Process Tolerances» (per errore profondità, collare, setup); le tolleranze di processo servono a evidenziare i valori anomali e NON influiscono sulla validità del dato, mentre le «variazioni di validazione» decidono cosa si importa come valido; raggio di ricerca per associare dati a fori di progetto. [letto] help.maptek.com (drilling-report 2024 e validation 2022, URL sopra).
  - DataBlast: tolleranza di profondità 0–4 m o 0–20% (v2.7), 0–3 m, 0–20% o 0–6 ft (v2.14), limiti superiore e inferiore diversi; per l'accuratezza di collare/punta la pagina non cita una tolleranza. [letto] URL Datamine sopra.
  - Trimble: tolleranza di punto finale (distanza massima dal punto di progetto o fattore del burden), lunghezza minima, tolleranza di diametro, nelle Project Settings. [letto] https://help.fieldsystems.trimble.com/tbc/12660.htm
  - Strayos: fasce 0–0,5 ft verde, 0,5–2 ft giallo, 2–3 ft rosso (un esempio d'uso, non uno standard). [letto] URL blog Strayos sopra.
- Maptek riconosce che la fissazione e misura delle tolleranze di progetto era incoerente fra siti (causa dei problemi di borraggio) e chiede «una migliore definizione di tolleranze pratiche». [letto] https://www.maptek.com/forge/march_2019/blastlogic_benchmarking_drill_and_blast/
- Orientamento non numerico: l'autorità irlandese HSA raccomanda di evitare la deviazione dei fori perché burden ridotto o intersezione fra fori è un pericolo significativo, e limita l'altezza del fronte a 15 m perché la deflessione cresce oltre. [seconda mano] https://hsa.ie/your_industry/quarrying/drilling_and_blasting/drilling_of_shotholes/ (snippet). Langefors propone una concessione per deviazione (burden ridotto di una quota per 30 cm/foot di deviazione) invece di una tolleranza fissa. [seconda mano] snippet WebSearch, fonte primaria non aperta.
- RESPEC (letto, testo estratto): distingue errore di collare/marcatura, di allineamento e di profondità; un foro progettato verticale ma perforato inclinato ha sempre profondità efficace corta; non dà tolleranze numeriche. https://www.respec.com/content/uploads/2020/04/Drilling-Inaccuracy-in-Blast-Patterns-Whitepaper_Final.pdf

## 4. Fori mancanti, non perforati, non caricati, riperforati

- **BlastIQ**: un foro con progetto ma senza collare reale è «No Data» e non entra nel punteggio di conformità (un foro conta solo se ha sia progetto sia valore reale). [seconda mano] https://support.blastiq.com/hc/en-us/articles/8846192058649 (snippet). Registra i fori «rivisitati» più volte (storia del foro) e un flusso di backfill per i fori lunghi, che aiuta a individuare i fori sovraccaricati. [seconda mano] https://im-mining.com/2026/07/02/orica-digital-solutions-blastiq-bringing-granularity-transparency-to-drill-and-blast-process/ [letto per la parte sui fori rivisitati]; https://www.mining-technology.com/sponsored/financial-benefits-drill-blast-data/ [letto, sul backfill].
- **BlastLogic**: la voce «Eccezioni» è un parametro a sé: fori perforati ma non progettati, fori abbandonati, fori progettati ma non perforati; ridotti del 21% fino a giugno 2018 poi risaliti. [letto] https://www.maptek.com/forge/march_2019/blastlogic_benchmarking_drill_and_blast/ Fori abbandonati: testo barrato nelle tabelle. [letto] help drilling-report 2024. Dati non associabili a un foro di progetto: associazione per ID come ripiego, associazione manuale o creazione di un foro «ad hoc»; «Redrill» consentito solo su fori associati e non parzialmente caricati, con commento e nome nuovo del foro; non descritto come la validazione tratti il foro riperforato né i non perforati. [letto] help validation 2022.
- **Trimble**: mancanza di abbinamento o abbinamenti multipli o diametro 0,0 danno «Action» (arancione), non «Fail»; se nessun foro del piano ha dati as-drilled il rapporto dice «nessun dato». [letto] https://help.fieldsystems.trimble.com/tbc/12660.htm
- **DataBlast, Kirra, Strayos, Hexagon, O-Pit, Dyno, MAXAM**: trattamento di mancanti/riperforati non descritto nelle fonti trovate (DataBlast: la pagina non ne parla [letto]).
- [dedotto] Le convenzioni osservate sono tre: un foro senza dato è una categoria propria («No Data», «Action», «eccezione»), non un fallimento né una conformità; il non-misurabile resta fuori dalla percentuale di conformità; il foro aggiunto/ripetuto riceve un nuovo ID e un commento.

## 5. Rapporto in uscita e ritorno sul progetto successivo

- **Formati**: Excel (Trimble, Summary + Hole Data); PDF e CSV (BlastLogic: i rapporti di precisione si stampano in PDF, il rapporto produttività si esporta in PDF/CSV); stampa e istogramma (DataBlast; la mappa profondità non esportabile); rapporto automatico scaricabile (Strayos). Fonti sopra, [letto]. Per BlastIQ non è stato trovato un formato di rapporto (le fonti dicono solo dashboard) [seconda mano] https://www.orica.com/blastiq .
- **Ritorno al progetto**:
  - BlastLogic: le misure di vibrazione e sovrapressione calibrano le variabili e gli esponenti del sito di ogni modello; tendenze e correlazioni dai dati aggregati informano i progetti successivi; ottimizzazione dei piani di carica e innesco. [letto] https://www.maptek.com/forge/june_2018/blastlogic_reconciling_post_blast_performance/ Nel caso Anglo American (6 operazioni, feb-ago 2018, 142.000 record di fori): conformità collare +8%, profondità +20%, carica variabile per sito, borraggio +125% dopo l'attenzione di maggio, eccezioni −21% poi invertite, conformità complessiva +23%; nessuna base di partenza, quindi indicativo; il ciclo di correzione del progetto è «implicito, non descritto». [letto] https://www.maptek.com/forge/march_2019/blastlogic_benchmarking_drill_and_blast/
  - Maptek (articolo sponsorizzato): collegare granulometria e sovraccarico a una volata specifica per informare le successive; allarmi in tempo reale. [letto] https://www.mining-technology.com/sponsored/financial-benefits-drill-blast-data/ (affermazioni del fornitore).
  - Dyno Nobel Nobel Fire: modello di frammentazione auto-calibrato sulla geologia del sito. [seconda mano] snippet brochure (sopra).
  - Orica BlastIQ: piani di carica adattivi e modifiche di progetto inviate ai perforatori quasi in tempo reale (ciclo breve, nello stesso turno); l'articolo non dice se l'eseguito rientra formalmente nei parametri di progetto futuri. [letto] https://im-mining.com/2026/07/02/orica-digital-solutions-blastiq-bringing-granularity-transparency-to-drill-and-blast-process/ Caso Indonesia: conformità di precisione dei fori di produzione solo 1,3%-4,1% da gen a giu 2025 nonostante l'introduzione. [seconda mano] https://www.orica.com/ArticleDocuments/2605/Case study_ BlastIQ Implementation_KPP INDEXIM_Indonesia_Asia_English.pdf.aspx (snippet; PDF 403).
  - Hexagon: «poor design compliance» corretto condividendo i dati con operazioni e gestione; slope compare e importatore di frammentazione per riconciliare. [seconda mano] https://hexagon.com/products/hxgn-minemeasure-blast-control
  - Strayos: burden rivisti dalle posizioni reali per adeguare la volata prima dello sparo. [seconda mano] snippet blog Strayos.
- Nessuna fonte trovata descrive una calibrazione automatica del progetto successivo sui KPI di conformità (collare/profondità/carica): l'apprendimento documentato riguarda vibrazione, frammentazione e cambi di piano nello stesso ciclo.

---

## Ricorrenze

1. Il confronto foro per foro ruota attorno a tre grandezze: collare (XY), profondità/lunghezza, carica; angolo/azimut compaiono solo in Trimble e nell'accademico (sotterranea). [letto/seconda mano, sopra]
2. La tolleranza è un parametro di configurazione del sito (per tipo di foro in BlastIQ, per sito in BlastLogic, per progetto in Trimble), mai un valore universale: nessuna fonte dà ±0,5 m / ±0,3 m / ±5%; Maptek lo dichiara come problema. [letto]
3. Esito per foro a tre stati con colore: entro / fuori / non valutabile (BlastIQ «No Data», Trimble «Action» arancione, BlastLogic rosso/arancione). Il terzo stato esiste in almeno tre prodotti. [letto/seconda mano]
4. Profondità: tre esiti con colore (corto, entro, lungo) in DataBlast; sopra/sotto in BlastIQ (over/under drill). [letto/seconda mano]
5. Il punteggio di conformità è la quota di fori entro tolleranza sul totale dei valutabili (BlastIQ 100·W/M); i fori senza dato restano fuori dal denominatore. [seconda mano + dedotto]
6. Presentazione: tabella per foro con celle colorate + riepilogo con conteggi/istogramma + vista in pianta (colori per scostamento del collare; compass plot in DataBlast; sovrapposizione al progetto in Strayos). [letto]
7. Le eccezioni (non perforato, abbandonato, perforato non progettato, riperforato) sono voci a sé; il riperforato riceve un nuovo foro con commento (BlastLogic). [letto]
8. A valle si confrontano anche vibrazione e granulometria previsti vs misurati (BlastLogic, Nobel Fire, Hexagon): è lì che si documenta la calibrazione del modello. [letto/seconda mano]
9. La conformità reale sul campo può essere molto bassa (BlastIQ Indonesia 1,3-4,1%; Maptek: miglioramenti +8%/+20% senza base di partenza): un KPI basso è il caso normale, non l'eccezione. [seconda mano/letto]
10. Lacune: nessun testo primario su SHOTPlus, O-PitBlast, DynoConsult, MAXAM; nessun rapporto di esempio visto; formula esatta di conformità per collare di BlastIQ non letta; il ritorno sul progetto successivo è documentato solo come intento o per vibrazione/frammentazione.
