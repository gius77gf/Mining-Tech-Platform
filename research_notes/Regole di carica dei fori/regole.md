# Regole di carica dei fori ("loading rules" / "charge rules" / "charge standards") nei software di progettazione volate

Note di ricerca, solo «metà sul mondo». Nessun file del repository è stato aperto.
Legenda: **[letto]** = pagina primaria aperta con WebFetch; **[seconda mano]** = solo dallo snippet/riassunto di WebSearch (pagina non aperta o rifiutata — support.blastiq.com ha risposto **403** a WebFetch); **[dedotto]** = mio ragionamento sulle fonti.
Data: 02/12/2026.

## 1. Orica SHOTPlus / BlastIQ — che cosa è una "loading rule" e che cosa può dire

### Takeaway
In SHOTPlus una "loading rule" (o "graphical charging rule") è un profilo di carica a strati (deck) che viene scelto automaticamente per ogni foro in base a tipo di foro, materiale, diametro, temperatura, stato del foro e profondità massima; il profilo ha deck a lunghezza fissa e un deck "variabile" che assorbe il resto del foro. Le eccezioni (foro allungato, foro corto, foro bagnato) sono gestite con **tolleranze** (backfill tolerance, wet state tolerance) e con prodotti alternativi, non con regole scritte a mano per ogni foro.

