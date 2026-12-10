# Tempi di detonazione dei fori nel DXF di piano di tiro: ricerca sul mondo

Data: 2026-12-10. Solo ricerca esterna (WebSearch e WebFetch). Il nostro codice non è stato aperto.

Legenda marcature: [letto] = testo primario aperto con WebFetch; [seconda mano] = viene solo dai risultati di ricerca o da una pagina riassunta; [dedotto] = ragionamento mio.

Avvertenza generale: la ricerca non ha trovato la specifica pubblica di nessun export DXF di Orica SHOTPlus, JKSimBlast/2DBench, Maptek Vulcan/BlastLogic, DataBlast o Deswik.Blast che descriva nomi di layer o il tempo per foro. Il supporto SHOTPlus (support.blastiq.com) risponde 403 a WebFetch, e la pagina Vulcan "Export Intercepts" è stata letta solo in parte. Dove manca il dato, è scritto «non trovato».

---

## 1. Layer tipici di un DXF di piano fori

- Kirra, export "Standard" (hole format): due layer, `HOLES` e `HOLE_TEXT`. `HOLES` contiene un cerchio al boccaforo di diametro pari al foro, una linea dal boccaforo al fondo, e piccoli cerchi a quota grado e al fondo. `HOLE_TEXT` contiene l'ID del foro come testo al boccaforo. [letto] https://brentbuffham.github.io/kirra-docs/exporting/dxf-export.html
- Kirra, export "Vulcan-tagged": ogni foro è una 3D POLYLINE che passa per boccaforo, grado e fondo, con dati XData Vulcan che includono il nome del foro; i fori stanno su un layer col nome della volata. [letto] stessa fonte
- Kirra, pagina di sintesi dei formati: il DXF Holes è descritto come «compact 2-layer format», con un layer di punti di boccaforo (COLLAR) e uno di polilinee 3D (TRACK) dal boccaforo al fondo. [seconda mano] https://brentbuffham.github.io/kirra-docs/reference/supported-formats.html (risultato di ricerca)
- Kirra, export DXF: ATTRIB e blocchi non sono menzionati; i tempi di innesco (ms) non sono menzionati. [letto] https://brentbuffham.github.io/kirra-docs/exporting/dxf-export.html
- Kirra, import DXF: ogni entità viene nominata `<layer>_<tipo>_0001`; le polilinee Vulcan con nome diventano `VN_<nome>` con un'etichetta di testo al primo punto. Il testo (TEXT/MTEXT) diventa testo KAD; la pagina non dice che ne legga il contenuto per ID o ritardo. [letto] https://brentbuffham.github.io/kirra-docs/importing/dxf.html
- Vulcan: nel 2026 la documentazione Drill and Blast parla di «Export Intercepts» verso un layer punti Vulcan o verso CSV, non di un export DXF con layer dedicati. [letto in parte] https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Analysis_and_Reporting/DrillandBlast_ExportIntercepts.htm (la pagina è di 356.916 caratteri, letti i primi 100.000, e il menu non ha elencato i campi)
- Trimble DPS900: l'utente sceglie il layer su cui mettere i fori al momento di creare il piano; il nome non è fisso. [seconda mano] https://help.fieldsystems.trimble.com/tbc/12429.htm
- EPLAN (macchina di foratura, non software di volate): i fori sono cerchi con centro, layer configurabile, etichetta di testo opzionale con prefisso. [seconda mano] https://eplan.help/en-us/Infoportal/Content/Plattform/2.9/Content/htm/ncgui_r_dxfbohrungen.htm
- Layer come «fronte», «cresta», «piede», «numeri fori», «tie-up»: non trovato come convenzione in nessuna delle fonti aperte. Ricerca fatta su «blast holes», «hole numbers», «delay», «drill plan DXF layers».
- Termine di ricerca «SHOTPlus DXF layer Blast Holes»: l'unica traccia è un import Surpac STR che mette tutti i fori sul layer «Blast Holes» di SHOTPlus. Questo è un import, non un export DXF. [seconda mano] https://brentbuffham.github.io/kirra-docs/reference/supported-formats.html (risultato di ricerca che cita la pagina di supporto BlastIQ, non aperta)

## 2. Tempo di detonazione per foro nel DXF: come è scritto

