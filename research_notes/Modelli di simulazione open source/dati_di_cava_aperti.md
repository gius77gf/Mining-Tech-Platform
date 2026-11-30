# Dati di cava aperti: strumenti open source per portare la geometria reale della cava e gli esiti della volata dentro (e fuori da) un simulatore nel browser

Legenda delle marcature:
- **«letto»** = pagina primaria aperta con WebFetch (README del repository, documentazione ufficiale, articolo). Attenzione: anche WebFetch restituisce un riassunto fatto da un modello della pagina, non il testo grezzo; dove ho una citazione testuale la riporto fra virgolette.
- **«seconda mano»** = solo da risultati di ricerca (WebSearch, che restituisce sintesi), pagina non aperta. Da rimisurare prima di scriverla altrove.
- Le cifre ricavate da me con un'aritmetica sono marcate **«mio conto»**.
- Solo la metà sul mondo: nessuna valutazione del nostro codice.

Ricerca svolta il 30/11/2026. Strumenti: WebSearch e WebFetch (nessun curl, nessun binario scaricato).

---

## 1. Fotogrammetria e nuvole di punti: che cosa produce, in che formato, con che licenza, che cosa gira nel browser

### Takeaway
La catena aperta completa esiste: OpenDroneMap (AGPL-3.0) produce nuvola LAZ + ortofoto GeoTIFF + mesh OBJ/PLY + (su richiesta) DSM/DTM; nel browser si leggono LAZ/COPC con laz-perf (Apache-2.0, compilato in WASM) e copc.js (MIT), e si visualizzano miliardi di punti con Potree (BSD-2, ma richiede una conversione nel suo formato a ottree). L'accuratezza dichiarata da ODM stessa è ~1–3× GSD relativa e, con punti di controllo a terra, 2,5× GSD in planimetria e 4× GSD in quota: con GSD di 1–2 cm significa centimetri, sufficienti per profili di fronte e volumi di cumulo.

### Cited Findings

