# Foro eseguito accanto al progettato — la metà sul mondo

*Ricerca del 17/12/2026. Solo il mondo: nessun file del repository è stato letto o cercato.
Il delta col nostro codice lo fa chi ha il codice in mano (regola del 14/08).*

**Marcature** — [letto] = pagina aperta e passaggio letto · [seconda mano] = solo snippet di
ricerca o pagina non aperta per intero · [dedotto] = mia inferenza.

**Limite dello strumento, misurato in questa ricerca:** `WebSearch` e `WebFetch` funzionano. Hanno
risposto **403** i siti di `support.blastiq.com` (tutti e cinque gli articoli provati),
`epiroc.com`, `hexagon.com` e `support.sitechcs.com`. È un rifiuto **dei siti**, non del
contenitore: Maptek, Datamine, Trimble, Strayos, ACG, IREDES, HSA, RESPEC e Carlson si sono aperti.
Quindi **tutto ciò che riguarda Orica SHOTPlus/BlastIQ, Epiroc e Hexagon è di seconda mano**.
O-Pitblast e Hexagon MinePlan non hanno una documentazione pubblica che sia emersa dalle ricerche.

---

## 1 · Come si disegnano i due fori (pianta 2D e 3D) e il colore per tolleranza

| Fonte | Che cosa dice | Marcatura | URL |
|---|---|---|---|
| Maptek BlastLogic 2022 — Visualisation | Due viste alternative, **non sovrapposte**: «Current state» mostra i collari **nella posizione perforata** (se perforati), «As-Designed» **nella posizione di progetto**. Colori di stato (perforato, misurato col metro, ritombato…) da Setup › Site › Hole properties. Vista «Drill depth variation»: scarto fra profondità perforata e di progetto, colori da Report setup. Non cita linee né tracce deviate. | [letto] | https://help.maptek.com/blastlogic/2022/topics/menus-and-tools/toolbars/visualisation.htm |
| Maptek BlastLogic 2026 — Visualisation | Conferma: «Current state» = ultimo valore noto (profondità, collare, angolo, azimut, diametro); «Active design» = valori di progetto; fori resi come **cilindri colorati**; «Drill depth variation» e «Charge depth variation»; un foro senza dati sufficienti **compare senza cilindro colorato** (non con un colore «a posto»). | [letto] | https://help.maptek.com/blastlogic/2026/topics/key-concepts/visualisation.htm |
| Maptek BlastLogic — Glossario | **Target collar**: il collare di progetto proiettato lungo azimut e inclinazione di progetto **fino alla quota Z del collare perforato** (dallo snippet); **Collar error** = differenza fra target collar e collare perforato, **solo X/Y**; tolleranze separate: *collar error tolerance* (XY), *collar Z tolerance*, *setup error tolerance* (errore dovuto ad angolo e azimut), *dip depth tolerance* (scarto ammesso fra profondità vera e misura col metro). | [letto] (definizioni); la proiezione alla Z perforata [seconda mano] | https://help.maptek.com/blastlogic/2023/topics/quick-reference/glossary.htm |
| Orica BlastIQ Insights — Drilling XY Position Dashboard | Mappa con **un'area colorata per foro** che indica l'entità dello scarto fra collare eseguito e collare di progetto, **più scuro = scarto maggiore**; collare di progetto e collare reale tracciati entrambi; ogni foro «Within» / «Exceeding Tolerance» secondo la *Drill Collar Position XY Tolerance* del sito. | [seconda mano] (pagina 403) | https://support.blastiq.com/hc/en-us/articles/8846192058649 |
| Orica BlastIQ — Hole Type Tolerances | Tolleranza **Collar XY per tipo di foro**: distanza massima fra collare reale e di progetto; esempio: foro a **0,4 m** con tolleranza **0,3 m** = fuori tolleranza. Tolleranze di lunghezza separate (sovra/sottoperforazione) da quelle di ritombamento e riperforazione. | [seconda mano] (pagina 403) | https://support.blastiq.com/hc/en-us/articles/900006385443 |
| Orica SHOTPlus — Visibility Manager | Si passa fra informazioni di progetto e reali; con dati di perforazione, l'opzione «drilled» mostra la **traccia perforata in rosso**. | [seconda mano] | https://support.blastiq.com/hc/en-us/articles/360042889814-Visibility-Manager |
| Orica SHOTPlus — modi del foro e note di rilascio 6.23.5/6.24.1 | Tre modi: **Design**, **Updated Design**, **Actual**; la 6.24.1 introduce un **indicatore visivo** che distingue progetto, progetto aggiornato ed eseguito; i diagrammi mostrano lo stato corrente del foro, uniformati alla tabella dei fori. | [seconda mano] | https://support.blastiq.com/hc/en-us/articles/4405684208793-Hole-Modes-Design-Updated-Design-Actual · https://support.blastiq.com/hc/en-us/articles/47918086490521 |
| Datamine DataBlast Pro 2.14 — Drilled hole data analysis | **Rapporto di profondità** in 2D o 3D con tre colori: **rosso = corto** (sotto progetto meno tolleranza), **verde = in tolleranza**, **blu = lungo**; tolleranza impostabile **0–20 %** oppure 0–3 m (0–6 ft), **superiore e inferiore diverse**. **Rapporto di precisione** come **diagramma a bersaglio (bussola)** per collari o per piedi: più lontano dal centro = meno preciso, mostra **direzione e distanza** dello scarto; per i collari usa il collare *tracciato a terra* (setout) se c'è, se no quello di progetto. | [letto] | https://docs.dataminesoftware.com/DataBlast/Pro/2.14/E-Drill-Module/Drilled-Hole-Data-Analysis.htm |
| Strayos — post-drill quality control (blog) | Fori rilevati da drone, con il progetto **sovrapposto**; scarto colorato in tre fasce d'esempio: **verde 0–0,5 ft, giallo 0,5–2 ft, rosso 2–3 ft**; soglia impostabile. | [letto] | https://blog.strayos.com/3-reasons-to-use-post-drill-quality-control-for-blast-optimization/ |
| Strayos — Collar Deviation AI (help) | «Adjust deviation parameters to color code the error in drill vs design»; piano di tiro attivabile/disattivabile sopra i fori rilevati. | [letto] | https://help.strayos.com/portal/en/kb/articles/drill-hole-ai-collar-deviation-ai |
| Maptek Vulcan — Compare Holes | Confronto dei collari di una volata con un'altra o con punti di progetto entro una **distanza di ricerca** 2D o 3D; evidenzia i fori trovati con un **cerchio** di raggio e colore scelti; risultati in pannello e in Report Window. Non disegna linee fra le coppie. | [letto] | https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Analysis_and_Reporting/DrillandBlast_CompareHoles.htm |
| Carlson Boretrak2 (brochure) | Dalla lettura della sonda + collare + taratura del giroscopio si costruisce il foro in X,Y,Z e lo si **confronta con il foro di progetto** o con un altro rilievo dello stesso foro; visualizzazione **3D, schema 2D, tabella**; rapporto per foro in **pianta, fronte, fianco, 3D**. | [letto] | https://www.carlsonsw.com/api/wp-content/uploads/062-EN-Carlson-Boretrak2.pdf |
| Maptek BlastLogic — scheda «GPS drilling data» (2015) | Un'immagine che confronta i fori progettati con le posizioni eseguite, con «la varianza maggiore vicino alla berma del gradone». | [letto] | https://www.maptek.com/wordpress/wp-content/uploads/2022/12/BlastLogic_benefit_adds_value_to_GPS_drilling_data.pdf |

