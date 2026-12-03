# La tabella dei fori nei software di progettazione volate: il mondo

Data: 2026-12-03. Solo metà «mondo», nessun confronto con la nostra app.
Marcatura: [letto] = pagina aperta con WebFetch; [seconda mano] = da risultato/snippet di WebSearch; [dedotto] = inferenza mia.
Limite dichiarato: i manuali di Orica (support.blastiq.com) rispondono 403 a WebFetch, quindi tutto SHOTPlus/BlastIQ è di seconda mano. Le pagine Vulcan «Edit Holes» sono state aperte ma il testo di quella sezione non è comparso nel contenuto restituito (357k caratteri di menu): non conta come letto.
Nessuna delle pagine lette elenca le colonne DI DEFAULT né le unità di default della tabella: dove manca, lo scrivo.

## Orica SHOTPlus / BlastIQ
- Esiste una «Hole Table»: ripartizione tabellare di parametri di progetto, misure di perforazione e di caricamento; si apre da icona della barra; applicabile a SHOTPlus 6.9.3+. [seconda mano] https://support.blastiq.com/hc/en-us/articles/360042881694-Hole-Table
- Può mostrare tutti i fori, solo quelli selezionati o quelli visibili nel pattern. [seconda mano] stessa URL.
- Colonne in tre gruppi: dati foro, misure foro, caricamento; la scelta delle colonne visibili avviene da icona impostazioni. [seconda mano] stessa URL (via sintesi di ricerca).
- Export in testo o Excel, solo colonne visibili. [seconda mano] stessa URL.
- Per un foro selezionato si vedono: progetto, progetto aggiornato con misure di campo, dati di caricamento reali. [seconda mano] stessa URL.
- Ordine delle colonne di default, unità, filtri, modifica in blocco, incolla da Excel, annulla, evidenziazione dei fuori norma, totali: NON trovati (pagina inaccessibile).

## Orica BlastIQ
- Stessa knowledge base di SHOTPlus (support.blastiq.com); nessuna pagina distinta sulla tabella fori trovata. Non trovato altro.

## Maptek BlastLogic
- Pannello «Hole Tabular View»: Home > Hole > Hole Tabular View, oppure Ctrl+T, oppure clic destro nella vista. [letto] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/home/hole.htm
- Colonne governate da «preset» = «a specific set and order of columns»; campo «Visible columns» (categorie espandibili, spunta singola o per categoria) e campo «Column order» (trascinamento con tasto centrale); preset personalizzati salvabili/eliminabili. [letto] stessa URL.
- La pagina NON elenca i preset di fabbrica né le colonne di default; unità, ordinamento, copia/incolla, annulla, valori mancanti, totali: «non stated». [letto] stessa URL.
- Selezione: si selezionano i fori nella vista prima di aprire il pannello; selezionare una riga nella tabella evidenzia il foro nella vista, e il legame vale in entrambi i versi secondo la pagina. [letto] stessa URL. Selezione multipla con Ctrl/Shift+clic e bottone «Refine selection» per restringere la selezione ai fori scelti in tabella. [letto] stessa URL.
- Il campo Search filtra solo i NOMI delle colonne, non le righe. [letto] stessa URL.
- Export: «Export to report» (PDF) e «Export to CSV…». [letto] stessa URL.
- Le «snapshot» del blast compaiono come categorie con gli attributi dei fori della snapshot. [letto] stessa URL.
- Modifica in blocco: finestra «Multiple Hole Properties» (Ctrl+Shift+H), quattro schede: Design, Comments, Charge rule parameters, Custom properties; per ogni proprietà si spunta la casella nella colonna «Change» e si scrive il valore in «New value»; applicato a tutti i fori selezionati con OK/Apply. I valori misti non sono descritti. [letto] stessa URL.
- Scheda foro singolo: sottoschede «Charge plan» (pianificato, editabile), «Target charge plan» (sola lettura), «Loaded decks and primers» (dati registrati al caricamento, sola lettura), «Reconciled charge» (sola lettura): è la distinzione progetto/reale. [letto] stessa URL.
- Validazione della perforazione: pannello separato «Validate Drilling» (pagina «drilling/validation.htm»; contenuto non aperto). [letto, solo il rimando] stessa URL.
- Il progetto/modifica della geometria dei fori (profondità, angolo, bearing, nome) si fa nel software di disegno esterno (es. Vulcan) e poi si aggiorna in BlastLogic. [seconda mano] https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/context-menus/blast-update.htm (via sintesi di ricerca, pagina non aperta).

