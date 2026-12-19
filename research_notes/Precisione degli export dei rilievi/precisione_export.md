# Precisione numerica e coordinate negli export di fotogrammetria/rilievo (ricerca sul mondo)

Ricerca del 19/12/2026. Solo il mondo: nessun file del repository è stato aperto o giudicato.
Strumenti: WebSearch + WebFetch (funzionanti). I PDF ufficiali (manuale e API di Metashape 2.1, guida
ContextCapture Update 19, manuale DJI Terra v4.0 EN) sono stati scaricati con WebFetch e letti con `pdftotext`.
Marche: **[letto]** = pagina o sorgente aperto, c'è scritto · **[seconda mano]** = solo risultati di ricerca o forum
di utenti · **[dedotto]** = mia deduzione da fonti lette.

## Tabella riassuntiva

| Programma | Formato | Cifre / tipo numerico | Assoluto o spostato | Fonte | Marca |
|---|---|---|---|---|---|
| ODM | LAZ `odm_georeferenced_model.laz` | interi LAS con scala `min(spacing,0.001)` → passo ≤ 1 mm | assoluto UTM (offset LAS di intestazione = offset UTM, offset_z=0) | [S1] | [letto] |
| ODM | CSV `odm_georeferenced_model.csv` (X,Y,Z) | PDAL `writers.text` senza `precision` → default **3 decimali** | assoluto (ricavato dal LAZ) | [S2][S3] | [letto] codice+doc; cifre [dedotto] |
| ODM | `coords.txt` | riga 1 `WGS84 UTM 32N`, riga 2 offset **interi** `dx dy` | è il file dello spostamento | [S4][S5] | [letto] |
| ODM | OBJ `odm_textured_model_geo.obj` | testo, cifre non trovate | **UTM meno offset** (offset in `coords.txt`) | [S1][S6] | codice [letto]; semantica [seconda mano] |
| ODM | GLB (`--gltf`) | posizioni **float32**; Draco `-qp 16` (16 bit) | locali + `CESIUM_RTC.center=[est_off, nord_off, 0]`; nessuna traslazione nel nodo | [S7][S8] | [letto] |
| ODM | 3D Tiles (nuvola) | — | Entwine in **EPSG:4978 (ECEF)** | [S9] | [letto] |
| ODM | 3D Tiles (mesh) | — | Obj2Tiles con `--lat --lon --alt` da `reference_lla.json` | [S9] | [letto] |
| Pix4Dmapper | LAS/LAZ/PLY/XYZ (nuvola) | XYZ = ASCII, separatore a scelta; cifre non trovate | uscite «sempre in un sistema proiettato» (staff); PLY/XYZ: vedi note | [P1][P2][P3] | [letto] / misto |
| Pix4Dmapper | mesh OBJ/FBX/PLY/DXF/PDF | non trovato | **locale**; spostamento in `..._offset.xyz` (`1_initial\params`); solo .osgb e .slpk georeferenziati | [P4] | [letto] |
| PIX4Dmatic | .las 1.4/1.2, .laz, .xyz | non trovato | non trovato in doc ufficiale | [P5] | [letto] (formati) |
| PIX4Dmatic | mesh .obj (+offset.xyz), .ply, .fbx, .slpk, Cesium (.glb+.json) | non trovato | mesh **locale**, offset in `exports`; solo .slpk georeferenziato | [P4][P5][P6] | [letto] |
| Metashape | nuvola OBJ, PLY, XYZ (.txt), LAS, LAZ, E57, PTS, PCD, CL3, DXF, Cesium, potree… | API: **nessun parametro di cifre** per la nuvola (rimosso in 1.6.0); `binary=True` | `crs` + `shift` opzionale (sottratto) | [M1][M2] | [letto] |
| Metashape | mesh OBJ, PLY, FBX, GLB, OSGB, DAE… | `precision=6` cifre dopo la virgola (formati testo) | `shift` sottratto; o «Local coordinates» | [M1][M2][M3] | [letto] |
| DJI Terra | nuvola las/ply/pcd (no LOD), pnts/s3mb (LOD) | non trovato | «Custom Model Origin» per OSGB/OBJ/PLY (modello) | [D1] | [letto] |
| DJI Terra | mesh ply/obj/i3s, b3dm/osgb/s3mb | non trovato | origine del modello impostabile; `metadata.xml` accanto all'OBJ | [D1][D2] | [letto] / [seconda mano] |
| RealityCapture/RealityScan | XYZ, LAS, OBJ… | XYZ in notazione scientifica di default; opzione «decimal trimmed» | Grid plane / Project output / **Shifted project output** | [R1][R2] | [seconda mano] (forum) |
| ContextCapture / iTwin Capture Modeler | nuvola LAS(/LAZ), POD, PLY, OPC | non trovato | origine di uscita impostabile; per la mesh **origine automatica vicina al modello** | [B1] | [letto] |
| ContextCapture Editor | XYZ (ASCII), LAS, POD | XYZ: **1–8 decimali, default 4** | non trovato | [B2] | [letto] |
| Leica Cyclone 3DR | ASCII .asc/.csv/.txt/.xyz, .pts, .ptx, LAS/LAZ 1.4, E57 | ASCII: **0–6 decimali** a scelta | WCS/UCS (offset UCS solo per IFC) | [L1] | [letto] |
| Leica Cyclone REGISTER 360 | E57, RCP, PTS, PTX, LAS 1.2 | non trovato | PTX: «non trasformato», sistema di default | [L2] | [letto] |
| Trimble Business Center | e57, las, laz, pod, pts, ptx, rcp, tdx | non trovato | griglia proiettata o «ground» (scala 1, da origine 0,0); LAS/LAZ anche ECEF | [T1] | [letto] |