**Linea che collega collare progettato e collare reale:** cercata, **non trovata** descritta in
nessuna documentazione aperta (vedi «Non trovato»).

## 2 · Quali numeri per foro, e il riepilogo della volata

| Fonte | Che cosa dice | Marcatura | URL |
|---|---|---|---|
| Trimble Business Center — Drill Hole Quality Report | Foglio Excel con scheda **Summary** e scheda **Hole Data**. Per foro: lunghezza, punto d'inizio e di fine **progettati** e **eseguiti**; **delta** sulle coordinate di inizio e fine, **differenza di azimut e di inclinazione**; **vettore d'errore** (lunghezza 3D e azimut fra inizio progettato ed eseguito); orari e penetrazione. Prove di qualità: punti di progetto, lunghezza minima, tipo di foro, diametro. Tolleranza sul punto = **distanza massima dal punto di progetto oppure multiplo della spalla**. Esito per cella: **verde = passa, rosso = non passa, arancio = azione** (dato mancante: nessun foro abbinato, più abbinamenti, diametro 0,0). | [letto] | https://help.fieldsystems.trimble.com/tbc/12660.htm |
| Maptek BlastLogic 2026 — Drilling report | Tre rapporti separati: **Drilling Collar Accuracy** (errore XY del collare), **Drilling Depth Accuracy** (errore di profondità), **Drilling Setup Accuracy** (errore da angolo e azimut). Linguette: dispersione, **istogramma** (numero di fori per classe d'errore; doppio clic su una barra apre i fori di quella classe), pianta dei fori, **tabella con la colonna d'errore colorata** secondo Report setup, commenti. **Fori abbandonati barrati**. Stampa in PDF. Tolleranze in Process Tolerances. | [letto] | https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/drilling/drilling-report.htm |
| Maptek BlastLogic 2022 — Drilling report | Rapporto di **taratura della perforatrice**: per il primo foro di ogni turno di ogni macchina, differenza fra profondità registrata dalla perforatrice e profondità misurata col metro. | [letto] | https://help.maptek.com/blastlogic/2022/topics/menus-and-tools/drilling/drilling-report.htm |
| Datamine DataBlast Pro 2.14 | Rapporto stampabile di precisione: per i fori scelti, **quanti in specifica, corti e lunghi**, in tabella e istogramma, con eventuale grafico di precisione di collare e piede. Nel 3D si può mostrare l'**identificativo** e la **differenza di profondità** perforato/tracciato. Il rapporto **non si esporta, si stampa**. | [letto] | https://docs.dataminesoftware.com/DataBlast/Pro/2.14/E-Drill-Module/Drilled-Hole-Data-Analysis.htm |
| Orica BlastIQ Insights — XY Position | Vista tabellare con la **distribuzione degli scarti** (fori per fascia di scarto); con più tolleranze, **istogramma impilato** dentro/fuori. Pannello «Hole Details». | [seconda mano] | https://support.blastiq.com/hc/en-us/articles/8846192058649 |
| Strayos — Boretrak workflow | Rapporto di spalla scaricabile: **spalla 2D e 3D per ogni foro** e profili del foro; spalla 2D misurata dal punto **di fronte** a ogni punto rilevato, 3D dal punto **più vicino** della parete; avverte che i profili 2D esagerano visivamente la deviazione senza alterare il calcolo. | [letto] | https://help.strayos.com/portal/en/kb/articles/boretrak-workflow-and-faqs |
| Strayos — boretrack data (blog) | Il rapporto mostra la **distanza dalla faccia libera lungo tutto il foro**; da lì si prevede quali fori possono dare **proiezioni** (flyrock). | [letto] | https://blog.strayos.com/what-do-i-do-with-my-boretrack-data/ |
| Strayos — post-drill QC (blog) | Esempio di **spalla e interasse ricalcolati**: maglia di progetto 14'×14' che in alcuni punti diventa 11'×12', e consumo specifico che sale da 1,81 a 2,69 lb/yd³ se la carica non si corregge. | [letto] | https://blog.strayos.com/3-reasons-to-use-post-drill-quality-control-for-blast-optimization/ |
| Enaex — Henríquez et al. (ACG) | Strumento di QA/QC che confronta foro eseguito e progetto per **inclinazione, azimut, posizione del collare, lunghezza e deviazione spaziale**, con grafici, tabelle riassuntive e **semafori** su tolleranze predefinite (valori non pubblicati). Contesto sotterraneo (undercut/drawbell). | [letto] (abstract) | https://papers.acg.uwa.edu.au/p/2645_16_Henriquez/ |
| RESPEC — Drilling inaccuracy (white paper 2019) | Quattro tipi d'errore: **di collare/tracciamento**, **di allineamento** (inclinazione/azimut d'attacco), **di profondità** (anche effetto dell'inclinazione: un foro verticale fatto inclinato è effettivamente **corto**), **deviazione di traiettoria**. Se la spalla reale scende sotto quella critica: proiezioni e sfondamento della parete, soprattutto in **prima fila**. | [letto] | https://www.respec.com/content/uploads/2020/04/Drilling-Inaccuracy-in-Blast-Patterns-Whitepaper_Final.pdf |
| HSA Irlanda — Drilling of shotholes | Buona pratica: deviazione **entro 2–3°**; la deviazione si determina con precisione solo con una sonda; l'anomalia va scritta nel **registro del perforatore** e detta al fochino, e se serve **si modifica la specifica di tiro**. | [letto] | https://hsa.ie/your_industry/quarrying/drilling_and_blasting/drilling_of_shotholes/ |
| Caso di studio (Scribd) | Tolleranza di **riperforazione 0,50 m** su miniera a cielo aperto, con lo scarto collare progetto/reale come riferimento. | [seconda mano] (Scribd, non aperto) | https://www.scribd.com/document/592182363/20v113g |

## 3 · Che cosa si fa dopo

| Fonte | Che cosa dice | Marcatura | URL |
|---|---|---|---|
| Maptek BlastLogic — scheda GPS | Gli ingegneri aggiornano **subito il piano di carica e la sequenza d'innesco ai fori eseguiti**; si individuano schemi come la **riperforazione eccessiva**. Import automatico e in diretta dai sistemi di navigazione delle perforatrici. | [letto] | https://www.maptek.com/wordpress/wp-content/uploads/2022/12/BlastLogic_benefit_adds_value_to_GPS_drilling_data.pdf |
| Orica SHOTPlus — Adjusted Design Length (note 6.13.1, 6.14.2) | **Lunghezza di progetto corretta** = distanza dal collare perforato o rilevato **al piede di progetto** (il primo disponibile: collare misurato, poi perforato); serve a calcolare meglio **ritombamento e riperforazione**; con l'opzione «Calculate Tolerances using Adjusted Design Length» le tolleranze si valutano su quella invece che sulla lunghezza di progetto. Le proprietà «Actual» sono state divise in **Drilled** e **Measured**. | [seconda mano] | https://support.blastiq.com/hc/en-us/articles/20650192033049-6-14-2-SHOTPlus-Release-Notes · https://support.blastiq.com/hc/en-us/articles/16082291965721-6-13-1-SHOTPlus-Release-Notes |
| Orica BlastIQ — import IREDES Quality | Importando un file di qualità IREDES i fori aggiornati vengono **marcati come perforati**, e in BlastIQ sono trattati come dati reali. | [seconda mano] | https://support.blastiq.com/hc/en-us/articles/25224842051737 |
| Strayos — boretrack data (blog) | Con la spalla lungo il foro si decide se il foro **va bene**, se serve **intasamento intermedio (decking)** in carica, o se va **riperforato**; si correggono tempi e piano di carica. | [letto] | https://blog.strayos.com/what-do-i-do-with-my-boretrack-data/ |
| Strayos — 3 tools (blog) | Dalla posizione vera del collare l'IA stima le **nuove spalle** dei fori eseguiti (tenendo ferme le altre variabili, es. l'inclinazione) per correggere il tiro. **Rapporto PDF** di scarto dei collari. | [letto] | https://blog.strayos.com/smarter-drilling-3-tools-empowering-drilling/ · https://help.strayos.com/portal/en/kb/articles/drill-hole-ai-collar-deviation-ai |
| Dyno Nobel — Boretrak e spalla al piede | Spalla al piede aumentata fino a **6 ft** su alcuni fori (parete non scavata a progetto); si può **ridurre la spalla della prima fila** per compensare. | [seconda mano] | https://www.dynonobel.com:443/apac/~/media/Files/Dyno/ResourceHub/Case%20Studies%20and%20Abstracts/Boretrak%20Used%20to%20Detect%20Hole%20Deviation%20and%20Toe%20Burden-%20Abstract.pdf |
| Trimble — Manage Drilling | Ciclo: piano esportato alla perforatrice → perforazione → **re-import dell'eseguito come file di qualità IREDES (.xml)** → ogni foro **passa / non passa / richiede azione**. I fori eseguiti **si importano e non si modificano**. | [letto] | https://help.fieldsystems.trimble.com/tbc/12991.htm · https://help.fieldsystems.trimble.com/tbc/12961.htm |
| O-Pitblast — O-PitAnalytics | Confronto teorico/reale su volume, consumo specifico, perforazione e carica specifiche; traccia lunghezza d'intasamento, colonna di carica, **riperforazioni** e altre azioni fuori piano. | [seconda mano] | https://www.mining-technology.com/products/o-pitanalytics-data-management/ |

