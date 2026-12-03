# Storia delle modifiche nei software di progettazione volate: annulla, versioni, registro, recupero

Ricerca sul mondo, 03/12/2026. Nessun confronto con app nostre.
Marcatura: [letto] = pagina aperta con WebFetch; [seconda mano] = snippet/risultato di ricerca/fonte terza; [dedotto] = inferenza mia.
Limite dichiarato: molti siti vendor rispondono 403 (support.blastiq.com in fetch diretto, orica.com, hexagon.com). Per SHOTPlus, O-Pitblast, Hexagon, Deswik, Dyno Nobel quasi tutto è seconda mano o assente. «Non trovato» significa non trovato con le query fatte, NON «non esiste».

## 1. Annulla / ripeti

### Maptek BlastLogic
- Undo (Ctrl+Z) «reverts the last performed operation»; Redo (Ctrl+Y) «repeats the last operation that has been undone». [letto] https://help.maptek.com/blastlogic/2023/topics/getting-started/interface-overview.htm
- «Rerun» (Alt+R) rifà «the last five operations» con gli stessi dati o con dati diversi: è una ripetizione, non una cronologia. [letto] stessa pagina.
- Numero di passi di undo, persistenza fra sessioni, elenco visibile: non dichiarati in quella pagina. Non trovato.

### Orica SHOTPlus / BlastIQ
- Le release notes 6.9.3–6.12.1 dicono che Undo e Redo sono stati abilitati per gli strumenti «Add Row to Baseline» e «Add Independent Row» (SP6-1011): quindi l'undo è stato esteso strumento per strumento. [seconda mano, snippet di ricerca] https://support.blastiq.com/hc/en-us/articles/35474900024473-SHOTPlus-Release-Notes-6-9-3-6-12-1 (fetch diretto: 403)
- Beta 6.25.8: «undo action now fully clears dummy holes created outside the polygon when using the Fill Polygon tool» (correzione su una modifica in blocco). [seconda mano] https://support.blastiq.com/hc/en-us/articles/52427929182233
- SHOTPlus UG (underground): scorciatoie Backspace = undo, Ctrl+Backspace = redo (SPU-445). [seconda mano] https://support.blastiq.com/hc/en-us/articles/360060575713-2-2-4-47-SHOTPlus-UG-Beta-Release-Notes
- [dedotto] La coesistenza di correzioni «undo di X» nelle note suggerisce che l'undo sia implementato per singolo strumento e non come pila generale; non è dichiarato da nessuna fonte.
- Profondità, persistenza, elenco: non trovato.

### Kirra (Brent Buffham; web app nel browser)
- Undo Ctrl+Z (Cmd+Z), Redo Ctrl+Y o Ctrl+Shift+Z; negli strumenti di disegno KAD Ctrl+Z toglie «the last point placed». Nessun pannello cronologia né numero di passi nella pagina scorciatoie. [letto] https://brentbuffham.github.io/kirra-docs/reference/keyboard-shortcuts.html
- Dalle release notes (non esaustive, lette solo i primi 100.000 caratteri su 276.530): [letto] https://brentbuffham.github.io/kirra-docs/release-notes.html
  - «Undoing a hole delete restores the hole's charge» (v1.1.36.102); «Remove Tie, Initiation Point and Reset Connections can now be undone» (v1.1.36.78); «Undoing a tie restores the harness path it cleared» (v1.1.36.77); «Undo removes a whole traced section, not one traced point» (v1.1.34.109) = raggruppamento di più punti in un passo.
  - «Large point cloud edits ask whether to keep Undo, because Undo makes them much slower» (v1.1.35.84); «Edit Mesh undo and redo rebuild the surface once» (v1.1.35). Cioè: sulle modifiche pesanti l'undo è opzionale perché costa.
  - Pattern ricorrente: molte voci sono «l'undo di X ora ripristina anche Y» (carica, percorso di cablaggio): l'annullamento deve ripristinare i dati collegati, non solo l'oggetto.
- Persistenza dell'undo dopo ricarica: non dichiarata. [dedotto] il lavoro si ricarica da archivio del browser (vedi §4) ma nulla dice che la pila undo ci sia.
- Nota: la ricerca non ha trovato un repository GitHub pubblico di Kirra Design; trovato solo https://github.com/brentbuffham/KirraScheduler citato dai docs. [seconda mano] https://brentbuffham.github.io/kirra-docs/about.html . La licenza è «Kirra Licence v1.0 (2026)», non una licenza open source standard [seconda mano, stessa fonte]. Il tentativo https://github.com/Blastlogic/Kirra è stato un 404 (nome inventato da me, non prova di nulla).