## Note per programma

### OpenDroneMap (sorgente pubblico, ramo `master`, letto il 19/12/2026)
- **LAZ** (`stages/odm_georeferencing.py`): `pdal translate` con `filters.transformation` che **aggiunge** l'offset
  UTM (`matrix="1 0 0 {utmoffset[0]} 0 1 0 {utmoffset[1]} ..."`), poi `writers.las.offset_x/offset_y` = offset UTM,
  `offset_z=0`, `scale_x/y/z = las_scale`, `a_srs` = proj4. `las_scale = 0.001` di default, oppure
  `min(powerr(spacing), 0.001)` con `powerr(r) = 10**round(log10(r)) / 10` letto da
  `odm_filterpoints/point_cloud_stats.json`. Cioè: coordinate **assolute** UTM, quantizzate a **1 mm o meno**. [letto] [S1]
- **CSV/LAS** (`opendm/point_cloud.py`, `post_point_cloud_steps`): entrambi da `pdal translate` sul LAZ; il CSV con
  `writers.text.format=csv`, `order="X,Y,Z"`, `keep_unspecified=false` — **nessun `precision`**. [letto] [S2]
  La doc PDAL dice `precision` default **3**. [letto] [S3] → il CSV ha **3 decimali** e coordinate assolute. [dedotto]
- **PLY**: `writers.ply` con `storage_mode="little endian"` (binario), `sized_types=false`; nessun `precision`. [letto] [S2]
  Il tipo di X/Y/Z segue il tipo memorizzato (la doc PDAL non dice float o double). [letto] [S3b]
  Nota: la pagina «Outputs» elenca un `.ply` dentro `odm_georeferencing/` [letto] [S6], ma nel codice attuale di
  `post_point_cloud_steps` non viene scritto nessun PLY georeferenziato [letto] [S2]: la doc è forse più vecchia. [dedotto]
- **`coords.txt`** (`opendm/types.py`, `opendm/location.py`): riga 1 `WGS84 UTM <zona><N|S>`, riga 2 offset.
  Con GCP: offset = media di est/nord dei GCP, `int(np.round(...))`; con GPS delle foto: media, `int(math.floor(...))`;
  righe successive per foto con `%s` (nessun numero fisso di decimali). Viene letto da `ODM_GeoRef.FromCoordsFile`. [letto] [S4][S5]