## Maptek Vulcan (modulo Drill and Blast)
- «Edit Holes»: si scelgono i fori per foro, per riga o per echelon, oppure «All Holes» per tutto il blast; con fori preselezionati si salta la finestra di selezione. [seconda mano] https://help.maptek.com/vulcan/2026/topics/Drill_and_Blast/Edit/DrillandBlast_EditHoles.htm (snippet di ricerca; testo della pagina non ottenuto).
- «Aquila Report» può includere nomi blast, nomi fori, est, nord, quota, angoli di collare, azimut. [seconda mano] https://help.maptek.com/vulcan/2024.4/Content/topics/OpenPit/Hole_Design/OpenPit_Aquila.htm
- Esiste anche una tabella «Edit Blast Holes» per grade control (non letta). https://help.maptek.com/vulcan/2026/topics/GradeControl/NewGradeControl/GradeControl_Edit_Blast_Holes_Table.htm

## Datamine DataBlast (Pro) / Aegis
- «Edit Hole Details» (Hole Editor, modulo Design), pensato per molti fori; il singolo foro si modifica nel Properties Pane. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/D-Design-Module/Edit-Hole-Details.htm
- Si modificano solo fori con proprietà Locked = False. [letto] stessa URL.
- «Hole Set»: All Holes o Selection; con Selection i fori mostrati si aggiornano quando si selezionano/deselezionano fori nel Viewport (legame pianta → tabella). [letto] stessa URL.
- «Sort Order»: Row o Echelon; filtro righe per tipo (Equals, Contains, Starts With e negazioni) più un valore. [letto] stessa URL.
- Colonne modificabili: Collar Type (Surface/RL), Collar Value (solo se RL), Toe Type (Surface/RL/Fixed Length), Toe Value, Drill Toe Offset, Charge Toe Offset, Use Charge Surface, Projection Style (Collar Down/Toe Up). La modificabilità di una cella dipende da un'altra colonna. [letto] stessa URL.
- Modifica in blocco: doppio clic sul valore, Invio/clic altrove per confermare; per cambiare TUTTI i fori si clicca l'intestazione di colonna prima di cambiare una cella; per un sottoinsieme si selezionano prima le celle e poi si fa doppio clic su una; Esc azzera la selezione celle; «Save Changes» per salvare. [letto] stessa URL.
- Unità, validazione oltre quanto sopra, totali: non indicati nella pagina. [letto] stessa URL.
- Proprietà del foro raggruppate per fase: Design (sola lettura per lo più: Design Collar, Design Toe, Design Drill Depth, Setout Collar, Subdrill), Current («ultimo stato noto»: Hole Depth, Toe, Sent to Drill, Source), Drill (as-drilled: Drilled Depth, Measured Drilled Depth, Collar Angle/Bearing, Diameter, flag come Collapsed Hole, Lost Returns), Measure (as-measured: Measured Depth, Water, Stemming Length, Temperature), Backfill, Charge (coppie «Total Explosive Design Mass» / «Total Explosive Loaded Mass», Loaded Primer Count, Charge Authorised), Initiation (Hole Firing Time ecc.). Nel Pattern Designer: «Status» (es. Design), «Valid Hole», «Valid Charge Toe», «Locked», Burden, Spacing, flag «Changed» per collare/toe/intercetta. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/B-Introduction-Topics/Hole-Properties.htm
- Il dizionario dati dei report usa prefissi per distinguere progetto e reale: Design* (DesignAngle, DesignBearing, DesignDiameter, DesignDrillDepth, DesignChargeMass, DesignChargeStandoff, DesignSubdrill, DesignOverdrill…), Setout*, Drilled* (DrilledDepth, DrilledCollar, DrilledAngle…), Measured*, AsBuilt* (AsBuiltChargeMass, AsBuiltChargeLength…). Esistono campi di unità per lunghezza e per massa esplosivo (LengthMeasurementUnitsText, ExplosiveMassMeasurementUnitsText); i valori di unità non sono dichiarati nella pagina. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/Q-Appendix/Data-Dictionary-Most-Text-Reports.htm
- Esportazione proprietà foro tramite modelli di export per modulo (Design, Drill, Measure, Charge, Initiation). [seconda mano] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/C-User-Interface/Export-Hole-Properties.htm
- Colore per stato foro: nessuna regola trovata (l'unico colore trovato è sull'icona Refresh della barra Hole Status, rosso/blu). [seconda mano] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/C-User-Interface/Hole-Status-Ribbon-Menu.htm
- Aegis (sotterraneo): «Hole Table» nella pagina Ringset, «Ring Table», «Extended Hole Table» nella pagina Scenario, una riga per foro, con funzioni di formula personalizzate sui dati di carica. [seconda mano] https://docs.dataminesoftware.com/Aegis/Latest/Release-Notes/Aegis-2025.3.htm