- Nessuna fonte aperta mostra un DXF di vendor con il tempo per foro come TEXT, ATTRIB, colore o XData. Non trovato.
- Kirra DXF (Standard e Vulcan-tagged): il ritardo non è menzionato in nessuno dei due formati. [letto] https://brentbuffham.github.io/kirra-docs/exporting/dxf-export.html
- Kirra DXF: il colore del foro non è descritto come veicolo del tempo. Le sole regole di colore citate sono quelle di conversione dei colori KAD. [letto] stessa fonte
- DataBlast, export timing: il manuale elenca i fori con il loro ritardo, le coordinate di boccaforo e fondo, e la profondità per il non elettrico; per l'elettronico, l'ordine è il percorso di cablaggio. Il ritardo è scritto in un CSV, non nel DXF. [letto in parte, versione 2.13] https://docs.dataminesoftware.com/DataBlast/Pro/2.13/H-Initiation-Module/Export-Timing-to-a-CSV-File.htm
- DataBlast: il manuale non dà i nomi di colonna né l'unità del CSV dei tempi. [letto] stessa fonte
- Vulcan: la funzione «Create Timing Model» costruisce una triangolazione in cui i valori Z sono il tempo di innesco in millisecondi. È un modello di superficie, non un attributo DXF per foro. [seconda mano] risultato di ricerca su help.maptek.com, Vulcan 2026 (non aperto per intero)
- Vulcan: «Edit Holes» modifica gli attributi dei fori esistenti, senza dire quali. [seconda mano] stessa fonte
- Con «ms» o solo numero: non trovato per nessun DXF. Nei formati CSV aperti il ritardo è sempre espresso in millisecondi («Delay (ms)» in Kirra; «Timing Delay (ms)» nel Custom CSV di Kirra).

## 3. Altri formati di scambio con il tempo per foro come campo

**Kirra, CSV preset (testo sopra la tabella delle colonne):**
- Preset 12 aggiunge `fromHoleID`, `delay` e `color` alle colonne base (`holeID`, `startX/Y/Z`, `endX/Y/Z`, `holeDiameter`, `holeType`, `entityName`, `entityType`). Il ritardo è in millisecondi, relativo a `fromHoleID`; un foro senza ritardo è scritto come `NA`. Le coordinate sono sempre in metri. [letto] https://brentbuffham.github.io/kirra-docs/exporting/csv-export.html
- Il Custom CSV di Kirra usa come etichette di default: «From Hole ID», «Timing Delay (ms)», «Initiation Time» (senza unità dichiarata), «Tie Color»; ciascuna è sovrascrivibile con il campo «Custom header». [letto] stessa fonte
- Kirra, timing: la durata di collegamento (travel time) viene sommata al tempo di innesco quando la connessione usa un prodotto con VOD (Delivery VOD); un ritardo digitato a mano non ha travel time. Non si dice se il travel time sia un campo esportato separato. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html
- Kirra, Charging CSV e timing: la pagina non elenca le intestazioni di `charging-timing` («Computed deck fire times», senza nomi di colonna). [letto] https://brentbuffham.github.io/kirra-docs/exporting/other-formats.html (parziale)