## 4 · In che formato arriva il dato eseguito (solo citato)

| Fonte | Che cosa dice | Marcatura | URL |
|---|---|---|---|
| IREDES — HoleDeviation | Elemento «Hole deviation reporting»: id del foro, punto d'inizio, fino a 1000 letture con **profondità (m)** e due angoli di deviazione (in gradi). | [letto] | https://iredes.org/irdocs/holedeviation.html |
| IREDES — DRPQual | Profilo «production quality and performance reporting», legato per id al foro del **DRPPlan** (piano). | [seconda mano] | https://iredes.org/irdocs/drpqual.html |
| Kirra docs (software aperto) | Avverte che in IREDES **X è il Nord e Y l'Est**, al contrario della convenzione. | [seconda mano] | https://brentbuffham.github.io/kirra-docs/importing/other-formats.html |
| Datamine DataBlast Pro | Registro della navigazione e rilievo dei collari importati da **CSV o TXT** con mappatura delle colonne; il rilievo chiede la data di perforazione se il foro non era marcato perforato; l'import **sovrascrive** i dati di perforazione precedenti. | [letto] | https://docs.dataminesoftware.com/DataBlast/Pro/2.14/E-Drill-Module/Import-a-Drill-Navigation-Log.htm |
| Carlson Boretrak2 | Esporta in **DRL** verso BlastOPS, e in **DXF e CSV** verso CAD e programmi di progetto terzi. | [letto] | https://www.carlsonsw.com/api/wp-content/uploads/062-EN-Carlson-Boretrak2.pdf |
| Strayos — Boretrak | Accetta file Boretrak **.txt** e **.qph**; i CSV li converte il supporto; solo unità metriche. Collari GPS caricati come **CSV**. | [letto] | https://help.strayos.com/portal/en/kb/articles/boretrak-workflow-and-faqs |
| Epiroc — HNS / Surface Manager | Navigazione al collare entro **±50 mm**; Surface Manager produce un **Drill Quality Log File** con coordinate progettate ed eseguite per foro. | [seconda mano] (pagine 403) | https://www.epiroc.com/en/products/drill-rigs/surface-drill-rigs-options/holenavigationsystem-option · https://support.sitechcs.com/hc/en-us/articles/45305254674317-Hole-Navigation-System-HNS |
| Sandvik iSURE | «As drilled (planned versus drilled)» in 2D, ma per sotterraneo/galleria. | [seconda mano] | https://mining.sandvik/digital-solutions/mine-planning-and-optimization/design-and-reporting-for-drilling-and-blasting/isure |

