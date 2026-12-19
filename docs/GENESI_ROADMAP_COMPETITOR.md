# Genesi — dove siamo vs i big, e cosa aggiungere (roadmap con fonti)

Data: 2026-07-21 · Per Giuseppe (parte semplice) e per lo sviluppo (parte
tecnica). Richiesta del fondatore (21/07): «voglio raggiungere il loro livello,
magari qualcosa in meno, ma non ci dobbiamo allontanare tanto». Confronto di
Genesi con i principali software di blast-design + **roadmap concreta di
funzioni**, ordinata per impatto/fattibilità, distinguendo cosa si può fare
**nel browser** (client) e cosa richiede un **backend**.

> Metodo: ricerca web sui competitor e sulla letteratura (fonti in fondo) +
> verifica di cosa Genesi ha GIÀ leggendo il codice (`apps/genesi/genesi.html`).
> Le affermazioni sui competitor vengono dalle loro pagine/articoli; le
> raccomandazioni sono nostre.

> ⛔ **RILETTO E CORRETTO IL 12/09 (unità 128) — QUESTO DOCUMENTO ERA
> INVECCHIATO SUI DUE PUNTI PIÙ IMPORTANTI CHE PROPONEVA.** Stavo per aprire
> un cantiere su "P0.2 Signature-hole": grep prima di scrivere codice
> (`grep -n "sommaRitardata\|ondaDaCsv" apps/genesi/genesi-data.js`) ha
> trovato la funzione già scritta, testata (2 test, 40 asserzioni in
> `run-kpi.mjs`) e
> **wired in pagina** (`sigFile`/`sigImport`/`sigRender`, con tanto di testo
> che cita "il metodo dei big (Orica AVM)"). Controllando per lo stesso
> motivo anche P0.1 e P1.1: **entrambe fatte pure loro**
> (`confrontoPerForo` con un pannello vero "Foro per foro — progetto aperto
> contro consuntivo"; `h.burdenVero` da `distanzaDaSpezzata` sul fronte 3D,
> con la riga rossa/ambra quando si scosta dal nominale). Tre "gap" su
> sei di questo documento erano già chiusi, e nessuno aveva aggiornato la
> riga che li proponeva — è la regola di CLAUDE.md *"chi chiude un'unità
> aggiorna la riga del documento che gliel'aveva proposta"*, qui violata da
> chi (unità imprecisate, prima del 12/09) le ha chiuse senza tornare qui.
> Il documento sotto è stato **riscritto per riflettere lo stato vero**,
> non solo annotato: la versione originale del 21/07 proponeva P0.1/P0.2
> come "da fare" e la Sintesi le chiamava "il gap più grande" — chi avesse
> letto solo quelle due righe avrebbe aperto un cantiere su lavoro fatto.

## ⛔ 26/11 — Dove sta davvero il distacco dai concorrenti, rimisurato sul codice (e il piano che ne segue)

*Richiesta del fondatore, 26/11: «dobbiamo trovare il modo di portare Genesi
al livello dei concorrenti». Fonti: la ricerca approfondita dello stesso
giorno (`reports/Genesi formati di scambio cava.md`) e il delta fatto
aprendo le funzioni (`docs/RICERCA_CONTINUA_GENESI.md`, sezione 26/11).*

**In due righe (per Giuseppe).** Sui CALCOLI Genesi regge il confronto: la
sintesi qui sotto resta vera. Il distacco è altrove, in due posti che questo
documento finora non nominava: **(1) in Genesi tutti i fori di una volata
sono uguali** — una sola profondità, una sola carica, un solo borraggio, un
solo diametro, una sola inclinazione — mentre in ogni programma concorrente
ogni foro ha i suoi valori, ed è lì che un tecnico lavora tutti i giorni;
**(2) Genesi non entra nel passaggio di file della cava** (GPS, perforatrice,
sonda), perché non sa dove si trova nel cantiere.

**Che cosa è stato deciso il 26/11.** Il punto (2) — l'aggancio al cantiere e
gli scambi di file — è **rimandato dal fondatore** (decisione 32), e file
veri di strumenti non ce ne sono. Resta il punto (1), che non ha bisogno né
di file né di aggancio, ed è la base di tutto il resto: una tabella di fori
da scambiare ha senso solo se i fori possono essere diversi.

### La prova del punto (1), perché nessuno lo riscopra a parole
- I parametri sono del PROGETTO: `D2.prof`, `D2.kg`, `D2.stem`, `D2.diam`,
  `D2.incl` (campi `dH`, `dKg`, `dStem`, `dD`, `dIncl` della scheda).
- Le proprietà che il codice scrive su un singolo foro sono posizione, tempi
  e misure derivate (`mx`, `my`, `tDet`, `tMano`, `relief`, `burdenLoc`,
  `burdenVero`…): nessuna carica, nessuna profondità.
- `micFinestra(holes, kg)` riceve UN `kg` per tutta la volata; il piano di
  carico (`genesi_piano_carico.csv`) e l'XML scrivono la stessa profondità e
  la stessa carica su ogni riga.
- Quanto è largo il lavoro, contato: `D2.kg` compare 48 volte nella pagina,
  `D2.prof` 41, `D2.stem` 44, `D2.diam` 25, `D2.incl` 14. Non è un'unità, è
  un cantiere a fette.

### Il piano, a fette che non rompono niente
Regola del fondatore rispettata: **le formule non si toccano** — cambia
quali numeri ricevono. Ogni fetta lascia i progetti esistenti identici,
perché un foro senza valori suoi continua a usare quelli del progetto.

