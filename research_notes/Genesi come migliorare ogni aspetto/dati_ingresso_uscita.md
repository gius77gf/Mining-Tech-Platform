# Dati in ingresso e in uscita di un software di progetto volata: i buchi lasciati dal rapporto «formati di scambio»

Marcatura usata in tutto il file:
- **[letto]**: pagina, `package.json` o PDF primario aperto con WebFetch o letto come testo in questa ricerca;
- **[seconda mano]**: riassunto di un risultato di ricerca, oppure pagina di terzi (rivenditore, forum, blog) che riferisce di un prodotto altrui;
- **[dedotto]**: conclusione mia, ricavata da fatti citati, che nessuna fonte scrive così.

Solo la metà sul mondo: in questo file non si guarda né si giudica il codice di Genesi.
Data della ricerca: 01/12/2026.

## 1. Che cosa copre già il rapporto precedente (`reports/Genesi formati di scambio cava.md`) e che cosa no

### Takeaway
Il rapporto precedente è già profondo su IREDES (DRPPlan, DRPReport/qualità, DRMWD, HoleDeviation, checksum, dialetti), sulle tabelle CSV dei fori, sul DXF dei fori, sui file dei detonatori DigiShot, i-kon, ViewShot, BPD e CBLAST, sull'export ASCII Instantel ricostruito da lettori open source e sul Boretrak. I buchi veri sono quattro: (a) la **lettura in un browser** delle nuvole di punti (versioni LAS, formati dei punti, librerie WASM e loro licenze, COPC, E57); (b) le **impostazioni predefinite** di uscita di DJI Terra, Pix4D e ODM, e l'origine spostata delle mesh; (c) le uscite proprietarie delle perforatrici di superficie (registri della navigazione e MWD) e i sismografi diversi da Instantel; (d) le librerie per leggere il DXF in un browser.

### Cited Findings
- Coperto [letto dal rapporto]: IREDES in profondità. Radice `DRPPlan`, namespace, elementi del foro, divergenze di versione nei file reali («V 1.0», «V 1.2AC» contro «V 1.3/1.4»), checksum `0`, `DRMWD` con un file per foro e fino a 5000 campioni, radice `HoleDeviation` di cui nessun prodotto risulta usarla — `reports/Genesi formati di scambio cava.md`, sezione «IREDES è lo standard di fatto…».
- Coperto [letto dal rapporto]: le uscite di ODM (`odm_georeferenced_model.laz`, `odm_textured_model_geo.obj`, `dsm.tif`/`dtm.tif`) e, di seconda mano, «Pix4Dmapper genera di default `.las` e `.obj`»; Strayos esporta in EPSG:4326 di default; «la mesh OBJ non ha un posto standard per il sistema di riferimento» (deduzione del rapporto) — stesso file, sezione sui concorrenti / riga 18 della conclusione.
- Coperto [letto dal rapporto]: DXF. L'unica convenzione pubblica di export è quella di Kirra (livelli `HOLES` e `HOLE_TEXT`, variante Vulcan con 3D POLYLINE e XData); in import Kirra non ricava fori; SHOTPlus importa «a series of polylines listed in various layers»; nessun fornitore documenta i livelli; i blocchi con attributi non compaiono in nessuna fonte — sezione «Nel DXF i fori sono disegno, non dati».
- Coperto [letto dal rapporto]: detonatori. DigiShot Plus 4G (ViewShot, `.parvs3`), i-kon (`.ikn` = ZIP di `TimingPlan.xml`, non verificato contro un logger; limiti di 8/16/16 caratteri), BPD Davey Bickford, CBLAST, dieci tipi di export dei tempi di DataBlast — sezione «Innesco elettronico».
- Coperto [letto dal rapporto]: sismografi. Il tracciato ASCII di Blastware/THOR non è stato letto da fonte primaria; lo si ricostruisce da BlastingPy (AGPL-3); per White, NOMIS, GeoSonics/Vibra-Tech, Sigicom, Profound, Vibrock, Svantek, Texcel «non è stato trovato nessun tracciato» — sezione «Sismografi».
- Coperto [letto dal rapporto]: sonde di deviazione. Il Boretrak documenta tre CSV senza intestazione; per Quarryman, Pulsar, Geo-Konzept, Reflex non è stato trovato nulla — sezione «Sonde di deviazione»; `research_notes/Genesi formati di scambio cava/sismografi_e_sonde.md`, sezione B2.
- Non coperto, e oggetto di questo file: versioni LAS 1.0–1.4 e formati dei punti 0–10; laz-perf, copc.js, loaders.gl con le licenze esatte; COPC; E57 nel browser; impostazioni predefinite di DJI Terra, PIX4Dmatic e ODM; il file di origine spostata `offset.xyz` di Pix4D e il `metadata.xml` di DJI Terra; i registri di Epiroc HNS/SmartROC e i canali MWD di superficie; i requisiti ISEE per i sismografi; dxf-parser.