---

## Conclusioni

1. **Lo scarto si misura in tre famiglie separate, non in un numero solo**: collare (XY, a volte Z
   a parte), profondità/lunghezza, e assetto (angolo e azimut). BlastLogic ha tre rapporti e tre
   tolleranze distinte; Trimble mette delta d'inizio, delta di fine, delta d'azimut e d'inclinazione
   in colonne separate. [letto]
2. **Il colore per tolleranza è la forma comune**, a due o tre stati: verde/rosso/arancio
   «azione» (Trimble, dove l'arancio è il **dato mancante**), rosso corto/verde/blu lungo
   (DataBlast, sulla profondità), fasce verde/giallo/rosso (Strayos), sfumatura «più scuro =
   più lontano» (BlastIQ, seconda mano). [letto, salvo BlastIQ]
3. **Le soglie sono configurabili dal sito, non fisse**: DataBlast 0–20 % o 0–3 m con limite
   superiore e inferiore diversi; Trimble in metri **o in multipli della spalla**; BlastIQ per
   **tipo di foro** (esempio 0,3 m) [seconda mano]; HSA 2–3° sulla deviazione; un caso di 0,50 m
   per la riperforazione [seconda mano]. Nessun produttore pubblica un valore di default.
4. **Il confronto del collare va fatto alla stessa quota**: BlastLogic proietta il collare di
   progetto lungo l'asse di progetto fino alla Z del collare perforato («target collar») e misura
   lo scarto solo in XY; SHOTPlus calcola la «lunghezza di progetto corretta» dal collare reale al
   **piede di progetto**. [letto per BlastLogic, seconda mano per la proiezione e per SHOTPlus]
5. **Il riepilogo della volata è un istogramma di fori per classe d'errore** più il conto
   in specifica / corti / lunghi (DataBlast, BlastLogic, BlastIQ); la tabella per foro ha la
   colonna d'errore colorata, e il foro abbandonato resta **visibile e barrato**, non sparisce. [letto]
6. **La spalla vera la ricalcola chi ha la parete misurata** (profilo laser o drone + sonda):
   Strayos dà spalla 2D e 3D **lungo tutto il foro** e ne trae il rischio di proiezioni; i
   programmi di progetto «da ufficio» lavorano sullo scarto geometrico. [letto]
7. **Dopo**: si ricalcola carica e innesco sui fori eseguiti (BlastLogic), si valutano
   ritombamento e riperforazione su una lunghezza corretta (SHOTPlus, seconda mano), si decide
   decking/riperforazione/riduzione della spalla di prima fila (Strayos, Dyno Nobel). L'eseguito
   importato **non si modifica** (Trimble). [letto salvo dove indicato]
8. **Il dato arriva come IREDES XML** (Quality/DRPQual per il consuntivo, HoleDeviation per la
   sonda) **o come CSV/TXT** con mappatura colonne; le sonde esportano DXF/CSV o formati propri
   (.qph, DRL). Attenzione alla convenzione X=Nord di IREDES. [letto / seconda mano come in tabella]

## Non trovato

- **Una linea disegnata fra collare progettato e collare reale** in pianta: non descritta in
  nessuna pagina aperta (BlastLogic usa due viste alternative, Vulcan un cerchio, DataBlast un
  diagramma a bersaglio, BlastIQ un'area sfumata). Query: `blast design software "design collar"
  "actual collar" line deviation vector plan view as-drilled`; `Maptek BlastLogic as-drilled versus
  design hole tolerance colour`. Che esista nelle schermate non è escluso: non è **scritto**.
- **Colori e simboli esatti di SHOTPlus** per il foro eseguito (oltre alla traccia rossa): le pagine
  `support.blastiq.com` rispondono 403. Query: `SHOTPlus drilled holes display design hole colour
  "as drilled" redrill backfill toe RL recalculate charge`.
- **Documentazione pubblica O-Pitblast** sul confronto eseguito/progetto: trovate solo schede su
  mining-technology.com. Query: `O-Pitblast drilling quality as-drilled vs design deviation report`;
  `O-Pitblast as drilled holes import design comparison deviation help`.
- **Hexagon MinePlan Blast / MineSight**: pagina prodotto 403; solo snippet generici sulla
  conformità piano/eseguito. **Datamine Aegis** in superficie: niente di specifico.
  Query: `Datamine Aegis surface as-drilled holes deviation design comparison`.
- **Epiroc Surface Manager / Sandvik** in superficie: nessun manuale pubblico sul rapporto di
  qualità; pagine Epiroc 403. Query: `Epiroc Surface Manager IREDES quality log drill plan
  as-drilled report hole deviation`; `Sandvik iSURE surface drilling quality report as-drilled vs
  planned hole deviation IREDES`.
- **Una soglia di riferimento in % della spalla** («10 % della spalla»): non trovata in nessuna
  fonte; l'unica che esprime la tolleranza in rapporto alla spalla è Trimble («multiplo della
  spalla», senza valore). Query: `blasthole collar position tolerance "10% of burden" OR "0.3 m"
  drilling accuracy KPI open pit`.
- **Valori di default delle tolleranze** in qualunque prodotto: nessuno pubblicato.
- **Rocscience / Instantel**: non pertinenti (stabilità e vibrazioni), non cercati oltre.
