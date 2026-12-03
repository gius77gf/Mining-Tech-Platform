# Che cosa porta in cava chi carica e innesca una volata — solo il mondo

Data ricerca: 2026-12-03. Nessun confronto con la nostra app.
Marcatura: [letto] = testo primario aperto con WebFetch (per i PDF: scaricato dal tool e estratto con pdftotext) · [seconda mano] = snippet di WebSearch o fonte terza · [dedotto] = mia inferenza.
Limiti dichiarati: HTTP 403 su agg-net.com (modulo HSE-S11 HSES08) e su alcune pagine; hsa.ie pagine HTML troncate (solo menu) ma il PDF HSA della guida è stato letto; il PDF OSMRE Module5 supera i 10 MB; Orica/SHOTPlus Underground solo da snippet. Non ho trovato nessun modello italiano di "scheda di tiro" / "verbale di sparo" compilato per foro: l'unico documento italiano letto è l'ordine di servizio della Valle d'Aosta (testo della norma, non un foglio di caricamento).

Documenti LETTI per intero (i "modelli" su cui poggia la maggior parte delle affermazioni):
- A. «Blast Design Log» BC Forest Safe (3 pagine): https://www.bcforestsafe.org/wp-content/uploads/2021/08/Blast-Log.pdf
- B. «Sample format for a blast record», WAC 296-52-725 (stato di Washington, USA): https://seguridad.lni.wa.gov/licensing-permits/_docs/Sample Blast Record WAC 296-52 2017 edition.pdf
- C. «Drillers Blast Hole Log» HSA Irlanda (rev. 10/13, RO75): https://hsa.ie/eng/your_industry/quarrying/drilling_and_blasting/drilling_of_shotholes/drillers_log.pdf
- D. «Blast plan – general purpose», Resources Safety, Western Australia: https://www.worksafe.wa.gov.au/system/files/documents/2025-02/DGS_T_Op_BlastPlanGeneralPurpose.docx
- E. «Ordine di servizio per l'uso degli esplosivi» Regione Valle d'Aosta (mod. 2016, art. 305 DPR 128/59): https://gestionewww.regione.vda.it/allegato.aspx?pk=27047
- F. HSA Irlanda, «Guidance on the safe use of explosives in quarries» (PDF 2003): https://www.hsa.ie/eng/publications_and_forms/publications/mines_and_quarries/guidance on the safe use of explosives in quarries.pdf
- G. 30 CFR 817.68 (USA, carbone di superficie): https://www.law.cornell.edu/cfr/text/30/817.68
- H. Virginia 4VAC25-40-810 (miniere di minerali, USA): https://law.lis.virginia.gov/admincode/title4/agency25/chapter40/section810
- I. DataBlast Pro (Datamine): https://docs.dataminesoftware.com/DataBlast/Pro/2.13/G-Charge-Module/Generate-and-Print-a-Charge-Sheet.htm e dizionario dati https://docs.dataminesoftware.com/DataBlast/Pro/2.14/Q-Appendix/Data-Dictionary-Charge-Sheet.htm
- J. Maptek BlastLogic: https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/charging/Design/create-tie-up-design.htm, .../charging/charging-report.htm, .../pre-charging/pre-charging-report.htm

---

## 1. Informazioni per ogni foro, e che cosa si scrive a mano

**Foglio "da compilare in cava" (modelli cartacei letti)**