- **OBJ**: `odm_textured_model_geo.obj` viene trasformato con `transform_obj(..., [utm_east_offset, utm_north_offset], ...)`. [letto] [S1]
  Un maintainer sul forum: coordinate «in UTM meno l'offset UTM». [seconda mano] [S7b]
- **GLB** (`opendm/gltf.py`, `stages/mvstex.py`): `obj2glb(..., rtc=reconstruction.get_proj_offset())`; vertici in
  `np.float32`, accessor `FLOAT`; nodo `pygltflib.Node(mesh=0)` **senza traslazione**; l'offset va in
  `extensions.CESIUM_RTC.center = [est, nord, 0.0]`; poi Draco con `-qt 16 -qp 16`. [letto] [S7][S8]
  `CESIUM_RTC` è un'estensione per **glTF 1.0** e il centro è «in un sistema specifico dell'applicazione». [letto] [S10]
  Quindi un lettore glTF 2.0 generico ignora l'estensione e vede coordinate locali. [dedotto]
- **3D Tiles**: nuvola via Entwine in `EPSG:4978`; mesh via `Obj2Tiles --lat --lon --alt` da `reference_lla.json`. [letto] [S9]

### Pix4Dmapper / PIX4Dmatic
- Formati nuvola Mapper: LAS, LAZ, PLY, XYZ («ASCII text file»), delimitatore Space/Tab/Comma/Semicolon. [letto] [P1]
- Mesh: «solo i formati .osgb e .slpk sono georeferenziati» (Mapper); in Matic «solo .slpk». Il file offset
  «non memorizza riferimenti a sistema di coordinate e datum»; in Mapper sta in `project_name\1_initial\params`,
  in Matic in `project_name\exports`. [letto] [P4]
- Staff Pix4D: «gli output di Pix4Dmapper hanno sempre un sistema proiettato»; l'offset riguarda la mesh. [letto] [P3]
- Un utente ex-Pix4D: l'offset «può essere usato per la mesh (.obj) e la nuvola densificata (.ply e .xyz)» — cioè
  anche PLY/XYZ della nuvola sarebbero centrati. [letto, ma forum non ufficiale] [P2]. Contraddizione non risolta
  con la frase dello staff sopra: **la nuvola PLY/XYZ di Mapper non so dire se sia assoluta.**
- Matic: formati nuvola .laz, .las 1.4, .las 1.2 (ArcGIS Pro), .xyz; mesh .obj (+.mtl, .jpg, **offset.xyz**), .slpk,
  .ply, Cesium 3D (.glb e .json), .fbx. [letto] [P5]. Staff: la mesh di Matic «non è georeferenziata… sistema locale
  centrato sul progetto», file `project_name-mesh_offset.xyz` accanto all'OBJ. [letto] [P6]
- Cifre nel .xyz e tipo dei PLY: **non trovati** (ricerche: «Pix4Dmatic xyz decimals», «offset.xyz decimals»).
  Uno staff (GCP, non export) dice che sui metri contano 3 decimali. [seconda mano] [P7]

### Agisoft Metashape (manuale Pro 2.1 e Python API 2.1.0, PDF ufficiali)
- `exportModel(..., binary=True, precision=6, ..., crs, shift, ..., save_metadata_xml=False)`:
  «precision (int) – Number of digits after the decimal point (for text formats)»; «shift – Optional shift to be
  applied to vertex coordinates». [letto] [M1]
- `exportPointCloud(..., binary=True, ..., crs, shift, ...)`: **nessun parametro `precision`**; changelog 1.6.0:
  «Removed ExportPoints.precision attribute». [letto] [M1]. Quante cifre scriva oggi il .txt della nuvola: **non trovato**.