| Fetta | Che cosa | Che cosa vede l'utente |
|---|---|---|
| F1 ✅ 26/11 | Il foro può portare valori suoi (carica, profondità, borraggio), letti da una funzione sola che ripiega sul progetto (`valoreDiForo`); salvati e riaperti col progetto; il piano di carico li scrive già riga per riga | Niente ancora (nessun comando per darli: è F3). Provato che i progetti esistenti escono identici |
| F2 ✅ 26/11 (i conti) | La carica massima per ritardo (MIC) ✅ 26/11 somma le cariche VERE dei fori (`micFinestra`, identica alla cifra senza cariche proprie). La carica totale vera ✅ 26/11 nel report e nella scheda volata (`scartoCaricheProprie`); anche nella scheda dei costi e nel registro per Sentinella (stesso giorno); e nel campo «Esplosivo totale», che ora regge nei due versi; e nella scheda dei numeri principali (quando i fori in pianta sono quanti la griglia): tutti e sei i punti che mostrano la carica totale dicono lo stesso numero. Volume servito e consumo specifico per foro ✅ 26/11 (piano di carico e mappa a colori). Metri perforati veri ✅ 26/11. Resta solo la domanda di modello, decisione 33: frammentazione e simulazione 3D prendono una carica sola per la volata. ⛔ Per strada: la maglia non si rigenera più a ogni parametro toccato (prima un ritocco al borraggio cancellava i fori modificati a mano) | I numeri della scheda seguono i fori modificati |
| F3 ✅ 26/11 | Il comando: nella scheda del foro tre campi (carica, profondità, borraggio); con più fori scelti (Maiusc+clic) la scheda è quella della selezione e ciò che si scrive vale per tutti. Un valore uguale a quello del progetto non resta «proprio» (il foro torna a seguirlo); il borraggio non può essere più lungo del foro (tutto o niente); «↺ valori del progetto» li toglie in un colpo; si annulla; coi fori bloccati non si scrive. Sulla pianta un foro con valori suoi ha un rombo (una forma, non un colore). Accanto alla X50 prevista compare «foro tipo» finché la frammentazione non legge le cariche per foro (decisione 33) | Il gesto che ogni concorrente ha: c'è. ⚠️ Limite dichiarato: i tre campi sono nella scheda sotto la tela, non ancora in una tabella (F4) |
| F4 ✅ 26/11 | Tabella dei fori sotto la scheda del foro (si apre e si chiude): una riga per foro con numero, x, spalla, ritardo, carica, profondità, borraggio. Le tre ultime si scrivono nella cella con la STESSA regola della scheda (`applicaValoreForo`); si ordina per ogni colonna (l'ordine è della vista: i fori non si spostano); toccando il numero si apre la scheda di quel foro; i fori con valori loro hanno il rombo. A 430 px ci sta intera; sotto i 380 px restano a schermo le tre colonne che si scrivono | La vista che un tecnico si aspetta: c'è. ⚠️ Limiti dichiarati: x, spalla e ritardo nella tabella si leggono soltanto (si cambiano dalla scheda); nessun incolla da foglio di calcolo; con molti fori la tabella aperta si ridisegna intera a ogni modifica — ⏱️ **misurato il 10/12 con 180 fori** (30 per fila × 6 file, il massimo): ogni cella scritta formattava 900 numeri con un formattatore nuovo per numero; `perCampo` e `gfix` ora tengono il formattatore da parte e la loro parte del profilo scende da ~140 a ~10 ms ogni cinque celle (stessa uscita alla lettera, provata in run-kpi). Resta il costo della pagina ridisegnata (1.835 nodi, il fuoco ridato alla cella), non toccato |
| F5 ✅ 26/11 (i file) | Piano di carico CSV ✅ (F1). **Piano d'innesco XML ✅ 26/11**: ogni `<Hole>` porta i suoi valori, il progetto è dichiarato a parte, e il file si rilegge (i valori per foro tornano sui fori per posizione; ciò che non torna si conta). DXF dei fori: porta solo posizione e diametro, niente da correggere. **`.volata.json` ✅ 26/11**: ogni foro esce con la sua carica, la sua profondità e (se suo) il suo borraggio. **Resta** la scena 3D: la simulazione usa il foro tipo e lo dichiara («◆ foro tipo»); farle usare i valori di ogni foro è la decisione 33. Dal 05/12 la **scheda del singolo foro** nella scena (vista raggi-X) dice i valori di quel foro, segnati «◆ suo», e che la scena lo simula col foro tipo: prima scriveva la carica del progetto anche su un foro con la sua (`schedaForo3D`) | I file che escono dicono la verità: tutti e tre |
| F6 ✅ 26/11 | **Diametro per foro ✅ 26/11**: quarto campo nella scheda del foro (e in tabella sugli schermi larghi); lo leggono la capienza del foro, il cerchio nel DXF, il piano d'innesco XML, il file di scambio e il salvataggio. Le previsioni restano sul diametro del progetto. **Inclinazione per foro ✅ 26/11** (F6b): quinto campo nella scheda del foro (e in tabella sopra i 560 px); è geometria — sposta il piede di QUEL foro sulla pianta (lunghezza × seno, coi valori del foro: prima valeva la profondità del progetto per tutti) e ruota il foro nella scena 3D; va nel piano d'innesco XML (e torna rileggendolo) e nel file di scambio; tutti e due ora portano anche l'inclinazione del PROGETTO e la rileggono (prima nessuno dei due la scriveva). Nessun conto di carica la usa; la gittata resta su quella del progetto (decisione 33) | Fori di contorno più piccoli: c'è. Fori di prima fila più inclinati, o raddrizzati dove il fronte rientra: c'è |

### Dopo, nell'ordine in cui conviene
1. **Nuvola di punti LAZ** — è il formato con cui esce di default
   OpenDroneMap; oggi Genesi lo rifiuta (con un messaggio chiaro) e legge
   solo LAS. ⏱️ *Il 26/11 a sera: «non dipende da nessuna decisione» era
   sbagliato.* Leggerlo vuol dire far entrare un decodificatore di terzi:
   è la **decisione 34**. Fatto intanto ciò che non dipende da lei: il
   lettore LAS provato su nove file veri, e i nove LAZ gemelli riconosciuti
   e mai letti come punti. **Dal 27/11 anche il lettore PLY** (la via che
   il messaggio del LAZ indica) è provato su 21 file scritti da `plyfile`:
   ne leggeva male 7 in silenzio (punti presi dai byte di un altro elemento,
   colori a 16 bit e in virgola mobile sbagliati), corretti.
2. **DXF: tutte le curve e i blocchi inseriti ✅ 26/11** — ARC, cerchi,
   ellissi, spline e tratti ad arco delle polilinee entrano come spezzate
   che non si scostano dalla curva vera più di 2 cm; e i **blocchi inseriti si esplodono**: il
   contenuto entra dove il disegno lo mette (punto base, scala anche diversa
   sui due assi, specchio, rotazione, blocchi dentro blocchi, schiere), con
   la freccia degli archi misurata nel mondo. 51 campioni scritti da ezdxf,
   geometria esatta come verità. Dichiarati e non letti: riferimenti
   esterni (il contenuto sta in un altro file), attributi e testi, retini,
   quote, e le spline scritte coi soli punti di adattamento (la curva non è
   nel file: la pagina dice di convertirle in polilinea). Del disegno non
   resta fuori nessuna LINEA. **E dal 27/11 è provato anche lo scrittore**:
   il disegno che Genesi esporta è letto da ezdxf senza errori (nove casi,
   `dxf-nostro-da-cad.mjs`); la prima lettura ha trovato e fatto correggere
   i nomi con gli accenti storpiati e i testi vuoti.
3. **Aggancio al cantiere e scambio dei fori** (decisione 32, rimandata).
4. **Pezzatura da foto** (P2.1 qui sotto) e **modello ML** (P2.2): restano
   dove stavano.
5. **Seconde passate del 30/11** *(punto 4 del piano del fondatore: scatti guardati, comandi premuti)*:
   - **sparo nel 3D**: i getti dai colletti si fondono in una fascia invece di restare una fila di «pillole»
     (`__genesi.getti`, banco `genesi-sparo-cumulo-polvere`); la polvere prende il colore della roccia
     (`tintaPolvere`); il drone si allontana finché vede tutto il fronte, anche su volate da 105 m
     (`genesi-camere-3d`). Restano del fondatore le **decisioni 42 e 43** (polvere a fine sparo, forma del box). Riguardato nelle quattro
     modalità coi fori a 12° (drone e lato, 0,6/1,8/9 s): nessun difetto nuovo;
   - **pianta**: snap al **punto medio** dei segmenti (`puntoSnapDisegno`); la selezione di tanti fori insieme
     chiede di cambiare un gesto → **decisione 44**; ruotare/scalare i fori resta escluso di proposito (G57);
   - **comandi senza banco**: dei 89 bottoni con un id, 16 non comparivano in nessun banco di Genesi; i due che
     cambiano il progetto («↺ calcolato», «allinea») hanno adesso `genesi-ispettore-foro.mjs`. Lo strumento «piede»
     è coperto per meccanismo (`activeProf`, provato in run-kpi); «Leggi da Campo» esiste solo col database vero. ⏱️ *09/12, ricontati: 106 bottoni con un id, 12 mai nominati da un banco. I tre della finestra «Misura dalla foto» (Annulla l'ultimo punto, Togli i riferimenti, Più stretto) sono adesso in `genesi-foto-tocco.mjs`; sei dei nove rimasti aprono soltanto un file (`$('…').click()` sul campo nascosto) e quel campo è caricato da almeno un banco (`fileIn` 4, `btnExport` 2, `sigFile` 2, `meshIn` 2, `dxfImportFile` 1, `sitoFile` 1); restano «piede» (per meccanismo) e «Leggi da Campo» (solo col database vero).* ⏱️ *17/12, ricontati allargando la domanda a campi e tendine (non solo bottoni): **207** comandi con un id, **17** mai nominati da un banco. Quasi tutti sono campi del pannello di progetto letti in blocco da un elenco (`dB…dDev`) e provati dai banchi che salvano e riaprono; scoperti davvero erano tre: la tendina del passo della griglia (adesso `genesi-griglia-aggancio.mjs`) e le due tendine della conferma d'import dei referti, provenienza e riferimento (adesso `genesi-sito-provenienza.mjs`). E la tendina del passo delle isocrone la sceglieva già un banco senza mai chiedere se il passo cambiasse il disegno: adesso lo chiede (`genesi-isocrone-etichette.mjs`).*
   - **finestra «Approfondimento»** (esplosivo, innesco): stava sotto la barra in basso, e «3D» cambiava schermata
     dietro di lei → sopra la barra, banco `genesi-approfondimento.mjs` sui quattro bottoni che la aprono;
   - **testi**: accenti nel catalogo esplosivi e nei consigli del pannello KPI (prova in run-kpi); la riga in cima
     alla scheda del foro non stacca più l'unità dal numero a 320 px;
   - **scheda volata**: con una fila sola «Timing inter-fila» non giudica più (era un rosso su file che non esistono,
     contato fra i gravi) → `unaFilaSola`;
   - **fori inclinati**: la «profondità» fa due mestieri (altezza del gradone e lunghezza del foro), e a 30° il foro
     del 3D finisce sopra il piano → **decisione 45**; toccato un foro, la sua scheda resta fuori dallo schermo
     (0 campi su 8 a 320 px, 3 su 8 anche al computer) → **decisione 46**.
6. **Seconde passate del 01/12**:
   - **pianta, agganci CAD**: all'**incrocio** di due linee (`intersezioniDisegno`), al **piede della
     perpendicolare** dall'ultimo punto del tratto (`piediPerpendicolari`), interruttore **«Ortogonale»**
     (`puntoOrtogonale`); banco `genesi-snap-estremo.mjs` da 10 a 21 prove. La tabella CAD in
     `docs/RICERCA_GENESI_CAD.md` è riallineata: la griglia nascondibile c'era già (G34), l'array dei fori è la
     maglia, il colore per livello è una scelta; le **quote** → ricerca + **decisione 48** (righello);
   - **polvere che sfuma**: misurata su 18 scatti, il bordo netto non c'è più (29/11) → non è un lavoro da fare
     (`docs/PIANO_FISICA_SPARO.md`, parte 2);
   - **guida «?» del 3D**: dice i gesti del dito sul telefono e non usa gergo;
   - **Progetto 2D**: annulla e ripeti vanno a capo insieme; **tendine**: strumento nuovo
     `genesi-tendine-misura.mjs`; le tendine lunghe a tutta riga nel 2D (voci tagliate da 105 a 26) e quella
     dell'esplosivo del 3D su una riga sua (da 37 a 14); i nomi lunghi del catalogo → **decisione 49**.
7. **Seconde passate del 03–05/12** (dopo la richiesta del fondatore di causa ed effetto):
   - **causa ed effetto**: le leve dello sparo misurate una per una (`docs/GENESI_CAUSA_EFFETTO.md`); il foro che
     esce dalla parete e il borraggio collegati; le cinque leve «da verificare» confrontate col manuale di Konya
     (letto) → **decisioni 80, 81, 83**; l'indice di uniformità contro una fonte aperta letta → **decisione 85**;
     il cumulo al piede della parete nuova → **decisione 84** (domanda sul mestiere);
   - **pianta**: guida di allineamento anche in X (colonna), oltre alla Y (G56); la riga «guide di allineamento»
     della tabella CAD è chiusa;
   - **scena 3D**: il cumulo senza gli strati della parete; la guida rapida «?» che a 320×640 aveva il «Chiudi»
     sotto la barra (`genesi-guida-rapida.mjs`);
   - **file scritti da un altro** (metodo del 26/11): il «Fronte 3D» con una parete di trimesh
     (`campioni/mesh-da-trimesh`) — il GLB senza normali usciva nero, la frase contava 12 fori su 24, il modello con
     Z in alto si spacciava per importato (`genesi-fronte-importato.mjs`, asse → **decisione 86**); il visore con
     i 9 LAS di laspy e i 21 PLY di plyfile — il ritaglio «tutto» perdeva i punti sul bordo anche nel file
     esportato, il GLB usciva sdraiato, una superficie si contava in vertici invece che in triangoli
     (`genesi-visore-las.mjs`); DXF e XML esportati riletti da ezdxf e da Python: identici;
   - **controlli senza difetti**: le 29 righe della scheda e la tabella dei fori a 430 px, le cinque finestre e la
     Home a 430 px, ogni bottone che produce un file (10 nomi) ha un banco o una funzione provata.
   - **giro completo dei banchi di Genesi** (05/12, sulla copia di `6d406fc9`, 1h39): 206 a posto, zero KO nelle
     passate sane; l'unica caduta era una **controprova che crollava** — tolta la guardia, «Avvia simulazione» con la
     spalla nulla fa morire la scheda del browser, e il banco non lo contava come KO (`genesi-maglia-assente.mjs`).
     Il prodotto è al riparo: la spalla entra nella scena solo dopo la guardia;
   - **Home a 320 px**: gli elenchi «Le tue volate» e «Drone & rilievi 3D» scorrevano con la barra di sistema
     (15 px, grigia) invece di quella del core (9 px) — `genesi-home-barra-elenchi.mjs`, che misura con le barre
     ACCESE perché Playwright le nasconde a ogni altro banco. Limite dichiarato: sul telefono Android la barra è
     sovrapposta e compare solo scorrendo;
   - **visore nuvola al telefono**: il pannello copriva l'80 % della vista (iPhone SE) e il fronte usciva ai lati
     (distanza fissa pensata per uno schermo largo). Adesso foglio in basso, proiezione spostata nella parte libera
     e distanza adattata — anche sul computer, dove il pannello copriva il capo sinistro
     (`genesi-visore-inquadra.mjs`). Con una nuvola LAS il ritaglio mosso dai cursori resta coerente (scatola,
     misure, «Esporta» raggiungibile): nessun difetto.
   - **simulazione 3D al telefono** (emulazione con tocco, misurata con `elementFromPoint`): bussola e scala stavano
     sotto la barra in basso (`genesi-hud-telefono.mjs`); le quattro camere erano nascoste sotto i 760 px dal primo
     giorno del repository, senza una ragione scritta — adesso una riga sotto la barra in alto, etichette intere,
     «Modella fronte» resta solo su computer (`genesi-camere-telefono.mjs`); il popup del foro e la legenda delle
     quote stavano sotto la barra del tempo, e sul computer la legenda dei raggi-X copriva «Modella fronte»
     (`genesi-hud-legende.mjs`). Limite dichiarato: su iPhone SE con raggi-X e quote accese le due legende si
     sovrappongono di ~34 px.
   - **telefono in orizzontale** (iPhone 12 750×340, Pixel 5 802×293): vista 3D di 51 px, camere sopra la barra
     del tempo, parametri aperti in mezzo. Modo «schermo basso» (`@media (max-height:500px)`): barra in basso
     compatta, barra del tempo su una riga, camere in riga, parametri dal loro bottone — vista 108 e 61 px, nessun
     comando coperto (`genesi-schermo-basso.mjs`); e le legende stanno un piano sotto i comandi, perché lì non
     trovano un posto che non copra un bottone.
   - **06/12, secondo giro completo** (sulla copia di `05946fa7`, 220 passate, 1h40): un solo KO vero — le camere del
     telefono alte 40 px e a 8 dal bordo (la casa vuole 44 e 12). Corrette; con la riga più alta la legenda delle
     quote su iPhone SE restava sotto la barra del tempo per mezzo pixel, e ora entra nel varco stringendo il respiro
     (controprova `--controprova=varco`);
   - **06/12, i file che escono, aperti**: il piano d'innesco XML diceva «1 valori del progetto NON sono leggibili»
     senza dire quale — ora singolare e nominato (una prova di run-kpi pretendeva il plurale sbagliato). XML e DXF
     entrano in `documenti-dimostrazione`. Le celle a zero dei documenti di Genesi lette una per una: tutte misurate
     (conteggi, il primo foro a 0 ms). L'etichetta dei fori nel DXF (nome, non numero della pianta) è la **decisione
     87**;
   - **06/12, i comandi che nessun banco nomina** (185 id cercati in tutti i banchi): le sei spunte dei livelli del 3D
     non le premeva nessuno — `genesi-livelli-3d.mjs`, 12/12, nessun difetto. Gli altri import sono provati dal loro
     campo file; resta fuori **di proposito** l'import del rilievo di deviazione, fermo sulla convenzione degli assi.
   - **06/12, il report stampato su A4** (terzo giro completo, sulla copia di `02645ac0`: 223 a posto, zero KO): il foglio
     non diceva niente sui salti pagina, e la pagina 1 del report dimostrativo finiva col titolo «PREVISIONI» — la sua
     tabella, con gittata e sgombero, in cima alla 2. Spostando i salti 27 volte: 19 salti su 62 sbagliati (titoli soli,
     firme spezzate); adesso zero (`genesi-foglio-pagine.mjs`). La tabella dei fori continua a spezzarsi fra le righe,
     con l'intestazione ripetuta.
     Stampando una volata da 180 fori: la PPV giudicata sul numero arrotondato nel foglio e su quello pieno a schermo → **decisione 89**.
   - **06/12, controlli senza difetti**: i 13 CSV letti da Python (colonne coerenti); il report da 180 fori su A4 (6
     pagine, intestazione ripetuta); la tastiera nelle tre schermate (ogni comando col fuoco ha un segno); la simulazione
     con 180 fori a 750×340 e 320×640; il visore nuvola in orizzontale (iPhone 12, Pixel 5): il pannello scorre e ogni
     comando si raggiunge.
   - **09–10/12, secondo passaggio sugli scatti, con le misure accanto**:
     · i cinque riquadri di risultato sotto la pianta andavano da bordo a bordo a 1366 px → nella colonna
       (`genesi-colonna-esiti`); la tabella del confronto spalla a 320 px andava a capo in 54 celle su 54 → unità
       nell'intestazione;
     · numeri staccati dalla loro unità a schermo («58,0 / kg/foro», «Ø102 / mm», «lim 15,0 / mm/s», «+0,8 / mm/s»)
       → `legaUnita` esportata e usata dalla pagina (`genesi-unita-schermo`, sette stati a quattro larghezze);
     · la data della finestra Sentinella a 30 px accanto a un campo da 44 → 44, e il banco dei bersagli non assolve
       più per l'etichetta un campo che apre un selettore;
     · sopra la scena 3D il nome a contrasto 1,84 («simulatore di volate» 1,02) e la scala 1,2–1,6, misurati sui
       pixel veri → un fondo `var(--panel)` come ogni altro comando della scena (`genesi-nome-sulla-scena`);
     · «g/cc» → «g/cm³» nella scheda dell'esplosivo.
     Guardati senza difetti: scheda del foro, rientro dell'XML, Home, Legge di sito con referti, confronto A/B,
     Riconciliazione e Sentinella dopo le cure, la scena durante e dopo lo sparo; nei 65 documenti di Genesi le celle
     a zero sono tutte conti veri.
   - **10/12, i comandi che nessun banco premeva** (censimento: 205 id della pagina contro i banchi, 34 mai citati):
     · inclinazione e colonna d'acqua ASSENTI diventavano **0° e 0 m** al primo tocco di un altro campo del 2D, e così
       venivano salvate — l'apertura le nominava fra i valori «che non si leggono» → `valoreCampo`, come gli altri
       diciotto (`genesi-campi-assenti`, ora diciotto campi);
     · nel 3D, carica per foro o banco ASSENTI diventavano **10 kg o 6 m** al primo tocco del vento, e la scheda passava
       da «PF non calcolabile» a «PF 0,09» → lo stesso contratto di `readParams` (`genesi-3d-valori-assenti`).
     · la finestra del relief del 2D correggeva in silenzio (un limite che sposta l'altro, «abc», vuoto, fuori limite)
       → le due guardie delle caselle del progetto e un messaggio quando un limite sposta l'altro
       (`genesi-finestra-relief`).
     · le caselle di carica e ritardo fra le file dichiaravano limiti più stretti del codice (120 contro 200 kg, 200
       contro 300 ms): la pagina rifiutava un valore che stava usando → allineate, con una prova su tutte e diciannove.
     · nel 3D una carica da 150 kg/foro diventava 120 al primo tocco del vento («PF 1,34» → «1,07») → la carica ha un
       intervallo solo in tutta la pagina, 5–200 kg.
     · le etichette delle isocrone si posavano sui fori (12 su 24 a 10 ms) → rettangolo ruotato contro il cerchio del
       foro, e dove dentro non c'è posto il numero va dove la curva tocca il fronte (`genesi-isocrone-etichette`).
     · a 390 px le isocrone lasciavano pezzetti staccati (25 a 10 ms) → `senzaFrammenti`, stesso banco.
     · Signature-hole: a 1366 px l'onda composita occupava 498 px su 634 → riempie il riquadro.
     · Signature-hole: la stima di Devine sopra il limite stava in bianco → il verdetto della scheda (`esitoPpv`).
     · il DXF del piano fori non portava il tempo dei fori → livello `TEMPI`, provato da ezdxf su un campione nuovo.
     · l'import di una volata stringeva ai limiti in silenzio → il messaggio lo dice (`genesi-import-fuori-limite`).
     · la scheda del foro scriveva «0 ms» per un tempo che non si sa, e «vcut» per la sequenza → vuota e «non calcolabile»;
       `nomeSequenza` (`genesi-tempo-foro-assente`).
     · con 180 fori la tabella perdeva la riga dei titoli scorrendo → resta ferma in cima (`genesi-tabella-testata`).
     · i sei file premuti con 180 fori: tutti portano 180 fori; il `.volata.json` dichiarava le file del progetto aperto
       invece di quelle della scena che porta → contate sui fori che escono, e il messaggio dice che cosa è uscito.
     · e l'import nel 3D diceva «180 fori» con la scena a 24 su una fila → prende la prima fila e lo dice (`rigaDellaScena`).
     · e il passo fra i fori si mescolava fra le file (42/65 → 25 ms) → letto dalla fila della scena (`passoDellaScena`);
       un passo che la scena non sa disegnare (35 ms) ora si dice invece di diventare 25 in silenzio.
     · l'import XML nel 2D dava sempre la ragione «almeno 3 per fila», anche quando tagliava ai massimi → `ragioneMagliaDaPiano`.
     · e i tempi dei fori del piano XML si perdevano (un ritardo a mano rientrava al tempo della sequenza) → `ritardiAManoDaPiano`.
     · il rilievo di deviazione contava nella media un foro che il progetto non ha → solo le righe abbinate (`genesi-rilievo-deviazione`).
     · «Qualità ridotta» copriva il messaggio dell'import → la frase aspetta (`genesi-qualita-non-copre`).
     · nel confronto A/B una PPV oltre il limite era bianca e l'altra verde → «SUPERA», mai verde (`genesi-confronto-ppv`).
     Guardati senza difetti: la finestra «Misura dalla foto» con tre blocchi tracciati col Tocco, a 1366 e 320 px
     (nessuna unità staccata, nessun testo fuori, zero errori).

8. **Seconde passate del 10/12, sera** — confronti col core e dati che arrivano da fuori:
     · la legge di sito: le scritte «limite» e «questa volata» stavano sotto referti e rette → scelgono il posto meno
       affollato (`postoMenoAffollato`, `genesi-legge-sito-etichetta`);
     · un file del sismografo all'inglese (virgole, decimali col punto, dodici colonne) entrava fatto a pezzi → entra con
       tutte le sue colonne, e «Distance» / «Event Date» si riconoscono;
     · il tracciato del composito della Signature-hole saltava i picchi (un campione ogni 21) → minimo e massimo per
       fetta (`puntiMinMax`);
     · lo storico e il CSV della riconciliazione: date all'italiana, timbri vecchi in ora di Greenwich, «boh» nascosto
       da «—» → `nomeRiconciliazione`, `realeScritto`, `timbroRiconciliazione`;
     · struttura del core che mancava: Esc e tocco fuori sulle sette finestre, tastiera che resta dentro e fuoco che
       torna, movimento ridotto, alone solo col mouse, il tasto «Indietro» di Android (`genesi-finestre-esc`,
       `genesi-approfondimento-esc`, `genesi-movimento-ridotto`, `genesi-indietro`); per le altre cinque app «Indietro»
       è un cantiere di `shared/`, scritto in roadmap;
     · dati del browser rovinati: la Home e due finestre si fermavano, e il primo salvataggio cancellava per sempre un
       contenuto illeggibile → si salta ciò che non è un dato, e prima di riscrivere si tiene la copia
       (`genesi-dati-rovinati`); che cosa DIRE all'utente è la **decisione 94**;
     · nomi con dentro del codice: tutti testo, tranne le due celle del confronto (corrette) → `genesi-nomi-ostili`;
     · il visore del rilievo sul telefono non promette più il trascinamento di un file (`genesi-visore-telefono`).
     · la pianta con 180 fori col dito: si sceglie il foro giusto; ma la riga dei titoli della tabella si fermava a 56 px
       lasciando scorrere le righe sopra (ora a filo, `genesi-tabella-testata` con la controprova «fascia»), e il
       messaggio di una carica che non entra arrotondava «70,5» a «71» (`capienzaFrase` coi decimali) e andava a capo
       fra «58» e «kg» (ora lo spazio che non spezza vero, il messaggio è testo).
     · i file della tabella con 180 fori e valori propri: piano di carico e piano d'innesco giusti; il giro dei valori
       propri nell'XML ora lo chiede `genesi-piano-innesco`.
     · la tabella dei fori da tastiera: Esc lasciava il valore scritto e uscendo lo applicava → Esc abbandona
       (`genesi-tabella-tasti`); e la stessa regola nella scheda del foro, dove «7» nella x ed Esc spostavano il foro,
       e nel pannello dei parametri — una regola sola su tutta la schermata, col valore preso alla prima battuta — e
       nel pannello «Parametri» del 3D.
     · i bottoni che nessuna prova premeva: su 108, uno solo vero — lo strumento «Piede» (`genesi-piede-strumento`).
     · i nove «apri file» con un file vuoto, binario o di testo: 27 su 27 dicono una frase (`genesi-file-sbagliati`).
     · la foto da 24 megapixel: la tela era sopra il tetto d'area di Safari su iPhone → ridotta, tocchi in pixel della
       foto (`genesi-foto-grande`).
     · lo spazio del dispositivo pieno: «✓ Volata salvata» su una volata che non c'era → la porta solleva e la pagina
       dice «NON salvata» con la causa (`genesi-spazio-pieno`); e il visore nuvola dice quando un rilievo non entra
       nell'elenco della Home; e con lo spazio del browser BLOCCATO Genesi non partiva → parte, e dice che non salva.
     · dopo ogni aggiornamento, chi aveva già aperta Genesi la trovava ferma (moduli in cache per sempre) → codice
       dalla rete, una ricarica dopo l'import mancato (`genesi-aggiornamento`).
     · il visore e i file 3D degli altri programmi (11/12): un GLB compresso (Draco, meshopt) o un .gltf coi dati in un
       .bin a parte rispondeva col testo di three.js in inglese → la ragione si legge dal file e si dice come
       riesportare; un OBJ di soli vertici o vuoto si apriva come «superficie da 0 triangoli» ed entrava nella Home →
       nuvola, o rifiuto (`genesi-visore-gltf`); il CSV di Excel in italiano («12,5;34,2;5,1») dava x=12 y=5 z=34 → il
       punto e virgola separa; le normali di CloudCompare (letto nel suo sorgente: senza intestazione per difetto)
       diventavano il colore → intestazione per nome, e senza intestazione il colore solo se ha l'aria di un colore;
       il .pts di Leica (letto nel lettore di PDAL: «x y z intensità r g b») prendeva il colore dall'intensità →
       colonne 5-7 (prove in `run-pointcloud`).
     · il file del ritaglio che esce dal visore: un campione non dichiarato, il colore perso, i vertici ripetuti →
       `testoRitaglio` e una nota accanto al bottone (`genesi-visore-ritaglio`).
     · il visore senza rete: era fuori dalla copia del worker, e in cava si apriva la pagina principale →
       nell'elenco (`genesi-visore-senza-rete`). Leggere davvero Draco e meshopt resta la scelta del LAZ (decisione 34).
     Guardati senza difetti: gli oggetti di esempio scritti nel codice di Genesi (pagina, modulo, formato, lettore) il
     12/12 — nessuno porta la maglia o il ritardo dei dati di riferimento (la regola 26 guarda i JSON, non gli oggetti JS:
     la domanda è stata fatta a mano); la scheda (29 righe aperte una per una), la tabella dei fori e il 3D e il visore del rilievo (con un LAS di laspy caricato) sul tablet in verticale (768×1024) e in orizzontale (1024×768) il 14/12 — niente esce dal suo spazio, il 3D non si sovrappone alla barra (il solo inciampo è «Numero fori» = fori per fila, già la decisione 65); le tre schermate (Home, Progetto 2D, Simulazione 3D) a 320 px l'11/12 — niente scorrimento
     laterale, nessun errore di pagina, i campi della pianta allineati anche dove l'etichetta va a capo; la Home con 30 rilievi e con 50 volate, la finestra per Sentinella a 390 px, il consuntivo di
     Campo riletto in Genesi, i nomi dei file che escono (tranne il «_0ms» del composito, corretto).

9. **Seconde passate del 17/12** — i file sbagliati, uno per ogni ingresso, e le frasi che tornano indietro:
     · la formula di McKenzie sulla gittata riletta alla fonte (slide 2018): costante, esponenti e unità come Genesi;
       la Swebrec invece passa x50 in cm a una formula scritta per i mm → decisione 67;
     · il visore dei rilievi: «nessun punto letto», «PLY senza coordinata x», «LAS senza firma LASF», il messaggio
       inglese di three.js per un GLB rovinato, «il calcolo si è fermato su un errore» sul volume → frasi che dicono
       perché e che cosa fare (`nuvolaSenzaPunti`, `MODELLO_ROVINATO`, `_troncato`, `daDire` in `volumeCumulo`); la
       frase «PLY con facce: caricalo come OBJ» era FALSA (un PLY con le facce si legge); misurati 1.600 file rovinati a
       caso: nessun errore in inglese arriva più a schermo;
     · il «Fronte 3D», l'import XML e i salvataggi nell'organizzazione: mai più il testo inglese del caricatore o di
       Firestore (la regola condivisa `motivoDatiNonSalvati`); ogni messaggio di rifiuto col tono d'errore (prova su 15);
     · la Home: «8 lavorazioni» sopra sei righe → tutte; col telefono girato la prima scheda in vista (marchio più piccolo,
       stesso disegno);
     · i 219 documenti di Genesi composti e letti a occhio: puliti.
     Due scelte scritte come decisioni invece che fatte: il visore che si chiama ancora «prova» (110) e la misura dalla
     foto automatica-con-correzione come WipFrag e Split (111).

### Due righe di questo documento e della matrice che erano troppo generose
- «Export IREDES-like … già presente»: il file esiste, ma ha un formato
  privato che rilegge solo Genesi. Non è interoperabilità con le
  perforatrici: quella vuole il `DRPPlan` vero, un file reale su cui
  provarlo e l'aggancio.
- «Import MWD»: non esiste (già tolto da qui il 12/09; nella matrice c'era
  ancora).

## In due righe (per Giuseppe)
Buona notizia: Genesi è **più avanti di quanto sembri** — più avanti di quanto
dicesse questo stesso documento fino al 12/09. Oltre a simulare la
frammentazione (con la **previsione delle vibrazioni**, la **sovrappressione**,
la MIC, il confronto detonatori, il flyrock, i fori bagnati, il presplit, il
confronto A/B), Genesi **chiude già il cerchio col dato reale** su due dei tre
fronti che separano un simulatore da uno strumento "da cava vera": confronta
il previsto con **com'è andata davvero** foro per foro (riconciliazione), e
calibra le vibrazioni su una **registrazione sismografica vera** invece della
sola legge empirica (signature-hole). Manca ancora la **pezzatura misurata da
una foto** del cumulo — quello resta il gap vero.

## Cosa ha GIÀ Genesi (punti di forza — verificati nel codice, rimisurati il 12/09)
- **Frammentazione**: Kuz-Ram (rock-factor di **Lilly/Cunningham**), **KCO/
  Swebrec** (x50/xmax, fini e blocco massimo), curva granulometrica, e
  l'inversione del modello (obiettivo di pezzatura → carica necessaria,
  `caricaDaX50Target`, unità 126/127).
- **Vibrazioni**: PPV al recettore con **legge di Devine/USBM** (`PPV=K·SD^−β`,
  K/β stimati per tipo di roccia), **MIC** = massima carica entro finestra 8 ms
  raggruppando i fori sui ritardi reali, distanza scalata, confronto con la
  soglia di norma e badge di rischio — **e** la calibrazione su una
  registrazione sismografica vera (**signature-hole**: `ondaDaCsv` importa il
  CSV tempo-ampiezza, `sommaRitardata` somma le copie ritardate sui tempi di
  detonazione della volata corrente e stima il PPV composito, affiancato a
  Devine nella pagina).
- **Riconciliazione previsto-vs-reale, foro per foro**: `confrontoPerForo`
  accoppia ogni foro del progetto aperto alla sua riga di consuntivo (per id
  quando disponibile, per numero altrimenti — dichiarato), con un pannello
  vero in pagina ("Foro per foro — progetto aperto contro consuntivo") che
  mostra progetto→reale, scarto e badge di stato per ciascuno.
- **Burden reale dal 3D del fronte**: `distanzaDaSpezzata` calcola la distanza
  perpendicolare vera foro↔fronte sulla ricostruzione 3D (non il burden
  nominale di progetto), salvata per foro (`h.burdenVero`) e segnalata in
  pagina quando si scosta dal nominale oltre 15 cm (rosso se il burden vero è
  sotto l'85% — il caso classico delle proiezioni).
- **Airblast** (sovrappressione), **flyrock** (gittata + anelli di sgombero),
  **presplit**, **confronto A/B**, **fori bagnati** (colonna d'acqua, RWS
  ridotto), **detonatori elettronici vs elettrici** (scatter, effetto su X50/PPV),
  **timing/sequenze**, **ricostruzione 3D da foto** del fronte (con deviazione
  del fronte/piede *simulata* — non un import di rilievo reale, vedi gap #2
  sotto), **export IREDES-like** del piano di innesco, export CSV/PDF.
  ⛔ *"Import MWD" è stato tolto da questa riga il 12/09: cercato (`grep -n
  "MWD" apps/genesi/*.{html,js}`) e non trovato — zero occorrenze. Non era un
  "non c'è" scaduto, era scritto così dal 21/07 senza che nessuno l'avesse
  verificato nel codice: la regola "niente entra sulla parola dell'agente"
  vale anche per ciò che RESTA scritto, non solo per ciò che entra.*

## Cosa hanno i big che a noi MANCA (i gap reali, rimisurati il 12/09)
1. **Validazione frammentazione da immagine** — Orica **FRAGTrack**, **WipFrag**,
   **Split**: foto del muckpile → curva granulometrica **reale** da confrontare
   con la previsione. Genesi ha la curva prevista, non quella misurata dalla
   foto. ← il gap più importante rimasto (era #3, ora #1: i due che lo
   precedevano sono chiusi).
   ⏱️ *17/12: questa riga era rimasta come al 12/09. Dal 09/12 la misura
   **assistita** dalla foto c'è (riferimenti, contorno a mano e col Tocco,
   più foto per volata, x50 nella riconciliazione): vedi P2.1 più sotto, che
   dice anche che cosa manca ancora — la segmentazione automatica di tutta la
   foto, e la zona dei fini (decisione 90).*
2. **AI/ML per frammentazione/flyrock/backbreak** — differenziatore recente
   (XGBoost R²≈0,82; ensemble ANN-RF per frammentazione **e** vibrazione),
   input burden/spaziatura/powder factor/sottoperforazione/UCS. Pesante.

⛔ **Chiusi, e tolti da questo elenco il 12/09** (erano qui dal 21/07, mai
riverificati nel codice fino ad ora): *riconciliazione previsto-vs-reale*
(era il gap #1, vedi `confrontoPerForo` sopra — resta aperto solo lo
**storico multi-volata** persistito, non il confronto in sé) e
*signature-hole* (era il gap #2, vedi `sommaRitardata` sopra).

⛔ **E CHIUSO ANCHE QUESTO, LO STESSO GIORNO, DALLO STESSO BLOCCO CHE AVEVA
APPENA CORRETTO IL DOCUMENTO** — riscoperto solo grazie alla regola "chi
chiude un'unità aggiorna la riga del documento che gliel'aveva proposta":
*deviazione fori "as-drilled" (boretrack)*, era il gap #2 qui sopra fino a
poche ore dopo questa stessa riletta. `deviazioneForiDaCsv` (parser CSV
`foro/id;dx_m;dy_m`) + `burdenVeroDaRilievo` (ricalcola il burden vero
usando le posizioni MISURATE, non simulate, sulla stessa perpendicolare al
fronte 3D di `distanzaDaSpezzata`) sono state scritte nella stessa giornata
(unità 129), wired in pagina (`📡 Importa rilievo deviazione fori`, pannello
foro-per-foro progetto→vero con lo scarto colorato). ⚠️ **Con un limite da
dichiarare**: la descrizione originale del gap parlava di mostrare il
rilievo "nel 3D accanto a quello simulato" — oggi il confronto è un
**pannello numerico** per foro (burden progetto → burden vero), non un
overlay visivo 3D del profilo as-drilled accanto a quello simulato. La
sostanza del gap (dato reale invece che solo simulato, con ricalcolo del
burden) è chiusa; l'overlay 3D resta un'estensione a sé, non fatta.

## Roadmap proposta (per impatto/fattibilità) — rinumerata il 12/09 sui soli punti ancora aperti

### ✅ Fatte (verificate nel codice il 12/09, non solo dichiarate)
- **Riconciliazione previsto-vs-reale, foro per foro** — `confrontoPerForo` +
  pannello in pagina. Resta aperto solo lo **storico multi-volata persistito**
  (oggi il confronto vive nella sessione del progetto aperto, non in un
  archivio Firestore multi-volata): se servirà, è un'estensione a sé, non una
  funzione nuova.
  ⏱️ *17/12, rimisurato dal meccanismo: lo storico delle riconciliazioni **c'è**
  — collezione `riconciliazioni` (`genesiRicon` nel browser, elenco senza tetto;
  nell'organizzazione col database vero), una riga per volata con previsto e
  reale (x50 con la sua provenienza, PPV, gittata, oversize, note) e il riassunto
  del consuntivo di Campo (chili, fori registrati, scostamenti, misfire,
  `misurabile`); esce con «Esporta storico (CSV)». Quello che NON viaggia nella
  riga è il dettaglio **foro per foro** (`confrontoPerForo`): resta nella
  sessione del progetto aperto.*
  ⏱️ *19/12, sopra la nota del 17/12: c'è anche da quando.* Lo storico si salva dal 21/07 e va
  nell'organizzazione dal 02/09 (commit `5fbe26c2`): la riga «resta aperto lo storico» era falsa già il
  12/09. Quello che davvero manca è il **riassunto su più volate** («sulle ultime N volate l'x50 reale sta
  tanto sopra il previsto»: nel modulo nessuna funzione lo calcola, `grep -nE "^export function"
  apps/genesi/genesi-data.js | grep -iE "tendenz|calibr|sistemat"` → 0). E non è meccanico: la PPV prevista
  cambia base (`ppv_prev_base`, legge di sito o manuale) e due basi non si mediano; l'x50 reale può essere a
  occhio o dalla foto (`x50_reale_da`). Va deciso prima **che cosa** si riassume — e per la PPV la risposta
  del mestiere c'è già: è la legge di sito.
- **Signature-hole (superposizione d'onda)** — `ondaDaCsv` + `sommaRitardata`,
  2 test dedicati e 40 asserzioni in `run-kpi.mjs` (contate riga per riga,
  non a memoria), wired in pagina (bottone import + pannello di stima PPV
  composito).
- **Burden reale per foro dal 3D del fronte** — `distanzaDaSpezzata` +
  `h.burdenVero`, con segnalazione in pagina quando si scosta dal nominale.
- **Export ai detonatori + IREDES** *(bozza)*: XML `BlastPlan` stile IREDES
  dal Progetto 2D, dichiarato "non conformità certificata".
- **Import deviazione fori (boretrack)** — `deviazioneForiDaCsv` +
  `burdenVeroDaRilievo` (unità 129), pannello foro-per-foro
  progetto→burden vero. Manca solo l'overlay visivo 3D del profilo
  as-drilled accanto al simulato (estensione a sé, non fatta).
  ⛔ *09/12: e NON va fatta prima della decisione sulla convenzione degli assi del rilievo* (`docs/DECISIONI_WEEKEND.md`,
  sezione 6, item 7): disegnare i fori misurati accanto a quelli di progetto renderebbe più convincente un dato che,
  con gli assi scambiati, mostra la deviazione dalla parte sbagliata. Il pannello numerico ha l'avviso rosso; un
  disegno lo perderebbe di vista.

### P2 — Differenziante ma pesante (backend/dati)
- **P2.1 Frammentazione da immagine del muckpile** *(client base / backend per
  ML)*: foto del cumulo → segmentazione blocchi → curva granulometrica reale;
  confronto con Kuz-Ram/KCO. Versione base (watershed) nel browser; versione
  precisa (tipo WipFrag) con ML → backend/GPU. Si integra con la
  riconciliazione già fatta come "pezzatura reale" da affiancare al previsto.
  ✅ **09/12: la misura ASSISTITA c'è** (via libera del fondatore in chat): nel pannello Parametri del 3D,
  «📷 Misura dalla foto» — l'operatore segna uno o due riferimenti di lunghezza nota e traccia i blocchi; ogni blocco
  vale il cerchio di area uguale (WipFrag, Maerz 1996), la curva è pesata per volume, e le misure entrano nel confronto
  previsto/reale già esistente. La finestra dichiara taglio dei fini, quante foto e blocchi chiede la letteratura, e
  che senza taratura sul vaglio l'x50 da foto esce più grande. Resta fuori la segmentazione automatica (watershed,
  MobileSAM). ✅ *09/12, sera: il contorno ASSISTITO c'è — modo «🪄 Tocco», un tocco propone il blocco e l'operatore
  lo corregge (`reports/Contorno assistito dei blocchi.md`: un tocco solo non basta a nessun metodo pubblicato). La
  segmentazione automatica di tutta la foto e MobileSAM restano fuori: la ricerca non ha trovato tempi nel browser
  su telefono, e i modelli pesano 9–14 MB.*
  ⏱️ *09/12, a sera — dove è arrivata la misura dalla foto, rispetto ai programmi del mestiere:*
  - **c'è**: riferimento singolo o doppio (scala che cambia con l'altezza), contorno a mano e col Tocco (lisciatura
    contro la grana; misurato su un cumulo sintetico con la verità per pixel: 57/58 blocchi buoni al primo tocco con
    grana forte, 39/60 + 8 col «Più largo» nel caso peggiore — `tests/misura-tocco-cumulo.mjs`), zoom fino a ×4, più
    foto per la stessa volata, blocchi tagliati dal bordo contati, l'x50 che entra nella riconciliazione con la sua
    provenienza (storico, CSV) e nel report stampato;
  - **non c'è, per scelta del fondatore da fare**: la **zona dei fini** col suo fattore (decisione **90**) e la bozza
    salvata da sola, che proteggerebbe anche una serie di foto da un ricaricamento (decisione **78**);
  - **non c'è, e non è una scelta**: la segmentazione automatica di tutta la foto (WipFrag, Split) e una prova su una
    foto VERA di cumulo — nel repository non ce n'è, e quella libera trovata (discariche di Butte) ha blocchi di
    pochi pixel. Il confronto col vaglio, che è la sola cosa che tara una misura da foto, resta della cava. ✅ *09/12, dopo: lo zoom della foto (−/+ fino a ×4, il punto si segna al rilascio del dito) è fatto.* Ricerca: `reports/Dimensione dei frammenti da foto.md`.
  ⏱️ *19/12 — la prova su foto VERE c'è, e smentisce il numero del sintetico.* Non un cumulo di volata (quello pubblico
  con i contorni a mano è dietro una verifica anti-automi e non si aggira), ma 21 foto di ghiaia con 2.603 grani
  contornati a mano (ImageGrains 2.0, CC BY 4.0; tre committate in `tests/campioni/foto-ghiaia-imagegrains/`). Il
  Tocco prende bene un grano **su cinquanta** al primo tocco (2%), **9%** anche scegliendo per ogni grano la
  tolleranza migliore; il metodo classico delle fessure 10–12%; tenendo ogni proposta l'x50 esce in mediana il 20%
  più piccolo. Corretti nel frattempo due difetti veri: il doppio conteggio dei blocchi già tracciati e il contorno
  che spariva sulla roccia chiara. La scelta su che cosa farne è la decisione **118** (`tests/misura-tocco-foto-vere.mjs`,
  `tests/misura-spartiacque-foto-vere.mjs`).
  Prima del 09/12: ← l'unico gap rimasto dei tre "chiudi il cerchio", ancora del tutto
  assente. Decisione pendente del fondatore: #28 in `docs/DECISIONI_WEEKEND.md`.
  Ricerca di mondo raccolta (metodi, software di riferimento, librerie
  open-source realizzabili in browser, limiti noti) in
  `docs/RICERCA_CONTINUA_GENESI.md`, sezione 12/09 sulla frammentazione da
  foto — nessun confronto col codice fatto lì, solo il mondo.
- **P2.2 Modello ML di frammentazione/vibrazione** *(backend per il training,
  client per l'inferenza)*: XGBoost/rete su dati reali; il modello leggero gira
  **nel browser**. Serve un dataset e un passo di training offline.

## Cosa NON inseguire (per ora)
- Riscrivere il **motore fisico**: è già solido (Kuz-Ram/KCO, Lilly, Devine,
  flyrock, fori bagnati verificati). Le nuove funzioni si AGGIUNGONO attorno,
  senza toccarlo (regola del fondatore).
- Feature "enterprise" (flotte perforatrici live, integrazioni proprietarie):
  fase commerciale.

## Sintesi *(riscritta il 12/09, corretta di nuovo lo stesso giorno)*
Genesi è già un simulatore forte, con vibrazioni e airblast inclusi — e chiude
**già** il cerchio col dato reale su riconciliazione, signature-hole **e**
deviazione fori as-drilled (boretrack), contrariamente a quanto diceva la
prima riscrittura di questa riga la mattina stessa. L'**unico** gap vero che
resta, per "raggiungere il loro livello", è **P2.1 — la pezzatura misurata da
una foto** (bloccato sulla decisione #28, non ancora presa), seguito da
P2.2 (ML) come differenziante successivo, pesante. Nessuno dei due tocca il
motore fisico.
⏱️ *15/12 — questa sintesi era rimasta al 12/09: **P2.1 non è più bloccato**. La decisione 28 è stata presa il 09/12
(via libera in chat) e la misura **assistita** dalla foto c'è (vedi la voce P2.1 sopra: riferimenti, contorno a mano e
col Tocco, più foto, x50 nella riconciliazione). Del gap restano la segmentazione **automatica** di tutta la foto, la
zona dei fini (decisione 90), l'import del P10/P50/P80 da un programma esterno (G46) e la taratura sul vaglio, che è
della cava. Il 15/12 la misura ha perso un modo di sbagliare in silenzio (due riferimenti quasi alla stessa altezza:
decisione 99).*
⚠️ *Nota per chi rilegge questa riga in futuro: è la STESSA sezione che il
12/09 ha dovuto correggersi due volte in poche ore (prima P0.1/P0.2/P1
scoperte già fatte, poi P1.1). Non è un segno che il documento sia
inaffidabile — è la prova che la regola "chi chiude un'unità aggiorna la
riga del documento che gliel'aveva proposta" funziona solo se viene
davvero applicata: qui non lo era stata, per unità precedenti a questa
sessione.*

## Fonti
- Orica SHOTPlus / BlastIQ / Advanced Vibration Management / FRAGTrack:
  https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus ·
  https://www.orica.com/digital-solutions/blast-design-and-execution/blastiq ·
  https://im-mining.com/2021/04/15/latest-orica-software-predicts-vibration-airblast-outcomes-protect-sensitive-structures-maximise-blast-outcomes/
- Maptek BlastLogic (riconciliazione, as-drilled, single source of truth):
  https://www.maptek.com/products/blastlogic/
- Maxam RIOBLAST (moduli vibrazioni/frammentazione/flyrock, MWD):
  https://fundacionmaxam.com/en/fundacion/catedra_maxam/blasting_solutions/design_and_simulation_of_blasts_rioblast
- Strayos (AI, drone/fotogrammetria, Rock Mass AI, post-blast):
  https://strayos.com/ ·
  https://blog.strayos.com/webinar-summary-after-the-blast-measuring-blast-performance-with-drones-and-ai/
- O-Pitblast (DTM da drone/laser, O-PitDev deviazione, O-PitAnalytics):
  https://teamarmaan.com/o-pitsurface/
- Frammentazione Kuz-Ram modificato / KCO / Swebrec:
  https://www.sciencedirect.com/science/article/abs/pii/S1365160909000811 ·
  https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004
- Signature-hole + superposizione d'onda + detonatori elettronici:
  https://www.researchgate.net/publication/392327397_An_integrated_approach_of_signature_hole_vibration_monitoring_and_modeling_for_quarry_vibration_control ·
  https://www.sciencedirect.com/science/article/abs/pii/S1365160921001994
- ML per frammentazione/flyrock/backbreak (XGBoost, ensemble ANN-RF):
  https://link.springer.com/article/10.1007/s40033-024-00812-7 ·
  https://www.nature.com/articles/s41598-025-33871-1
- Face profiling / burden reale / boretrack:
  https://www.hsa.ie/eng/your_industry/quarrying/drilling_and_blasting/face_profiling_and_drill_hole_logging/
- IREDES (standard dati, MWD→carica):
  https://iredes.org/architecture-2/ · https://en.wikipedia.org/wiki/IREDES