**OpenDroneMap (ODM) / WebODM**
- Licenza ODM: «AGPL-3.0 license» (etichetta del repository) — **letto** — [GitHub OpenDroneMap/ODM](https://github.com/OpenDroneMap/ODM)
- Uscite di ODM: nuvola di punti classificata, modello 3D texturizzato, ortofoto georeferenziata, modello digitale di elevazione; file concreti `odm_meshing/odm_mesh.ply`, `odm_texturing/odm_textured_model.obj` e `odm_textured_model_geo.obj`, `odm_georeferencing/odm_georeferenced_model.laz`, `odm_orthophoto/odm_orthophoto.tif` — **letto** — [GitHub OpenDroneMap/ODM](https://github.com/OpenDroneMap/ODM)
- La nuvola georeferenziata è scritta in PLY, LAZ (compresso) e CSV (XYZ testo); DSM/DTM **non** sono prodotti per default, solo con le opzioni `--dsm` / `--dtm` — **seconda mano** — [OpenDroneMap docs, Outputs](https://docs.opendronemap.org/outputs/)
- Il README di ODM non menziona WebODM; cita OpenDroneMap Desktop come interfaccia grafica e NodeODM come API di rete — **letto** — [GitHub OpenDroneMap/ODM](https://github.com/OpenDroneMap/ODM)
- Accuratezza dichiarata nella documentazione ODM («High Precision Workflows»): relativa ≈ **1–3 × GSD**; assoluta con GPS standard senza GCP: planimetrica **2–6 m**, verticale **3–4 volte** la planimetrica; con GCP (senza RTK): **2,5 × GSD** planimetrica e **4 × GSD** verticale (fonte citata: Madawalagama 2016); per RTK nessun multiplo di GSD, solo «within 1:200 scales» in condizioni non ottimali (Barry 2013) — **letto** — [OpenDroneMap docs, Map accuracy](https://docs.opendronemap.org/map-accuracy/)
  - mio conto: a GSD 1 cm → ~2,5 cm planimetria e ~4 cm quota con GCP; senza GCP la quota assoluta può sbagliare di ~6–24 m (2–6 m × 3–4), quindi **senza GCP o RTK il confronto prima/dopo fra due voli non è valido in assoluto** se non si coregistrano le nuvole fra loro.
- Riferimenti commerciali che danno ordini di grandezza simili (non open source, solo contesto): Esri Drone2Map, verticale tipicamente 1–4 × GSD con buon controllo; Pix4D, a GSD 5 cm con GCP, 5–10 cm orizzontale e 5–15 cm verticale — **seconda mano** — [Esri Drone2Map ground control](https://doc.arcgis.com/en/drone2map/2.3/help/ground-control.htm); [Pix4D support](https://support.pix4d.com/hc/en-us/articles/202558889)
- Uso documentato di ODM in miniera a cielo aperto: lo studio di Bamford et al. (2020) su quattro miniere usa **OpenDroneMap e Agisoft Metashape** per le nuvole, e CloudCompare e QGIS (open source) per l'analisi — **letto** — [Bamford et al. 2020, Remote Sensing 12(17):2801](https://www.mdpi.com/2072-4292/12/17/2801)

**PDAL**
- Licenza BSD fin dall'inizio; libreria C++ e strumento da riga di comando, con collegamenti a Python, MATLAB, Julia, Java — **seconda mano** — [risultato di ricerca su PDAL/CloudCompare](https://computing.ch.cam.ac.uk/software/cloudcompare-0) (fonte aggregata, da verificare su pdal.io)

**CloudCompare**
- Licenza GPL (il repository: «this project is under the GPL license»; il codice che vi si collega deve essere pubblicato); la libreria di base CCCoreLib è indicata come LGPL — **seconda mano** — [GitHub cloudcompare/trunk](https://github.com/cloudcompare/trunk); [Wikipedia CloudCompare](https://en.wikipedia.org/wiki/CloudCompare)
- Plugin rilevanti per la cava: qFacets (piani geologici), Compass (orientazioni), M3C2 (distanze fra nuvole) — vedi sezioni 3 e 4.

**Open3D**
- Il README lo descrive come «an open-source library»; pacchetti pip per Ubuntu 20.04+, macOS 10.15+, Windows 10+ (64 bit); nessuna build WebAssembly/browser menzionata — **letto** — [GitHub isl-org/Open3D](https://github.com/isl-org/Open3D)
- Licenza: **non confermata** dalla pagina letta (vedi Gaps).

**Lettura di LAS/LAZ/COPC nel browser**
- laz-perf: licenza «Apache-2.0»; «supports compilation to WASM via Emscripten so that LAZ data can be decoded in a browser»; «available as a UMD module compatible with both NodeJS and browsers, and includes TypeScript definitions» — **letto** — [GitHub hobuinc/laz-perf](https://github.com/hobuinc/laz-perf)
  - Conflitto: Snyk elenca il pacchetto npm `laz-perf` v0.0.7 come LGPL-2.1 — **seconda mano** — [Snyk advisor laz-perf](https://snyk.io/advisor/npm-package/laz-perf). Il repository attuale dice Apache-2.0: probabile cambio di licenza fra versioni vecchie e nuove, da verificare sulla versione che si installerebbe.
- copc.js: «A TypeScript library for reading and parsing COPC data», `npm install copc`, licenza MIT; il README non dichiara esplicitamente il supporto browser né la dipendenza da laz-perf; accetta un «getter» al posto del nome file (cioè letture a intervalli, che è il modo in cui COPC si legge via HTTP) — **letto** — [GitHub connormanning/copc.js](https://github.com/connormanning/copc.js)
- Giro3D (libreria web) ha una `COPCSource` che usa laz-perf per decodificare — **seconda mano** — [unpkg @giro3d/giro3d COPCSource](https://app.unpkg.com/@giro3d/giro3d@2.0.3/files/src/sources/COPCSource.ts)
- copc-lib (Rock Robotic) per leggere/scrivere COPC in C++/Python; licenza indicata come «other» — **seconda mano** — [GitHub RockRobotic/copc-lib](https://www.github.com/RockRobotic/copc-lib)

**Potree (visualizzatore nel browser)**
- Licenza **BSD 2-Clause** («Copyright (c) 2011-2020, Markus Schütz») — **letto** — [Potree LICENSE](https://raw.githubusercontent.com/potree/potree/develop/LICENSE)
- «a free open-source WebGL based point cloud renderer» per nuvole grandi; esempio dichiarato «CA13 (18 billion Points)»; esempi per LAS, LAZ, EPT (anche binario e zstandard); conversione preliminare con PotreeConverter; strumenti negli esempi: «Measurements», «Elevation Profile», «Clipping Volume». COPC non menzionato nel README — **letto** — [GitHub potree/potree](https://github.com/potree/potree)
- Esiste una pull request che porta il supporto COPC in Potree — **seconda mano** — [potree PR #1381](https://github.com/potree/potree/pull/1381)

### Inferences
- Per un simulatore nel browser la via più leggera è: ODM (fuori dal browser) → LAZ/COPC → laz-perf + copc.js nel browser per leggere solo la zona del fronte; Potree serve se si vuole mostrare l'intera cava, ma impone una conversione e un formato proprio.
- AGPL di ODM non contamina un prodotto che si limita a **leggere i file** che ODM produce; contaminerebbe se si incorporasse/servisse il codice di ODM. Lo stesso per CloudCompare (GPL) e DSE (GPL-2.0): usabili come strumenti esterni, da non incorporare. Le librerie da incorporare nel browser (laz-perf Apache-2.0, copc.js MIT, Potree BSD-2, delaunator ISC) sono permissive.
- La «dimensione» gestibile nel browser non è un numero fisso: Potree arriva a miliardi di punti perché carica a livelli di dettaglio (ottree), non tutto in memoria; senza ottree/COPC il limite pratico è la memoria della scheda (dedotto, non misurato).

### Gaps
- Licenza di Open3D: il README letto non la riporta (comunemente indicata come MIT, ma **non verificata** in questa ricerca).
- Ultime versioni e date di rilascio: le pagine GitHub lette mostrano la sezione Releases vuota per ODM, laz-perf, copc.js, Potree (probabile limite della lettura, non assenza di rilasci).
- Nessuna misura trovata del tempo/memoria per decodificare N milioni di punti LAZ con laz-perf in WASM.
- Licenza di WebODM non verificata.
- Entwine/EPT: non approfondito (solo citato da Potree come formato supportato).

---

## 2. Profilo del fronte e burden dalle scansioni; mesh dalla nuvola nel browser

### Takeaway
L'estrazione automatica di cresta e piede del gradone da nuvola di punti è un problema studiato, ma le soluzioni mature sono commerciali (Trimble) o articoli di ricerca senza codice aperto dichiarato; il principio comune è separare fronte e pedata con una soglia sull'inclinazione della normale/gradiente. Per la mesh nel browser esiste una triangolazione 2,5D rapida e permissiva (delaunator, ISC, ~1 s per un milione di punti); per la ricostruzione Poisson non ho trovato una libreria JavaScript/WASM mantenuta.

### Cited Findings
- Trimble Business Center «Extract Mining Breaklines» crea automaticamente le linee di cresta e piede di gradoni, berme, fondo e bordo cava da una nuvola, usando un **angolo massimo** impostato dall'utente per separare la berma dal fronte (commerciale, citato come riferimento di metodo) — **seconda mano** — [Trimble help, Extract Breaklines from Open-Pit Mines](https://help.fieldsystems.trimble.com/tbc/28407.htm)
- Brevetto Norberg & Nettleton: i bordi rilevati della superficie sono classificati come piede, cresta o nessuno dei due con una SVM, usando la differenza di gradiente fra i due lati del bordo — **seconda mano** — [US 20120139325, System and method for terrain analysis](https://patents.justia.com/patent/20120139325)
- SFLE_OPM (Scientific Reports, ago 2024): estrazione delle linee caratteristiche dei gradoni da grandi nuvole di cave a cielo aperto — sottocampionamento con KD-tree, filtro del rumore, normali stimate con PCPNET, operazioni morfologiche; accuratezza **89,31%** e tasso di veri positivi **80,18%** sul loro dataset — **seconda mano** — [Scientific Reports 2024 (DOAJ)](https://doaj.org/article/622ec78f3eb64bf5a59a299733b27cc1)
- Articolo cinese 2026 (rivista di esplosivistica): estrazione di cresta e piede del «corpo di volata» combinando minimi quadrati, Alpha Shape e parametrizzazione per lunghezza d'arco; scarto d'area **1,70%** rispetto all'identificazione manuale sulla superficie superiore; non chiaro se lavori su nuvola di punti — **seconda mano** — [SciOpen 10.3963/j.issn.1001-487X.2026.03.013](https://www.sciopen.com/article/10.3963/j.issn.1001-487X.2026.03.013)
- Definizione di riferimento: la larghezza del gradone è la distanza fra cresta e piede misurata lungo la superficie superiore — **seconda mano** — [Open Pit Mine Planning and Design, cap. 8 (O'Reilly)](https://www.oreilly.com/library/view/open-pit-mine/9781466575127/chapter-08.html)
- Bamford et al. 2020 riportano GSD di **1,13 cm/pixel** per il rilievo dei fori (Miniera D), obiettivo per la mappatura delle pareti **0,13–2,5 cm/pixel**, quote di volo da 10 m a 400 m — cioè con drone si rilevano sia la parete sia i boccafori nello stesso modello — **letto** — [Bamford et al. 2020](https://www.mdpi.com/2072-4292/12/17/2801)
- delaunator (Mapbox): «An incredibly fast and robust JavaScript library for Delaunay triangulation of 2D points», licenza ISC; benchmark per **1 milione di punti**: uniforme 1,07 s, gaussiano 950 ms, griglia 830 ms, degenere 278 ms (MacBook Pro 2017, Node 10.10) — **letto** — [GitHub mapbox/delaunator](https://github.com/mapbox/delaunator)
  - mio conto: ~0,9 milioni di punti al secondo su quell'hardware.
- pcl.js (Point Cloud Library in WebAssembly): licenza MIT; `pcl-core.wasm` «~553k gzip'd», `pcl.js` «~36k gzip'd»; demo di rimozione outlier, ICP, segmentazione Min-Cut, punti chiave; **archiviato** dal proprietario il 1/9/2023 (sola lettura); Poisson, greedy triangulation e RANSAC su piani non menzionati — **letto** — [GitHub luoxuhai/pcl.js](https://github.com/luoxuhai/pcl.js)
- Powercrust in WebAssembly (port del codice di Nina Amenta): ricostruisce mesh da nuvole in JavaScript con l'algoritmo power crust, non Poisson — **seconda mano** — [GitHub scriptify/powercrust](https://github.com/scriptify/powercrust)
- Sul forum VTK la ricostruzione di superficie nel browser è indicata come da portare con Emscripten ed eseguire in un Web Worker; un caso d'uso citato è di ~3.000 punti in tempo reale — **seconda mano** — [VTK discourse, surface reconstruction in javascript](https://discourse.vtk.org/t/surface-reconstruction-in-javascript/4434)

### Inferences
- Un fronte di cava visto dall'alto non è 2,5D (è quasi verticale, a tratti strapiombante): delaunator va applicato **nel piano del fronte** (proiettando i punti su un piano medio del fronte), non in pianta; in pianta va bene solo per pedate e cumulo. Dedotto.
- Il burden «vero» lungo il foro (distanza minima dal foro al fronte, a varie quote) si ricava geometricamente una volta che si hanno la mesh del fronte e la traiettoria del foro: è un calcolo punto–superficie, non serve un algoritmo dedicato. Non ho trovato una libreria open source che lo faccia già per le volate (vedi Gaps).
- Il criterio «angolo massimo» di Trimble e il «gradiente sui due lati» del brevetto sono la stessa idea, implementabile in poche righe su normali stimate: è il punto di partenza più economico per cresta/piede.

### Gaps
- Nessuno strumento **open source** trovato che estragga cresta/piede o calcoli il burden lungo il foro da nuvola di punti (gli unici trovati sono commerciali — Trimble — o articoli senza codice dichiarato).
- SFLE_OPM: non verificato se il codice sia pubblicato e con quale licenza.
- Nessuna implementazione Poisson in JS/WASM mantenuta trovata; pcl.js è archiviato e non dichiara Poisson.
- Open3D (che contiene ricostruzione Poisson/ball pivoting secondo conoscenza comune) non è stato verificato su questo punto: il README letto non elenca gli algoritmi.

---

## 3. Confronto prima/dopo la volata: volume del cumulo, rigonfiamento, lancio

### Takeaway
Il metodo aperto è doppio: DEM di differenza (sottrazione di due modelli di elevazione, adatto al cumulo visto dall'alto) e M3C2 (distanza fra nuvole lungo la normale locale, adatto a superfici ripide come il fronte), disponibile come plugin di CloudCompare e nella libreria py4dgeo (MIT). Un caso pubblicato con ODM riporta un fattore di rigonfiamento di 1,49, lancio ~100 m dalla cresta e sollevamento ~2 m su gradone da 12 m.

### Cited Findings
- Bamford et al. 2020 (quattro miniere a cielo aperto, pre-volata / volata / post-volata, con ODM e Metashape): fattore di rigonfiamento **1,49**, ricavato da volume in banco **42.200 m³** e volume del cumulo **63.100 m³** (Miniera D); «rock throw of ∼100 m from the bench crest»; «maximum heave of ∼2 m for a 12 m bench height»; georeferenziazione con 0–6 GCP per rilievo; **nessun RMSE** di accuratezza riportato — **letto** (primi 100.000 caratteri dell'articolo; la dichiarazione di disponibilità dei dati non era nella parte letta) — [Bamford et al. 2020](https://www.mdpi.com/2072-4292/12/17/2801)
  - mio conto: 63.100 / 42.200 = 1,495, coerente con 1,49.
- py4dgeo: libreria (Heidelberg) per quantificare cambiamenti da nuvole 3D, include **M3C2** e la variante **M3C2-EP** con propagazione dell'errore; licenza MIT secondo i metadati del lavoro su SoftwareX (2026, doi 10.1016/j.softx.2026.102670); nel repository compare anche un file COPYING.md di licenza non chiarita — **seconda mano** — [GitHub 3dgeo-heidelberg/py4dgeo](https://github.com/ssciwr/py4dgeo); [py4dgeo docs](https://py4dgeo.readthedocs.io/en/stable/intro.html); [TUM, notizia pubblicazione SoftwareX](https://www.asg.ed.tum.de/en/rsa/news/article/new-softwarex-publication-py4dgeo/)
- Esiste un'altra implementazione M3C2 sotto AGPL-3.0 (GitLab IN2P3, lisa-apc/m3c2), progetto distinto da py4dgeo — **seconda mano** — [GitLab lisa-apc/m3c2](https://gitlab.in2p3.fr/lisa-apc/m3c2/-/blob/master/LICENSE)
- Limite metodologico del rilievo del cumulo: da un solo punto di vista aumentano occlusioni e dati mancanti nella nuvola — **seconda mano** — [Bamford et al., dynsyslab PDF](https://www.dynsyslab.org/wp-content/papercite-data/pdf/bamford-rs20.pdf) / [arXiv 1703.01945, aerial fragmentation](https://arxiv.org/pdf/1703.01945)
- Volume di cumulo da drone: in uno studio su stockpile, differenza media fra volume Pix4D e classificazione della nuvola **< 5,5%** (contesto di accuratezza attesa, software commerciale) — **seconda mano** — [Tesi Flinders, UAV photogrammetry in stockpile management](https://theses.flinders.edu.au/view/eefd4523-a7c6-421f-b12a-8c684ea8674b/1)
- Pix4D (commerciale): volume scavato per differenza fra modelli prima/dopo, con 6 GCP per l'accuratezza globale — **seconda mano** — [Pix4D blog, supporting blasting operations with drones](https://www.pix4d.com/blog/supporting-blasting-operations-with-drones)

### Inferences
- Il rigonfiamento richiede **due** volumi diversi: quello in banco (dal modello prima, entro il contorno della volata, fino alla quota del piede) e quello del cumulo (dal modello dopo, sopra la pedata originaria). Il DEM di differenza dà la variazione netta, non i due volumi separati: serve anche una superficie di riferimento (la pedata). Dedotto dal caso Bamford.
- Il lancio si misura come distanza massima dalla cresta originale del materiale presente nel modello dopo (sezione trasversale); richiede che la cresta originale sia stata estratta dal modello prima (collegamento con sezione 2). Dedotto.
- Per un simulatore questi tre numeri (rigonfiamento, lancio, sollevamento) sono gli **esiti misurabili** su cui calibrare/validare il modello di movimento del cumulo.

### Gaps
- Nessuna libreria M3C2 o DEM-of-difference **nel browser** trovata (py4dgeo è Python/C++, CloudCompare è desktop).
- Nessun valore di accuratezza (RMSE) sul volume del cumulo in Bamford et al.; nessuna forbice di rigonfiamento su più volate (un solo caso).
- Licenza di py4dgeo da confermare sui file LICENSE.md/COPYING.md del repository.

---

## 4. Input geologico: caratterizzazione dell'ammasso roccioso dalle nuvole (famiglie di discontinuità, orientazione, spaziatura)

### Takeaway
Due strumenti aperti consolidati: DSE (Discontinuity Set Extractor, MATLAB, GPL-2.0, con versione Python DSEpy integrata in CloudCompare) che dà famiglie, piani, spaziatura normale e persistenza; e il plugin Facets di CloudCompare (BRGM, Dewez et al. 2016) che estrae piani e li classifica per giacitura su stereogramma. Sono strumenti esterni, non per il browser; i loro output (giacitura, spaziatura) sono gli input naturali di un modello di frammentazione.

### Cited Findings
- DSE: «a MATLAB tool designed for the structural analysis of rock slopes using 3D point clouds»; licenza **GPL-2.0**; richiede MATLAB 2024b e diversi toolbox (Computer Vision, Statistics and Machine Learning, Signal Processing, Text Analytics, Global Optimization); input `.txt` con colonne X Y Z (le altre ignorate) o `.ply` con colori, intensità e normali; output: nuvola classificata, famiglie strutturali da orientazione delle normali, cluster complanari ed equazioni dei piani, spaziatura normale fra discontinuità, persistenza; nel repository c'è `DSE_v400.mlapp` mentre il README cita ancora la v3.xx — **letto** — [GitHub adririquelme/DSE](https://github.com/adririquelme/DSE)
- Metodo di riferimento: Riquelme, Abellán, Tomás, Jaboyedoff (2014), «A new approach for semi-automatic rock mass joints recognition from 3D point clouds», Computers & Geosciences 68, 38–52; lavoro 2018 sulla persistenza — **seconda mano** — [RUA Universidad de Alicante, DSE software](https://rua.ua.es/dspace/bitstream/10045/50025/2/Discontinuity-Set-Extractor-software.pdf); [White Rose eprints, Automated Persistence](https://eprints.whiterose.ac.uk/131301/1/RMRE-D-18-00095%20Automated%20Persistence%20Author%20copy.pdf)
- DSEpy: reimplementazione Python che si integra in CloudCompare tramite il plugin Python; poli principali, classificazione delle famiglie, spaziatura normale, persistenza, statistiche di Fisher sull'orientazione; prima release ufficiale v1.0.0 — **seconda mano** — [GitHub adririquelme/DSEpy releases](https://github.com/adririquelme/DSEpy/releases)
- Facets (qFacets), plugin di CloudCompare: estrae faccette planari (es. piani di frattura), le esporta in shapefile, le classifica per orientazione e distanza, le disegna su stereogramma e le filtra per orientazione; «created and financed by Thomas Dewez, BRGM» — **seconda mano** — [CloudCompare wiki, Facets (plugin)](https://www.cloudcompare.org/doc/wiki/index.php/Facets_(plugin))
- Articolo: Dewez, Girardeau-Montaut, Allanic, Rohmer (2016), «Facets: a CloudCompare plugin to extract geological planes from unstructured 3D point clouds», ISPRS Archives XLI-B5, 799; plugin in CloudCompare v2.6.2, calcola immersione e direzione di immersione dei piani — **seconda mano** — [ISPRS Archives XLI-B5/799/2016](https://isprs-archives.copernicus.org/articles/XLI-B5/799/2016/)
- Plugin Compass di CloudCompare per misure strutturali (orientazioni, tracce) — **seconda mano** — [CloudCompare wiki, Compass (plugin)](https://cloudcompare.org/doc/wiki/index.php/Compass_(plugin))

### Inferences
- La licenza di qFacets non è dichiarata in modo esplicito nelle pagine trovate; essendo un plugin distribuito con CloudCompare (GPL) è quasi certamente GPL — **deduzione**, non verificata.
- Il flusso realistico per un prodotto nel browser: l'utente (o un servizio) gira DSE/Facets fuori dal browser e importa una tabella di famiglie (immersione, direzione d'immersione, spaziatura, persistenza) come input del simulatore. Il formato di scambio naturale è un CSV di piani/famiglie. Dedotto.
- DSE dipende da MATLAB (non open source) anche se il suo codice è GPL: per un uso «tutto aperto» la strada è DSEpy + CloudCompare.

### Gaps
- Nessuno studio trovato che usi DSE/Facets come input **diretto** di un modello di frammentazione da volata (Kuz-Ram o simili) con numeri.
- Nessuna implementazione nel browser di estrazione delle famiglie di discontinuità.
- Licenza di DSEpy non verificata.

---

## 5. Dataset aperti di nuvole di cava prima/dopo la volata

### Takeaway
Non ho trovato nessun dataset aperto di nuvole di punti di cava/miniera prima e dopo una volata. Il caso pubblicato più vicino (Bamford et al. 2020) descrive dati di quattro miniere senza che io abbia potuto confermare un deposito pubblico.

### Cited Findings
- Bamford et al. 2020: monitoraggio UAV di volate in tre fasi (pre-volata, volata, post-volata) in quattro miniere a cielo aperto, con nuvole 3D e ortofoto prima e dopo — **letto** — [Bamford et al. 2020](https://www.mdpi.com/2072-4292/12/17/2801)
- Mendeley Data «benchmark for rock blasting»: copre cumulo, carico, trasporto con camion/vagoni e nastro; appare basato su **immagini**, non su nuvole prima/dopo — **seconda mano** — [Mendeley Data v9grvgsrh9](https://data.mendeley.com/datasets/v9grvgsrh9/1)
- Preprint 2026 su cumuli di scarto di cava con LiDAR da drone e fotogrammetria multi-epoca prima e dopo eventi di **frana** (non volata) — **seconda mano** — [Preprints.org 202607.0128](https://www.preprints.org/manuscript/202607.0128)
- Analisi della frammentazione da nuvola di punti aerea del cumulo (2017) — **seconda mano** — [arXiv 1703.01945](https://arxiv.org/pdf/1703.01945)

### Inferences
- In mancanza di dati aperti prima/dopo, la validazione di un simulatore dovrà appoggiarsi a valori pubblicati (es. rigonfiamento 1,49, lancio ~100 m, sollevamento ~2 m su 12 m da Bamford) o a dati propri dei clienti. Dedotto.
- Il dataset Mendeley a immagini può servire per la frammentazione (granulometria), non per la geometria. Dedotto.

### Gaps
- Ricerca diretta su Zenodo/OpenTopography non eseguita (WebFetch su quei cataloghi non tentato per limite di chiamate); la dichiarazione di disponibilità dati di Bamford et al. non era nella parte letta dell'articolo.
- Nessun dataset aperto trovato con fronte di cava scansionato + traiettorie dei fori + esito della volata.
