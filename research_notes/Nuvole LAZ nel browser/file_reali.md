# Come sono fatti davvero i file LAS/LAZ che escono dai software di rilievo (drone fotogrammetrico e laser)

Note di ricerca — solo la metà «sul mondo», nessun riferimento al nostro codice.
Data: 01/12/2026. Marcatura: **[letto]** = pagina/PDF aperto e letto davvero;
**[seconda mano]** = solo riassunto di un risultato di ricerca, pagina non aperta;
**[dedotto]** = ragionamento mio, non una fonte.

Limite dichiarato della tornata: ~20 chiamate. Su molti produttori (Leica Cyclone/BLK,
Faro Scene, Trimble Business Center, RIEGL, Emesent, DroneDeploy, Metashape) **non ho
trovato né letto** una pagina del produttore che dica versione LAS e formato punto di
default: lo dico produttore per produttore nei «Gaps», invece di riempire il buco a memoria.
Tre fetch hanno restituito 404/403 (spec ASPRS R15 e R6 sul sito ASPRS, pagina Propeller,
elenco file di test di laspy su sources.debian.org): sono **rifiuti dei siti**, non del
contenitore — WebFetch ha letto regolarmente altri domini (rapidlasso.de, pdal.io,
github, docs.opendronemap.org, support.pix4d.com).

---

## 1. Che versione LAS e che formato punto scrive ogni produttore per default? L'uscita è LAZ per default?

### Takeaway
Solo per **OpenDroneMap** la catena è ricostruibile dal sorgente: il file
`odm_georeferenced_model.laz` è scritto da `pdal translate` con scala **0,001** e offset
uguale all'**offset UTM** del rilievo, mentre versione e formato punto sono **quelli di
default di PDAL** — che sono cambiati: **LAS 1.4 formato 7** da PDAL 2.8, **LAS 1.2** prima.
Per gli altri produttori esistono solo indizi: Pix4Dmatic offre esplicitamente sia LAS 1.4
sia LAS 1.2 («per ArcGIS Pro»), Propeller esporta LAZ con un'opzione LAS 1.2 «per
compatibilità», DJI Terra ha aggiunto l'export LAS/LAZ 1.4 di recente. Quindi un lettore
deve aspettarsi **entrambe le famiglie** (1.2 con formati 2/3 e 1.4 con formati 6/7/8).