## Kirra (open source, Brent Buffham) — fuori elenco ma documentato
- Modifica in blocco: selezionando due o più fori e clic destro si apre «Edit Hole» per tutta la selezione, schede Properties/Additional/Text, bottone Apply. [letto] https://brentbuffham.github.io/kirra-docs/blast-design/editing-holes.html
- Valori diversi nella selezione: campo vuoto con suggerimento tipo «varies (avg: 115)»; elenchi «(multiple)»; colore e forma «– No Change –». [letto] stessa URL.
- Unità nelle etichette dei campi: Diameter (mm), Bearing (°), Dip/Angle (°), Subdrill (m), Collar Z RL (m), Grade Z RL (m), Burden (m), Spacing (m). [letto] stessa URL.
- Annulla: Ctrl+Z, ripeti Ctrl+Y / Ctrl+Shift+Z, per tutte le operazioni di modifica. [letto] stessa URL.
- Selezione per Shift+clic, poligono o clic sul nome nel TreeView (intero pattern). Controllo coincidenza fori: avviso per fori coincidenti nello stesso blast. [letto] stessa URL.
- Pagina «interface tour»: nessun pannello tabella fori documentato; solo Viewport ed Explorer (TreeView). [letto] https://brentbuffham.github.io/kirra-docs/getting-started/interface-tour.html

## Hexagon MinePlan Blast / MineMeasure Blast Control
- Dopo perforazione e caricamento in campo, i risultati reali si reimportano per KPI piano-contro-reale: conformità orizzontale, verticale, di profondità, di carica. [seconda mano] https://hexagon.com/products/hexagon-mineplan-op-engineering-operational
- Il Hole Editor ha un modulo per la numerazione manuale: prefisso, numero iniziale, suffisso, incremento. [seconda mano] stessa URL.
- MineMeasure Blast Control: pubblica il progetto del brillamento, riceve i dati as-drilled. [seconda mano] https://hexagon.com/products/hxgn-minemeasure-blast-control
- Colonne, filtri, modifica in blocco della tabella: non trovati.

## i-Blast (Orica/ex Terra Technology)
- Un manuale di 342 pagine elencherebbe «hole table» e «hole loading report» tra le funzioni; l'estratto non spiega il funzionamento. [seconda mano] https://www.scribd.com/document/634067990/Untitled
- Non trovato nient'altro.

## Surpac (GEOVIA)
- Un tutorial indica che tutte le informazioni di perforazione/brillamento per foro si possono salvare in database; un articolo di stampa cita un cruscotto «Shot Reconciliation» per progetto contro reale. [seconda mano] https://www.scribd.com/document/367582420/drill-and-blast-pdf e https://www.e-mj.com/features/software-solutions-for-better-blasting/ (quest'ultima restituisce 403 a WebFetch; quanto detto viene dalla sintesi di ricerca).
- Nessuna pagina sulla tabella fori trovata.

## O-Pitblast, Deswik.DO, Micromine, MAXAM (RIOBLAST / Blast Studio), Dyno Nobel (DynoConsult / Nobel Fire)
- O-Pitblast: nessun risultato pertinente trovato.
- Deswik.DO: nessun risultato pertinente trovato.
- Micromine: non cercato con esito; nessun risultato nelle ricerche fatte.
- MAXAM: RIOBLAST è suite di progettazione/simulazione con modulo di caricamento fori (carico, booster, iniziazione, decked) e integrazione con dati di misura in perforazione. «Blast Studio» non trovato. [seconda mano] https://www.e-mj.com/departments/operating-strategies/tools-for-better-blast-planning/
- Dyno Nobel: «Nobel Fire» citato in un confronto come design/raccolta dati/report con funzioni progetto-contro-reale; niente sulla tabella. [seconda mano] https://www.e-mj.com/features/software-solutions-for-better-blasting/
- JKSimBlast: non cercato con esito; nulla trovato.

## Ricorrenze

Le sei domande, in sintesi. Dove non c'è marcatura di una fonte specifica, vale quella indicata nella sezione del software.