- Formati nuvola (manuale): OBJ, PLY, XYZ (*.txt), LAS, LAZ, E57, CL3, PTS, DXF, U3D, PDF, PCD, potree, Cesium 3D
  Tiles, OC3. Mesh: OBJ, 3DS, VRML, DAE, PLY, X3D, STL, ABC, FBX, DXF, OSGB, OSGT, **GLB**, U3D, PDF, KMZ. [letto] [M2]
- Manuale: lo Shift «imposta il valore da sottrarre» a ogni vertice, perché «alcuni editor 3D troncano le coordinate
  a 8 cifre circa»; consiglia di sottrarre la parte intera di una coordinata. [letto] [M2]
- Supporto Agisoft: alternativa «Local coordinates (m)», scala e orientamento conservati. [letto] [M3]
- PLY binario float32 o double, e posizioni GLB: **non trovati** (ricerche: «agisoft ply property double», forum
  CloudCompare: solo la regola generale che un PLY float32 tronca le coordinate grandi [seconda mano] [M4]).

### DJI Terra (manuale v4.0 EN, gennaio 2024)
- Nuvola: «Non-LOD … las, ply, pcd»; «LOD … pnts e s3mb»; default **pnts**. Mesh: «ply, obj, i3s»; LOD «b3dm, osgb,
  s3mb»; default **b3dm**. [letto] [D1]
- «Custom Model Origin: … l'origine del modello in formato OSGB, OBJ o PLY sarà impostata alle coordinate» date —
  cioè la mesh è riferita a un'origine (spostata). [letto] [D1]