- BC «Blast Design Log» [letto, A]: tabella per foro con colonne, nell'ordine: `Hole #` · `Quantity (kg or lbs)` · `Explosives Type` · `Depth` · `Burden` · `Spacing` · `Stemming` · `Timing` · `Comments (wet, dry, can't load, etc.)`. Righe pre-numerate 1–18. Quindi per foro: carica, tipo, profondità, geometria, borraggio, ritardo, e una colonna di note libere con vocabolario suggerito «bagnato / asciutto / non caricabile». Niente colonna "acqua" numerica: l'acqua è solo una parola nelle note.
- Washington WAC 296-52 [letto, B]: modello «minimo» ma NON per foro: numero di fori, diametro, profondità, riempimento (backfill), **«Borehole Water Depth»** (un dato per volata), burden, spacing, righe, borraggio e materiale, decks per foro, peso per deck. Il peso esplosivo è per tipo (marca/tipo/quantità, totale lb). Il sistema di legge richiede la registrazione ma non fissa il formato.
- HSA «Drillers Blast Hole Log» [letto, C]: è il foglio del PERFORATORE, a colonne = fori (1…20), righe = `Intended Angle`, `Set up Check` (angolo controllato dopo 1,0 m), `Checked Angle` (inclinometro a fine foro), `Intended Depth (m)`, `Actual depth (m)`. Chiave di sigle per anomalie: **clay, cavity, broken, bottom, OK**. Istruzioni: «All holes numbered right to left from quarry top per row». Firme: Explosives supervisor, Shotfirer, Driller. In testa: cava, rif. brillamento, perforatore, data, burden proposto, spacing, n. file, fori per fila, row spacing, diametro; pianta a mano ("HOLE PLAN") e «holes marked out by».
- WA «Blast plan – general purpose» [letto, D]: è un piano + registro, non una tabella per foro: Part H «Blast design» ha profondità, diametro, burden, spacing, **NEQ per hole**, altezza e tipo di borraggio, **delay per hole**, n. file, orientamento, decking sì/no, tappeto/copertura sì/no. Part G: tipo di primer, miccia detonante, quantità di innescante / confezionato / sfuso, totale, **«Effective charge mass per delay (MIC)»**, powder factor.
- Valle d'Aosta, art. 305 DPR 128/59 [letto, E]: modello a livello di cava (non di singola volata): caratteristiche dei fori (profondità, diametro, interasse), innesco (tipo, modalità di accensione), borraggio, **«schema del foro (distribuzione della carica)»** come disegno, quantitativo massimo per colpo simultaneo, uso di ritardi; per miccia detonante: grammatura g/m, lunghezza per foro, n. fori, lunghezza linea di collegamento, peso totale; per cartucce: lunghezza, diametro, peso, **numero cartucce per foro**, peso totale, esplosivo totale colpo simultaneo. Per le volate complesse «si allegano specifici piani di tiro» [letto, E].

**Software (stampa per l'equipaggio di caricamento)**

- DataBlast [letto, I]: «charge sheet» = «summary of the required products and aggregated data for the pattern», quindi «charge loading instructions for each hole», con per ogni prodotto «mass and lengths» e, per ogni istruzione, «space for the loading crew to record actual values and comments». Il report è «fully customisable». Il modello dati distingue per foro/deck: Designed (Qty, Floor, Ceiling, Length, TopOfDeck, PrimerCount, UnitCharge kg/m, ExplosiveMass, ExplosiveUnitQuantity) e As-Built (stessi campi + LoadQuantity, LoadOperator, LoadEquipment, LoadTimestamp, Reliability, FloorActivity). Il tipo di deck comprende «Bulk, PE, Aggregate, Gas Bag, Air, Water, Drill Cuttings» (acqua = un deck). Posizioni misurate dalla bocca del foro (0 m) [letto, I].
- Maptek BlastLogic [letto, J + seconda mano]: ha un «Pattern Condition Report» che «compares the design charge depth to the actual depth» con colonna «Charge depth error» colorata (istogramma, mappa a colori, tabella), un «Water Report» («water content per selected hole», con tabella e commenti), e il «Charge Reconciliation Report» (piano vs reale: copertina con riepilogo prodotti, poi «hole by hole breakdown»); fori abbandonati con testo barrato [letto, J]. Il «charge sheet» è creato nel desktop, compilato sul **tablet** dagli operatori con tolleranze per massa di carica, lunghezza di carica e lunghezza di borraggio; in alternativa foglio di carta poi ribattuto a mano [seconda mano, WebSearch su help.maptek.com/blastlogic/2026/.../charging-action.htm, non aperta].
- Orica SHOTPlus: i report di caricamento sotterranei si dividono in «Data reports, EBS reports, plans»; esistono «single-deck / double-deck ring loading sheets», «general load sheet», e il campo «Is Measured» segna i deck con carica reale [seconda mano: https://support.blastiq.com/hc/en-us/articles/360035102934-Reports-in-SHOTPlus-Underground — è la versione sotterranea, non cielo aperto]. Per il cielo aperto non ho trovato un esempio di loadsheet Orica.

**Che cosa si scrive a mano sul posto** (sintesi dai documenti letti)
- profondità effettiva del foro [C, I]; angolo controllato [C]; anomalie con sigle (cavità, argilla, fondo) [C]
- acqua: come parola nelle note («wet/dry») [A], come profondità d'acqua per volata [B], come "deck acqua" [I], come report dedicato [J]
- quantità effettivamente caricata (kg o cartucce) e prodotto [A, I]; altezza della colonna di esplosivo durante il caricamento, controllata con filo a piombo per rilevare perdite in cavità o carica eccessiva rispetto al borraggio previsto [letto, F: «the height of the explosive in the hole should be checked… A plumb line is often used»]
- osservazioni «non caricabile» [A]; anomalie ed azioni prese [H punto 19]
- operatore/mezzo/orario del caricamento (solo nel software) [I]
- firme [A, C, D]

---

## 2. L'ordine delle righe

- Nel foglio BC [letto, A] le righe sono **per numero di foro** (1, 2, 3…), numeri pre-stampati. Nessun ordine di carico/sparo.
- Nel foglio del perforatore HSA [letto, C] i fori sono numerati «right to left from quarry top per row», cioè **per fila, da una direzione convenuta**: l'ordine è quello fisico/spaziale, non di sparo.
- Il Vulcan di Maptek nomina i fori per fila con prefisso alfabetico («A1, A2, A3») o numerazione continua; la direzione è decisa dall'ordine con cui l'utente indica le prime due file [seconda mano: https://help.maptek.com/vulcan/2024.4/Content/topics/OpenPit/Blast_Design_Bench/OpenPit_22AUTO.htm]. Numero del foro e ordine di sparo sono cose distinte: il nome (NAME) è riscrivibile senza toccare l'identificativo interno (HOLEID) [seconda mano, stessa fonte].
- Penn State: «the definition of a "row" is based on the firing sequence» [letto: https://courses.ems.psu.edu/mng230/node/874] — cioè la fila, in questa definizione, è l'ordine di sparo. In un esempio di corso, i numeri sopra il foro sono ritardi in ms e quelli sotto la sequenza (1°, 2°, 3°) [seconda mano, WebSearch su courses.ems.psu.edu/mng230/book/export/html/873].
- Nessuna delle fonti aperte ordina le righe del foglio di caricamento per «ordine di carico» (la sequenza in cui il caricatore percorre i fori); non ho trovato una convenzione scritta. Non ho trovato nemmeno se BlastLogic/DataBlast permettano scelte d'ordine sulla stampa (la doc non lo dice).
- [dedotto] Il modello dominante è: righe per numero di foro/fila, con ritardo (e quindi l'ordine di sparo) come colonna, non come chiave d'ordine.

---

## 3. Testa e piede del foglio

**In testa (prima del carico)**
- Data, ora del brillamento, numero volata, località [A, B, E-D]
- Meteo e vento (direzione, velocità) [A: spunte meteo, vento calmo/leggero/moderato; B: «General Weather Conditions»; D Part J: temperatura, vento, spunte secco/coperto/bagnato/sole/temporale; G e H: obbligo di registrare meteo]
- Tipo di roccia/materiale [A, B, G, H]
- Geometria generale: n. file, n. fori, schema, burden, spacing, profondità, diametro [A, B, D]
- Sistema di innesco, test del circuito elettrico sì/no [A: «Electric cap and circuit test?»; D Part F: continuità, resistenza]
- Numero massimo di fori per ritardo e massimo esplosivo per ritardo (ritardi ≥ 8 ms) [A; B; G punto 11; H punto 9; D: MIC]
- Distanza dalla struttura più vicina [A, B, G, H], distanza scalata ed eventuali sismografi con date di calibrazione [B]
- Decks per foro e separazione, borraggio e materiale, tappeti/coperture [A, B, D, G, H]
- Nomi equipaggio: «blaster of record» + 4 aiutanti [A]; blast crew con tessera di sicurezza e scadenza [D]
- Autorizzazioni, zona di esclusione, rischi e misure, sentinelle, segnali acustici [D parti C–E]

**In fondo / dopo lo sparo**
- Totale esplosivo (kg), volume di roccia, powder factor [A]; per tipo di esplosivo, in lb [B]; D: quantità di innescante / confezionato / sfuso / totale
- Detonatori: produttore, lunghezza, periodi di ritardo, numero di unità [B]
- Firma del responsabile («Signature (blaster of record)») [A]; firma di autore del piano, fochino, approvatore con data [D Part I]; firme di supervisore esplosivi, shotfirer, driller [C]
- Post-sparo: sbalzi/cappelli pericolosi (overhang), cut-off [A p.3: «Overhang hazards? Cutoffs?» + Remarks]; mancati, proiezioni, zona sicura, riconciliazione scorte, «blast satisfactory?», modifiche proposte [D Part L]
- Il registro in WA va completato dal fochino entro 7 giorni dall'uso [letto, D].
- 30 CFR 817.68 [letto, G]: 16 voci obbligatorie, fra cui «Sketches of the blast pattern including number of holes, burden, spacing, decks, and delay pattern», «Total weight of explosives used per hole», «Type and length of stemming», «Reasons and conditions for each unscheduled blast». Virginia [letto, H]: simile, con «Drill logs of boreholes», «Type of detonators used and timing of detonation for each detonator used», «All anomalies or abnormalities occurring during the execution of the blast and actions taken to correct or address them».

**Controlli prima del tiro (cosa dicono le guide)**
- HSA guida [letto, F]: il fochino deve «be fully satisfied that each shot hole has been drilled and charged in accordance with the blasting specification»; se non si può rispettare la specifica o la zona di pericolo appare diversa, il tiro si sospende finché l'autore non autorizza la modifica; tester collegato al circuito solo al momento di provare o sparare; esploditore scollegato subito dopo; collegamenti controllati subito prima; due detonatori per colonna in caso di innesco in foro; i connettori di tubo d'urto coperti con ~200 mm di materiale umido; esplosivo residuo restituito entro fine turno e registri corretti; la specifica con annotati gli eventuali mancati è «a suitable record of misfires».
- DPR 128/59 (riportato nel testo dell'ordine di servizio VdA) [letto, E]: art. 338 caricamento immediatamente prima del brillamento; art. 340 intasamento ≥ 20 cm, materiale non combustibile; art. 342 nelle volate con più di cinque colpi, sistema di regolazione dei tempi; art. 343 con 15 o più mine, resistenza totale del circuito verificata con ohmetro; art. 346 allontanare persone, presidiare gli accessi, avvertire; art. 349 vietato il brillamento elettrico durante temporali; art. 350 attesa ≥ 10 minuti (60 per il non elettrico con dubbi); art. 351 passaggio di consegne: «numero dei colpi sparati e posizione dei fori»; art. 320 registro di carico e scarico dell'esplosivo prelevato e consumato nei vari cantieri. Il testo che ho letto è una citazione parziale con «omissis»; non è il testo della Gazzetta Ufficiale.
- Il D.Lgs. 624/96 è citato nel modello VdA come norma da rispettare [letto, E]; sul suo contenuto non ho letto il testo primario.

---

## 4. Piano di collegamento / innesco (tie-in)

Quello che ho trovato di certo, e quello che no:

- Contenuto minimo richiesto in legge: «sketches of the blast pattern including number of holes, burden, spacing, decks, and delay pattern» [letto, G]; «Blast layout plan (include magnetic north, hole layout / spacing, delays, initiation point, firing lines)» [letto, D Part M]; foglio BC, pagina 3 «Sketch of Shot / Layout: show the direction of North; distance to nearest structure; and timing», con due schemi in sezione «check off what you use» (sopraccarico, roccia, borraggio, carica principale, primer, spaziatori/decking, sottoperforazione) [letto, A].
- Il foglio HSE-S11 «Blast Specification Shothole Layout & Initiation Sequence» (HSES08) ha campi per numero di foro, tempo di innesco di ciascun foro, numero/intervallo di ritardo, valori di lead-in e di test del circuito, con colonne "target" e "actual", e firme di shotfirer e explosives supervisor [seconda mano — HTTP 403: https://www.agg-net.com/sites/default/files/attachments/documents/blast_specification_shothole_layout__initiation_sequence_hses08.pdf]. Non ho potuto vederne l'impaginazione.
- Software: in BlastLogic il «tie-up» è «a plan showing detonation times for each hole» [seconda mano]; il punto d'innesco è un **pentagono rosso** vicino al foro; i connettori pirotecnici sono linee tra fori (con modo "curva" solo per leggibilità, per non sovrapporli); i fili di rete elettronica hanno simboli e colori propri per tipo; le linee di tempo hanno frecce su ogni segmento e la "rosa" di tempo è un rombo; i ritardi vengono calcolati e mostrati una volta definiti connettori e punto d'innesco [letto, J]. Pannello "Edit timings": per ogni foro tempo di innesco e ritardo dal precedente [letto, J].
- Convenzione di etichette in un corso: ritardo in ms sopra il foro, ordine di sparo sotto [seconda mano, Penn State].
- Colori: i clip Nonel hanno colori diversi per ritardo; ritardi tipici dei connettori di superficie 5, 9, 17, 25, 35, 45, 65 ms [seconda mano, risultato di ricerca, fonti Penn State/manuale Nonel]; i codici colore variano per produttore (così dice la ricerca, [seconda mano]).
- Regola di mestiere: il ritardo fra file deve essere più lungo di quello fra fori nella fila [seconda mano, manuale Nonel su scribd].
- Metodi di collegamento nel testo [letto, Penn State]: tubi d'urto uniti con blocchetti di plastica che inseriscono ritardi; cordone detonante annodato; detonatori elettrici in serie/parallelo con fili di gamba e di linea; detonatori elettronici con numero seriale e codice a barre sparati per seriale secondo uno schema utente.
- [dedotto] Non ho trovato né un disegno standard né una norma che dica «frecce sì/no» o «colori X»: la pianta con ritardi scritti accanto ai fori è la forma comune, frecce e colori sono scelte del software o del produttore.

---

## 5. Esempi e modelli: dove stanno (con lo stato di lettura)

| Fonte | Che cosa è | Stato |
|---|---|---|
| BC Forest Safe «Blast Design Log» | modulo cartaceo 3 pagine, pre-compilabile | [letto] |
| WAC 296-52-725 (Washington) | modello minimo di registro | [letto] |
| HSA Irlanda «Drillers Blast Hole Log» | foglio del perforatore | [letto] |
| WA Resources Safety «Blast plan – general purpose» | piano + registro d'uso | [letto] |
| Regione Valle d'Aosta ordine di servizio art. 305 | documento di cava con norme | [letto] |
| HSA guida esplosivi in cava | testo guida | [letto] |
| 30 CFR 817.68 / Virginia 4VAC25-40-810 | elenco obbligatorio dei dati registrati | [letto] |
| DataBlast, BlastLogic (help online) | software | [letto] (BlastLogic: solo le pagine citate) |
| HSE-S11 HSES08, HSES09, HSES10 | moduli GB (IQ + HSE) | [seconda mano] (403) |
| SHOTPlus (Orica) | report di caricamento | [seconda mano], solo sotterraneo |
| Dyno Nobel, Austin Powder, MAXAM, O-Pitblast, ISEE Handbook, MSHA 56 | | non trovati/non letti (la ricerca MSHA non ha mostrato obblighi di registro per metallici/non metallici; il PDF OSMRE era troppo grande; Dyno Nobel 2010 compare nei risultati ma non l'ho aperto) |
| Manuali italiani per fochini (Golino 2000, tesi Polito/Polimi) | | solo titoli [seconda mano], non aperti |

---

## Ricorrenze

**Cosa fanno quasi tutti**
1. Il foglio è a **tabella con una riga per foro, in ordine di numero di foro** (A, C, I, e implicitamente D/G/H) — l'ordine non è quello di sparo; il ritardo è una colonna.
2. Colonne ricorrenti per foro: n. foro · profondità · carica (peso/tipo) · borraggio · ritardo/tempo · note (A, B, D, G, H, I).
3. **Pianificato e misurato stanno su due righe/due moduli**: profondità "intended" vs "actual" (C), "designed" vs "as-built" (I), pianificato vs reale in riconciliazione (J), "target/actual" (HES08, seconda mano).
4. Le **anomalie sono un vocabolario corto**: clay / cavity / broken / bottom / OK (C); wet / dry / can't load (A); mancati (D).
5. **La testa del foglio porta i dati di volata** (meteo, materiale, equipaggio, distanza strutture, sistema di innesco, test circuito, max kg per ritardo) e **il piede i totali** (kg totali, volume, powder factor, firma) (A, B, D, G, H).
6. Il **max esplosivo per ritardo** (8 ms nelle norme USA) e il **n. di fori per ritardo** sono sempre campi di testa (A, B, G, H, D).
7. **Una pianta/schizzo con nord, ritardi, punto d'innesco e distanza dalla struttura più vicina** è sempre richiesta (A, D, G).
8. **Più firme con ruoli diversi** (autore, fochino, approvatore; supervisore/shotfirer/perforatore) (C, D).
9. **Il controllo dell'altezza della colonna durante il caricamento** (filo a piombo) per cavità o eccesso è una pratica raccomandata (F).
10. **Il controllo del circuito** (resistenza/continuità) è nei fogli di testa (A, D) e in legge italiana oltre 15 mine (art. 343, nel testo VdA).

**Cosa fa uno solo e sembra buono**
- HSA, foglio del perforatore (C): **controllo dell'angolo a due tempi** (dopo 1 m e a fine foro) e **firma del perforatore sul proprio foglio**, separata da quella dello shotfirer.
- DataBlast (I): per ogni deck registra **chi** ha caricato, **con quale mezzo**, **quando**, e un **punteggio di affidabilità** del valore; il modello dati distingue anche prodotto sfuso da confezionato.
- BlastLogic (J): **tolleranze dichiarate** (massa, lunghezza di carica, borraggio) sul charge sheet del tablet e **fori abbandonati barrati** invece che cancellati; pianta colorata per errore di profondità.
- WA (D): **registro compilato entro 7 giorni**, riconciliazione scorte e «proposed changes to future blasts»; «Effective charge mass per delay (MIC)» come voce esplicita.
- Washington (B): **distanza scalata calcolata** e metodo con cui si sono misurate le distanze (laser, GPS, nastro…) e **date di calibrazione** dei sismografi.
- BC (A): la colonna note con **«can't load»** accanto a wet/dry; pagina 3 con le spunte «check off what you use» (primer, spaziatori, sottoperforazione) sul disegno del foro.
- Virginia (H): voce finale «**tutte le anomalie durante l'esecuzione e le azioni correttive**».
- Valle d'Aosta (E): il passaggio di consegne di fine turno richiede «numero dei colpi sparati e posizione dei fori» (art. 351, nel testo riportato) — è una frase di legge, non un campo di modulo.

Lacune esplicite: nessun esempio di foglio *compilato*; nessun modello italiano di «scheda di tiro» per foro; nessuna lettura di HES08, Dyno Nobel, Austin, MAXAM, ISEE, O-Pitblast; l'ordine di carico del caricatore non è documentato da nessuna fonte aperta.