**Cosa fanno quasi tutti (tra i quattro prodotti con qualcosa di documentato: SHOTPlus, BlastLogic, DataBlast, Kirra)**
1. Colonne scelte dall'utente, non fisse: SHOTPlus (icona impostazioni, solo visibili esportate) [seconda mano], BlastLogic (preset con ordine salvabile) [letto]. Nessuna fonte aperta dichiara un elenco di colonne di default: nessun dato su ordine e unità di default. [letto/seconda mano, vedi sopra]
2. Le colonne sono raggruppate per FASE di vita del foro, non per tema geometrico: SHOTPlus = dati foro / misure / caricamento [seconda mano]; DataBlast = Design / Current / Drill / Measure / Backfill / Charge / Initiation [letto]; BlastLogic = pianificato / target / caricato / riconciliato [letto].
3. Progetto e reale sono CAMPI DISTINTI, non una cella sovrascritta: DataBlast con prefissi Design*/Drilled*/Measured*/AsBuilt* e coppie «Design Mass / Loaded Mass» [letto]; SHOTPlus mostra progetto, progetto aggiornato e carico reale per un foro [seconda mano]; BlastLogic separa sottoschede in sola lettura per il caricato [letto]. I valori di progetto sono per lo più in sola lettura una volta che esiste il reale (DataBlast) [letto].
4. Selezione multipla e legame con la pianta: BlastLogic riga↔foro in due versi [letto]; DataBlast pianta→tabella con «Selection» [letto]; SHOTPlus può mostrare solo fori selezionati o visibili [seconda mano]; Kirra modifica ciò che è selezionato con Shift/poligono [letto]. Il verso tabella→pianta in DataBlast non è dichiarato.
5. Modifica in blocco esiste in tutti e tre i documentati, in tre forme: (a) finestra modale con «Change»+«New value» per proprietà (BlastLogic) [letto]; (b) modifica diretta delle celle con selezione di celle o clic sull'intestazione per tutta la colonna (DataBlast) [letto]; (c) finestra con campi vuoti «varies (avg: …)» e «No Change» (Kirra) [letto].
6. Esportazione in CSV/Excel/testo solo delle colonne visibili: SHOTPlus [seconda mano], BlastLogic CSV+PDF [letto], DataBlast con modelli di export per modulo [seconda mano].
7. Controllo di plausibilità separato dalla tabella: BlastLogic ha un pannello «Validate Drilling» [letto, solo rimando]; DataBlast ha flag «Valid Hole», «Valid Charge Toe», «Changed» [letto]; Kirra avvisa dei fori coincidenti [letto]. Nessuna fonte letta descrive colore/icona nella cella per un valore fuori norma o mancante: [dedotto: se esiste, sta nei manuali non raggiunti].
8. Le unità, quando dichiarate, stanno nell'etichetta di colonna (Kirra: mm, °, m) [letto]; DataBlast dichiara unità di lunghezza e di massa come impostazioni di sito [letto].

**Cosa fa uno solo e sembra buono**
- DataBlast: la modificabilità di una cella dipende da un'altra colonna (Collar Value si apre solo se Collar Type = RL) [letto].
- DataBlast: foro «Locked» non modificabile [letto].
- Kirra: campo vuoto con la media dei valori («varies (avg: 115)») e «No Change» sui selettori, così un'edizione in blocco non sovrascrive per sbaglio [letto].
- BlastLogic: «Refine selection», cioè restringere la selezione sulla pianta scegliendo righe in tabella [letto].
- BlastLogic: preset di colonne con nome, salvabili e cancellabili [letto].
- Hexagon: numerazione manuale con prefisso, partenza, suffisso, incremento [seconda mano].
- DataBlast: coppie progetto/caricato dello stesso dato (massa di progetto e massa caricata) e flag «Changed» per collare/toe modificati rispetto al progetto [letto].

**Non trovato in nessuna fonte (non vuol dire che non esista)**
- Righe di totale in fondo (kg, metri, numero fori): non dichiarate in nessuna pagina letta. BlastLogic rimanda a un «Blast Summary Report» separato (pagina non aperta) [letto, solo rimando].
- Incolla da Excel nella tabella: non dichiarato da nessuna fonte letta; l'unica via documentata è esportare.
- Colori/icone nelle celle per fuori norma o mancante: non trovati.
- Annulla: dichiarato solo per Kirra [letto].
- Per O-Pitblast, Deswik.DO, Micromine, i-Blast, Surpac, Dyno Nobel, MAXAM Blast Studio, JKSimBlast: nulla di utilizzabile sulla tabella.