**IREDES (standard XML, Epiroc):**
- Elemento `Detonator`, namespace `http://www.iredes.org/xml/Charger`, file `IRChargers.xsd`. Il suo figlio `Delay` è di tipo `xsd:duration`, documentato come «Detonation delay in msec». Il nome del campo è `Delay`, l'unità è msec nella documentazione. [letto] https://iredes.org/irdocs/detonator.html
- Altri figli di `Detonator`: tipo (Electric / Non-Electric / Electronic), `Manufacturer`, `PartNo`, `ProductText`, `SerialNo`, `LocationInHole` (metri dall'inizio del foro). [letto] stessa fonte
- `HoleTimingData` (IREDES) descrive i tempi di perforazione (`TimePos`, `TimeCollaring`, `TimePerc`, `TimeDrill`, `TimeCoupling`, ecc.), non il tempo di innesco. [letto] https://iredes.org/irdocs/holetimingdata.html
- Il campo del tempo di innesco per foro in IREDES: non trovato. Il `Delay` sta dentro `Detonator`, quindi è un attributo dell'esplosivo/detonatore, non del foro.
- Kirra indica che l'export Epiroc XML mappa sui campi di timing IREDES, senza nominarli. [seconda mano] https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html

**Orica i-kon (.ikn) e CBLAST:**
- Kirra dichiara un export `.ikn` (ZIP con `TimingPlan.xml`) «preliminare, non verificato» contro il logger Orica o SHOTPlus. [seconda mano] risultato di ricerca su kirra-docs, pagina non letta per intero
- CBLAST CSV: quattro record per foro (`HOLE`, `PRODUCT`, `DETONATOR`, `STRATA`); il ritardo sarebbe nel record `DETONATOR`, ma il campo non è nominato. [letto in parte] https://brentbuffham.github.io/kirra-docs/exporting/other-formats.html

**ShotPlan 3 (.xel):** il ritardo è sulle connessioni fra fori (tie), non per foro; i valori scelti da una lista fissa di connettori di superficie sono in ms: 9, 17, 25, 42, 65, 100, 125, 150, 175, 200. [letto] stessa fonte (other-formats)

**DetNet (ParVS3, ViewShot Text) e Davey Bickford BPD:** formati elettronici citati come export da Kirra, ma la pagina non dice quale campo porta il ritardo per foro. Non trovato.

**Vulcan ARCH_D:** campi elencati: ID foro, boccaforo, grado, fondo, sub-drill, dip, bearing, burden, spacing. Nessun ritardo. [letto] https://brentbuffham.github.io/kirra-docs/exporting/other-formats.html

**Campi nominati in IREDES «Delay» e nei CSV «delay / Delay (ms) / Timing Delay (ms)» / «Initiation Time»:** sono i soli nomi trovati, in tre famiglie diverse, con unità dichiarata solo per il ritardo.

---

## Che cosa ne segue per chi scrive un DXF di piano fori

- [dedotto] Il tempo per foro non è uno standard dei DXF di vendor: nelle fonti aperte non compare in nessun DXF. Chi lo mette nel DXF inventa una convenzione che nessun software legge. Il veicolo credibile è un CSV o un XML con campi nominati (`Delay` in msec di IREDES, `Delay (ms)` di Kirra), e il DXF si limita a geometria e ID.
- [dedotto] Se serve un DXF con i tempi leggibili a occhio, la scelta più sicura è un TEXT accanto al foro con «N ms» scritto per esteso (l'unità evita l'ambiguità fra ms e s), in un layer dedicato, e un CSV gemello con colonne `holeID`, `delay` (ms), `fromHoleID`: il DXF per il disegno, il CSV per la macchina.
- [dedotto] Il ritardo va scritto come millisecondi relativi al foro precedente (`fromHoleID`), non come tempo assoluto, perché è così che lo scrivono Kirra e DataBlast; il tempo assoluto di innesco (firing time) include il travel time e va dichiarato a parte.
- [dedotto] Un foro senza ritardo va scritto esplicitamente (`NA` nel CSV di Kirra), mai con 0: lo zero dice «innesco immediato», che è un dato diverso dall'assenza.
- [dedotto] Prima di fidarsi di qualunque export, va rifatto il giro: esportare, reimportare nel software di destinazione e confrontare ritardi e ID. Kirra stessa avverte che i suoi formati di scambio non sono ancora verificati su dati di campo. [seconda mano] stessa fonte di sopra

---

## Fonti consultate (elenco)

- https://brentbuffham.github.io/kirra-docs/exporting/dxf-export.html [letto]
- https://brentbuffham.github.io/kirra-docs/exporting/csv-export.html [letto]
- https://brentbuffham.github.io/kirra-docs/exporting/other-formats.html [letto in parte]
- https://brentbuffham.github.io/kirra-docs/reference/supported-formats.html [letto]
- https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html [letto]
- https://brentbuffham.github.io/kirra-docs/importing/dxf.html [letto]
- https://iredes.org/irdocs/detonator.html [letto]
- https://iredes.org/irdocs/holetimingdata.html [letto]
- https://docs.dataminesoftware.com/DataBlast/Pro/2.13/H-Initiation-Module/Export-Timing-to-a-CSV-File.htm [letto]
- https://docs.dataminesoftware.com/DataBlast/Pro/2.13/K-System-Administration/Site-Maintenance/Drill-Machine-Export-Settings.htm [letto]: non ci sono export DXF né campi di ritardo
- https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Analysis_and_Reporting/DrillandBlast_ExportIntercepts.htm [letto in parte]
- https://support.blastiq.com/hc/en-us/articles/360026681454-How-to-import-blast-holes-into-SHOTPlus-Underground [403, non letto]

## Non trovato (termini cercati)

- «SHOTPlus DXF export delay», «JKSimBlast DXF firing time», «2DBench DXF»: nessun export DXF con tempi nei risultati.
- «IREDES DRPPlan», «IREDES ChargingPlan»: nessun risultato. Il termine IREDES trovato è solo lo schema `IRChargers.xsd` e `holetimingdata`.
- «Orica i-kon», «DetNet ParVS3» con campo ritardo: la pagina non dà il nome del campo.
- «drill plan DXF layers blast holes hole numbers delay»: nessuno standard di nomi di layer, solo convenzioni di singolo software.