### Cited Findings
- **ODM — chi scrive il file.** Nello stadio di georeferenziazione il comando è
  `pdal translate -i "{tree.filtered_point_cloud}" -o "{tree.odm_georeferencing_model_laz}"`
  con le opzioni `--writers.las.scale_x={las_scale}`, `--writers.las.offset_x={reconstruction.georef.utm_east_offset}`,
  `--writers.las.a_srs="{reconstruction.georef.proj4()}"` (con il commento degli autori
  «HOBU this should maybe be WKT»), e il filtro `--filters.ferry.dimensions="views => UserData"`.
  `las_scale` vale per default **0.001** e può essere sostituito da `min(spacing, 0.001)`
  se è leggibile `point_cloud_stats.json`. **Non** vengono impostati `minor_version`,
  `dataformat_id`, `compression`, `extra_dims` [letto] — [ODM stages/odm_georeferencing.py](https://raw.githubusercontent.com/OpenDroneMap/ODM/master/stages/odm_georeferencing.py)
- **ODM — la LAS non compressa si ottiene dopo**, con un secondo `pdal translate` dal `.laz`
  al `.las` senza opzioni di writer; anche CSV, EPT e COPC sono derivati dallo stesso
  `odm_georeferencing_model_laz` [letto] — [ODM opendm/point_cloud.py](https://raw.githubusercontent.com/OpenDroneMap/ODM/master/opendm/point_cloud.py)
- **ODM — documentazione utente**: `odm_georeferencing/odm_georeferenced_model.laz` è
  descritto solo come «LAZ format point cloud»; esistono anche le versioni `.ply` e `.csv`
  («XYZ format») e un `odm_georeferencing_utm_log.txt`; la pagina **non** nomina versione
  LAS né formato punto [letto] — [ODM Outputs](https://docs.opendronemap.org/outputs/)
- **PDAL writers.las — default attuali**: `minor_version` «Default: 4 (was 2 for PDAL 1.0 - 2.7)»;
  `dataformat_id` default **7** (tempo + colore, solo LAS 1.4); `compression` default
  **false** (quindi LAS, non LAZ, salvo estensione/opzione); `scale_x/y/z` default **0.01**,
  con `auto` che sceglie una scala per far stare i valori in [0, 2147483647]; `offset_x/y/z`
  default **0**, con `auto` = minimo della dimensione; `software_id` = versione di PDAL;
  `extra_dims=all` aggiunge le dimensioni che non stanno nel record predefinito; i valori
  `laszip`/`lazperf` per `compression` sono accettati per compatibilità e trattati come
  «true»; PDAL «will always set bit four when creating LAS version 1.4 output» (bit WKT
  della global encoding) [letto] — [PDAL writers.las](https://pdal.io/en/latest/stages/writers.las.html)
- **Pix4Dmatic** elenca quattro formati di nuvola: LAZ («A compressed version of the LAS
  format…»), **LAS 1.4** («advanced version… with additional point record types»),
  **LAS 1.2 «for ArcGIS Pro»**, XYZ. La pagina **non** dice formato punto, RGB,
  classificazione né sistema di riferimento della nuvola [letto] — [PIX4Dmatic Outputs](https://support.pix4d.com/hc/en-us/articles/360044950312)
- **Pix4D** — un articolo di supporto dice che i file .LAS e .LAZ «have always color
  information»; in un thread della community si legge che l'**import** di LAS 1.4 «non è
  ancora supportato» in un prodotto Pix4D e che l'input documentato era «version 1.2 and
  lower» [seconda mano] — [Pix4D outputs with other software](https://support.pix4d.com/hc/en-us/articles/202558499-Pix4D-outputs-with-other-software-by-output); [Pix4D community, Import Error on Point Cloud](https://community.pix4d.com/t/import-error-on-point-cloud/14690)
- **DJI Terra** — il LAS di risultato contiene coordinate, **RGB**, riflettività, tempo,
  numero di eco; un aggiornamento (pagina datata luglio 2026) annuncia l'export in
  **LAS 1.4 e LAZ 1.4**, quindi le versioni precedenti probabilmente davano solo versioni
  più vecchie; avvertenza DJI: se si sceglie un sistema **geografico** (es. WGS84, EPSG 4326)
  come uscita, il risultato «may not be shown properly» nei software terzi [seconda mano] —
  [DJI Terra FAQ](https://enterprise-insights.dji.com/blog/exploring-dji-terra-a-user-friendly-guide-with-top-faqs-answered); [DJI Terra update luglio 2026](https://enterprise-insights.dji.com/blog/dji-terra-thermal-rolling-shutter-update-july-2026)
- **Propeller** — le nuvole si scaricano come **LAZ** («zipped LAS files»); l'export
  LAS/LAZ si può impostare a **LAS 1.2 per compatibilità**, perché alcuni software terzi
  non supportano ancora LAZ 1.4 [seconda mano: la pagina diretta ha risposto 403] —
  [Propeller, Third-party software](https://help.propelleraero.com/hc/en-us/articles/19383306794903); [Propeller, What data can I download](https://help.propelleraero.com/hc/en-us/articles/19384445798551)
- **DroneDeploy** — esporta nuvole in **LAS, XYZ o RCP**; LAS e XYZ solo su piani
  Individual/Business/Enterprise, RCP solo Enterprise; le nuvole «are not classified»; la
  risoluzione dell'export dipende dai parametri di elaborazione. Il limite di 5 GB trovato
  riguarda il **caricamento** di LAS, non l'export [seconda mano] — [DroneDeploy 3D Point Clouds](https://help.dronedeploy.com/hc/en-us/articles/1500004860641-3D-Point-Clouds); [DroneDeploy Data Export Formats](https://help.dronedeploy.com/hc/en-us/articles/1500004964622)
- **Agisoft Metashape** — esporta la nuvola densa in LAS e LAZ fra gli altri formati; un
  changelog cita l'aggiunta dell'export **LAZ** (e Topcon CL3). Nessuna fonte trovata dice
  versione/formato punto [seconda mano] — [tutorial BCcampus](https://pressbooks.bccampus.ca/ericsaczuk/chapter/chapter-3-1-export-dense-cloud/); [changelog Metashape su Scribd](https://www.scribd.com/document/470842099/metashape-changelog)
- **Emesent Aura (Hovermap)** — esporta in «.LAZ, LAS, PLY & E57» e ha filtri predefiniti
  su intensità e tempo; nessuna fonte su formato punto né su un campo «ring» [seconda mano]
  — [Emesent Aura brochure](https://emesent.com/wp-content/uploads/2023/09/MOP2713_EMES_Aura-4p-A4.pdf)
- **Trimble Business Center** — ha una pagina «Export Point Cloud Files (.e57, .las,
  .laz, .pod, .pts, .ptx, .rcp, .tdx)», non aperta [seconda mano, solo titolo] —
  [TBC help](https://help.fieldsystems.trimble.com/tbc/11769.htm)
- **FME** (non è un produttore di rilievo, ma un convertitore molto usato) segnala che la
  compressione LAZ «is currently not supported» per alcuni formati punto quando scrive LAS
  1.4, con la scappatoia «LAS 1.4 (Legacy-Compatible)» [seconda mano] — [FME LAS writer 2018](https://docs.safe.com/fme/2018.0/html/FME_Desktop_Documentation/FME_ReadersWriters/las/LAS_writer.htm)

### Inferences
- [dedotto] Per ODM la versione del file dipende **dalla versione di PDAL** dentro il
  container ODM usato: con PDAL ≥ 2.8 ci si deve aspettare **LAS 1.4, formato 7** (RGB +
  GPS time), con PDAL ≤ 2.7 **LAS 1.2** (e un formato con RGB, plausibilmente il 3 —
  ma il default di `dataformat_id` dei PDAL vecchi non l'ho letto). La compressione LAZ
  viene dall'estensione `.laz` del nome d'uscita, non da un'opzione esplicita.
- [dedotto] Il campo `UserData` (1 byte) dei file ODM contiene il numero di **viste** che
  hanno visto il punto (`views => UserData`): è un dato utile (qualità/affidabilità del punto)
  e non è un «user data» qualunque. Con più di 255 viste andrebbe saturato/troncato — non
  verificato.
- [dedotto] Il fatto che Pix4D, Propeller e FME offrano tutti un'uscita «1.2 per
  compatibilità» dice che nel mondo reale **LAS 1.4 formati 6–10 è ancora quello che rompe
  i lettori**: un importatore che legga solo 1.2/formati 0–3 fallirebbe sui file nuovi di
  ODM/PDAL e DJI Terra; uno che legga solo 1.4 fallirebbe sugli export «compatibili».
- [dedotto] DroneDeploy, stando alla documentazione, esporta LAS e non LAZ: un file da un
  rilievo di cava può quindi arrivare **non compresso** e 5–10 volte più grande.

### Gaps
- **Pix4Dmapper / Pix4Dcloud**: formato punto e profondità del colore dei LAS esportati —
  non trovati.
- **Metashape**: versione LAS (1.2 o 1.4), formato punto, presenza di GPS time e
  classificazione nel file esportato — nessuna fonte del produttore trovata.
- **Leica Cyclone / BLK (Register 360, Cyclone 3DR), Faro Scene, Trimble Business Center,
  RIEGL (RiPROCESS/RiSCAN), Emesent Aura, CloudCompare**: nessuna pagina letta che dica
  versione e formato di default. La pagina wiki di CloudCompare sul LAS ha risposto **404**.
  È il buco più grosso di questa nota.
- **DJI Terra prima della 1.4**: quale versione/formato scriveva — non trovato.
- Default di `dataformat_id` nei PDAL ≤ 2.7 — non letto (solo `minor_version` = 2 è
  scritto esplicitamente nella pagina PDAL).

---

## 2. Varianti LAZ (pointwise, chunked, layered, COPC) e come un lettore le riconosce

### Takeaway
La specifica **LAZ 1.4 R1** (rapidlasso, novembre 2025, pubblicata anche come standard
comunitario OGC) dice esattamente come si riconosce un LAZ: **bit 7 del formato punto
acceso** (valori 128–138 = formati 0–10) **e** una VLR con User ID `laszip encoded` e
Record ID **22204**, il cui campo **Compressor** vale 1 (pointwise, formati 0–5),
2 (pointwise chunked, formati 0–5) o 3 (layered chunked, solo formati 6–10). Le due
famiglie hanno codifiche diverse: un decodificatore che sa solo una delle due non legge
l'altra.

### Cited Findings
Tutto quanto segue è [letto] nel testo integrale della specifica, estratto dal PDF con
`pdftotext` — [LAZ Specification 1.4 R1](https://downloads.rapidlasso.de/doc/LAZ_Specification_1.4_R1.pdf)
(revisione R1 del 15/11/2025, autore Björn Eickenberg, sviluppatore di LASzip Martin Isenburg).
- **Formato punto**: «LAS 1.4 defines types 0 through 10, LAZ adds the value 128 to it
  (i.e. sets bit 7), i.e. the values 128 to 138 mean LAS types 0 through 10». Le
  informazioni nella VLR speciale «has to match the Point Data Record Format».
- **VLR speciale**: «exactly one of the VLR records has to be the LAZ Special VLR… The LAZ
  VLR shall contain the string "laszip encoded" in the field User Id and the value 22204
  in the field Record Id. Both are required». Il campo **Reserved** della VLR deve valere
  **43707 (0xAABB) oppure 0**. La VLR va **rimossa** quando si decomprime in LAS.
- **Struttura del payload della VLR** (in ordine): Compressor u16, Coder u16 (deve essere 0
  = codificatore aritmetico), Version Major u8, Version Minor u8, Version Revision u16,
  Options u32, Chunk Size u32, Number of special EVLRs i64 (= −1, inutilizzato), Offset of
  special EVLRs i64 (= −1), Number of Items u16, poi `Number of Items` record da 6 byte
  (Item Type u16, Item Size u16, Item Version u16).
- **Compressor**: 0 = nessuna compressione (un LAS con la VLR LAZ); 1 = «Pointwise
  compression… only for point types 0 to 5» (un solo chunk, **niente tabella dei chunk**);
  2 = «Pointwise and chunked compression… only for point types 0 to 5»; 3 = «Layered and
  chunked compression… only for point types 6 to 10» (chunk + tabelle dei layer).
- **Options, bit 0 = «LAS 1.4 compatibility mode»**: «Shall be 0 for LAZ 1.4. Set to 1
  if LAS Point Data Record Formats 6 to 10 have been stored as LAS Point Data Record
  Formats 0 to 5 plus extra bytes in legacy LAZ 1.2 or 1.3 files».
- **Chunk Size**: numero di punti per chunk; a ogni chunk il codificatore si azzera, quindi
  ogni chunk si decomprime da solo («random access in granularity of this chunk size»). Se
  vale 0 o 2³²−1 il chunking è **adattivo** (dimensione variabile, scritta nella tabella dei
  chunk), «only supported for… Formats 6 through 10 and deprecated for… 0 through 5».
- **Item types**: 0 Byte (extra bytes per formati 0–5), 6 Point10 (20 byte), 7 GPSTime11
  (8), 8 RGB12 (6), 9 Wavepacket13 (29), 10 Point14 (30), 11 RGB14 (6), 12 RGBNIR14 (8),
  13 Wavepacket14 (29), 14 Byte14 (extra bytes per formati 6–10); 1–5 riservati e non
  supportati.
- **Tabella dei chunk**: all'inizio del blocco compresso (posizione = «Offset to point
  data») c'è un i64 «Chunk table start position»; se vale **−1**, la posizione vera sta
  negli **ultimi 8 byte del file** (caso di scrittura su un flusso non ricercabile). Il
  primo chunk comincia a `offset to point data + 8`; i successivi si trovano sommando i
  «Chunk byte count» della tabella, che sono codificati come differenze.
- **Extra bytes**: se la lunghezza del record dichiarata è maggiore di quella del formato
  (es. 32 byte invece di 28 per il tipo 1), il resto sono «extra bytes»; LAZ li comprime
  come byte singoli indipendenti, ignorando la VLR Extra Bytes.
- **Conteggi legacy**: il «Legacy Number of point records» contiene il totale solo se il
  file mantiene la compatibilità, i punti sono ≤ 2³²−1 **e** il formato è < 6; «It must
  be zero otherwise».
- **Waveform**: i pacchetti d'onda interni non sono supportati da LAZ 1.4 (vanno in un
  `.wdp` esterno).
- **Header LAZ 1.4** = 375 byte, come LAS 1.4.
- Lo standard è stato pubblicato anche da OGC come «LAZ 1.4 Community Standard», con il
  supporto dei formati 6–10 [seconda mano] — [OGC announcement](https://www.ogc.org/announcement/ogc-announces-publication-of-the-laz-1-4-community-standard/); [OGC 24-070r1](https://docs.ogc.org/cs/24-070r1/24-070r1.pdf)
- La registrazione IANA del media type `application/vnd.laszip` ripete user id
  `"laszip encoded\0"` (16 byte) e record id 22204 [seconda mano] — [IANA vnd.laszip](https://www.iana.org/assignments/media-types/application/vnd.laszip)
- USGS vieta per le consegne i LAZ 1.4 compressi in «compatibility mode» [seconda mano] —
  [USGS point cloud delivery LAZ](https://www.usgs.gov/ngp-standards-and-specifications/point-cloud-delivery-laz-format)

### Inferences
- [dedotto] Un lettore robusto deve: (1) leggere il byte del formato e fare `& 0x3F` (o
  `& 0x7F`) per avere il formato vero, (2) cercare la VLR 22204 e da lì decidere fra
  decodifica pointwise (formati 0–5) e layered (6–10), (3) leggere il numero di punti dal
  campo a **64 bit** dell'header 1.4 quando il legacy è zero — e per i formati ≥ 6 il
  legacy è **sempre** zero per specifica, quindi un lettore «1.2» su un file ODM/PDAL nuovo
  leggerebbe **zero punti** senza errore.
- [dedotto] Un file «compatibility mode» (formato 1.4 travestito da 0–5 + extra bytes) è
  il caso trappola: si legge senza errori ma con campi in posti diversi da quelli attesi.
- [dedotto] Per un'app nel browser il chunking conta: con un chunk table si può
  decomprimere in parallelo (worker) e/o leggere solo una parte; con «pointwise» (1) no.

### Gaps
- **COPC** non è descritto nella specifica LAZ (nessuna occorrenza di «copc» nel testo):
  non ho letto la specifica COPC, quindi non riporto qui come si riconosce (VLR, formati
  ammessi, struttura a ottree). Va aperta `copc.io` in una tornata successiva.
- Il **valore di default del Chunk Size** scritto da LASzip (comunemente citato come
  50.000) **non** compare nel testo che ho estratto: non verificato.
- Il paper di Isenburg 2013 («LASzip: lossless compression of LiDAR data») non è stato
  aperto in questa tornata.

---

## 3. Colore: 8 bit nei campi a 16 bit, presenza di RGB per formato

### Takeaway
Nei formati con colore (2, 3, 5 in LAS 1.2/1.3; 7, 8, 10 in LAS 1.4) R, G, B sono interi
**a 16 bit**. Nel mondo reale si incontrano sia file con valori 0–65535 sia file con valori
0–255 messi nei 16 bit: il sintomo documentato è la nuvola **nera o quasi nera** nel
lettore che si aspetta i 16 bit. Non ho trovato una fonte che dica **quali** produttori
fotogrammetrici scrivono 0–255.

### Cited Findings
- Formati con RGB nella LAZ: gli item RGB12 coprono i formati 2, 3 e 5; RGB14 il formato 7;
  RGBNIR14 i formati 8 e 10; ogni item colore è di 6 byte (8 con NIR), cioè tre u16
  [letto] — [LAZ Specification 1.4 R1](https://downloads.rapidlasso.de/doc/LAZ_Specification_1.4_R1.pdf)
- Il formato 7 è il 6 più i tre canali RGB; il formato 8 aggiunge il NIR [seconda mano] —
  [lastools, LASzip for LAS 1.4](https://groups.google.com/g/lastools/c/nUFMkKSz53g)
- laspy: i formati 2 e 3 aggiungono red/green/blue come unsigned 16 bit [seconda mano] —
  [laspy intro](https://laspy.readthedocs.io/en/latest/intro.html)
- Leica (documentazione Reality Cloud Studio / GeoCloud): se chi esporta non moltiplica per
  256, i colori finiscono negli 8 bit bassi e «the points are black or almost black»; il
  nero viene attribuito all'applicazione che esporta e che «non normalizza» 8→16 bit
  [seconda mano] — [Leica Reality Cloud Studio supported formats](https://rcdocs.leica-geosystems.com/reality-cloud-studio/latest/reality-cloud-studio-supported-file-formats)
- LAStools offre `-scale_rgb_down` / `-scale_rgb_up` (per 256) proprio per questo; un
  utente riporta valori 16 bit fra 256 e 65280 (cioè 8 bit × 256) [seconda mano] —
  [lastools, 8 bit RGB values](https://groups.google.com/g/lastools/c/TeYib7yNbwI)
- L'amministratore di CloudCompare: «RGB colors are stored as 8 bit values (it's quite a
  standard in fact)»; i 16 bit esportati da CloudCompare tornano a 8 bit; per tenerli si
  caricano come campi scalari [seconda mano] — [CloudCompare forum](https://cloudcompare.org/forum/viewtopic.php?p=7894)
- Una nuvola con intensità codificata 0–4095 invece di 0–65535 appare «very dark» in Unreal
  [seconda mano] — [Unreal forum](https://forums.unrealengine.com/t/color-model-with-laser-scan-intensity-values/709845)
- Pix4D: LAS e LAZ «have always color information» [seconda mano] — [Pix4D outputs with other software](https://support.pix4d.com/hc/en-us/articles/202558499-Pix4D-outputs-with-other-software-by-output)

### Inferences
- [dedotto] La regola pratica che usano i lettori: scorrere un campione di punti e, se il
  massimo di R, G e B è ≤ 255, trattare i valori come 8 bit; altrimenti dividere per 256
  (o prendere il byte alto). Un file tutto scuro (massimo reale < 256 anche se 16 bit) è
  indistinguibile da un file 8 bit: è un caso ambiguo che va **dichiarato**, non indovinato.
- [dedotto] Le nuvole fotogrammetriche (ODM, Pix4D, Metashape, DJI Terra in modalità
  fotogrammetria) hanno **sempre** colore, perché il colore è il dato da cui nascono; le
  nuvole laser possono non averlo (formati 1/6) o averlo da una camera ausiliaria.

### Gaps
- Quale profondità usano davvero ODM (via PDAL), Pix4D, Metashape e DJI Terra: nessuna
  fonte letta. Per ODM/PDAL dipende da come il colore arriva dal PLY intermedio (8 bit) e
  se PDAL lo riscala — non verificato.
- La frase della specifica ASPRS sulla normalizzazione a 16 bit non è stata letta: i PDF
  ASPRS R15 e R6 hanno risposto 404.

---

## 4. Coordinate: grandezze UTM, scala, offset, EVLR, extra bytes, WKT contro GeoTIFF

### Takeaway
Le coordinate sono **interi a 32 bit** con scala e offset nell'header. ODM scrive scala
**0,001** (o più fine) e offset = offset UTM del progetto; PDAL di suo usa scala 0,01 e
offset 0. In LAS 1.4 il sistema di riferimento è WKT quando il bit 4 della global encoding
è acceso (PDAL lo accende sempre per l'1.4); senza quel bit è GeoTIFF.

### Cited Findings
- ODM: `scale_x = 0.001` (o `min(spacing, 0.001)`), `offset_x = utm_east_offset`,
  `a_srs = proj4()` del progetto [letto] — [ODM odm_georeferencing.py](https://raw.githubusercontent.com/OpenDroneMap/ODM/master/stages/odm_georeferencing.py)
- PDAL: scala default 0,01, offset default 0, opzione `auto` per entrambi; bit 4 sempre
  acceso in uscita 1.4 [letto] — [PDAL writers.las](https://pdal.io/en/latest/stages/writers.las.html)
- Global encoding bit 4 = «WKT»: «If set, the Coordinate Reference System (CRS) is Well
  Known Text (WKT). If not set, the CRS is GeoTIFF. It should not be set if the file writer
  wishes to ensure legacy compatibility (which means the CRS must be GeoTIFF)» [letto] —
  [LAZ Specification 1.4 R1](https://downloads.rapidlasso.de/doc/LAZ_Specification_1.4_R1.pdf)
- Le EVLR possono contenere fino a 2⁶⁴ byte (contro circa 65 KB delle VLR) e stanno in
  coda al file, così si può aggiungere la proiezione senza riscrivere il file [letto] —
  [LAZ Specification 1.4 R1](https://downloads.rapidlasso.de/doc/LAZ_Specification_1.4_R1.pdf)
- DJI Terra: più di 8.500 sistemi di riferimento selezionabili per nome o EPSG; un'uscita
  in sistema geografico (EPSG 4326) può non essere mostrata bene dai software terzi
  [seconda mano] — [DJI Terra FAQ](https://enterprise-insights.dji.com/blog/exploring-dji-terra-a-user-friendly-guide-with-top-faqs-answered)
- Il dataset Autzen di PDAL include varianti «-utm» (`autzen-hole-utm.laz`,
  `autzen-hole-crazy-utm.laz`, `stadium-utm.laz`) e un `srs.wkt` [letto] — [PDAL/data autzen](https://github.com/PDAL/data/tree/main/autzen)

### Inferences
- [dedotto] Grandezze in UTM: Est ~ 10⁵–10⁶ m, Nord ~ 4–5·10⁶ m in Italia (fusi 32/33N).
  Con scala 0,001 e offset 0, Nord = 4.800.000 m diventa 4,8·10⁹ unità, **oltre** il
  massimo di un int32 (≈ 2,147·10⁹): per questo i produttori con scala millimetrica
  **devono** usare un offset; un file con offset 0 e scala 0,001 in UTM non può esistere
  validamente in Italia.
- [dedotto] Per un'app nel browser: coordinate UTM ricostruite come `X·scala + offset`
  sono numeri ~ 5·10⁶ che in **Float32** (WebGL) perdono la precisione sotto il mezzo
  metro (Float32 ha ~7 cifre significative): bisogna sottrarre un'origine locale in
  doppia precisione **prima** di passare a Float32. È il problema classico dei visualizzatori
  di nuvole; non ho letto una fonte che lo dica per i LAS, quindi resta dedotto.
- [dedotto] Un file in **coordinate geografiche** (gradi, come l'uscita EPSG 4326 di DJI
  Terra) ha X/Y in gradi e Z in metri: un calcolo di volumi o distanze fatto senza
  riproiettare è sbagliato senza segnalarlo.
- [dedotto] Il CRS può stare in tre posti: VLR GeoTIFF (LAS 1.2), VLR WKT o EVLR WKT
  (LAS 1.4). ODM passa una stringa proj4 a PDAL, che in 1.4 la scrive come WKT.

### Gaps
- Scala/offset usati da Pix4D, Metashape, DJI Terra, Leica, Faro, Trimble, RIEGL, Emesent:
  non trovati.
- Gli ID esatti delle VLR GeoTIFF (34735/34736/34737) e WKT (2112) non sono stati letti in
  questa tornata (spec ASPRS non raggiungibile).

---

## 5. Dimensioni tipiche (milioni di punti, MB) e rapporto di compressione LAZ/LAS

### Takeaway
Ho **un solo** dato misurato e citabile: Autzen di PDAL, **10.653.336 punti**, con un
README che dichiara «66mb» senza dire di quale file. Nessuna fonte letta dà numeri di punti
o MB per un rilievo di cava. Le dimensioni per punto non compresse si ricavano dalla
specifica; il rapporto di compressione tipico di LASzip **non** l'ho verificato.

### Cited Findings
- Autzen: 10.653.336 punti; «66mb» dichiarati nel README senza indicare il file; 21
  categorie classificate a mano nel 2021 (Hobu) [letto] — [PDAL/data autzen](https://github.com/PDAL/data/tree/main/autzen)
- Dimensioni degli item compressi (= dimensioni dei campi non compressi): Point10 20 byte,
  GPSTime11 8, RGB12 6 → formato 3 = **34 byte**; Point14 30 + RGB14 6 → formato 7 =
  **36 byte** per punto [letto] — [LAZ Specification 1.4 R1](https://downloads.rapidlasso.de/doc/LAZ_Specification_1.4_R1.pdf)
- Una copia ritagliata di Autzen nei dati di test di laspy (`autzen_trim.laz`) è riportata
  a 603.353 byte [seconda mano, la pagina ha poi risposto 404] — [debian python-laspy tests/data](https://sources.debian.org/src/python-laspy/2.6.1-2/tests/data)
- Il dataset ODM «aukerman» si scarica in circa 550 MB (sono **immagini**, non la nuvola)
  [seconda mano] — [awesome.ecosyste.ms, odm_data](https://awesome.ecosyste.ms/projects/github.com%2Fopendronemap%2Fodmdata)

### Inferences
- [dedotto, condizionale] **Se** i 66 MB del README sono `autzen-classified.laz`, il file
  pesa circa **6,2 byte/punto**; a 34 byte/punto non compresso (formato 3) sarebbero
  ~362 MB, cioè un LAZ al **~18%** del LAS. Il condizionale resta condizionale: il README
  non dice a quale file si riferisce.
- [dedotto] Ordini di grandezza per una cava (calcoli, non misure, nessuna fonte): se una
  nuvola fotogrammetrica da drone di un fronte/cantiere di alcuni ettari ha 10–50 milioni
  di punti (ipotesi da verificare), a 36 byte/punto sono
  360 MB–1,8 GB di LAS, e con un LAZ al 10–20% circa 40–350 MB. Questi numeri vanno
  **misurati** su file veri prima di essere scritti da qualunque altra parte.
- [dedotto] Per il browser il vincolo non è il disco ma la memoria: 30 milioni di punti ×
  (3 coordinate Float32 + 3 byte colore) ≈ 450 MB in RAM, oltre a quello che serve per
  decomprimere. Una cava intera va quindi **decimata** o letta a blocchi (chunk, COPC).

### Gaps
- Rapporto di compressione LASzip «tipico» (citato spesso come 7–20% della dimensione
  originale): **non verificato** in questa tornata — il paper Isenburg 2013 non è stato
  aperto.
- Nessun dato misurato su file reali di cava (punti, MB) da ODM, Pix4D, DJI Terra o
  Propeller.

---

## 6. File LAZ pubblici utilizzabili come fixture di prova

### Takeaway
Il candidato migliore trovato è la cartella **Autzen del repository PDAL/data**: contiene
nello stesso posto un LAZ classico, un LAZ classificato, la **versione COPC** dello stesso
dato e varianti in UTM. La licenza va però verificata: il README letto non la dichiara, una
mail della lista PDAL del 2021 dice **CC-BY 4.0**.

### Cited Findings
- `PDAL/data/autzen/` contiene: `autzen.laz`, `autzen-classified.laz`,
  `autzen-classified.copc.laz`, `autzen-hole-utm.laz`, `autzen-hole-crazy-utm.laz`,
  `stadium-utm.laz`, `srs.wkt`, più le sottocartelle `2010/` e `2023/`; dati forniti da
  Watershed Sciences (2010) per i test di libLAS, classificati in 21 categorie da Hobu nel
  2021; il README **non** dichiara licenza, versione LAS né formato punto [letto] —
  [PDAL/data autzen](https://github.com/PDAL/data/tree/main/autzen)
- La mail di annuncio dell'aggiornamento (agosto 2021) indica `autzen/autzen-classified.laz`
  con licenza **CC-BY 4.0** e più di quindici classi [seconda mano] — [PDAL mailing list, Autzen Update](https://lists.osgeo.org/pipermail/pdal/2021-August/002439.html)
- Dataset ODM: «zoo» dichiarato **CC0-1.0**, «pacifica» con licenza «other»; per aukerman
  nessuna licenza trovata. Sono insiemi di **immagini** da elaborare, non nuvole pronte
  [seconda mano] — [odm_data_zoo](https://awesome.ecosyste.ms/projects/github.com%2Fopendronemap%2Fodm_data_zoo); [odm_data_pacifica](https://awesome.ecosyste.ms/projects/github.com%2Fopendronemap%2Fodm_data_pacifica)
- OpenTopography pubblica rapporti LAS per dataset aerei (es. NZ, CA15_CRREL) [seconda
  mano, non aperti] — [OpenTopography CA15_CRREL](https://cloud.sdsc.edu/v1/AUTH_opentopography/www/lasReports/CA15_CRREL.html)

### Inferences
- [dedotto] Autzen è un rilievo **laser aereo** su terreno urbano/pianeggiante, non una
  nuvola fotogrammetrica di cava: serve a provare il **lettore** (header, VLR, LAZ
  pointwise/layered, COPC, UTM), non il **mestiere** (fronti verticali, cumuli di
  smarino, densità e rumore tipici della fotogrammetria). Per il secondo serve un file
  ODM generato da un dataset CC0 (es. «zoo») o un file reale fornito da un cliente.
- [dedotto] Per coprire tutte le varianti con file veri servirebbero almeno: un LAZ 1.2
  formato 3 pointwise/chunked, un LAZ 1.4 formato 7 layered, un COPC, un LAS non compresso,
  un file con colore 0–255 nei 16 bit e uno con scala/offset «strani». Autzen ne copre tre
  o quattro; gli altri si possono **ricavare** con PDAL (`minor_version`, `dataformat_id`,
  `compression`) a partire dallo stesso file, il che ha il vantaggio di confrontare
  letture diverse dello **stesso** dato.

### Gaps
- Dimensione in byte di ciascun file Autzen, versione LAS e formato punto: non letti (la
  pagina GitHub non mostra le dimensioni).
- Licenza dei dataset dei test di LAStools/laspy e dei campioni Pix4D/ODM con nuvola già
  pronta: non trovata.
- Nessun campione pubblico di **cava** (fronte o cumulo) trovato in questa tornata.