### Inferences
- [dedotto] Il rapporto precedente nomina LAS/LAZ e OBJ come uscite del rilievo, ma non dice **se e come un'app senza server li può aprire**: è la domanda più importante rimasta aperta per una app nel browser.

### Gaps
- Le note di lavoro del rapporto precedente sono state solo cercate per parola chiave (Quarryman, MWD, AQM, LAZ…), non rilette per intero.

## 2. Uscite del drone e della fotogrammetria: LAS/LAZ, COPC, E57, mesh OBJ/GLB, e come si leggono nel browser

### Takeaway
L'ultima versione di LAS è la 1.4 R15 (2019), con undici formati dei punti 0–10. I formati 6–10 sono la famiglia nuova e COPC accetta **solo 6, 7 e 8**. In un browser la decompressione del LAZ passa quasi sempre da **laz-perf** (C++ compilato in WASM, **Apache-2.0** dalla 3.1). Sopra ci stanno **copc.js** (MIT) e **loaders.gl** (che però dichiara di leggere **solo fino a LAS 1.3**). Per l'E57 esiste un lettore WASM ricavato da una libreria Rust (Apache-2.0 / MIT). La mesh OBJ di Pix4D e DJI Terra è in coordinate **locali**, con l'origine spostata in un file a parte: `offset.xyz` per Pix4D, `metadata.xml` per DJI Terra. Chi apre l'OBJ da solo perde la georeferenziazione.