### Cited Findings
- **[seconda mano]** Le "Graphical Charging Rules" vengono ordinate automaticamente per **tipo di foro, materiale, diametro, temperatura e stato del foro**; si può fissare una **lunghezza minima di deck** valida per tutte le regole, e una **"max hole depth"** definisce fino a quale profondità la regola si applica — [Loading Rules - Graphical Charging Rules](https://support.blastiq.com/hc/en-us/articles/4403082945305-Loading-Rules-Graphical-Charging-Rules) (pagina rifiutata con 403, contenuto da snippet).
- **[seconda mano]** Funzione "Test rules" per vedere quale regola si applica a ciascun foro; le regole si possono **riapplicare** dalla barra principale — [Reapply Loading Rules](https://support.blastiq.com/hc/en-us/articles/360020479893) e articolo sulle Graphical Charging Rules sopra (snippet).
- **[seconda mano]** Un caricamento **modificato a mano** è statico: le loading rules **non vengono riapplicate** quando cambiano le condizioni del foro — lunghezza, temperatura, stato d'acqua, diametro, tipo di foro, tipo di materiale. Orica raccomanda di usare le loading rules (non il caricamento manuale) quando le condizioni possono cambiare — [Charging - Manually Edited Loading](https://support.blastiq.com/hc/en-us/articles/900006240803-Charging-Manually-Edited-Loading) (snippet).
- **[seconda mano]** Se un foro caricato a mano viene **allungato**, il deck di fondo cresce finché non si supera la tolleranza, poi si aggiunge un **deck di backfill** per la lunghezza in più (BlastIQ Mobile e LOADPlus); **SHOTPlus aggiunge il backfill comunque**, indipendentemente dalle impostazioni — stessa fonte (snippet).
- **[seconda mano]** **Backfill tolerance**: è la differenza minima fra profondità di progetto e profondità reale oltre la quale si aggiunge il riempimento. Esempio citato: con tolleranza di 1 m il foro deve essere più lungo del progetto di **più di un metro** prima che venga inserito un deck di backfill. Le impostazioni differiscono fra SHOTPlus Standard e Premier — [Settings - Blast Properties](https://support.blastiq.com/hc/en-us/articles/360044491013-Settings-Blast-Properties) (snippet).
- **[seconda mano]** Per non aggiungere backfill su un certo tipo di foro si **spegne la backfill tolerance di quel tipo di foro** (la tolleranza è quindi per tipo di foro) — [SHOTPlus Release Notes 6.9.3-6.12.1](https://support.blastiq.com/hc/en-us/articles/35474900024473-SHOTPlus-Release-Notes-6-9-3-6-12-1) (snippet).
- **[seconda mano]** In BlastIQ Mobile la funzione loading rules inserisce automaticamente un deck di backfill in un foro che supera la Backfill Tolerance; il prodotto di backfill predefinito è "Stemming World", con la possibilità di sceglierne un altro nella sezione "Alternative back fill" — [Loading rules for BlastIQ Mobile](https://support.blastiq.com/hc/en-us/articles/360011234073-Loading-rules-for-BlastIQ-Mobile) (snippet).
- **[seconda mano]** **Foro corto**: quando il deck variabile si riduce a zero, **SHOTPlus sposta il deck variabile sul deck più basso rimasto**; BlastIQ Mobile invece richiede una **regola separata** per quelle profondità, che si applica ai fori di lunghezza **uguale o inferiore alla somma dei deck fissi, borraggio compreso** — stessa fonte BlastIQ Mobile (snippet).
- **[seconda mano]** "Minimum deck length for all rules" (in Blast Properties > Loading rules) **prevale** sul minimo della regola del profilo — [6.14.2 SHOTPlus Release Notes](https://support.blastiq.com/hc/en-us/articles/20650192033049-6-14-2-SHOTPlus-Release-Notes) (snippet).
- **[seconda mano]** **Foro bagnato**: nelle Graphical Charging Rules di SHOTPlus un foro è "wet" solo quando l'acqua misurata supera la **Wet State tolerance** del suo tipo di foro; una volta esportate a BlastIQ un foro era invece considerato bagnato con acqua misurata **> 0** — incoerenza dichiarata dalle note di versione come da correggere — [6.15.2 SHOTPlus Release Notes](https://support.blastiq.com/hc/en-us/articles/21522553774105-6-15-2-SHOTPlus-Release-Notes) / 6.14.2 (snippet; non so se sia stata corretta).
- **[seconda mano]** Esiste un **prodotto alternativo "wet side"** dentro una regola per foro asciutto, con un proprio minimo di lunghezza di deck ("Set the minimum deck length for wet sides loading, where a wet side alternative product is specified in a dry loading rule") — release notes SHOTPlus (snippet).
- **[seconda mano]** **Air deck**: ai fini del calcolo, a un deck d'aria viene assegnata la carica per metro del deck esplosivo sfuso adiacente maggiore (sopra o sotto) — release notes SHOTPlus (snippet).
- **[seconda mano]** Esiste un articolo dedicato a "Loading Rules Direct Initiation by Detonating Cord" (posizione dell'innesco/miccia nella regola) — [articolo 900006851763](https://support.blastiq.com/hc/en-us/articles/900006851763-Loading-Rules-Direct-Initiation-by-Detonating-Cord) (solo titolo).

### Inferences
- **[dedotto]** Il modello SHOTPlus è: *selezione della regola* (filtri su tipo/materiale/diametro/temperatura/stato/profondità massima) → *deck fissi + un deck variabile* → *tolleranze che decidono quando una differenza fra progetto e realtà diventa un'eccezione* (backfill sopra una soglia, wet sopra una soglia). La profondità reale entra perché la regola viene riapplicata al foro misurato; il caricamento manuale «congela» il foro.
- **[dedotto]** «Foro corto» non produce un errore in SHOTPlus: la regola si degrada (il variabile va a zero e si sposta sul deck più basso). In BlastIQ Mobile la degradazione non è automatica e serve una regola esplicita per l'intervallo di profondità corto.

### Gaps
- Non ho potuto leggere il testo primario di nessun articolo BlastIQ (403). Non ho trovato conferma documentata che la regola possa esprimere il **borraggio come multiplo del diametro o del burden**, la **carica a massa obiettivo**, la **lunghezza di colonna obiettivo** o il **powder factor obiettivo**: possibile ma non verificato.
- Non trovato il comportamento esatto della **posizione dell'innesco (primer)** nelle regole di superficie, né min/max di carica per foro.

## 2. Maptek BlastLogic — "charge rules", "charge plans", as-drilled

### Takeaway
In BlastLogic una charge rule è un oggetto **parametrico e scriptabile (JavaScript)**: una tabella di intervalli di lunghezza del foro e, per ciascuno, una lista di deck con un **metodo di dimensionamento** (rapporto variabile, lunghezza fissa, volume fisso, massa fissa, powder factor obiettivo, lunghezza sopra l'acqua). Lo script deve riempire **tutto** il foro. Il piano si ricalcola quando cambia la geometria del foro, ma su comando dell'utente ("Update Charge Plans"), con la scelta se sovrascrivere le modifiche manuali.

### Cited Findings
- **[letto]** Parametri di una charge rule: ognuno ha identificativo, etichetta, descrizione, flag "Tablet editing" (modificabile dal tablet in campo) e un tipo fra nove: Blast product, Blast product family, Boolean, Float (con intervallo ammesso e unità), Interval label, Select, Multi-select, String, Load table — [Create Charge Rule (2026)](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/charging/Design/create-charge-rule.htm).
- **[letto]** **Interval lengths table**: righe From/To sulla lunghezza del foro; l'ultima riga senza To vale per tutti i fori ≥ From. Cioè la regola sceglie una ricetta diversa per fasce di lunghezza — stessa pagina.
- **[letto]** **Metodi di dimensionamento dei deck** (colonna Quantity), ognuno con Amount e un Maximum opzionale — stessa pagina:
  - *Variable ratio*: rapporto di lunghezza per i deck inerti, rapporto di massa per i deck esplosivi; i deck variabili possono avere un massimo, e il foro deve avere almeno un deck variabile **senza** massimo;
  - *Fixed length* (m): «The sum of all fixed length decks must not exceed the minimum length specified in the Interval lengths table»;
  - *Fixed volume* (m³): lunghezza calcolata dal diametro del foro all'applicazione;
  - *Fixed mass* (kg): lunghezza calcolata da densità del prodotto e diametro; non disponibile per prodotti a densità indefinita;
  - *Target powder factor*: ogni deck esplosivo raggiunge il proprio obiettivo, da densità e diametro corrente, indipendentemente dagli altri deck;
  - *Length above water*: il tetto del deck sta una distanza fissa sopra la parte bagnata (di default la misura "wet sides"; lo script può calcolare un proprio livello d'acqua); «If the hole is dry, BlastLogic will exclude this deck from the resulting charge plan»; la sua lunghezza si riduce se manca spazio o se si raggiunge la massa obiettivo.
- **[letto]** «The script is responsible for calculating a set of decks that completely fill the hole with required blast products.» Per le regole "assisted" lo Script builder genera lo script dalla tabella, e l'opzione **"backfilling of short holes" è preselezionata** (la pagina non spiega che cosa faccia) — stessa pagina.
- **[letto]** Esempio ufficiale di script: `rule(params, hole)` riempie il 50% superiore di `hole.length` con borraggio (`params.stemming`) e il resto non allocato con esplosivo, **oppure con borraggio se `hole.params.water_condition` è impostato** — [Charge Rule Scripting Overview](https://help.maptek.com/blastlogic/2026/topics/quick-reference/charge-rule-api/scripting-in-the-charge-rule-api.htm).
- **[letto]** Prima di confermare si vede un'anteprima del piano (tabella e vista 2D del foro); applicando la regola si genera la charge sheet per il tablet; una regola pubblicata non si modifica (si clona) — Create Charge Rule.
- **[letto]** Se si cambia la geometria di un foro con regola applicata «you must update the charge plan to reflect that»: comando **Update Charge Plans** con due opzioni (aggiornare con la regola esistente o applicarne una nuova) e la casella **"Update manual plans"** «to overwrite manual changes with the applied charge rule»; per le charge sheet già emesse si sceglie se sovrascrivere o generarne una nuova — [Update Charge Plans](https://help.maptek.com/blastlogic/2026/topics/menus-and-tools/charging/Design/update-charge-plans.htm).
- **[seconda mano]** BlastLogic importa l'**as-drilled** dai sistemi di navigazione delle perforatrici e lo confronta col progetto; le regole si applicano «in qualunque fase» per produrre un piano per foro tenendo conto di numero e ordine dei deck, poi rifinibile foro per foro — [BlastLogic brochure "Consistent Predictable"](https://www.maptek.com/wordpress/wp-content/uploads/2022/12/BlastLogic_benefit_Consistent_Predictable.pdf) (riassunto di ricerca).
- **[seconda mano]** Osservazioni di campo registrate sul foro (faglie, scisti) possono far ricalcolare automaticamente il piano con carica nulla o ridotta; se farlo è una scelta del sito — [Forge, Innovative charge design, 2020](https://www.maptek.com/forge/march_2020/innovative_charge_design/).
- **[seconda mano]** Una regola di **scaled depth of burial** viene ricalcolata sulla posizione, geometria e geologia più recenti del foro, e può essere scriptata — [benefit study SDOB](https://www.maptek.com/wordpress/wp-content/uploads/2022/12/Maptek_BlastLogic_Scaled_depth_of_burial_for_optimal_blasts_benefitstudy.pdf).
- **[seconda mano]** BlastLogic 1.1 ha permesso di variare l'energy factor **dentro** un foro, non solo fra fori — [Maptek blog, new tools for drill & blast](https://maptek.com/blogs/new-tools-for-drill-blast).

### Inferences
- **[dedotto]** Il «borraggio come multiplo del diametro o del burden» non è un metodo nativo nella tabella, ma con un parametro Float e lo script si può scrivere qualunque formula; il vocabolario nativo è: fisso (lunghezza/volume/massa), variabile (rapporto, con massimo), obiettivo (powder factor), relativo all'acqua.
- **[dedotto]** La difesa contro i fori corti è doppia: le fasce di lunghezza (ricette diverse per fori corti) e il vincolo «somma dei deck fissi ≤ minimo della fascia», che rende impossibile una ricetta non soddisfacibile all'interno della sua fascia.

### Gaps
- Non trovato che cosa faccia esattamente l'opzione "backfilling of short holes", né come vengano segnalati gli errori quando una regola non è soddisfacibile.
- Non trovato un "tolerance" esplicito fra profondità di progetto e as-drilled in BlastLogic (equivalente alla backfill tolerance di SHOTPlus).

## 3. Datamine DataBlast e gli altri prodotti (Dyno Nobel, MAXAM RIOBLAST, BME BLASTMAP, O-Pitblast, Kirra, Strayos)

### Takeaway
DataBlast Pro ha il vocabolario più esplicito sulle **condizioni del foro**: una "conventional charge standard" è una **matrice fascia di lunghezza × tipo di foro (Dry / Wet / Dewatered)** con deck fissi e almeno un deck "floating", e la regola si riapplica **automaticamente** quando arriva una nuova misura del foro. Per gli altri prodotti la documentazione pubblica trovata non descrive un motore di regole per foro.

### Cited Findings
- **[letto]** Una conventional charge standard è «a matrix of definitions» per fascia di lunghezza del foro e tipo di foro; si possono definire quante fasce si vuole — [DataBlast Pro 2.10, Conventional Charge Standards](https://docs.dataminesoftware.com/DataBlast/Pro/2.10/K-System-Administration/Site-Maintenance/Conventional-Charge-Standards.htm).
- **[letto]** Tipi di foro: **Dry** («no water identified in the Measure Module»); **Wet** (acqua registrata in una misura col filo nel Charge Module; «generally loaded with a full-column pumpable bulk explosive»); **Dewatered** (profondità d'acqua registrata + flag "dewatered"; «may have a water resistant toe charge under a dry column charge», e la lunghezza della carica al piede «is modified by the recorded water or wet wall depth») — stessa pagina.
- **[letto]** Deck: esplosivo sfuso («fully couples the blast hole») o confezionato (diametro inferiore a quello del foro); inerti: aria, acqua, sacchi a gas, inerte, detriti di perforazione. Deck **Fixed** («Defined length or mass») e **Floating** (si espande «so that the standard covers the range of lengths»); ogni definizione deve avere almeno un deck floating. Lunghezza minima di un deck 0,1 m — stessa pagina.
- **[letto]** Vincoli di coerenza: ogni deck esplosivo deve contenere un booster o toccare un deck che lo contiene; deck esplosivi separati da un deck d'aria devono avere lo stesso ritardo; prodotti a coclea non si caricano sopra prodotti pompati; il primer (detonatore + booster o solo detonatore) si ancora a qualunque interfaccia fra deck — stessa pagina.
- **[letto]** Sul borraggio: «the powder factor often increases if a fixed stemming is loaded», e un deck inerte floating può controllare questa variazione — stessa pagina.
- **[seconda mano]** La charge rule è una **copia** della standard specifica per il pattern; riapplicarla a mano «Not required if there is new measured data for a hole, because the charge rule is automatically reapplied» — [DataBlast 2.14, Set or change the charge standard](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/G-Charge-Module/Set-or-Change-the-Charge-Standard-for-a-Charge-Pattern.htm) (snippet).
- **[letto]** Modifiche alla standard non toccano una regola già applicata a un pattern; si può modificare la carica di singoli fori; con standard **G-Blast** (strati di carbone attraversati) né la regola né il singolo foro si possono modificare — [DataBlast 2.14, Charge module](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/G-Charge-Module/Charge-Module.htm); la selezione mostra le standard che combaciano col **diametro del foro** (snippet di [Set or change the charge standard](https://docs.dataminesoftware.com/DataBlast/Pro/2.14/G-Charge-Module/Set-or-Change-the-Charge-Standard-for-a-Charge-Pattern.htm)) [seconda mano].
- **[letto]** G-Blast: diametro di perforazione ±10%, "Integrated Backfill", "Minimum Charge Length for Dewatered"; la lunghezza carica nei fori dewatered «is calculated based on measured water depth»; i fori che non intersecano uno strato usano la conventional standard indicata in "Charge Standard if no Strata Intersections" — [Maintain G-Blast Charge Standards (2.13)](https://docs.dataminesoftware.com/DataBlast/Pro/2.13/K-System-Administration/Site-Maintenance/Maintain-G-Blast-Charge-Standards.htm).
- **[seconda mano]** MAXAM **RIOBLAST** definisce i piani di carica, la temporizzazione e il **profilo di densità dell'esplosivo sfuso per ogni strato di roccia lungo il foro**; in campo l'app X-Logger registra borraggio reale e condizioni del foro mentre l'unità di sensibilizzazione carica secondo il piano — [MAXAM, Digitalization X-Energy](https://www.maxamcorp.com/en/newsinsights/news/digitalizationanessentialpartofxenergy).
- **[seconda mano]** BME **BLASTMAP**: modulo di caricamento del foro (carica, booster, sistema d'innesco) capace di progettare fori a deck multipli; nel calcolatore il borraggio è un **dato d'ingresso**, non una regola calcolata — [Mining Weekly / BME, Blast planning taken to new heights](https://bme.co.za/blast-planning-taken-to-new-heights/); [E&MJ, Tools for better blast planning](https://www.e-mj.com/departments/operating-strategies/tools-for-better-blast-planning/).
- **[seconda mano]** Dyno Nobel (Nobel Fire / DynoConsult), O-Pitblast, Kirra, Strayos: **nessuna documentazione pubblica trovata** sulle regole di carica per foro (una ricerca su O-Pitblast è stata interrotta da un errore dello strumento; una su Kirra ha restituito solo risultati estranei).

### Inferences
- **[dedotto]** DataBlast distingue tre stati d'acqua (asciutto, bagnato, prosciugato) invece di un booleano, e lega la lunghezza della carica al piede alla **profondità d'acqua misurata**: è il caso più esplicito di «regola che legge la misura del foro».

### Gaps
- Nessuna fonte primaria per O-Pitblast, Kirra, Strayos, Dyno Nobel, RIOBLAST, BLASTMAP sul vocabolario delle regole.
- DataBlast: non trovato come si comporta un foro più corto della somma dei deck fissi della sua fascia.

## 4. Regole esplicite per fori corti / più profondi del progetto e valori tipici

### Takeaway
Le regole documentate per il foro **più profondo** del progetto sono di **riempimento al fondo (backfill)** oltre una tolleranza (SHOTPlus); per il foro **corto** la carica si riduce assorbendo la differenza nel deck variabile/floating, con ricette diverse per fasce di lunghezza (BlastLogic, DataBlast) o una regola separata (BlastIQ Mobile). I valori tipici di borraggio pubblicati sono 20×D o 0,7–1,2×B.

### Cited Findings
- **[seconda mano]** Foro più profondo: backfill oltre la tolleranza (esempio 1 m), per tipo di foro, prodotto di backfill sceglibile — vedi sezione 1 ([Blast Properties](https://support.blastiq.com/hc/en-us/articles/360044491013-Settings-Blast-Properties)).
- **[seconda mano]** Foro corto: variabile → 0 e spostamento sul deck più basso (SHOTPlus); regola separata per fori ≤ somma dei deck fissi borraggio compreso (BlastIQ Mobile) — [Loading rules for BlastIQ Mobile](https://support.blastiq.com/hc/en-us/articles/360011234073-Loading-rules-for-BlastIQ-Mobile).
- **[seconda mano]** In Maptek **Vulcan** (sotterraneo, ventagli) se la lunghezza minima di carica più il borraggio desiderato superano la lunghezza del foro, il **borraggio viene ridotto** per far stare il foro — [Vulcan, Load Ring](https://help.maptek.com/vulcan/2026/topics/Underground/Explosives_Loading/Underground_LOAD_RING.htm) (snippet; la pagina aperta non ha restituito il paragrafo). Nota: è la scelta opposta (sacrificare il borraggio) rispetto a ridurre la carica.
- **[seconda mano]** Caricare un foro troppo profondo spreca esplosivo e può aumentare le vibrazioni — [OSMRE, Module 5](https://www.osmre.gov/sites/default/files/inline-files/Module5.pdf).
- **[seconda mano]** Valori tipici: borraggio **≥ 20×D oppure 0,7–1,2×B**; burden 25–40×D; sottoperforazione 3–15×D — [Dyno Nobel, Blasting and Explosives Quick Reference Guide 2010](https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_1/Dyno%20Nobel%202010.pdf).
- **[seconda mano]** Borraggio **0,5–1,0×B, tipicamente 0,7×B** — [OSMRE, Rules of Thumb 2016](https://www.osmre.gov/sites/default/files/inline-files/5rulesofThumb2016.pdf).
- **[seconda mano]** Borraggio = burden in roccia compatta, ridotto verso 0,7×B in roccia fratturata o stratificata; sottoperforazione = 1/3 del borraggio — [NPS, Explosives handbook ch. 7/8](https://www.nps.gov/parkhistory/online_books/npsg/explosives/Chapter8.pdf).
- **[seconda mano]** La massa nel foro è carica lineare × lunghezza caricata, e il foro non è mai tutto carico — [Penn State MNG230, 8.3.1 Bench Blasting](https://courses.ems.psu.edu/mng230/node/869).

### Inferences
- **[dedotto]** Il valore «carica di fondo = 1,3×B» (Langefors) **non è stato confermato** da nessuna fonte trovata: va trattato come non verificato.
- **[dedotto]** Le tre famiglie di risposta al foro fuori misura sono: (a) riempire il di più (backfill), (b) assorbire la differenza nel deck variabile riducendo la carica, (c) ridurre il borraggio (Vulcan sotterraneo). Nessuna fonte documenta un **errore/rifiuto** esplicito quando la regola non è soddisfacibile: i prodotti degradano o chiedono una regola diversa.

### Gaps
- Non trovata nessuna regola documentata «aumenta il borraggio se il foro è corto».
- Non trovata la carica di fondo 1,3×B né 0,3×B nei documenti dei fornitori.

### Tabella: parametro di regola → prodotti che lo offrono (secondo le fonti trovate)

| Parametro / capacità della regola | SHOTPlus / BlastIQ | BlastLogic | DataBlast Pro | Altri |
|---|---|---|---|---|
| Selezione automatica per tipo foro / materiale / diametro / temperatura / stato | sì [seconda mano] | via parametri e script [dedotto] | diametro e tipo Dry/Wet/Dewatered [letto/seconda mano] | — |
| Ricette diverse per fasce di lunghezza del foro | "max hole depth" [seconda mano] | Interval lengths table [letto] | fasce di lunghezza [letto] | — |
| Deck a lunghezza fissa | sì [seconda mano] | sì [letto] | Fixed (lunghezza o massa) [letto] | — |
| Deck a massa fissa | non confermato | sì [letto] | sì [letto] | — |
| Deck a volume fisso | non confermato | sì [letto] | — | — |
| Deck variabile che assorbe il resto del foro | sì [seconda mano] | Variable ratio, con massimo [letto] | Floating, obbligatorio [letto] | — |
| Powder factor obiettivo per deck | non confermato | sì [letto] | PF solo mostrato [letto] | — |
| Borraggio come multiplo di D o B | non confermato | solo via script [dedotto] | non trovato | — |
| Backfill sul foro più profondo con tolleranza | sì, per tipo foro [seconda mano] | "backfilling of short holes" (non spiegato) [letto] | "Integrated Backfill" in G-Blast [letto] | — |
| Comportamento foro corto | variabile → 0 e spostamento [seconda mano]; regola separata in Mobile [seconda mano] | fasce + vincolo somma fissi ≤ minimo fascia [letto] | non trovato | Vulcan UG: borraggio ridotto [seconda mano] |
| Prodotto diverso se foro bagnato | prodotto alternativo "wet side" + wet tolerance [seconda mano] | script su `water_condition` [letto] | standard Wet separata [letto] | — |
| Deck legato al livello d'acqua misurato | — | Length above water [letto] | carica al piede = profondità acqua (Dewatered) [letto] | — |
| Air deck | sì (massa/m dal deck adiacente) [seconda mano] | prodotti inerti [dedotto] | aria, acqua, gas bag [letto] | — |
| Lunghezza minima di deck | sì, globale che prevale [seconda mano] | — | 0,1 m [letto] | — |
| Posizione del primer/booster | articolo su miccia detonante [seconda mano] | — | ancorato a interfacce, vincolo booster per deck [letto] | BLASTMAP: booster e innesco [seconda mano] |
| Riapplicazione su misura nuova | riapplica regole; manuale congelato [seconda mano] | manuale ("Update Charge Plans") [letto] | automatica [seconda mano] | RIOBLAST: X-Logger registra il reale [seconda mano] |
| Override manuale per singolo foro | sì, e poi non si riapplica [seconda mano] | sì, sovrascrivibile con "Update manual plans" [letto] | sì (non per G-Blast) [letto] | — |
| Regola scriptabile | — | JavaScript [letto] | — | — |
| Profilo di densità per strato di roccia | — | energy factor variabile nel foro [seconda mano] | strati G-Blast [letto] | RIOBLAST [seconda mano] |
| Parametri modificabili in campo (tablet) | BlastIQ Mobile [seconda mano] | "Tablet editing" per parametro [letto] | — | — |

Celle «—» = nessuna fonte trovata, non «non esiste». O-Pitblast, Kirra, Strayos, Dyno Nobel: nessuna fonte sul vocabolario delle regole.