- `metadata.xml` accanto all'OBJ con le coordinate di georeferenziazione. [seconda mano] [D2]
- Cifre e tipi numerici: **non trovati** (manuale cercato per «precision», «decimal», «offset»: solo il separatore
  decimale nell'import dei GCP).

### RealityCapture / RealityScan
- Opzioni di sistema in export: «Grid Plane», «Project Output», «Shifted-project output»; un membro del forum:
  «le altre opzioni sono solo sistemi locali». [letto sul forum, non doc] [R1]
- XYZ in notazione scientifica (es. `3.8682e+04`), risolto scegliendo «decimal trimmed». [letto sul forum] [R1]
- Doc ufficiale: l'help sui formati personalizzati ammette parametri `float` e `supportsGeoref`, senza cifre. [letto] [R2]
- La pagina ufficiale della knowledge base sui sistemi esportati non si legge (pagina dinamica). Cifre e tipo:
  **non trovati** nella documentazione ufficiale.

### Bentley ContextCapture / iTwin Capture Modeler (User Guide Update 19)
- Nuvola: LAS (con compressione LAZ), POD, PLY, OPC. Mesh: 3MX, 3SM, OBJ, DGN, DAE, FBX, STL, I3S, Cesium 3D Tiles,
  KML, OSGB, S3M, LodTree. [letto] [B1]
- «Advanced options: definire l'origine delle coordinate di uscita»; «per una mesh l'origine automatica è vicina al
  modello per evitare coordinate molto grandi». Di default la ricostruzione usa un ENU locale. [letto] [B1]
- `metadata.xml` con `SRS` e `SRSOrigin` accanto all'OBJ: **solo forum** [seconda mano] [B3]; nella guida non compare.
- ContextCapture **Editor** (altro prodotto, su MicroStation): XYZ «da 1 a 8 decimali», default **4**. [letto] [B2]

### Leica Cyclone e Trimble Business Center (confronto)
- Cyclone 3DR: formati ASCII «possono scegliere il numero di decimali (fra 0 e 6)»; LAS/LAZ 1.4, E57, PTS, PTX. [letto] [L1]
- Cyclone REGISTER 360: E57, RCP, PTS, PTX, LAS 1.2; cifre non dette. [letto] [L2]
- TBC: e57, las, laz, pod, pts (ASCII), ptx, rcp, tdx; scala griglia o «ground» (scala 1 dall'origine 0,0); con
  griglia scrive un .txt col sistema e il fattore di scala; LAS/LAZ anche ECEF. Cifre: **non trovate**. [letto] [T1]

## Regola generale (dal LAS)
Il LAS memorizza interi a 32 bit con scala e offset in intestazione: la «precisione» è la scala (ODM: ≤ 0,001 m).
[letto nel codice ODM S1; regola generale da forum LAStools [seconda mano] [G1]]

## Fonti
- [S1] https://raw.githubusercontent.com/OpenDroneMap/ODM/master/stages/odm_georeferencing.py
- [S2] https://raw.githubusercontent.com/OpenDroneMap/ODM/master/opendm/point_cloud.py
- [S3] https://pdal.io/en/stable/stages/writers.text.html · [S3b] https://pdal.io/en/stable/stages/writers.ply.html
- [S4] https://raw.githubusercontent.com/OpenDroneMap/ODM/master/opendm/types.py
- [S5] https://raw.githubusercontent.com/OpenDroneMap/ODM/master/opendm/location.py
- [S6] https://docs.opendronemap.org/outputs/
- [S7] https://raw.githubusercontent.com/OpenDroneMap/ODM/master/opendm/gltf.py
- [S7b] https://community.opendronemap.org/t/understanding-about-georeferenced-obj-models-generated-using-odm/9542
- [S8] https://raw.githubusercontent.com/OpenDroneMap/ODM/master/stages/mvstex.py
- [S9] https://raw.githubusercontent.com/OpenDroneMap/ODM/master/opendm/ogctiles.py
- [S10] https://github.com/KhronosGroup/glTF/blob/main/extensions/1.0/Vendor/CESIUM_RTC/README.md
- [P1] https://support.pix4d.com/hc/en-us/articles/202557799
- [P2] https://community.pix4d.com/t/what-does-offset-3d-xyz-means/12007
- [P3] https://community.pix4d.com/t/point-cloud-coordinate/7392
- [P4] https://support.pix4d.com/hc/en-us/articles/204606535
- [P5] https://support.pix4d.com/hc/en-us/articles/360044950312
- [P6] https://community.pix4d.com/t/is-the-3d-mesh-georeferenced-in-matic/21633
- [P7] https://community.pix4d.com/t/gcp-coordinate-precision/8275 (solo risultato di ricerca)
- [M1] https://www.agisoft.com/pdf/metashape_python_api_2_1_0.pdf
- [M2] https://www.agisoft.com/pdf/metashape-pro_2_1_en.pdf
- [M3] https://agisoft.freshdesk.com/support/solutions/articles/31000162477
- [M4] https://www.cloudcompare.org/forum/viewtopic.php?p=1447 (solo risultato di ricerca)
- [D1] https://xcopter.com/download/DJI_Terra_User_Manual_v4.0__EN.pdf (copia del manuale DJI, ospitata da terzi)
- [D2] https://help.nira.app/hc/en-us/articles/11321966621211 (solo risultato di ricerca)
- [R1] https://forums.unrealengine.com/t/Exporting-X-Y-Z-Geo-referenced
- [R2] https://rshelp.capturingreality.com/en-US/tools/defineexportformat.htm
- [B1] https://docs.bentley.com/LiveContent/web/ContextCapture_User_Guide_EN_PDF-v19/en/ContextCapture%20User%20Guide%20EN.pdf
- [B2] https://docs.bentley.com/LiveContent/web/ContextCapture%20Editor-v10/en/GUID-4B7864B8-AA80-4776-9A4C-96F7849D870A.html
- [B3] https://communities.bentley.com/products/3d_imaging_and_point_cloud_software/i/consume__inspection_and_operation/utilize-metadata-xml-for-georeferenced-obj (solo risultato di ricerca)
- [L1] https://cyclone3dr.leica-geosystems.com/help/2023.1/ExportC.html
- [L2] https://rcdocs.leica-geosystems.com/cyclone-register-360/latest/third-party-file-export
- [T1] https://help.fieldsystems.trimble.com/tbc/11769.htm
- [G1] https://groups.google.com/g/lastools/c/fuKbmMbLHSo (solo risultato di ricerca)