### Cited Findings
**LAS e formati dei punti**
- [seconda mano] La revisione corrente è «1.4 R15», del 9 luglio 2019; ASPRS indica R15 come la revisione da scaricare e dichiara sospeso il lavoro su LAS 2.0 — [Wikipedia, LAS file format](https://en.wikipedia.org/wiki/LAS_file_format); [USGS, update LAS reference R15](https://www.usgs.gov/ngp-standards-and-specifications/update-las-reference-r15).
- [seconda mano] LAS 1.4 ha 11 formati dei punti (0–10). I 0–5 restano per compatibilità, e per loro il sistema di riferimento può stare ancora in GeoTIFF; un bit dell'intestazione dice se c'è il WKT. I 6–10 hanno un nucleo di 30 byte (contro 20) con il tempo GPS sempre presente, fino a 15 ritorni e la classificazione a 8 bit — riassunto di ricerca da [Wikipedia](https://www.wikipedia.com/wiki/LAS_file_format), [laspy](https://laspy.readthedocs.io/en/latest/intro.html) e [gis-tools-ts](https://open-s2.github.io/gis-tools/interfaces/index.LASFormat6.html). Le tabelle byte per byte della specifica ASPRS R15 **non sono state lette**: il PDF ASPRS risponde 404 all'indirizzo provato.
- [seconda mano] Il formato 7 aggiunge RGB al 6; l'8 aggiunge RGB e infrarosso vicino (NIR) — [laspy](https://laspy.readthedocs.io/en/latest/intro.html).
- [seconda mano] Lo standard LAZ 1.4 (pubblicato come OGC Community Standard) estende la compressione ai formati 6–10 e divide i blocchi in **strati**, così si possono leggere singoli campi senza decomprimere il resto — [OGC, annuncio LAZ 1.4](https://www.ogc.org/announcement/ogc-announces-publication-of-the-laz-1-4-community-standard/); [OGC 24-070r1](https://docs.ogc.org/cs/24-070r1/24-070r1.pdf).
- [letto] Il lettore LAS di PDAL non legge i formati con forma d'onda: «4, 5, 9, and 10» — [PDAL, readers.las](https://pdal.io/en/latest/stages/readers.las.html).

**COPC**
- [letto] «A COPC file is a LAZ 1.4 file that stores point data organized in a clustered octree.»; «COPC files MUST contain data with ONLY ASPRS LAS Point Data Record Format 6, 7, or 8.»; il VLR `info` «MUST be the **first** VLR in the file», e il VLR `hierarchy` deve esistere; per lo streaming il server deve permettere le richieste a intervalli (range) e, dal browser, le richieste fra origini diverse (CORS); il file resta leggibile in sequenza da «any reader than can handle variably-chunked LAZ 1.4 (LASzip, for example)» — [copc.io](https://copc.io/).

**Librerie per il browser e licenze**
- [letto] laz-perf: «LAZperf is an alternative LAZ implementation»; «It supports compilation to WASM via Emscripten so that LAZ data can be decoded in a browser.»; API JS `const LazPerf = await createLazPerf()`, classi `LazPerf.LASZip()` (file intero) e `LazPerf.ChunkDecoder()` (un blocco alla volta); il repository dichiara «Apache-2.0 license» — [GitHub hobuinc/laz-perf](https://github.com/hobuinc/laz-perf); [README](https://raw.githubusercontent.com/hobuinc/laz-perf/master/README.md).
- [letto] Nelle note di rilascio di laz-perf: 3.1.0 «LASzip and laz-perf are now relicensed as APLv2.»; 2.1.0 «The API works with a LAS 1.4 header…»; 3.0.0 «Align COPC `info` VLR definition with COPC specification»; 3.4.0 lettura dei LAS/LAZ 1.0 e 1.1. La pagina mostra giorno e mese, non l'anno — [laz-perf releases](https://github.com/hobuinc/laz-perf/releases).
- [letto] Il pacchetto npm `laz-perf` è alla versione **0.0.7**, «Apache-2.0», «LAZ implementation compiled to WASM via Emscripten for LAZ support in a browser». La numerazione npm (0.0.x) **non coincide** con quella delle versioni C++ (3.x) — [unpkg laz-perf/package.json](https://unpkg.com/laz-perf/package.json).
- [letto] copc.js: «A TypeScript library for reading and parsing COPC data», licenza MIT, `npm install copc`; nell'esempio il file letto ha `pointDataRecordFormat: 7` con RGB e GpsTime — [GitHub connormanning/copc.js](https://github.com/connormanning/copc.js). Il pacchetto `copc` 0.0.9 dipende da `laz-perf ^0.0.7` e da `cross-fetch` — [unpkg copc/package.json](https://unpkg.com/copc/package.json).
- [letto] loaders.gl, issue #591 «Support for LAS version 1.4»: aperta nel 2019; chiusa il 23/11/2023 aggiornando la documentazione a «LAS 1.3 and below»; riaperta nel novembre 2024 per una PR (#3165); convertita in discussione (#3170) il 2/12/2024. Hobu (2020): «because the LAZ encoder changed so significantly from 1.0-1.3 -> 1.4, it is a big lift of effort.» — [loaders.gl #591](https://github.com/visgl/loaders.gl/issues/591).
- [seconda mano] La documentazione del LASLoader dice che il modulo legge solo fino a LAS 1.3 (pagina letta in uno specchio, non sul sito ufficiale, che ha risposto 404 e 503) — risultato di ricerca su [loaders.gl las-loader](https://loaders.gl/docs/modules/las/api-reference/las-loader). [letto] Il README del pacchetto `@loaders.gl/las` 4.4.1 dice soltanto «This module contains loaders and writers for the LAS and LAZ formats.» — [jsDelivr](https://cdn.jsdelivr.net/npm/@loaders.gl/las@4.4.1/README.md).
- [letto] Kirra, un'app di progetto volata che gira nel browser, dichiara di leggere LAS «versions 1.0 to 1.4» e il LAZ con «LASzip point formats 0–3 and 6–8», e di scrivere LAS/LAZ 1.2 o 1.4 — [Kirra, supported formats](https://brentbuffham.github.io/kirra-docs/reference/supported-formats.html). La pagina non nomina la libreria usata.
- [letto] E57: `three-e57-loader` 1.2.0, MIT, dipende da `web-e57` — [unpkg](https://unpkg.com/three-e57-loader/package.json). `web-e57` 1.2.0, **Apache-2.0**, «Provides capability to convert E57 file into XYZ, LAZ, XML, JSON formats», contiene `e57_bg.wasm` — [unpkg](https://unpkg.com/web-e57/package.json). Il crate Rust `e57` (MIT, 0.11.14 del 23/11/2026): «A pure Rust library for reading and writing E57 files with point clouds and related image data.» — [docs.rs e57](https://docs.rs/crate/e57/latest).

**Impostazioni predefinite di uscita**
- [letto] OpenDroneMap: `--pc-las`, `--pc-csv`, `--pc-ept`, `--pc-copc` sono tutte «Default: False»; `--pc-quality` «medium»; `--mesh-size` «200000»; `--dsm` e `--dtm` «False»; `--dem-resolution` e `--orthophoto-resolution` «5» (cm/pixel); `--3d-tiles` «False»; `--gltf` (GLB testurizzato in un solo file) «False» — [ODM, arguments](https://docs.opendronemap.org/arguments/). Il modello georeferenziato `.laz` e l'OBJ escono comunque (rapporto precedente).
- [letto] PIX4Dmatic: nuvola in LAZ, LAS 1.4, LAS 1.2 (per ArcGIS Pro), XYZ; mesh in OBJ (con `.mtl`, `.jpg` e **`offset.xyz`**), SLPK, PLY, Cesium 3D (`.glb` + `.json`), FBX; DSM in GeoTIFF con `.tfw` e `.prj`. COPC non compare, né quali uscite siano predefinite — [PIX4Dmatic outputs](https://support.pix4d.com/hc/en-us/articles/360044950312).
- [seconda mano] Pix4D: la mesh esportata «is not georeferenced» e usa un sistema locale centrato sul progetto; `project_name_offset.xyz` contiene lo spostamento ma non dice sistema di riferimento né datum; in Mapper sta in `1_initial\params`, in Matic accanto all'OBJ; con «Export CRS as Project CRS» di Matic i valori sono 0. **Il segno è conteso** fra due fonti (sottrarre o sommare) — risultato di ricerca su [Pix4D 204606535](https://support.pix4d.com/hc/en-us/articles/204606535) e [forum Pix4D](https://community.pix4d.com/t/what-does-offset-3d-xyz-means/12007).
- [seconda mano] DJI Terra (blog ufficiale DJI): «LAS, PLY, and PNTS» per le nuvole; «over 8500 built-in common coordinate systems», scelta per nome o EPSG, import di file PRJ e trasformazione a sette parametri; LandXML e GeoJSON annunciati per la V4.2 — [DJI Enterprise, FAQ Terra](https://enterprise-insights.dji.com/blog/exploring-dji-terra-a-user-friendly-guide-with-top-faqs-answered). La pagina prodotto cita anche B3DM, OSGB e OBJ fra «six common 3D model formats», e curve di livello in DXF e SHP — [DJI Terra](https://dji.com/ca/dji-terra).
- [seconda mano] DJI Terra, guida di terzi per i rilievi LiDAR: preselezionate le nuvole PNTS (per la visualizzazione in Terra) e LAS; quote ellissoidiche di default; distanza efficace 250 m; zona UTM del luogo delle foto — [Measur, Processing L1 Data](https://help.measur.ca/portal/en/kb/articles/processing-l1-data-with-dji-terra).
- [letto] DJI Terra, guida Nira: la mesh si ottiene abilitando «3D Mesh» e il formato OBJ; l'OBJ esce in `models\pc\0\terra_obj\` con `*.obj`, `*.mtl`, `*.jpg` e **`metadata.xml`** («3D Georeference coordinate data»); di default si usa la zona UTM delle foto; un sistema scelto a mano dev'essere cartesiano — [Nira, export DJI Terra](https://help.nira.app/hc/en-us/articles/11321966621211). I campi di `metadata.xml` non sono descritti.
- [seconda mano] Le uscite «Gaussian splatting» di DJI Terra comprendono 3D Tiles, PLY, GeoTIFF, FBX e LAZ — [DroneDJ, 2025](https://dronedj.com/2025/07/21/dji-terra-drone-gaussian-splatting/).

### Inferences
- [dedotto] copc.js legge un file di formato 7 e dipende solo da laz-perf npm 0.0.7: quindi quel pacchetto WASM **decodifica già il LAZ 1.4 a blocchi variabili** almeno per i formati 6–8. È coerente con quanto dichiara Kirra («0–3 and 6–8»). Il limite «fino a 1.3» di loaders.gl riguarda **il suo involucro**, non laz-perf. Va provato con un file reale prima di fidarsi.
- [dedotto] I formati 4, 5, 9 e 10 (con forma d'onda) non servono a una cava: nessuna fonte li lega alla fotogrammetria. Rifiutarli dichiarandolo costa niente.
- [dedotto] In un'app senza server il COPC dà un vantaggio solo se il file sta su un server con richieste a intervalli e CORS. Un file caricato dal disco dell'utente si legge tutto comunque, quindi l'albero a ottanti serve soprattutto a non disegnare tutti i punti.
- [dedotto] Le tre grandi uscite di fotogrammetria spostano l'origine della mesh ciascuna in un posto diverso (`offset.xyz`, `metadata.xml`, l'OBJ «_geo» di ODM). Un'importazione di mesh che non chiede il file d'accompagnamento colloca la superficie a centinaia di km dai fori **senza nessun errore**.
- [dedotto] Coordinate UTM a 6–7 cifre in `float32` (WebGL) perdono i centimetri: per questo tutti spostano l'origine. Chi legge LAS deve tenere separati scala e offset dell'intestazione e il proprio spostamento locale.

### Gaps
- Le tabelle ufficiali ASPRS R15 (dimensioni in byte di ciascun formato, regole WKT obbligatorie per 6–10) non sono state lette: PDF non raggiunto.
- Non si sa quale versione npm di laz-perf corrisponda a quale versione C++, né se `laz-perf` 0.0.7 supporti i formati 9/10 o la decompressione selettiva per strati.
- Il formato interno di `metadata.xml` di DJI Terra (nomi `SRS` / `SRSOrigin`?) e il segno dell'`offset.xyz` di Pix4D restano non confermati da fonte primaria.
- Nessun file d'esempio reale di cava (LAS di DJI Terra, OBJ di Pix4D) è stato scaricato e aperto.
- `three-e57-loader` e `web-e57`: non si sa se reggono i vettori compressi E57 e le scansioni multiple; il repository non è stato letto.

## 3. Esportazioni delle perforatrici, MWD e sonde di deviazione

### Takeaway
Oltre a IREDES, già trattato a fondo, le perforatrici di superficie scambiano il piano su **Wi‑Fi o chiavetta USB** con il loro software d'ufficio (Epiroc ROC Manager / Surface Manager; Sandvik iSURE / DrillConnect). I registri di ritorno (posizioni reali, profondità, MWD) restano in formati del costruttore, che non sono pubblicati. La direzione dell'industria è verso piattaforme che **leggono da sole** i dati delle macchine (Epiroc Drill Quality Manager), non verso file aperti. I canali MWD tipici sono noti, ma nessuna fonte pubblica il tracciato CSV di una perforatrice di superficie.

### Cited Findings
- [seconda mano] Sandvik iSURE: i piani di perforazione vanno alla macchina «via Wi-Fi, My Sandvik File Transfer using Sandvik DrillConnect, or memory stick»; il formato del file non è dichiarato — riassunto di ricerca sulla [pagina iSURE](https://mining.sandvik/digital-solutions/mine-planning-and-optimization/design-and-reporting-for-drilling-and-blasting/isure) e la [brochure iSURE 8.1](https://www.rocktechnology.sandvik/globalassets/virtual-booth/assets/products/newproductlaunches/pdf/isure-8.1-brochure-english.pdf). iSURE è prodotto per il sotterraneo.
- [seconda mano] Epiroc SmartROC con Hole Navigation System (HNS): il piano arriva per Wi‑Fi o USB; HNS è integrato nel Rig Control System e lavora con ROC Manager / Surface Manager; posizioni, profondità e MWD «come perforato» tornano in ufficio per Wi‑Fi o USB; una guida di terzi nomina un «Drill Quality Log File» con coordinate reali contro quelle di progetto. La pagina SITECH ha risposto 403 a WebFetch, quindi il nome del file **non è verificato** — riassunto di ricerca su [SITECH, HNS](https://support.sitechcs.com/hc/en-us/articles/45305254674317-Hole-Navigation-System-HNS); [Epiroc, HNS](https://www.epiroc.com/en/products/drill-rigs/surface-drill-rigs-options/holenavigationsystem-option).
- [seconda mano] Epiroc dichiara una precisione di navigazione di ±50 mm — [Epiroc, HNS](https://www.epiroc.com/en/products/drill-rigs/surface-drill-rigs-options/holenavigationsystem-option).
- [seconda mano] Epiroc Drill Quality Manager si presenta come analisi «fleet-agnostic» della qualità di perforazione, che recupera e convalida da sola i dati «without operators needing to export, clean, or merge files». La pagina ha risposto 403 a WebFetch — [Epiroc, Drill Quality Manager](https://www.epiroc.com/en/products/digital-solutions/data-driven-operations/drill-quality-manager).
- [seconda mano] Canali MWD registrati da Epiroc: penetration rate, percussive pressure, feed pressure, rotation pressure, rotation speed — riassunto di ricerca sulla [pagina MWD Epiroc](https://www.epiroc.com/en-af/innovation-and-technology/automation-and-information-management/automation-and-information-management-underground/measure-while-drilling) (sotterraneo; 403 a WebFetch).
- [seconda mano] Uno studio su perforatrici autonome di superficie elenca rotazione (RPM), pressione dell'aria al tagliente, pressione di spinta, coppia, velocità di penetrazione, forza sul tagliente, pressione di rotazione, penetrazione corretta ed energia specifica, registrate ogni **0,1 m** di profondità — [arXiv 2202.02959](https://arxiv.org/pdf/2202.02959).
- [seconda mano] Un dataset del Dipartimento dei trasporti USA con un registratore Jean Lutz è già convertito in CSV «using Jean Lutz proprietary software», campionato a 1 Hz — [ROSAP dot 82194](https://rosap.ntl.bts.gov/view/dot/82194/dot_82194_DS1.pdf).
- [seconda mano] Grandezze derivate come l'energia specifica e l'indice di Somerton si calcolano da spinta, coppia, rotazione e penetrazione: non sono registrate direttamente — stesso riassunto di ricerca.
- [letto] Maptek BlastLogic importa ed esporta le misure di perforazione (MWD) in CSV e, all'importazione, offre tre politiche per le misure sovrapposte: Override, Insert, Discard — [BlastLogic 2026, Data](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/home/data.htm).
- [letto] Kirra esporta anche «MineStar AQM (`.csv`)» con «Dynamic column ordering» e legge/scrive «Wenco NAV ASCII» — [Kirra, supported formats](https://brentbuffham.github.io/kirra-docs/reference/supported-formats.html).
- [letto] Trimble Access (modulo Mines) accoppia i punti di colletto e di fondo **per nome**: con suffisso C per il colletto e T per il fondo, «1C» e «1T» fanno coppia, e «the remainder of the point name must be identical»; le linee si importano da DXF o STR di Surpac — [Trimble Access, Mines auto staking](https://help.fieldsystems.trimble.com/trimble-access/2021.00/en/Mines-autostakeout.htm).
- [seconda mano] Sonde di deviazione e profilatori di fronte: la ricerca di quest'oggi su Carlson Quarryman (Pro) **non ha trovato** nessun formato di export; i risultati erano tutti estranei — ricerca WebSearch «Carlson Quarryman Pro face profile export file format DXF CSV», zero pertinenti. Conferma il vuoto già scritto nel rapporto precedente.

### Inferences
- [dedotto] Per una cava piccola il canale realistico verso la perforatrice resta **IREDES su chiavetta** (rapporto precedente) oppure il CSV del software del costruttore. Il ritorno «come perforato» si ottiene più facilmente come **IREDES di qualità** o CSV esportato dall'ufficio del costruttore, non leggendo i registri della macchina.
- [dedotto] Una tabella MWD letta da Genesi dovrebbe accettare almeno: identificativo del foro, profondità (passo tipico 0,1 m), velocità di penetrazione, spinta, rotazione (pressione e giri), coppia, aria. L'energia specifica si **calcola**, non si legge. È una proposta dal mondo, non un tracciato di un fornitore.
- [dedotto] L'accoppiamento colletto/fondo per suffisso del nome (Trimble) è una convenzione da riconoscere quando un file di picchettamento arriva come punti sciolti.

### Gaps
- Nessun tracciato pubblico del «Drill Quality Log File» Epiroc, del registro del Rig Control System, di Sandvik DrillConnect/OptiMine o dei sistemi Komatsu/Cat Terrain per la perforazione.
- Le pagine Epiroc (MWD, Drill Quality Manager) e SITECH hanno risposto 403: tutto ciò che le riguarda è di seconda mano.
- Nessun file MWD reale di perforatrice **di superficie** trovato (l'unico file reale noto, nel rapporto precedente, è di una macchina da galleria).
- Sonde diverse dal Boretrak (MDL Quarryman, Pulsar, Reflex, Devico): nessun tracciato trovato nemmeno oggi.

## 4. Esportazioni dei sismografi (Instantel, NOMIS, GeoSonics, Sigicom)

### Takeaway
Nessun nuovo tracciato trovato: NOMIS, GeoSonics e Sigicom non pubblicano in rete il formato dei loro file d'evento, e Sigicom spinge l'export dalla sua piattaforma web (INFRA Net). Lo standard ISEE fissa le **prestazioni** dello strumento (2–250 Hz, tolleranze), non un formato di file. Il contenuto minimo di un rapporto d'evento si ricava dalle pratiche (data e ora, PPV per asse e frequenza al picco, vettore somma, sovrapressione), non da un tracciato.

### Cited Findings
- [letto] Il documento ISEE 2017 (Eltschlager e Mann, OSMRE) racconta la revisione delle «Field Practice Guidelines» e delle «Performance Specifications for Blasting Seismographs». Per i geofoni: «Frequency range 2 to 250 Hz»; accuratezza «4 to 125 Hz, +/- 5% or +/-0.5 mm/sec (+/-0.02 in/sec), whichever is larger»; per i microfoni della sovrapressione: «2 to 250 Hz», «4 to 125 Hz +/-1 dB». Le revisioni hanno tolto l'obbligo di registrare l'azimut a ogni volata, perché «blast log rules generally require the distance and azimuth from the nearest blast hole to the closest structure» — [ISEE Blasting Seismograph Standards 2017 (PDF, PA DEP)](https://crawler.dep.state.pa.us/Mining/BureauOfMiningPrograms/BMPPortalFiles/Blasting_Research_Papers/OSM%20Reports/ISEE%202017%20Eltschlager%20-%20ISEE%20Blasting%20Seismograph%20Standards%202017%20(2).pdf).
- [letto] Lo stesso documento chiede che il canale longitudinale sia puntato verso il foro più vicino, con una tolleranza sull'azimut (commento con risposta favorevole, che propone ±5°) — stesso PDF.
- [seconda mano] Le Performance Specifications ISEE esistono in un'edizione **2022** — [ISEE, Seismograph Section](https://isee.org/membership/section-information/seismograph-section). Non lette.
- [seconda mano] Sigicom INFRA C22: geofono triassiale senza fili con registratore; INFRA Net permette di vedere i dati in tempo reale, analizzarli, creare rapporti ed «export visualization of data». Il manuale (firmware 2.5.1) dice che i file sono accessibili via USB, ma non ne dà il formato. Le pagine del manuale hanno risposto 404 o «Access Denied» — [Sigicom, INFRA C22](https://www.sigicom.com/products/vibration/infra-c22-wireless-vibration-monitor/); [manuals.online](https://manuals.online/sigicom/measuring-instrument/infra-c22/user-manual/1421d).
- [seconda mano] GeoSonics SSU3000LCP: unico riscontro una scheda OSMRE che lo descrive come sismografo portatile per vibrazioni e sovrapressione, capace di trasferire le forme d'onda al software d'analisi; nessun campo d'export — [OSMRE, SSU3000LCP](https://www.osmre.gov/sites/default/files/inline-files/SSU3000LCPFS_0.pdf).
- [seconda mano] NOMIS (Mini‑Supergraph): nessun documento trovato in una ricerca dedicata — WebSearch «NOMIS seismograph event report export CSV ASCII PPV frequency fields NOMIS Mini-Supergraph software», zero pertinenti.
- [letto] BlastLogic importa le vibrazioni da CSV e chiede di definire «either peak particle velocity (PPV) or overpressure in the table» — [BlastLogic 2026, Data](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/home/data.htm).

### Inferences
- [dedotto] Per un'app senza server il ponte realistico è **un CSV d'eventi scritto dall'utente o dal software del costruttore** (data/ora, punto di misura, distanza, PPV per asse, frequenza al picco, vettore somma, sovrapressione in dB o Pa), sul modello di BlastLogic. Le forme d'onda restano nel software del costruttore.
- [dedotto] La banda 2–250 Hz e le tolleranze ISEE servono a giudicare se un dato importato è plausibile (una frequenza al picco fuori banda è sospetta), non a leggerlo.

### Gaps
- Il tracciato d'export di NOMIS, GeoSonics/Vibra‑Tech, Sigicom, Syscom (oltre a SEED, già nel rapporto precedente) e White resta **non trovato**.
- Le Performance Specifications ISEE 2022 e le Field Practice Guidelines non sono state lette nel testo.
- Nessun file d'evento reale di nessun costruttore.

## 5. File dei logger dei detonatori elettronici (i-kon, DigiShot, eDev)

### Takeaway
Su i-kon e DigiShot il rapporto precedente è già completo. Il nuovo è solo **eDev II**: è il sistema Orica pensato per **sotterraneo e gallerie**. I ritardi li assegna lo **scanner**, e la documentazione pubblica non descrive nessun file di tempi importabile o esportabile. Per una cava a cielo aperto è periferico.

### Cited Findings
- [seconda mano] Orica eDev II: «Underground development and tunnel blasting made simple»; il sistema comprende detonatori, scanner, Blaster 3000, e SHOTPlus per il progetto; lo scanner assegna i ritardi a ciascun detonatore; nuovi Blast Box 610 e Scanner 260 — riassunto di ricerca su [Orica, eDev II](https://www.orica.com/products-services/initiating-systems/edev-ii/edev-ii).
- [seconda mano] Nessuna fonte descrive un file di tempi da o verso eDev II — WebSearch «Orica eDev II tagger blasting machine timing import SHOTPlus».
- [seconda mano] Per Austin Powder E*Star e per un logger «eDev» non è stata trovata nessuna documentazione d'import/export — WebSearch «eDev electronic detonator logger blast plan import file format Austin Powder E*Star tagger CSV».
- [letto] Kirra elenca, per i detonatori: DigiShot 4G/ParVS3 `.parvs3` (import ed export, «CSV-formatted, same layout both ways»), ViewShot `.vxt` (`.vs3` binario «intentionally not supported»), Davey Bickford `.bpd` (latitudine/longitudine da proiettare), Orica `.ikn` (solo export, «untested»), SHOTPlus `.spf` (solo import, «ZIP archive of XML blast data»), CBLAST `.csv` — [Kirra, supported formats](https://brentbuffham.github.io/kirra-docs/reference/supported-formats.html). È lo stesso quadro del rapporto precedente.
- [seconda mano] Orica LOADPlus genera un CSV con i prodotti caricati foro per foro; il Blast ID deve coincidere con il nome del piano in BlastIQ — risultato di ricerca su [BlastIQ, LOADPlus](https://support.blastiq.com/hc/en-us/articles/44213337994009).

### Inferences
- [dedotto] Per le cave la strada è quella già tracciata: CSV dei tempi verso il software del costruttore (ViewShot, SHOTPlus), che poi scrive sul logger. Nessun logger documentato pubblicamente accetta un file scritto da terzi senza passare dal software del produttore.

### Gaps
- Formato dei file eDev II, E*Star e Daveytronic: non trovato.

## 6. Convenzioni DXF dei programmi di volata e la lettura del DXF nel browser

### Takeaway
Sulle convenzioni il rapporto precedente ha già detto quasi tutto quello che si può dire: **nessun fornitore documenta** livelli o blocchi; il DXF entra come disegno da convertire in fori. Di nuovo ci sono due fatti: (a) per leggere il DXF in un browser esiste **dxf-parser** (MIT), che dichiara blocchi e testi ma non elenca le entità 3D; (b) Kirra legge anche 3DFACE e LWPOLYLINE, ed esporta un DXF unico con fori, entità e 3DFACE, più un DXF di superficie per ogni superficie visibile.

### Cited Findings
- [letto] dxf-parser: licenza MIT; supporta «Block table and inserts», «Text and some MTEXT», «Most 2D entities»; non supporta ancora «3DSolids» e «All types of Leaders»; c'è una versione «standalone browserify» e un progetto compagno, three-dxf, per disegnare l'esito nel browser. La pagina non dice se legge il DXF binario, né nomina 3DFACE o POLYLINE 3D — [GitHub gdsestimating/dxf-parser](https://github.com/gdsestimating/dxf-parser).
- [letto] Kirra: in lettura «ASCII DXF entities, including LWPOLYLINE, 3DFACE and MTEXT»; in scrittura «one ASCII DXF with holes, KAD and 3DFACE», più «DXF Surface (3DFACE)» un file per superficie visibile; DWG sperimentale «R2010 / R2013 / R2018 only» — [Kirra, supported formats](https://brentbuffham.github.io/kirra-docs/reference/supported-formats.html).
- [seconda mano] Un riassunto di ricerca attribuisce alla pagina d'import DXF di Kirra il raggruppamento dei colletti «by layer name». Il rapporto precedente ha letto quella pagina e dice il contrario: **conflitto già registrato**, vale la pagina letta — [Kirra, DXF import](https://brentbuffham.github.io/kirra-docs/importing/dxf.html).
- [seconda mano] BlastLogic: i fori vanno progettati altrove (per esempio in Vulcan) e poi importati; si abbinano per identificativo o per **coordinate del colletto** — risultato di ricerca citato da [BlastLogic 2025.2, Drill and Blast Design](https://help.maptek.com/blastlogic/2025.2/topics/key-concepts/drill-and-blast-design.htm) (pagina non riaperta oggi).
- [seconda mano] DXF come veicolo delle superfici nelle uscite della fotogrammetria: DJI Terra cita le curve di livello «DXF and SHP» — [DJI Terra](https://dji.com/ca/dji-terra) (dal riassunto di ricerca).

### Inferences
- [dedotto] Nel DXF la quota Z di una LWPOLYLINE è **una sola** per tutta la linea (l'elevazione dell'entità), quindi un foro inclinato colletto‑fondo non ci sta. Servono POLYLINE 3D, LINE o due POINT. È coerente con la scelta di Kirra e Vulcan (POLYLINE 3D / LINE). È conoscenza del formato, non letta oggi in una fonte.
- [dedotto] dxf-parser basta per i casi visti nelle fonti (POINT, LINE, CIRCLE, TEXT, blocchi), ma va provato su 3DFACE e POLYLINE 3D prima di affidargli le superfici e i fori inclinati.

### Gaps
- Nessuna documentazione pubblica dei livelli DXF di SHOTPlus, O‑Pitblast, BlastLogic, DataBlast o Strayos.
- Non verificato se dxf-parser legga 3DFACE, POLYLINE 3D e il DXF binario; data dell'ultimo commit non disponibile.
- Nessun DXF reale di un piano di volata scaricato e aperto.