### Datamine DataBlast
- La barra di accesso rapido ha le icone «Refresh, Exit...Maintenance, Save Changes, Abandon Changes, Print, Undo and Redo as applicable for the context». [letto, PDF scaricato e testo estratto] https://docs.dataminesoftware.com/DataBlast/DataBlast 2.14 Release Notes.pdf
- Interessante: accanto a Undo/Redo ci sono «Save Changes» e «Abandon Changes» = modello a salvataggio esplicito con scarto in blocco. Profondità undo: non trovato.

### O-Pitblast, Hexagon (MinePlan Blast), Deswik (OPDB/UGDB), Dyno Nobel (Nobel Fire)
- Nessuna documentazione su undo/redo trovata con le query fatte. Non trovato. (Le pagine vendor sono marketing o danno 403.)

### AutoCAD (confronto)
- UNDO accetta un numero («reverses a specified number of preceding operations… same as entering u multiple times»); Control: All / None (spegne U e UNDO e scarta la cronologia) / One (un solo passo); Begin/End raggruppa azioni in un passo; Mark/Back mette un punto di controllo con nome implicito e torna indietro fino a lì; Auto raggruppa i comandi macro in un'azione. Nessun default numerico dichiarato nella pagina. Non annullabili: comandi che aprono/chiudono/salvano il disegno, mostrano informazioni, cambiano il display, rigenerano, esportano. [letto] https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-LT/files/GUID-2729A466-B199-4840-B92B-4D8A38A8ADB8.htm
- [dedotto] Undo per sessione (non c'è nella pagina alcun accenno a persistenza).

### QGIS (confronto)
- Pannello «Undo/Redo» agganciabile, nascosto di default, mostra «all operations in the undo/redo history»; cliccando una voce si torna a quel punto. L'undo funziona anche con pannello nascosto. Ogni modifica del vertex tool è una voce separata. Limite di passi: non dichiarato. [letto] https://docs.qgis.org/latest/en/docs/user_manual/working_with_vector/editing_geometry_attributes.html (letti solo i primi 100.000 caratteri su ~126.000)
- Le modifiche restano in memoria finché non si salva («Save Layer Edits»); spegnendo l'editing o chiudendo si chiede di salvare o scartare; «Rollback for Selected Layers» scarta tutto. [letto, stessa pagina]
- Storico dei bug: il rollback svuota la pila undo; bug su undo non granulare delle modifiche di geometria (#17658) e pannello che mostrava stato vuoto (#16868). [seconda mano] https://trac.qgis.org/issues/17658.pdf , https://trac.qgis.org/issues/16868 — mostrano che pannello e pila reale possono divergere.

## 2. Versioni del progetto di volata, stati, blocco, firma

### Maptek BlastLogic
- Istantanee (snapshot) salvate sul server: «A snapshot contains information about the state of a blast at a specific point in time»; creabili da dati Current, Design o Custom (geometria e carica scelte separatamente); si possono visualizzare, clonare ed esportare. Alla pubblicazione crea da solo uno snapshot chiamato «Initial Design», che è il «reference design» di default (senza dati di carica a meno che una regola di carica fosse applicata prima della pubblicazione). Un solo snapshot alla volta può essere di riferimento (usato nel Blast Summary Report e nella creazione di superfici da fori). [letto] https://help.maptek.com/blastlogic/2023/topics/menus-and-tools/create/blasts.htm e https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/home/blast.htm
- Stato: sparato impostando data di sparo e artificiere («fired date and shotfirer»); «Active» per annullare lo sparo; stato «abandoned» che annulla le voci pendenti; «suspended» possibile. [letto] pagina 2024 sopra.
- Blocco dopo approvazione, firma, flusso di approvazione: le due pagine NON ne parlano. Non trovato.
- La pubblicazione è quindi un punto di congelamento del «com'era progettato», conservato come istantanea di confronto, [dedotto] non un blocco delle modifiche.

### Orica SHOTPlus / Next Gen SHOTPlus
- Next Gen SHOTPlus (MINExpo, 24/09/2024) poggia su «Model Through Time», replica digitale su cloud; l'articolo parla di «collaborative design and review processes» e di condividere modelli di volata e risultati previsti con gli stakeholder. [letto] https://www.australianmanufacturing.com.au/orica-introduces-cutting-edge-blast-modelling-solution-at-minexpo/ (questa pagina letta NON parla di approvazioni.)
- Un'altra fonte parla di «in-app design-review capabilities for managing drill and blast approvals»; dettagli (chi firma, blocco) non trovati. [seconda mano, snippet di ricerca] https://www.miningweekly.com/article/blasting-products-for-safe-efficient-productive-operations-2024-10-18 (non aperta: riferita dallo snippet)
- Pagine marketing: «traceable records of blast design history» e «latest design version» in ambiente centralizzato. [seconda mano] https://www.orica.com/industries-and-solutions/underground-mining/blast-design-and-modelling (non aperta; fetch su orica.com = 403)
- Versioni con nome/stati bozza-approvato: non trovato.

### Kirra
- Salvataggio automatico dello stato, nessun concetto di «versione» salvata dal menu. Esiste «overlapping blast versions» in una voce di release notes (v1.1.36.34: «Projects with overlapping blast versions no longer freeze the browser on load»), quindi esiste qualche forma di versioni di volata, ma la pagina letta non la spiega. [letto, release notes sopra]
- Esportazione di un progetto KAP (contiene volate, disegni, superfici, carica, tempi, librerie): serve a backup, invio, spostamento. L'import in un'area di lavoro non vuota offre quattro opzioni (la più distruttiva è «Replace everything»). [letto] https://brentbuffham.github.io/kirra-docs/working-in-kirra/starting-and-saving.html
- Stati/blocco/firma: la documentazione dell'indice non ne descrive. Non trovato (non ho letto la pagina «Record Actuals» né «Timing & Firing»).

### Datamine DataBlast
- DataBlast Pro memorizza «the state of each hole every time data related to the hole is saved» e permette di rivedere questo storico di stato nella schermata Hole Maintenance; accesso con PIN; cancellare record è sconsigliato («risk of data corruption very high»), ogni foro deve avere almeno un record. [seconda mano, snippet] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/K-System-Administration/Hole-Maintenance.htm (non aperta)
- Release notes 2.x: la schermata Hole Maintenance è accessibile a tutti per vedere lo storico, ma solo con permessi Super Admin o «Allow Hole Detail Maintenance» si cancellano record; serve un PIN per cancellare record tranne l'ultima voce di dip per data. [letto, PDF] https://docs.dataminesoftware.com/DataBlast/DataBlast 2.14 Release Notes.pdf
- Esistono «flags and statuses» dei fori filtrabili [letto, PDF stesso]. Non trovata una funzione di approvazione/firma della volata.

### Deswik / Hexagon / O-Pitblast / Dyno Nobel
- Deswik: la brochure di Deswik.MDM (prodotto di gestione dati, non il modulo di volata) descrive revisioni e approvazioni digitali imposte nei flussi, dati pubblicati in sola lettura, delega dell'autorità di approvazione. Non confermato che valga per UGDB/OPDB. [seconda mano] https://cdn.asp.events/CLIENT_Exhibiti_030C4FB2_97AC_2262_74166DECA5FD4BAB/sites/austmine-2023/media/libraries/brochures/10898-Deswik.MDM-Brochure.pdf
- Hexagon: MinePlan Block Model Manager (non volate) dichiara «version integrity and tracking edit history»; MineMeasure Blast Control: stato dei fori e pubblicazione di progetti di sparo, nessun dettaglio su versioni. [seconda mano] https://hexagon.com/about/news-media/press-releases/2023/hexagon-launches-hxgn-mineplan-block-model-manager-to-streamline-mining-block-modeling-and-data-mana ; https://hexagon.com/products/hxgn-minemeasure-blast-control (403 al fetch)
- O-Pitblast, Dyno Nobel (Nobel Fire): nessun dato su versioni/approvazione trovato. Nobel Fire è presentato come piattaforma «design, execution, reporting» [seconda mano] https://dynonobel.com/apac/our-services/software-services .

### AutoCAD (confronto)
- «Drawing History» (DWGHISTORY): a ogni salvataggio di un disegno su OneDrive/Dropbox/Box viene mantenuta una versione precedente; filtri per data, intervallo e utente («users that have created or modified the current drawing file»); pulsante Compare fra la versione corrente e una precedente; solo DWG/DWT; i provider in genere tengono le versioni 30 giorni. [letto] https://help.autodesk.com/cloudhelp/2024/ENU/AutoCAD-LT/files/GUID-6916CA9F-0BD1-49ED-9DA4-2FA3615998DD.htm
- Stati/firma di approvazione in AutoCAD: non trovato (non è la funzione del prodotto).

### QGIS (confronto)
- Nessun versionamento di progetto nel manuale letto: si consiglia di fare un backup dei dati prima di modificare. [letto, pagina editing sopra]

## 3. Registro di chi ha cambiato cosa; confronto fra versioni

- BlastLogic: confronto «indirettamente» tramite snapshot (dati correnti vs di progetto); nessuno strumento di diff dichiarato nella pagina. Il pulsante «View reconciliation history» apre un «Inventory History» che riguarda solo l'uso dei prodotti. [letto] https://help.maptek.com/blastlogic/2024/topics/menus-and-tools/home/blast.htm . Un blog Maptek 2020 dice che la comunicazione verbale «leaves no audit trail» (confronto con la carta); una slide del 2011 cita «Audit trail» sotto la gestione inventario. [seconda mano, snippet] https://www.slideshare.net/PieterMoller/blastlogic-overview-slidesv5 ; non ho prova di un registro autore/modifica per il progetto.
- SHOTPlus: nelle note 6.14.2 la proprietà «Adjusted Design Length» si vede in «Design History» > «Parameter Changes». [seconda mano, snippet] https://support.blastiq.com/hc/en-us/articles/20650192033049-6-14-2-SHOTPlus-Release-Notes (403 al fetch). Quindi esiste una vista «Design History / Parameter Changes»; contenuto (chi, quando, valore prima/dopo) non verificato.
- DataBlast: storico di stato per foro a ogni salvataggio (vedi §2); cancellazione protetta da permessi e PIN. [letto + seconda mano come sopra]. Non trovato un diff fra due versioni.
- Kirra: nessun audit dichiarato nei docs (indice) [letto] https://brentbuffham.github.io/kirra-docs/ . Le release notes hanno molte voci «History not available at the moment» (versione dei docs, non della funzione) [letto].
- AutoCAD: DWG Compare confronta due disegni (oggetti modificati/aggiunti/rimossi; solo model space, solo DWG); per revisioni dello stesso disegno rimanda alla cronologia (DWGHISTORY). Registro per utente via filtri della cronologia cloud. [seconda mano per DWG Compare] https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-LT/files/GUID-2D69E78D-5C82-464F-B864-CD29D5720EB9.htm ; [letto] per DWGHISTORY (URL §2).
- QGIS: il core non ha registro di chi/quando; il plugin di terze parti RecoverLand aggiunge «Local SQLite audit» con cattura automatica, ripristino temporale con cursore, ripristino atomico, anche su PostgreSQL/MSSQL/Oracle. [letto] https://plugins.qgis.org/plugins/RecoverLand/version/4.8.2/ . [dedotto] segno che il registro è una mancanza avvertita dal pubblico e coperta da un componente aggiuntivo.
- Hexagon/Deswik/O-Pitblast/Dyno: nessun diff o audit del progetto di volata trovato. Deswik.MDM e Block Model Manager dichiarano tracciamento di modifiche ma per altri dati (§2).
- Normativa di contesto (non software): in Western Australia il piano di volata e i registri scritti vanno conservati; «two years» dopo l'uso. [seconda mano, snippet] https://worksafe.wa.gov.au/blast-plans (non aperta).

## 4. Recupero dopo chiusura improvvisa

- Kirra: salvataggio automatico circa due secondi dopo ogni modifica («About two seconds after a change, Kirra saves it»), più scrittura alla chiusura/cambio scheda; nessun indicatore né impostazione. Dati nel browser: cancellare i «site data» cancella ogni area di lavoro; consigliato esportare un KAP prima. «Continue Previous» ricarica, «Start Fresh» cancella (non annullabile), rimedio dichiarato: riaprire l'ultimo KAP esportato. [letto] https://brentbuffham.github.io/kirra-docs/working-in-kirra/starting-and-saving.html
- AutoCAD: Drawing Recovery Manager (DRAWINGRECOVERY) elenca i disegni aperti al momento del guasto, con fino a quattro file: disegno recuperato, file di salvataggio automatico (SV$), backup (BAK), originale; anteprima e apertura per scegliere quale salvare come DWG recuperato. Intervallo di autosave non descritto in quella pagina. [letto] https://help.autodesk.com/cloudhelp/2025/ENU/AutoCAD-LT/files/GUID-3F8671B7-B5E7-4092-96C7-C7C330E6C06C.htm
- QGIS: le modifiche restano in memoria fino al salvataggio; se il salvataggio fallisce «the QGIS in-memory state is preserved» per correggere e riprovare; autosave/recupero da crash non descritti nella pagina. [letto] pagina editing sopra. (Una ricerca non ha trovato un ripristino da crash nativo; non è prova di assenza.)
- BlastLogic: dati su server (snapshot salvati sul server) [letto]; recupero da crash non trovato.
- DataBlast: modello «Save Changes / Abandon Changes» e storico di stato a ogni salvataggio [letto]; un'opzione per il recupero guasti riguarda solo l'importazione dati dalle perforatrici Flanders, non il progetto [letto, PDF]. Altro: non trovato.
- SHOTPlus, O-Pitblast, Hexagon, Deswik, Dyno Nobel: non trovato.

## Ricorrenze

1. L'undo dei prodotti di volata è per strumento/operazione e cresce a pezzi: SHOTPlus abilita undo/redo strumento per strumento e corregge casi come «Fill Polygon», Kirra corregge ripetutamente «l'undo di X ripristina anche Y». [letto per Kirra, seconda mano per SHOTPlus]
2. L'annullamento deve riportare i dati collegati (carica del foro, percorso di cablaggio, fori fantasma creati da un riempimento): è la fonte di bug più citata nelle note di versione. [letto Kirra, seconda mano SHOTPlus]
3. Le modifiche in blocco sono il punto debole: Kirra chiede se tenere l'undo sulle nuvole di punti perché lo rende lento; Kirra raggruppa un tracciamento in un solo passo; AutoCAD offre Begin/End e Mark/Back. [letto]
4. Elenco visibile dei passi: lo hanno QGIS (pannello nascosto di default, click per tornare a quel punto) e il concetto di Mark di AutoCAD; per nessun software di volata ne ho trovato uno nelle fonti lette. [letto QGIS/AutoCAD; per i software di volata «non trovato»]
5. La «versione» di una volata è quasi sempre una istantanea di confronto, non una storia: BlastLogic salva «Initial Design» alla pubblicazione e fa confrontare corrente-contro-progetto; DataBlast salva lo stato di ogni foro a ogni salvataggio. [letto]
6. Gli stati ci sono ma sono operativi (attiva, sparata, abbandonata, sospesa; flag e stati dei fori), non un flusso bozza-approvato-bloccato; il blocco dopo l'approvazione e la firma digitale non sono documentati in nessuna fonte aperta per i prodotti di volata. L'approvazione compare solo come promessa di marketing di Next Gen SHOTPlus e nel prodotto dati Deswik.MDM. [letto / seconda mano]
7. Il registro «chi ha cambiato cosa» nei prodotti di volata è parziale: SHOTPlus ha una vista «Design History > Parameter Changes» (seconda mano); DataBlast tiene lo storico dei fori con cancellazione protetta da PIN e permessi (letto). Un diff fra due versioni di progetto non è documentato in nessun prodotto di volata trovato; esiste in AutoCAD (DWG Compare, DWGHISTORY con filtro utente) [letto].
8. Il registro delle modifiche, dove manca, viene aggiunto da fuori: il plugin RecoverLand per QGIS. [letto]
9. Recupero: i prodotti nel browser (Kirra) salvano da soli dopo ~2 secondi e raccomandano l'esportazione di un file di progetto come vero backup; i desktop CAD usano file di autosave + backup (SV$, BAK) elencati in un gestore di recupero. [letto]
10. Lacuna di copertura: per O-Pitblast, Hexagon, Deswik e Dyno Nobel non ho trovato documentazione di nessuna delle quattro domande; la rete aperta è dominata da marketing e da 403. Ogni «non trovato» sopra va letto come «non trovato qui», non come assenza.
