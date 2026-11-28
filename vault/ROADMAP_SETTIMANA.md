# Roadmap Settimana — lunedì 31/08 → venerdì 04/09/2026
### v7.0 "I DETTAGLI DI OGNI APP" — la fase aperta dal fondatore il 26/08

> Riarmata il 02/09 dalla sessione interattiva insieme al fondatore
> («riprendiamo il lavoro da dove abbiamo lasciato, con tanto di ripresa della
> routine»). La routine automatica era ferma dal 14/08.
> ⚠️ Le settimane precedenti restano **sotto**, in questo stesso file, da
> «Settimane precedenti» in giù: sono storia, e i loro task aperti valgono
> ancora — ma la settimana in corso è questa.

## Obiettivi della settimana
- [x] ✅ 02/09 **Chiudere il primo ponte, Flotta→Conti** — lo stesso euro contato due
  volte. La funzione condivisa c'è (`confrontoCostiMezzi`, 7 prove); mancano
  la lettura vera da Conti, i dati di dimostrazione e il punto nella pagina.
- [x] ✅ 02/09 **Il ponte 3f, Campo→Conti — il terzo lato del triangolo della
  produzione**: i turni dichiarano in tonnellate, la pesa pesa in tonnellate,
  e nessuno dei due aveva mai visto l'altro. Misurato PRIMA sulla cava
  sintetica (confrontabile in 4 trimestri su 4), poi `confrontoProdottoVenduto`
  in `shared/` (9 prove), la lettura pigra da Campo in Conti, la copia dei
  rapportini in dimostrazione tenuta uguale da una prova, il riquadro
  «Prodotto contro venduto» nel Report (verso a parole, coda con i fuori, Campo
  assente in tono avviso e senza zeri), banco nei tre modi. Mappa: **11** ponti
  su 56, **1** famiglia scoperta (la 3e, che passa da un file).
- [x] ✅ 02/09 **Genesi fuori dal browser, unità 1 di 8** (`docs/GENESI_FUORI_DAL_BROWSER.md`
  §5): `genesiData({storage})` in `genesi-data.js`, la porta con la forma delle
  altre app sopra le stesse cinque chiavi di `localStorage` (nomi, forme e
  tetti invariati, letti dal sorgente della pagina dalle prove). La pagina non
  cambia: sono le unità 2 e 3 a chiamarla, sette punti alla volta.
- [x] ✅ 02/09 **Genesi fuori dal browser, unità 2 di 8**: la Home di Genesi
  legge, salva, duplica ed elimina le volate dalla porta (`GDB`), non più con
  `_lsGet/_lsSet`; stessa chiave sotto, stesso tetto (adesso nella porta).
  Banco `genesi-locale.mjs` nei due versi (17 / controprova che cade in 8).
- [x] ✅ 02/09 **Genesi fuori dal browser, unità 3 di 8**: anche A/B, lo storico
  delle riconciliazioni, la legge di sito (copia di lavoro + porta, così la
  PPV resta sincrona) e le nuvole passano dalla porta; nella pagina restano
  solo la memoria del modulo e il consenso. `genesi-locale.mjs` copre le
  cinque chiavi (27 prove). Le unità 1-3 valgono da sole: la pagina non tocca
  più `localStorage` per i suoi dati, e non è cambiato niente per chi la usa.
- [x] ✅ 02/09 **Genesi fuori dal browser, unità 4 di 8 — la modalità live**:
  `genesiData()` prova l'SDK come `terraData` e con un membro di
  un'organizzazione lavora su cinque `orgCollection` sotto `apps/genesi/…`;
  senza rete, senza login o in tour resta locale (misurato staccando la rete
  al browser: 27 prove identiche). Emulatore: 81 prove (6 nuove su Genesi),
  nessuna riga nuova nelle regole. Da qui **un ponte di dati verso Genesi è
  possibile** (mappa §4: il blocco strutturale è tolto).
- [x] ✅ 02/09 **Il primo ponte di DATI verso Genesi (unità 8): Genesi→Terra, le
  nuvole**. Terra legge `apps/genesi/nuvole` con una seconda istanza SDK in
  sola lettura e tiene la chiave del browser come ripiego; la scelta è pura
  (`ultimoRitaglioNuvola`, 5 prove). Mappa: **12** ponti su 56, Genesi non è
  più un'app che nessuno legge, zero app senza scambio di dati.
- [x] ✅ 02/09 **Genesi fuori dal browser, unità 5 di 8 — «Porta
  nell'organizzazione»**: copia una tantum e idempotente delle cinque chiavi
  del browser nelle collezioni dell'organizzazione (marca `origine/autore/
  creatoIl`, non cancella, seconda chiamata scrive zero), 17 asserzioni con
  due porte locali; bottone in Home nascosto fuori dal live. L'unità 7 è
  stata MISURATA prima di farla: la metà numerica esisteva già (G14), la metà
  categorica resta candidata. Del piano restano la 6 (decisione 5b del
  fondatore) e quella metà della 7.
- [x] ✅ 02/09 **Il verbale di riconciliazione in Conti** (candidato 5 della
  ricerca del giorno, meccanismo verificato): il divario del periodo si
  conserva con la causa scelta fra quelle che la schermata elenca e una nota;
  il numero salvato è quello sullo schermo (il banco lo legge dallo schermo);
  lo storico dice se il divario cresce o cala; se i dati cambiano dopo, il
  riquadro lo dice invece di sovrascrivere. `verbaleDelPeriodo`,
  `storicoVerbali`, `CAUSE_DIVARIO`; demo con un verbale coerente per prova.
- [x] ✅ 02/09 **Il verbale anche per «Prodotto contro venduto»**: stesso
  riquadro, stesse funzioni (`tipo: "prodotto"`), unità in tonnellate e verso
  detto a parole («prodotte e non uscite dal cancello» / «vendute più del
  prodotto dichiarato»); gli storici dei due tipi non si mescolano (il banco
  lo pretende). `conti-verbale.mjs` 20 prove, controprova cade su tutt'e due.
- [x] ✅ 02/09 sera **Seconda passata in profondità su Conti, dopo che il
  Report è cresciuto**: la famiglia dei banchi di Conti rilanciata (documenti
  che escono 81, stampe 20, frasi 22, barre 15, numeri tranquilli 41, frasi
  da uno 41, XML 17, tutti a zero KO), contrasto nei tre temi (1.049 testi,
  0 sotto soglia), i casi limite del verbale a mano a 320 px (periodo senza
  confronto → solo storico; due verbali sullo stesso periodo → l'ultimo, col
  conto) nei tre temi, scatti guardati. Un difetto di frase: sul terzo lato,
  con nessun turno e nessuna consegna, «La pesa ha registrato 0,00 t in 0
  viaggi» — uno zero vero che si legge come un conto; adesso lo dice a parole.
- [x] ✅ 02/09 sera **Flotta: il consumo di un mezzo contro la sua storia**
  (candidato 3 della ricerca di Flotta, meccanismo verificato): finestra
  degli ultimi 30 giorni contro tutto ciò che c'è prima, con le regole di
  `consumoPerMezzo` (si scarta il primo pieno di ogni tratto) e senza giudizio
  nel modulo; la tolleranza del 15% è una scelta dichiarata della pagina (la
  ricerca non ne ha trovata una con la fonte). La riga del mezzo dice il
  recente contro il suo solito, la forbice, e «da guardare» sopra la
  tolleranza — o perché non lo si può dire. La dimostrazione resta com'è
  (cinque prove assolute vivono sui suoi numeri): il caso lo mostra il banco
  iniettando la storia nel modulo servito. 4 prove in run-kpi, banco nei due
  versi, copertura flotta 97/97.
- [x] ✅ 02/09 sera **Passata in profondità su Flotta con la riga nuova**: la
  famiglia dei banchi rilanciata (consumo contro la storia 9, disegni 54,
  documenti che escono 79 su 9 punti d'uscita, frasi da uno 42, numeri
  tranquilli 27, ponte Conti→Flotta 20: zero KO), contrasto nei tre temi (627
  testi, 0 sotto soglia), la riga «da guardare» guardata a 320 px nei tre temi
  con la storia iniettata: sta nella scheda, non scorre di lato, il rosso si
  legge. Nessun difetto trovato.
- [x] ✅ 02/09 sera **Conti: il cavato anche in tonnellate, con la densità che
  Terra già dichiara** (candidato 2 della ricerca — era GIÀ IN CASA:
  `densitaDellaCava` in shared, atto → laboratorio → valore tipico). Conti legge
  le autorizzazioni di Terra sulla stessa istanza dei rilievi,
  `cavatoInTonnellate` (shared) converte e dichiara il «da verificare»; la
  scheda «Cavato dal fronte» dice le tonnellate e la nota sullo scarto
  sistematico dice che le tre grandezze del triangolo si leggono in un'unità
  sola. `autorizzazioneVigente` trasloca in shared (Terra la ri-esporta,
  identità provata). run-kpi +3, copertura dw-ponti 53/53.
- [x] ✅ 02/09 sera **Passata in profondità su Scudo**: otto schermate aperte
  a 320 px (nessun elemento sporge, nessun NaN, nessun errore), contrasto nei
  tre temi (630 testi, 0 sotto soglia), la famiglia dei banchi rilanciata
  (disegni 82, documenti 89, frasi da uno 47, numeri tranquilli 50, muro unico
  11, verifica periodica 21: zero KO). Nessun difetto trovato. Le due
  mancanze della ricerca (denuncia INAIL come scadenza, UNI 7249 per nome)
  restano sospese a una lettura del testo primario.
- [x] ✅ 02/09 sera **Passata in profondità su Sentinella**: sei schermate a
  320 px (nessun NaN né errore; la tabella del Programma scorre dentro il suo
  `.tab-wrap`, che è il meccanismo previsto), contrasto nei tre temi (458
  testi, 0 sotto soglia), la famiglia dei banchi rilanciata (disegni 48,
  numeri tranquilli 26, periodo dell'adempimento 34, dichiarazioni del report
  21: zero KO). Nessun difetto trovato. Le tre mancanze della ricerca (notifiche
  fuori dall'app = spesa del fondatore; PM10 giornaliero; classi acustiche)
  restano sospese come scritto nel delta.
- [x] ✅ 02/09 sera **Genesi, unità 7 (l'altra metà): le scelte del design che
  il catalogo non riconosce** — `designSconosciuti` (11 campi non numerici),
  all'apertura si rimette il valore di partenza anche in `D2` e lo si dice nel
  toast col valore trovato; prima `selEsplosivo()` ripiegava sul default in
  silenzio. run-kpi +2, banco della porta 32 prove. Del piano Genesi resta
  SOLO la 6 (coda offline in live), che è la decisione 5b del fondatore.
- [x] **Aggiornare la tabella in fondo a `docs/MAPPA_ECOSISTEMA.md`** a ogni
  ponte chiuso: è il registro. ✅ 12/09 (unità 119): 16 su 56, tabella di
  apertura e coda di §4 riallineate alla tabella finale di §6.
- [ ] **Una passata in profondità su un'app** (ogni schermata guardata, ogni
  file che esce aperto, i numeri tranquilli cercati). Prima candidata: Conti,
  perché è quella che il ponte tocca e quella che il mercato guarda (la pesa).
  ✅ **Nona tappa, Deepwork ID e la vetrina (04/09, cantiere parallelo morto
  con la sesta interruzione PRIMA del rapporto: raccolto dai suoi diff, dai
  suoi registri e dagli scatti, e rimisurato)**. ⛔ Fino a oggi NESSUN banco
  aveva mai visto le quattro pagine di Deepwork ID da connessi: il finto
  Firebase del core risponde vuoto per auth e functions, l'SDK non parte e
  ogni banco misurava l'ANTEPRIMA. Ora c'è `finto-id.mjs` e il banco
  `id-stati` (29 prove su 4 pagine negli stati veri: membro, senza
  organizzazione, ospite del tour, amministrazione owner/semplice/senza rete;
  controprova 16/16 rimessi, cadono 18). Difetti veri corretti, tutti con la
  misura nei commenti: profilo, «attiva» decisa con `toDate()` (copia debole
  di `_entitlementAttivo`: con una scadenza in stringa la pagina moriva nel
  catch e diceva «Backend non configurato» a un membro connesso); `#msg`
  senza nessuna regola `.msg` in profilo e amministrazione (testo nudo, 566 px
  sotto il bottone, fuori finestra: ora le note restano lì e gli esiti passano
  dal toast del core); «Crea» col nome vuoto partiva e l'organizzazione creata
  non compariva; amministrazione «scade tra 1 giorni» / «0 giorni» su un invito
  scaduto, «disabled» in inglese, la guardia dell'anteprima che rispondeva a
  ogni tocco della pagina (e nel modo vivo rileggeva membri e inviti a ogni
  click), il modulo d'invito attivo per un membro semplice, «Rimuovi»/«Revoca»
  a 39 px contro i 44 di `--tap`; accesso, «Qualcosa non ha funzionato» con
  la password vuota; vetrina, «NELL'ECOSISTE» tagliata a 320 (la riga ha
  `overflow:hidden` per l'animazione, quindi nessun righello la vedeva) e
  «ROVA IL TOU» nella barra sotto i 352 px — misurati col Range, corretti con
  `calc(10vw - 5px)` e i due gradini, in `apps/vetrina/sito.py` e nella pagina
  generata. `run-stile`: l'esenzione della nota di modo è sull'installazione,
  non sulla riga (la controprova ci aveva piantato il veleno sopra).
  Rimisurato dal coordinatore: `id-stati` 29/0 e controprova, `vetrina-
  collegamenti` 51/0, run-stile 328/0, sintassi 34/0, nomi-liberi 26/0,
  iniezioni-fresche 496/496; scatti guardati (amministrazione a 320,
  vetrina a 320). Marchio non toccato (diff: zero righe sull'SVG).
  ✅ **Ottava tappa, Conti — terza passata (04/09, cantiere parallelo,
  rimisurata contro una copia di HEAD)**: undici banchi verdi dal disco
  (documenti che escono 81 su 12 punti d'uscita, stampe 20, frasi 22, barre
  15, numeri tranquilli 41, ponte Flotta 16, ponte Campo 17, verbale 39,
  frasi-da-uno 41, XML 17, inventario 47), dodici file usciti e aperti, la
  dimostrazione svuotata collezione per collezione (13 configurazioni, nessun
  verde tranquillo), sei periodi letti a 390 e 320 nei due temi. **Un difetto
  vero**: con «dal» dopo «al» le due schermate raccontavano un periodo VUOTO
  come misurato — Costi «€ 0,00 · 0 voci» con 24 in archivio, Report «prova ad
  allargare il periodo» su un intervallo senza giorni. Ora `periodoAlContrario`
  segna il campo «al» (gli `err-…-al` c'erano e nessuno li scriveva) e le due
  schermate dicono «non è vuoto — non esiste». Commit `3a2c5902`.
  ⏱️ Osservazioni, non difetti: Costi su un anno vuoto ma con una voce senza
  data scrive «€ 0,00 · 0 voci · 1 senza data: fuori» invece dello stato
  vuoto (zero dichiarato, frase migliorabile); il «97% del prodotto non è
  uscito dal cancello» è la scala della demo copiata da Campo, non il prodotto.
  ✅ **Settima tappa, il core (02/09)**: sette banchi a mano senza proxy,
  tutti verdi (dashboard senza rete 14, date illeggibili 15, documenti che
  escono 67, PDF senza plugin 12, rapportini non misurati 26, sequenza ritardi
  7, volate non misurate 13). Una cosa del BANCO: la controprova di
  `core-date-illeggibili` usciva «A VUOTO» perché il core scrive i totali con
  `perLettura` e non più con `toFixed` — due guardie aggiornate, la tabella
  scritta a coppie e `iniezioni-fresche` che da oggi legge anche le tabelle
  chiamate GUARDIE (prima quel banco non lo guardava nessuno). Zero difetti del
  prodotto.
  ✅ **Sesta tappa, Terra (02/09, cantiere parallelo, misurato prima di
  crederci: suite, banchi nei due versi, scatti guardati)**: tre banchi, un
  solo KO iniziale ed era del calendario (fixture assoluta: «1,1 anni» invece
  di «l'ultimo anno», resa relativa). **Quattro difetti veri, corretti nel
  modulo**: (1) il foglio per l'ENTE chiamava «incertezza complessiva … di
  ogni rilievo» un ± 388 m³ che copriva UN rilievo su quattro — gli altri tre
  (60.000 m³ senza metodo) pesavano zero nella somma: ora `incertezzaScavo`
  dichiara la copertura («stimata sul solo rilievo con metodo dichiarato,
  19.400 su 79.400 m³») nel foglio, nell'onere, nel confronto e nel verbale;
  (2) il CSV dei rilievi «che la pagina sa ricaricare» usciva con la colonna
  `fronte` vuota su tutte le righe (scriveva il nome dove il rilievo porta
  `fronteId`): ricaricato, la ripartizione per fronte della denuncia spariva;
  (3) la scadenza «senza data» sul Quadro aveva striscia verde e spunta «a
  posto» accanto al badge arancione (`itemScadenza` rifaceva il colore a tre
  stati su quattro invece di leggere `lv.cls`); (4) «previsti · misurati» dei
  lotti finiva nei puntini del `.meta` a 430 px. run-kpi 2427 → 2431, Terra
  70/70, `terra-numeri-tranquilli` 49 → 73 prove.
  ⏱️ **Scritte, non chiuse**: il rilievo pianificato con data passata resta
  «Pianificato» senza nota (decisione di parole); ✅ **04/09 — nel grafico
  «Volumi per fronte» Fronte Sud disegnava «0 m³» dove la nota dice «non l'ha
  misurato nessuno»**: adesso `dw-grafici` a barre accetta `null` (regola pura
  `geometria.separaMancanti`: la voce resta in coda, senza barra, con la parola
  «non misurato» al posto del numero, fuori da totale/scala/quota; il guasto —
  stringhe, NaN — resta fuori come prima) e Terra passa `volumeFronteRilevato`,
  che dice `null` senza rilievi usabili e la somma, anche zero, con. Misurato
  nel browser a 390 e 900 px: 2 barre, «non misurato» dentro il riquadro, aria
  «Una voce non è misurata». I mesi del ritmo restano a zero **di proposito**:
  un rilievo misura da quello prima, quindi un mese senza rilievo non è «non
  misurato», e la nota lo dice già. run-kpi +4, Terra 77/77;
  ✅ **04/09 — il conto «anno per anno» della denuncia perdeva nei puntini il
  numero di rilievi**: misurato col Range, a 390 e 430 px (col badge accanto
  che stringe la riga) «Scavati · cumulato · da cumuli · N rilievi» chiedeva
  tre righe su due in due anni su tre, e l'ultimo pezzo — quanti rilievi
  reggono quel numero — non lo leggeva nessuno. Ora «Scavati · N rilievi · da
  cumuli»: il cumulato in m³ se n'è andato (il badge lo dice già in
  percentuale, i m³ stanno nel riepilogo dell'anno sopra). Dopo: al massimo due
  righe a 320, 390 e 430, nessuna riga tagliata; banchi Terra numeri tranquilli
  73/0 e frasi-da-uno 48/0, giro node sulla copia 38/0.
  ✅ **Quarta e quinta tappa, Campo e Sentinella (02/09)**, senza difetti del
  prodotto: Campo cinque banchi verdi (disegni 30 geometrie, foglio di turno
  35 con il file aperto, numeri tranquilli 92, frasi con Sentinella 10 su 18
  schermate; le controprove cadono), Sentinella quattro (disegni 48 con 33
  geometrie in pixel, numeri tranquilli 26, periodo dell'adempimento 34,
  report e dichiarazioni 21). Undici schermate scattate e guardate, rete dei
  sospetti («€ 0,00», «1 giorni», unità in maiuscolo) vuota su tutte. ⚠️ Il
  banco `campo-sentinella-frasi` a mano vuole la porta del server statico come
  argomento (esce 2 senza): non è un KO.
  ✅ **Terza tappa, Flotta (02/09)**: quattro banchi senza proxy tutti verdi
  (disegni 54, documenti 79 su 9 punti d'uscita, frasi-da-uno 42, numeri
  tranquilli 24); la domanda del contatore SCESO ha già la risposta giusta
  in tre funzioni (`consumoPerMezzo`, `ritmoOreMezzi`, `costoOrarioMezzo`:
  «una delle due letture è sbagliata: il consumo non si calcola»); sei
  schermate scattate e guardate. **Un difetto vero, corretto**: sul Quadro la
  tessera «Carburante mese» scriveva «€ 0,00» col titolo «registrato in
  questo mese» quando i rifornimenti c'erano ma nessuno cadeva nel mese in
  corso — adesso «—» e il titolo dice il mese. Caso montato nel banco
  (voce di due mesi fa, relativa), controprova che cade in 2.
  ✅ **Seconda tappa, Scudo (02/09, cantiere parallelo, misurato prima di
  crederci)**: cinque banchi lanciati senza proxy, 7 KO iniziali tutti del
  banco (fixture con date assolute invecchiate: il near-miss del 18/05 uscito
  dai 90 giorni, la consegna DPI del 15/08 scaduta davvero) resi derivati o
  relativi; **un difetto vero del prodotto, corretto nel modulo**: la
  «Copertura formazione per tipo» diceva «3 in regola · tutte regolari» in
  verde sulle verifiche periodiche mentre quindici righe sotto la stessa
  schermata scriveva «1 con prescrizioni scadute · 1 mai verificata» —
  `coperturaFormazione` non leggeva `statoVerificaPeriodica`. Ora due secchi
  in più (negativa / incerta), `statoCopertura` decide colore e pastiglia in un
  posto solo, sul vuoto risponde «niente registrato». Controprova nel modulo.
  Scritto e non chiuso: a 320 px la riga di dettaglio della copertura è
  tagliata dal clamp a due righe (anche la forma vecchia lo era); e
  `csvPersonaleScadenze` scrive `stato=regolare` sulle righe azienda accanto a
  «Prescrizioni scadute» — scelta di prodotto da decidere.
  ⏱️ **Prima tappa fatta il 02/09, coi banchi**: le sei passate di Conti
  (`documenti-che-escono` 12 punti d'uscita su 12 aperti, `stampe`,
  `numeri-tranquilli`, `barre-peso` 25 barre su 4 liste, `frasi`, `frasi-da-uno`
  41 controlli) → **0 difetti del prodotto**. I 20+ KO della prima lettura erano
  tutti dell'AMBIENTE (il proxy del contenitore fa aspettare 12,7 s a ogni
  pagina: tolto ai figli in `tutti.mjs`) e due del CALENDARIO (fixture con una
  scadenza assoluta al 30/08 e un costo «sei giorni fa» che il 2 del mese cade
  nel mese sbagliato: rese relative a oggi). Resta da fare la parte che i banchi
  non fanno: **guardare** ogni schermata con gli occhi e aprire i file che
  escono, con la domanda «chi decide i suoi numeri?». La ricerca sulla pesa a
  ponte (`docs/RICERCA_CONTINUA_CONTI.md`, 02/09) lascia 5 domande sul
  meccanismo da fare al codice — prima fra tutte: **con la tara non registrata,
  chi decide il netto?**
  ✅ **02/09, risposta alla prima domanda, e c'era un difetto vero.** Nella
  pagina il form si difendeva dal 09/08; nel MODULO no: una pesata con la tara
  mai scritta (da CSV, ripristino, archivio) usciva nell'elenco «lordo 32,50 −
  tara **0,00** = netto **0,00 t** · € 0,00», e una col netto copiato dal lordo
  «vendeva il camion» (32,50 t · € 390,00) con la stessa tara 0,00 mai
  esistita. Adesso `pesiPesata` (in `conti-data.js`) decide i pesi in un posto
  solo — lordo e tara → netto sempre ricalcolato; nessuno dei due → netto
  dichiarato; UNO solo → `incompleto`, netto non noto — e da lì discendono
  quantità, valore («peso incompleto: manca la tara»), riepilogo del venduto
  (`senzaPeso`, niente NaN, totale per difetto), mancanze del DDT, stampa («—»
  al posto di 0,00) e lettore CSV (il netto lo decidono i pesi, non la cella;
  `scartiPesateCsv.senzaPeso`). 3 prove nuove in `run-kpi` (2.403 → 2.406), il
  banco `conti-numeri-tranquilli` allunga di 13 asserzioni con la controprova
  a due pezzi (20 KO voluti). Le altre quattro domande della ricerca restano da
  fare al codice: il nesso pesata→DDT (`fatturaId`/`ddtIds`), la rettifica di
  un netto dopo la fattura, l'identità della pesa che ha pesato.
- [x] **IL TERZO LATO DEL TRIANGOLO: L'INVENTARIO DEI CUMULI (Terra → Conti,
  03/09)** — il candidato 3 della ricerca di Conti, «il più grosso». Il mondo
  chiude ogni mese prodotto − venduto = Δ scorte; da noi il terzo termine era
  «scorte a piazzale STIMATE», cioè il divario chiamato con un altro nome.
  Adesso Terra registra l'**inventario dei cumuli** (fotografia del piazzale a
  una data: `inventari/{id}`, con metodo e cumuli materiale+volume; un cumulo
  può essere «non misurato» = `null`, e la riga lo dichiara con la pastiglia,
  mai «0 m³»), con lista, dettaglio, modale «Nuovo inventario» e cancellazione
  nella schermata Rilievi; Conti lo legge sulla stessa istanza SDK dei rilievi
  e chiude il triangolo **in tonnellate, ognuno con la SUA densità** (il cavato
  con quella in banco di Terra, i cumuli con quella del listino, che è del
  materiale sciolto — accoppiati per nome normalizzato, `chiaveMateriale`).
  Le regole in `shared/dw-ponti.js` (`cumuliUsabili`, `inventarioUsabile`,
  `volumeInventario`, `variazioneScorte`, `scorteInTonnellate`,
  `chiusuraTriangolo`, `SOGLIA_TRIANGOLO`), ri-esportate per identità dalle
  due app; in Conti `densitaDalListino` e `triangolo` con sette stati, ognuno
  con la ragione. Tre principi del fondatore scritti nel conto: un materiale
  misurato in UN solo inventario **non vale zero** nell'altro (resta fuori,
  elencato, e il totale si dichiara parziale — la prima stesura lo contava
  −880 m³, ed è stata bocciata dal prototipo in scratchpad); un materiale
  senza densità nel listino resta fuori, elencato; lo scarto in giorni fra
  l'inventario e il confine del periodo si dichiara. Prove: 8 su shared, 11 su
  Conti, 6 su Terra in `run-kpi`; banchi `terra-inventario.mjs` (45 prove, 3
  difetti rimessi) e `conti-inventario.mjs` (47 prove, 4 esiti, 3 difetti
  rimessi), registrati in `tutti.mjs`.
  ⚠️ **La dimostrazione di Conti NON è una copia di quella di Terra**, e la
  prima stesura lo era: la cava di Conti cava decine di metri cubi, quella di
  Terra ventimila, e con i cumuli alla scala di Terra il triangolo chiudeva
  «implausibile» in tutt'e due i periodi — per costruzione dei dati, non per
  un difetto. Riscalata (H1: Δ 6 m³ = 16,3 t, scarto 55,2 t «sparito», 23%,
  attenzione; anno: Δ 12 m³ = 22 t, scarto −58,76 t «in eccesso», 17%). Un
  banco che pretendesse quei 923 t avrebbe blindato una dimostrazione
  incoerente.
- [x] **IL TERZO LATO DEL TRIANGOLO (03/09): l'inventario dei cumuli, da Terra
  a Conti, e il verbale che lo registra.** Terra registra la fotografia del
  piazzale a una data (`inventari/{id}`, un cumulo può essere «non misurato»
  = null, mai zero); Conti la legge sulla stessa istanza SDK dei rilievi e
  chiude cavato − venduto − Δscorte in tonnellate, ognuno con la SUA densità
  (in banco per il cavato, del listino per i cumuli, accoppiati per nome
  normalizzato: `chiaveMateriale`). Regole in `shared/dw-ponti.js` (7
  funzioni): un materiale misurato in un solo inventario NON vale zero
  nell'altro — la prima stesura lo contava −880 m³ e l'ha bocciata il
  prototipo in scratchpad. Il verbale di riconciliazione registra le scorte
  misurate e la chiusura (`componiVerbale`, copiate da `triangolo`), o dichiara
  perché restavano stimate; «Questo mese» fra le scorciatoie. Banchi
  `terra-inventario` (45), `conti-inventario` (47), `conti-verbale` (39) nei
  due versi. ⚠️ Lezione: la dimostrazione di Conti è la SUA cava (decine di
  m³), non quella di Terra (ventimila): alla scala sbagliata il triangolo
  chiudeva «implausibile» per costruzione. Il candidato 3 della ricerca di
  Conti è chiuso; la metà del 6 pure; resta il promemoria (decisione 20).
- [x] **IL CORE, PASSATA IN PROFONDITÀ (04/09): quattro difetti veri, corretti.**
  9 banchi verdi (223 prove), 14 schermate × 390/320 × scuro/chiaro con zero
  sovrapposizioni, 9 PDF aperti (jsPDF intercettato: «esplosivo per tipo»
  identico alla scheda, «non contato» dove non contato), i default svuotati
  nella risposta HTTP. (1) «SPALLA (M)», «INTERASSE (M)», «BORRAGGIO (M)»:
  tre unità nude dentro `.fl` nel riquadro della maglia, rimaste fuori dalla
  correzione del 30/07; (2) il KPI Esplosivo del gemello scriveva «nessuna
  delle **0 volate** dichiara i chili»; (3) nel disegno della galleria con
  calotta 0 il titolo «SEZIONE GALLERIA» stava dentro la sezione dove passa la
  fila di contorno — **2 fori sopra il titolo**, misurato coi rettangoli — ora
  nel margine; (4) il promemoria con data illeggibile in home diceva «Scaduto
  il —»: ora la frase delle notifiche («la data non si legge»). Prove sul
  sorgente in `run-kpi` (4 KO su 4 contro `HEAD`). ⏱️ Candidato dichiarato: il
  PDF della volata scrive «787.5mc», «56kg» col punto e senza spazio (righe
  ~7882) dove lo schermo dice «787,5 mc» — da fare INSIEME a
  `core-documenti-che-escono`, che cita quelle stringhe come bersaglio
  d'iniezione. Il tema del sole nel core non è raggiungibile dall'utente
  (`applyTheme` toglie sempre `outdoor-mode`): misurato `light-mode`.
  ✅ **Il candidato del PDF è chiuso (04/09)**: i tre numeroni di pagina 1 e i
  totali di pagina 3 passano da `perLettura` («787,5 mc», «56,0 kg», «102,0
  m»), il banco `core-documenti-che-escono` legge i numeri a schermo per
  selettore e li confronta col foglio (67 → 70 asserzioni, iniezioni
  ripuntate, `iniezioni-fresche` 476/476). ✅ **E lo schermo del progetto
  (04/09)**: la striscia `ec-stats` scriveva «126m · 112kg · 1323mc» e
  «1240.3mc» col punto a due centimetri dal bottone il cui foglio scrive
  «1.323,0 mc»; ora metri, chili e mc passano da `perLettura(x,1,true)`, come
  `volKg`, `volRiga`, il riquadro in sola lettura («102,0 m», «almeno 56,0
  kg») e `caricaMaxDetta` (che scriveva `toFixed(1)` col punto: «≥ 16,0 kg»).
  Misurato a 320 px PRIMA: la striscia andava già su due righe (h 63) con la
  seconda a 120 px su 320, quindi le cifre in più non aprono una terza riga —
  e DOPO: stesse due righe, 0 fuori, scatto guardato. `core-documenti-che-
  escono` 70 → 71 (la striscia letta all'italiana, iniezione 15 ripuntata,
  nessuna striscia col punto), controprova 15/15 e cade; run-kpi +8
  asserzioni sul sorgente (stesso conto di prove).
  ✅ **E la maglia e le coordinate (04/09, unità successiva)**: la MAGLIA era
  col punto dappertutto — striscia «Sp3×I3.5», riquadro «B 3.2 × S 3.8»,
  etichetta SVG «Sp3m», PDF «3.5 m» — e la tabella dei fori del PDF scriveva le
  coordinate con `toFixed(2)`; in più tre PDF/Excel (rapportino, totali del
  mensile, fochino per foro) avevano `toFixed(1).replace('.',',')`, cioè
  perLettura riscritta senza le migliaia. Tutti da `perLettura` ora («Sp3,2×
  I3,8», «B 3,2 × S 3,8», «3,2 m», «1,90»/«3,20»). Il banco
  `core-documenti-che-escono` 71 → 74 (spalla/interasse letti dal foglio,
  coordinate con la virgola su 12 righe su 12, striscia «Sp3,2×I3,8»),
  iniezione 17 nei due versi (17/17 rimessi, cade). ⚠️ Il righello ha morso: il
  lettore dei numeroni cercava la PRIMA «n,n m» del foglio intero e, con la
  maglia passata alla virgola, prendeva «3,5 m» dell'interasse al posto di
  «126,0 m»: adesso legge il numero che precede la SUA etichetta (METRI/KG/MC).
  ✅ **E il Report tecnico (04/09, terza unità della famiglia)**: tabella dei
  rapportini e piede scrivevano «81.0», «1190.7», «3466.0» col punto — l'ultimo
  foglio del core con una grafia sua — e la riga dei rapportini collegati nella
  riconciliazione «126.0m». Ora `perLettura` («1.190,7», «3.466,0», «126,0 m»);
  il righello del banco legge all'italiana (`num`), e una asserzione nuova
  pretende che nessuna cella di metri/mc del report sia col punto: banco 74 →
  75 nei due versi. Nel core non resta nessun `toFixed(1)` su metri e mc dei
  rapportini (prova sul sorgente).
  ✅ **E i numeroni a schermo (04/09, quarta e ultima della famiglia)**: i
  totali della dashboard e del report («3466» mc, «419 m», «112» kg), la
  `data-val` delle barre mensili, le statistiche del cliente e i g/m del
  fochino passano da `perLettura(x,0)` («3.466»); `toFixed(0)` resta solo
  sulle percentuali, e la prova sul sorgente conta che le due forme coincidano.
  Misurato a 320 e 390: «3.466» dentro la scheda, 0 fuori; banchi
  `core-dashboard-senza-rete` 14/0 e `core-documenti-che-escono` 75/0 (il suo
  righello `num` leggeva già all'italiana).
- [x] **CONTI — dalla ricerca del 05/09 notte (il file dei movimenti bancari),
  con un difetto MISURATO.** `parseMovimentiCsv` legge le colonne per
  posizione: sulla forma più citata dai manuali (`Data operazione;Descrizione;
  Importo entrate;Importo uscite;Saldo progressivo;Causale ABI`) il bonifico da
  12.300 € esce **−45.210,77** (il saldo letto come uscita) senza nessuno
  scarto dichiarato, e sulla forma dare/avere la descrizione si perde e la
  fattura non si abbina. (a) ✅ **fatto la notte stessa** — `mappaMovimentiCsv`
  legge l'intestazione per nome (indizi cercati all'inizio di una parola:
  «cont-abi-le» non è «causale ABI»), esclude saldo e causale ABI, e
  `parseMovimentiCsv` la usa quando c'è; senza, la posizione di sempre; l'esito
  dell'import dice le colonne riconosciute, quelle lasciate fuori e quelle non
  riconosciute; col solo saldo come numero il movimento esce scartato, non con
  il saldo come importo. run-kpi +5; banco nuovo `conti-banca-colonne` che
  carica i due file veri. (b) ✅ **fatto nel ciclo delle 03:47Z** —
  `riferimentoInCausale` (TRN/CRO SOLO con l'etichetta davanti: undici cifre
  nude sono un mandato) e `riferimentoMovimento` (prima la colonna, se il
  file ce l'ha, poi la causale; `null` quando non c'è); il movimento lo porta
  come `riferimento`, la riga lo mostra in monospazio con scritto da dove
  viene, e l'incasso registrato lo conserva. run-kpi +3; il banco carica un
  terzo file con la colonna TRN e un CRO nella causale: 36/0, controprova
  16/36. Vedi `docs/RICERCA_CONTINUA_CONTI.md`.
- [x] **FLOTTA — otto file composti nella pagina, due saliti nel modulo
  (05/09):** `csvCosti` e `csvFermiMacchina` (con le costanti delle
  intestazioni) — la data vuota resta vuota, l'importo non dichiarato pure,
  le tre risposte di `durataFermo` nel file. run-kpi +2 (2665); censimento
  delle intestazioni: `flotta.costi` verificato chiamando l'export e
  `flotta.fermi` censito (non c'era); banco `flotta-documenti-che-escono`
  79/79 e controprova con l'iniezione dei fermi riancorata sul modulo.
  Poi `csvGiriMacchina` e `csvScadenzeDiLegge` (+ `mezziSenzaScadenze`, la
  domanda «chi non ha nessuna riga» scritta una volta per foglio e frase):
  run-kpi +2 (2667), censite `flotta.giri` e `flotta.scadenzeMezzi`, l'iniezione
  di `statoGiro` riancorata sul modulo. ⚠️ Il modulo non importava `conta`: il
  banco l'ha preso (il giro di D3 non usciva), `run-kpi` no, perché nella
  dimostrazione quel caso non c'è — è il banco che lo costruisce.
  Poi `csvRegistroInterventi` (l'export più grande: la cella dell'importo
  vuota quando il costo non c'è, lo zero dichiarato tenuto) e
  `csvListaDellaSpesa(proposta)` (le righe da ordinare e le tre avvertenze in
  fondo, una per bandiera della proposta): run-kpi +2 (2669), censiti
  `flotta.interventi` e `flotta.listaSpesa`, tre iniezioni riancorate.
  Poi `csvSituazione(mezzi, manutenzioni, ricambi, letture)`: run-kpi +1
  (2670), `flotta.prospetto` passa da «letto nella pagina» a «verificato
  chiamando l'export». ⛔ E il banco `flotta-documenti-che-escono` applicava
  le iniezioni SOLO alla pagina: le riancorate sul modulo non mordevano e
  «✔ distingue» usciva lo stesso — corretto (ogni iniezione al file che
  dichiara), e da allora si legge la riga «8 difetti rimessi davvero».
  **Resta nella pagina un file di Flotta**: il libretto (il più lungo, ~60
  righe di `R(...)`). In Conti sono saliti `csvProspettoIncassi` (il residuo
  dopo ogni incasso toglie lo stornato) e `csvProspettoClienti` (il fido non
  impostato esce vuoto), con `nomeMetodo`/`METODI_INCASSO` e `cellaNum`
  saliti dalla pagina; run-kpi +2 (2672); il banco `conti-documenti-che-escono`
  aveva lo stesso buco di Flotta (applicava solo alla pagina) e adesso legge
  «6 difetti rimessi davvero». Poi `csvProspettoCosti` (anche le voci senza
  data/importo/a zero, marcate a parole) e `csvPrezziConvertiti`, con
  `ETICHETTA_GRUPPO`/`etichettaGruppo`/`leggiVoce` saliti dalla pagina —
  ⛔ e un difetto vero: `prezzoPerTonnellata`/`prezzoPerMetroCubo` facevano
  `+p.prezzo || 0`, quindi un prodotto senza prezzo usciva «0 €/t» (gratis)
  nel listino per il cliente mentre la colonna `prezzo` accanto era vuota —
  la cella corretta l'08/08 e le due accanto no; adesso `null`, e lo zero
  scritto resta zero. run-kpi +2 (2674). Poi `csvProspettoPreventivi` (una
  riga per riga di preventivo, stato di `statoPreventivo`, scaglione e le due
  metà dello sconto; `nomeClienteOrdine` salita dalla pagina) e
  `csvProspettoDdt` (diciotto colonne, il valore solo se `valoreDdt` lo sa
  calcolare): run-kpi +2 (2676); la frase «N righe nel foglio» conta le righe
  del file composto. **Conti è a zero file composti nella pagina: 14 export
  su 14 dal modulo.** E per ultimo il libretto: `csvLibretto(mezzo, dati,
  oggi, preavviso)` con le sei sezioni vuote che parlano, e le parole che lo
  schermo e i file dicevano due volte salite nel modulo (`oreMotoreTesto`,
  `oreLavoroTesto`, `ogniMesiTesto`, `lavorazioneTesto`, `codaContatoreTesto`,
  `ETICHETTA_STATO_MEZZO`); run-kpi +3 (2679). ⛔ E il banco `libretto-vuoti`
  aveva la controprova ROSSA da una unità (exit 3: il difetto 4 citava lo
  scadenzario nella pagina, salito nel modulo poche ore prima) — adesso
  inietta per file, 4 su 4; `flotta-frasi-da-uno` idem, 24 su 24. **Chiusa:
  Scudo 2, Campo 1, Flotta 8 su 8, Conti 6 su 6 — tutti i file composti
  nella pagina sono nel modulo, con la prova in run-kpi e l'intestazione
  verificata chiamando l'export.**
- [x] **CAMPO — la consegna di turno si compone nel modulo (05/09):** stessa
  domanda, stessa risposta. I cinque CSV di Campo erano già del modulo; il
  foglio `consegna_turno.txt` (cento righe, dieci sezioni) stava nella pagina.
  `testoConsegnaTurno(d, {avviso, dmy})` e `fraseNonRiconosciute(pf, html,
  avvolgi)` nel modulo, la pagina chiama e passa la riga dei dati di esempio
  (che dipende dal modo). run-kpi +3 (2663): dieci sezioni in ordine, nessuna
  vuota, «registro non letto» ≠ «registro vuoto» per Sentinella e Scudo.
  Banco `campo-foglio-turno` 44/44 sano, --live e controprova, senza
  riancorare niente (le iniezioni mordono le funzioni, non la composizione).
- [x] **TERRA — il riepilogo dell'anno e l'archivio dei fronti e rilievi si
  compongono nel modulo (05/09):** ultima app della domanda «che cosa esce, e
  chi decide i suoi numeri?». `csvRiepilogoAnno(DEN, fronti, oggi)` con la
  costante dell'intestazione: mesi, totale (la cella del totale legge
  `d.base.calcolabile`, come lo schermo), fronti, banchi, i secchi — compresa
  la riga «Fronti non più in elenco», che prima spariva dal file — e le due
  righe del titolo con `R.misurabile`. `csvFrontiRilievi(fronti, rilievi)`:
  «quota non dichiarata» dove la quota non c'è, «volume non leggibile» su un
  elaborato col volume illeggibile (`rilievoUsabile`, la stessa dello
  schermo), la provenienza di `provenienzaDi`, rilievi dal più recente.
  `MESI_NOME` ed `etichettaFronteDi` saliti dalla pagina. run-kpi +2 (2681);
  censimento: `terra.prospettoAvanzamento` e `terra.prospettoFronti`
  verificati chiamando l'export (soglia export 38 → 40, pagine 0). Fondo di
  copertura di Terra 80 → 86. Il banco `terra-numeri-tranquilli` inietta per
  file (cinque iniezioni riancorate sul modulo: 2, 6a, 6b, 6c, 7), 19 su 19
  rimessi; la prova statica delle sette celle del titolo cerca le due celle
  del CSV nel modulo. **Le sei app sono a zero file composti nella pagina.**
  ⚠️ Resta il core (`index.html` alla radice): il suo unico CSV
  (`deepwork_fori_fronte`) vive in un monolite SENZA modulo dati, quindi la
  regola «lo compone la stessa funzione che decide a schermo» lì non ha un
  modulo in cui salire — si dice qui e non si apre un cantiere a metà.
- [x] **TERRA — il verbale di rilievo si compone nel modulo (05/09):** la
  stessa domanda sui fogli STAMPATI, che non sono CSV ma escono lo stesso:
  `fogliaVerbale` componeva le righe con le funzioni del modulo, ma parole e
  formati vivevano nella pagina (la quota col punto fino al 03/08, «il
  metodo dichiarato e il GSD» accanto a «GSD: non dichiarato»), dove nessuna
  prova senza browser li legge. `verbaleRilievo(r, {rilievi, fronti,
  autorizzazioni})` nella forma di `relazioneLotto`: righe
  `[etichetta, testo, mancante, forte]`, l'atto, «da dove parte la misura»
  (cumulo / confronto / nessuno), la frase su come è nato il numero, e
  `nonMisurati` che il foglio stampa in «Che cosa manca in questo verbale»
  — un fronte che manca su un cumulo NON è un dato mancante («nessuno —
  ripresa da un cumulo»), il rilevatore non indicato resta la cella vuota
  da compilare a penna, un volume illeggibile dice «non leggibile» e non
  «— m³». La pagina disegna e basta. run-kpi +8 (2689), copertura di Terra
  86 → 87; le due iniezioni dei banchi (`terra-numeri-tranquilli` 6d,
  `verbale-origine`) riancorate sul modulo, 19/19 e «SA fallire»;
  `stampe-fs --solo=terra` 17/17, `terra-frasi-da-uno` 48/48.
  ✅ E `fogliaStampa` è salita lo stesso giorno (voce sotto).
- [x] **TERRA — il prospetto della denuncia annuale si compone nel modulo
  (05/09):** `prospettoDenuncia(DEN, fronti, oggi)`, sette sezioni — l'atto,
  i mesi (tabella `{colonne, numeriche, righe, totale, nota}`), fronti,
  banchi, posizione rispetto al concesso, base dell'onere, «come sono stati
  ottenuti i numeri» — più `nonMisurati` stampato in «Che cosa manca in
  questo prospetto». Le frasi che fino a oggi vivevano nella pagina («nessun
  rilievo — il volume dell'anno non l'ha misurato nessuno», i singolari
  «1 rilievo di scavo» / «1 ripresa da cumulo» / «1 indicativo» / «1 fronte
  non dichiara», la nota del pregresso come «valore minimo») adesso si
  provano senza browser; il grassetto nelle note viaggia come `**così**` e
  lo rende la pagina. La voce senza fronte (sole riprese da cumuli) scrive
  «non misurato» sullo scavo ma NON finisce fra le cose che mancano. La
  pagina tiene solo HTML e CSS. run-kpi +5 (2694: la dimostrazione, la
  posizione e l'onere, l'anno CIECO con «non misurato» su totale / cumulato
  / residuo / imponibile e mai uno zero, i singolari e i secchi, la pagina
  che non compone più); la prova statica delle celle del titolo tiene le
  due tessere dello schermo e le due celle del CSV, le tre del foglio si
  provano chiamando la funzione. Copertura di Terra 87 → 88. Banchi:
  `terra-numeri-tranquilli` 1, 1b, 8b riancorate sul modulo (73/73, 19/19
  «SA fallire»; il suo estrattore decodifica le entità, perché il foglio ora
  passa da `esc`), `terra-frasi-da-uno` applica per file e la n. 8 è sul
  modulo (48/48, 20/20), `stampe-fs --solo=terra` 17/17, `nomi-liberi` la cui
  controprova rimette insieme al difetto il `const conta` locale che la
  pagina non ha più. Scatto del prospetto guardato: identico nel disegno.
  **Terra: tre fogli su tre (relazione, verbale, prospetto) e due CSV su due
  composti nel modulo.**
- [x] **CONTI — il foglio della fattura si compone nel modulo (05/09):** la
  stessa domanda sui tre fogli che vanno al cliente; il primo è la fattura,
  quella con più regole. `fogliaFattura(f, {clienti, incassi, note})`:
  righe (coi DDT e lo sconto come note sotto la cella), piede una riga per
  aliquota (`riepilogoIvaFattura`, mai una media), avvisi (importo unico,
  righe che non tornano col piede, note di credito «annullata» / «rettificata
  in parte»), riquadri (scadenza che manca o non esiste → «non indicato» e
  nell'elenco di ciò che manca; stato di `statoFattura` con «a credito N da
  rimborsare»), note di credito e incassi come tabelline, il piede legale;
  `nonMisurati`. La pagina disegna (grassetto come `**così**`). Due cose
  dette meglio: su una riga dettagliata una quantità o un prezzo che non ci
  sono escono «non indicata/o», non «0,00 t» / «€ 0,00». run-kpi +6 (2700):
  importo unico, dettagliata (10% e 22% in due righe), righe che non
  tornano, le tre facce delle note di credito, la scadenza, con niente, e la
  pagina che non compone più. Copertura di Conti 176 → 177. Banchi:
  `conti-stampe` con le tre iniezioni (piede, stato, righe che non tornano)
  riancorate sul modulo e il ciclo che applica per file (20/20; controprova
  «6 difetti rimessi», 10 KO voluti), `stampe-fs` con l'iniezione dei
  trattini sul modulo (22/22; controprova 2/2), `conti-frasi-da-uno` 41/41,
  `conti-documenti-che-escono` 81/81. Scatto della fattura guardato.
  ✅ E `fogliDdt` e `stampaPreventivo` sono saliti lo stesso giorno (voce sotto).
- [x] **CONTI — il DDT e il preventivo si compongono nel modulo (05/09):**
  `fogliaDdt(p, {clienti})` — riquadri (causale, trasporto a cura, data del
  ritiro: «da indicare» in grassetto quando mancano, mai «Vendita» fissa),
  l'avviso di `mancanzeDdt`, la riga coi pesi di `pesiPesata` («—» dove mai
  scritto), il prezzo di `numeroDichiarato` («non indicato», mai «€ 0,00/t»;
  lo zero scritto resta un omaggio), il valore solo se `valoreDdt` lo sa
  calcolare col suo perché, il volume da `quantitaPesata`, il piede legale;
  `fogliaPreventivo(o, {clienti, oggi})` — titolo Conferma d'ordine /
  Preventivo, riquadri con lo stato da `ETICHETTA_STATO_PREVENTIVO` (mappa
  salita nel modulo: il badge a schermo la legge da lì), l'avviso delle
  righe a chiamata al singolare/plurale, righe, piede da `totaliPreventivo`
  con «—» quando non c'è niente da sommare (anche senza righe, prima
  «€ 0,00»), note, piede legale. La pagina disegna; le unità nelle
  intestazioni restano protette dal maiuscolo. run-kpi +6 (2706): DDT
  completo, senza causale/trasporto, il vettore senza nome, il prezzo mai
  scritto e lo zero scritto, la data inesistente; conferma a chiamata,
  preventivo coi numeri, senza validità, plurale, senza righe, con niente;
  la pagina che non compone più. Copertura di Conti 177 → 180. Banchi:
  `conti-stampe` con l'iniezione 5 («Data del ritiro») sul modulo (20/20,
  controprova 6 rimessi / 10 KO voluti), `stampe-fs --solo=conti` 22/22,
  `conti-frasi-da-uno` 41/41, `conti-documenti-che-escono` 81/81. Scatti
  del DDT e della conferma d'ordine guardati. **Conti: tre fogli su tre e
  quattordici CSV su quattordici composti nel modulo.**
- [x] **CAMPO — il rapporto di fine turno stampato si compone nel modulo
  (05/09):** cento righe di modello HTML nella pagina, dodici sezioni. Adesso
  `rapportoGiornata(d, {dmy})` restituisce il Quadro («—» con il perché dove
  non è stato registrato niente, mai «0/0 concluse · 0 anomalie»), l'avviso
  di chi non ha il giorno, e le sezioni come `{titolo, testo, blocchi:
  [{intro, tabella: {colonne, righe, totale, vuota}}], note}` — checklist,
  meteo, personale (appello, riposo sotto le 11 ore in evidenza, orari che
  mancano DICHIARATI nella cella), obiettivo, attività (anomalie prima),
  fermi coi minuti di `paretoFermi`, disponibilità con la nota sull'OEE,
  foto, produzione col totale, rapportini con «· senza data» sulla riga,
  chiusura con le firme in bianco, riaperture solo se ci sono. Grassetto
  `**così**`, corsivo `*così*`, a capo `\n`: li rende la pagina, che tiene
  solo HTML e CSS. run-kpi +6 (2712): il giorno pieno (05/09), il personale,
  le tabelle coi numeri, la giornata vuota, chiusure/riaperture/foto/
  checklist, la pagina che non compone più. Copertura di Campo 134 → 135.
  Banchi: `campo-foglio-turno` 44/44 (le due iniezioni del Quadro sul
  modulo; controprova 15 rimessi; `--live` 44/44), `campo-numeri-tranquilli`
  94/94 — e applica per file: le sue iniezioni 4, 5 e 5b anchoravano sul
  testo della pagina che era già salito con `testoConsegnaTurno` stamattina
  e non venivano più rimesse; riancorate sul modulo, più una nuova sul
  `attenzione` del rapporto (controprova 18 su 18 rimessi, 41 cadute su
  94). Scatto del rapporto guardato: stesso foglio. **Campo: rapporto e
  consegna composti nel modulo, cinque CSV su cinque.**
- [x] **SCUDO — il verbale DPI e la cartella del lavoratore si compongono
  nel modulo (05/09):** i due fogli che si stampano dallo schermo.
  `fogliaVerbaleDpi(lav, {dpi, mansioni, oggi})` — le otto colonne in testo
  (il modello mai registrato lo dice, la data illeggibile «non indicata», la
  scadenza passata «— DA SOSTITUIRE» letta dallo stato di `verbaleDpi`,
  l'addestramento «fatto (non obbligatorio)» / «non previsto» / «fatto il …»
  / «DA FARE»), la mansione assegnata, la dichiarazione, le firme, il piede
  coi conti, `nonMisurati`; `fogliaCartella(c, oggi)` — le sezioni del
  fascicolo (l'adempimento e non la famiglia, l'etichetta del DPI e non la
  chiave, lo stato della consegna e del documento in evidenza, nomine e
  documenti solo se ci sono, ogni sezione vuota con la frase che dice
  perché), la chiusura di `descriviCartella` con `allarme`. La pagina
  costruisce il DOM (grassetto `**così**`). run-kpi +5 (2717): le otto
  colonne su Luca Bianchi, i casi «fatto (non obbligatorio)» / «non scade» /
  30 febbraio / persona senza consegne, la cartella piena, quella vuota, il
  documento senza stato, la pagina che non compone più. Copertura di Scudo
  197 → 199. Banchi: `stampe-fs --solo=scudo` 17/17 con l'iniezione del
  modello sul modulo (controprova 3 rimessi, 5 KO voluti), `scudo-documenti`
  89/89 con le iniezioni 7, 13, 14 sul modulo (controprova 27/27 rimessi,
  43 KO voluti), `scudo-numeri-tranquilli` 50/50 con la n. 4 fra i difetti
  del modulo (12/12 rimessi). Scatti del verbale e della cartella guardati.
  ⚠️ `scudo-frasi-da-uno` e `campo-sentinella-frasi` vogliono la porta
  posizionale di un server GIÀ alzato (`tutti.mjs`): non si lanciano da
  soli, e non li ho misurati qui. **Con questa unità la domanda «chi decide
  i numeri di ciò che esce?» è chiusa anche sui fogli stampati: Terra 3,
  Conti 3, Campo 1 (+ la consegna), Scudo 2, Sentinella 1 — tutti composti
  nel modulo; Flotta e il report di Sentinella stampano lo schermo.**
- [x] **TUTTI I DOCUMENTI DELLE SEI APP, SULLA DIMOSTRAZIONE, SENZA BROWSER
  (05/09):** il dividendo della giornata. Ogni CSV e ogni foglio è una
  funzione pura, quindi «premere ogni bottone che produce un file e aprire
  il file» si fa in `node`: `apps/deepwork-id/tests/documenti-dimostrazione.mjs`
  compone **110 documenti** (terra 18, conti 41, campo 8, scudo 19, flotta
  14, sentinella 10; 106.000 caratteri) con gli stessi argomenti dei bottoni
  e giudica: si compongono senza sollevare, nessuno vuoto, niente
  «undefined» / «NaN» / «[object Object]» / «null» a testo, nessun «1
  rilievi» (60 plurali cercati). Le celle «tranquille» (`€ 0,00`, `0%`,
  `0 m³`, `;0;`) le conta e le elenca con `--dimmi` — 117 in 13 documenti —
  come CANDIDATI, non verdetti. `--controprova` sporca in memoria il primo
  documento di ogni app e pretende che cadano due prove (SA fallire). In
  `npm test` e nel giro (38 → 40 comandi). Una riga in CLAUDE.md, sezione
  Test. ✅ **I 117 candidati guardati uno per uno (05/09, sera), stampando le
  righe con lo zero: ZERO assenze travestite da zero.** Sono conti
  (`fermi;0`, `attivita_totali;0`, `note_di_credito;0`, `anomalie;0` con
  esito «tutto a posto»), valori misurati (`riposo_ore;0` = «nessun riposo
  fra questo turno e il precedente», `giacenza;0`, `residuo_dopo;0` =
  saldata), sconti non applicati (`sconto_pct;0` sul DDT e sul preventivo:
  nessuno sconto È zero), i mesi a zero del modulo dell'ente (col totale
  che legge la bandiera) e le giornate senza registrazioni di `csvStorico`,
  che hanno già il prodotto VUOTO. Il numero resta nel banco come misura,
  non come debito: se sale, qualcuno ha scritto uno zero nuovo e va guardato.
- [x] **RICERCA A ROTAZIONE, SCUDO — IL CALENDARIO CHE SI IMPORTA NEL
  TELEFONO, E IL DELTA FATTO (11/09):** metà sul mondo con `WebSearch`
  (fonti citate, seconda mano dichiarata): gli scadenzari HSE in commercio
  (SICURWEB, iCLhub, MIRMI, EduPLANweb) esportano il calendario delle
  scadenze in **ICS** per Outlook e Google Calendar; il formato è RFC 5545
  (eventi di un giorno con `DTSTART;VALUE=DATE`, avvisi `VALARM`, testo
  sfuggito, righe CRLF piegate a 75 ottetti — e il nuovo Outlook rifiuta il
  file piegato male). Delta dal MECCANISMO: la riga «Allarmi scadenza
  certificazione» diceva «l'allarme lo deve andare a leggere qualcuno:
  nessun invio, nessun calendario» — l'invio chiede un server (decisione),
  il calendario no. `icsCalendario(eventi, opzioni)` in `shared/dw-shell.js`
  (compositore puro, riproducibile col `DTSTAMP` da fuori, un giorno che non
  esiste non entra e si conta) e `calendarioScadenze(scadenze, lavoratori,
  oggi)` in Scudo (un evento per scadenza col lavoratore nel titolo o
  «azienda», lo stato di oggi nella descrizione, DUE avvisi a 30 e 7 giorni
  — le soglie del semaforo — le senza data fuori e nominate, l'UID dall'id
  così reimportare aggiorna e non raddoppia); bottone «Calendario (.ics)» nel
  Scadenzario col marchio della dimostrazione nel nome e la frase che conta.
  ⚠️ Il primo bottone moriva con «Buffer is not defined»: il compositore
  piegava le righe con `Buffer`, che nel browser non esiste — preso dalla
  sonda prima del commit, passato a `TextEncoder`. ⚠️ E il pin degli export
  «nelle quattro app» NON conta Scudo: alzato a 36 e riportato a 35 con la
  ragione scritta accanto. Prove: run-kpi +4 (2854) — la testa del file, il
  giorno intero, il DTSTAMP, l'escaping, i due avvisi, CRLF, ≤75 ottetti, la
  piegatura che non spezza un accento, il 30 febbraio fuori, la
  riproducibilità, la dimostrazione (26 scadenze); `documenti-dimostrazione`
  136; copertura 941/941 (dw-shell 58 → **59**, Scudo 214 → **215**). Sta in
  `shared/` perché Flotta, Sentinella e Terra hanno lo stesso scadenzario:
  candidato per le tre, dichiarato.
  ⛔ **E IL BANCO `csv-dimostrazione` HA BOCCIATO LA PRIMA STESURA, A RAGIONE:
  il nome del file muore all'importazione.** Due KO: «un'estensione che il
  banco sa giudicare» (il `.ics` non c'era) e «lo dichiara nelle prime righe,
  non solo nel nome» — e la seconda è un difetto VERO del prodotto, non del
  banco: un calendario importato in Google Calendar o sul telefono lascia il
  file e tiene gli EVENTI, quindi «Visita medica · Mario Rossi» di esempio
  sarebbe entrato nell'agenda di qualcuno con la faccia di una scadenza vera.
  È la stessa regola della consegna `.txt` di Campo («un foglio che si legge
  dall'alto deve dirlo prima di essere creduto»), e qui vale di più perché il
  file non si legge nemmeno. Cura: `icsCalendario` prende `esempio` e lo mette
  in TRE posti che sopravvivono all'importazione — `X-WR-CALNAME` («DATI DI
  ESEMPIO · Scadenze sicurezza (Scudo)»), il prefisso di OGNI `SUMMARY`
  (quello che si vede sul telefono) e la prima riga di ogni `DESCRIPTION`;
  la pagina passa `avvisoTestoDimostrazione(modoDimostrazione(db.mode), …)`
  (i siti della decisione nelle pagine 7 → **8**). Il banco giudica il `.ics`
  con una domanda sua: la testa è tutto ciò che sta prima del primo evento, e
  OGNI titolo deve dichiarare (26/26); in `--live` non ne resta traccia in
  nessun punto del file (0/26); in controprova il rosso viene dal nome.
  Misurato nei tre modi: 39 ok · 39 ok · 6 KO voluti.
- [x] **FLOTTA — IL CALENDARIO DEI MEZZI (.ics), SECONDA APP SUL COMPOSITORE
  CONDIVISO (11/09):** `calendarioMezzi(scadenze, manutenzioni, oggi, adesso,
  avvisoEsempio, preavvisoGiorni)` in `flotta-data.js`, sopra `icsCalendario`
  di `shared/`: un evento per scadenza di legge (tipo e mezzo nel titolo, il
  documento e lo stato di oggi con le parole del semaforo nella descrizione,
  `UID flotta-scadenza-<id>`) e uno per ogni tagliando CON UNA DATA
  (`flotta-tagliando-<id>`; se ha anche le ore la descrizione dice «la prima
  delle due»). ⛔ **I tagliandi a sole ore restano FUORI e si contano**: la
  loro scadenza la dice il contatore, e una data stimata dal ritmo di lavoro
  non è una scadenza — in agenda entrerebbe con la faccia di una data certa
  (nella dimostrazione: 6 eventi dentro, 3 a sole ore fuori, detti nella
  frase). Gli avvisi sono al preavviso scelto nello scadenzario e a 7 giorni
  (a 7 non si raddoppia; un preavviso illeggibile ricade sul 30). Bottone
  «Calendario (.ics)» accanto all'export CSV delle scadenze; la pagina passa
  l'avviso della dimostrazione da `avvisoTestoDimostrazione(modoDimostrazione
  (db.mode), …)` — Flotta lo importa da oggi. Sonda a 320 px: file
  «DATI-DI-ESEMPIO_flotta-scadenze-mezzi.ics», calendario «DATI DI ESEMPIO ·
  Scadenze e tagliandi dei mezzi (Flotta)», 0 errori, scatto guardato (i due
  bottoni si impilano sotto il modulo, come nel core). Prove: run-kpi +1
  (2855; il pin degli export «nelle quattro app» 35 → **36**, con la ragione:
  Flotta è fra le quattro, Scudo no), `documenti-dimostrazione` 137,
  copertura 942/942 (Flotta 136 → **137**); il banco `csv-dimostrazione` sul
  `.ics` di Flotta nei tre modi. Restano Sentinella (adempimenti) e Terra
  (autorizzazioni), un'app per unità.
- [x] **SENTINELLA — IL CALENDARIO AMBIENTALE (.ics), TERZA APP SUL
  COMPOSITORE CONDIVISO (11/09):** `calendarioAmbiente(adempimenti,
  monitoraggi, programma, oggi, adesso, avvisoEsempio)` in
  `sentinella-data.js`. Tre famiglie di date, ognuna con le parole che usa
  già lo schermo e col SUO preavviso: gli **adempimenti** (titolo ed ente,
  il periodo coperto nella descrizione da `descriviPeriodoAdempimento`, il
  verdetto di oggi dalla regola condivisa `statoScadenzaHSE` — la stessa del
  report; avvisi a 30 e 7 giorni); le **tarature** degli strumenti (la
  scadenza dell'ultimo certificato valido da `statoTaraturaStrumento`, con
  ente e numero; 30 e 7); il **programma** di monitoraggio (la prossima
  misura di ogni riga da `programmaEsteso` — ultima lettura + ogni quanti
  giorni — con l'avviso il giorno PRIMA, perché una cadenza settimanale con
  un avviso a 30 giorni non avvisa niente). ⛔ Quello che non ha una data
  resta fuori e si CONTA per famiglia: l'adempimento senza data (nominato),
  il punto senza taratura dichiarata (nella dimostrazione 4 su 6: «non
  dichiarata» non è una scadenza da inventare), la riga del programma senza
  una prossima (mai misurata, senza frequenza, sospesa: 1). Bottone
  «Calendario (.ics)» negli Adempimenti, sotto l'import, con la sua riga di
  aiuto; la pagina passa l'avviso della dimostrazione da
  `avvisoTestoDimostrazione(modoDimostrazione(db.mode), …)`. Sonda a 320 px:
  file «DATI-DI-ESEMPIO_sentinella_calendario_ambiente.ics», 9 eventi, 0
  errori, scatto guardato (e la frase del bottone corretta allo scatto: «4
  punti … non hanno», era «non ha»). Prove: run-kpi +1 (2856; pin export
  «nelle quattro app» 36 → **37**), `documenti-dimostrazione` 138, copertura
  943/943 (Sentinella 170 → **171**); `csv-dimostrazione` sul `.ics` di
  Sentinella nei tre modi. Resta Terra (autorizzazioni e concessione).
- [x] **TERRA — IL CALENDARIO DEL TITOLO (.ics), QUARTA E ULTIMA APP SUL
  COMPOSITORE CONDIVISO (11/09):** `calendarioTerra(scadenze,
  autorizzazioni, oggi, adesso, avvisoEsempio)` in `terra-data.js`. Un evento
  per ogni scadenza dello scadenzario con l'avviso al **preavviso scritto su
  quella scadenza** (qui non c'è una soglia fissa: le cave sono materia
  regionale, e il preavviso lo scrive l'utente riga per riga — 180 sul
  titolo, 90 sulla fideiussione, 30 sul rilievo) più uno a 7 giorni (sotto i
  7 non raddoppia); nella descrizione il tipo, la ricorrenza, la nota e il
  verdetto di oggi con le parole dello schermo (`livelloScadenzaTerra`).
  ⛔ La scadenza del titolo vive in DUE posti — la scheda dell'autorizzazione
  vigente e lo scadenzario — e il calendario la porta **una volta sola**:
  dalla scheda entra solo se lo scadenzario non ha già una scadenza di tipo
  autorizzazione a quella data (nella dimostrazione ce l'ha), e la frase del
  bottone lo dice — un doppione in agenda è un promemoria che si ignora due
  volte. Le senza data restano fuori e nominate (nella dimostrazione una:
  la prescrizione da chiarire con l'ente). Bottone «Calendario (.ics)» sotto
  lo scadenzario del Titolo; la pagina passa l'avviso della dimostrazione
  (Terra importa da oggi `avvisoTestoDimostrazione`; i siti della decisione
  nelle quattro pagine 8 → **9**). Sonda a 320 px: file
  «DATI-DI-ESEMPIO_terra_scadenze_titolo.ics», 4 scadenze, 0 errori, scatto
  guardato. Prove: run-kpi +1 (2857; pin export «nelle quattro app» 37 →
  **38**), `documenti-dimostrazione` 139, copertura 944/944 (Terra 88 →
  **89**); `csv-dimostrazione` sul `.ics` di Terra nei tre modi. Con questa
  il compositore condiviso `icsCalendario` serve tutte e quattro le app con
  uno scadenzario: Scudo (persone), Flotta (mezzi), Sentinella (ambiente),
  Terra (titolo) — quattro bottoni, una regola, quattro vocabolari.
- [x] **RICERCA A ROTAZIONE, SENTINELLA — IL REGISTRO DEI RECLAMI: CHE COSA
  CONTIENE FUORI, E CHE COSA PROMETTE IL NOSTRO (11/09):** metà sul mondo con
  `WebSearch` (undici fonti citate, tutte di seconda mano): le guide del
  settore (Pit & Quarry, i moduli comunali del Wisconsin) elencano che cosa si
  registra di un reclamo e dicono che la velocità della risposta è il
  criterio; Envirosuite vende il **reclamo affiancato ai dati di monitoraggio
  di quel momento**; in Italia l'esposto ha la sua strada (Comune → ARPA →
  misura fonometrica concordata con l'esponente, senza un termine in giorni
  dichiarato). Delta dal MECCANISMO, verificato contro il commit: i campi del
  reclamo **ci sono** tutti e il reclamo apre già l'azione in Scudo; le
  **misure di quel giorno accanto al reclamo** MANCANO — e lo stato vuoto le
  PROMETTE («con accanto le misure di quel giorno»: nessuna funzione le
  mette, e nella dimostrazione `x1` le porta scritte a mano); «da quanto è
  aperto» è a metà (nessuna data di chiusura); lo stato «esposto» è assente e
  non serve. Due voci aperte qui sotto, con la prova accanto.
- [x] **IL BANCO DEL «PRIMO DEI DUE» (11/09):** `tests/browser/flotta-primo-dei-due.mjs`
  — la dimostrazione non ha un tagliando con ore E data (di proposito: le
  prove assolute vivono sui suoi numeri), quindi tre casi si INIETTANO nella
  risposta HTTP del modulo: la data scaduta con le ore lontane (badge
  «Scaduta» in rosso nella lista, nel Quadro e nell'ordine — prima le ore lo
  tenevano in verde), le ore a 10 dal traguardo con la data fra 400 giorni
  («tra 10 h»), e un mezzo FUORI dal parco con la data fra 5 giorni («5 gg»
  per data, e la riga del Quadro c'è: prima spariva). Si leggono la frase
  della lista e dell'ordine («A 6.370 ore motore o entro il …, il primo dei
  due») e il piano nei due passi, a 320 e 390: **24 ok**; controprova con tre
  difetti per file (la lista che torna a «comandano le ore», il modulo che
  sceglie sempre le ore, le priorità senza il ramo «entrambi») → cade in 8.
  ⚠️ Scrivendolo è uscito che la lista dell'Officina aveva una TERZA frase
  «A N ore motore / Previsto …» non passata da `quandoTx`: adesso passa di
  lì (e l'iniezione di `frasi-da-uno` che la colpiva segue). Registrato in
  `tutti.mjs`: 275 esecuzioni da 117 file.
- [x] **FLOTTA — «IL PRIMO DEI DUE» (11/09):** `prossimoTagliando` con ore
  E mesi scrive tutt'e due le scadenze (`da: "entrambi"`), e con le ore del
  contatore ignote resta la data dichiarando `oreIgnote` — prima rispondeva
  `null`, cioè un tagliando che sapeva ancora quando cadere per data non
  veniva ripianificato (misurato prima di scrivere). `urgenzaManutenzione(n,
  ore, azzeramenti, oggi)` nel modulo è il posto UNICO della decisione — a
  ore, a data, o la PEGGIORE delle due con `via` e `altra` — e sostituisce
  la regola «se ha le ore comandano le ore» scritta in tre punti della pagina
  (lista, ordini, scheda del mezzo) e in `prioritaOperative`, dove un mezzo
  senza contatore faceva SPARIRE la riga anche con una data fra quattro
  giorni. `tagliandiInScadenza` con tutt'e due valuta prima la data, così le
  ore non stimabili non mandano fra i «da stimare» un tagliando che per data
  si colloca; con entrambe stimabili entra la prima (`anche` dice l'altra).
  Pagina: `quandoTx`/`pianoTx` (una frase in un posto per lista, ordine e
  scheda: «a 6.370 h o entro il 11/09/2027, il primo dei due»), la chiusura
  con `entrambi` chiede le ore E la data (vuota = solo ore), il form ha «e
  anche ogni N mesi» accanto al piano a ore (intero, facoltativo, illeggibile
  → la riga si ferma e lo dice). Prove: run-kpi +4 (2850) nei tre versi per
  `prossimoTagliando`, la peggiore delle due, il contatore ignoto con data,
  la data oltre l'orizzonte che NON copre le ore non stimabili, le priorità.
- [x] **RICERCA A ROTAZIONE, FLOTTA — I PIANI A CHILOMETRI E LA REGOLA «IL
  PRIMO DEI DUE» (11/09):** metà sul mondo con `WebSearch` (fonti citate,
  seconda mano dichiarata): i gestionali di flotta tengono piani per km, ore
  motore o calendario per categoria di mezzo; i libretti dicono «ogni N ore
  o N mesi, quello che arriva prima». Delta dal MECCANISMO: Flotta modella
  macchine da cava a ORE (`TIPI_MEZZO`, `PIANI_TAGLIANDO` in ore), il mezzo
  targato è solo un adempimento — il contachilometri riguarda i camion
  stradali di chi consegna in proprio e chiede una decisione di prodotto (un
  mezzo, un contatore): **candidato dichiarato, non aperto**. Invece
  `prossimoTagliando` fa ore OPPURE mesi, «mai insieme» — il «primo dei due»
  non c'è, ed è del mestiere di Flotta com'è: **prossima unità**. Riga
  «Piani a km» di CONCORRENTI_FLOTTA aggiornata con il delta (verdetto
  invariato, il conto B4 non cambia).
- [x] **FLOTTA — «IL PRIMO DEI DUE»: un tagliando con ore E mesi scade
  alla prima delle due** (dalla ricerca dell'11/09). ✅ **Fatto l'11/09**
  (stesso giorno): vedi la voce qui sotto. Il piano originale diceva: `prossimoTagliando`
  con tutt'e due i passi scrive tutt'e due le scadenze (ore previste e data
  prevista, `da: "entrambi"`); l'urgenza è la peggiore fra `urgenzaTagliando`
  (ore) e quella per data; la frase della lista e della finestra lo dice
  («a 6.370 h o entro il 12/03/2027, quello che arriva prima»); il form del
  piano permette di scrivere tutt'e due. Prove in run-kpi nei tre versi
  (solo ore, solo mesi, entrambi con l'una o l'altra che arriva prima) e
  banco sul rendering. ⚠️ Prima di scrivere: misurare in scratchpad il caso
  con le ore ignote e i mesi noti (deve rispondere la data, non `null`).
- [x] **RICERCA A ROTAZIONE, CONTI — LA RITENUTA D'ACCONTO NON È UNA
  MANCANZA DI UNA CAVA (11/09):** metà sul mondo con `WebSearch` (fonti
  citate, seconda mano dichiarata): la ritenuta riguarda compensi di lavoro
  autonomo e provvigioni (art. 25 e 25-bis DPR 600/73), non la cessione di
  beni; `DatiRitenuta` in FatturaPA si compila solo su righe con ritenuta.
  Delta dal MECCANISMO: Conti vende inerti (cessione di beni) → sulle fatture
  emesse la ritenuta non esiste e `xmlFatturaPA` fa bene a non averla; la
  cava è sostituto d'imposta solo quando PAGA un professionista (la voce
  `consulenze`, perizia geologica), cioè nelle fatture passive, che Conti non
  ha (`grep -ci "fattur[ae] passiv|fornitor"` → 1, il reso dei ricambi). La
  riga «Ritenuta d'acconto» di CONCORRENTI_CONTI passa da «confermato
  assente» a **non applicabile alle vendite**, con la mancanza vera
  reindirizzata al registro acquisti — così nessuno apre un cantiere per
  costruire una cosa che una cava non userebbe. Nessun numero di norma entra
  in una schermata. B4: confermate Conti 5 → **4**, totale 37 → **36**.
- [x] **DECIMA FETTA DI B3 — I CATALOGHI DEL MESTIERE ESCONO DA GENESI
  (11/09):** `INNESCHI` (i quattro sistemi d'innesco) e `ROCCE` (le sei
  litologie con A, rho, vp, UCS, E, giunti, tinta) in `genesi-data.js`,
  blocco G28, entrati identici riga per riga dal letterale della pagina; e
  `scegliDaCatalogo(catalogo, id, indiceRipiego)`, la regola che
  `selEsplosivo`, `selInnesco` e `selRoccia` scrivevano TRE volte con l'indice
  di ripiego diverso (la firma troppo stretta): i tre restano come legami e
  passano di lì (30.000 casi contro le tre copie → 0 divergenze). Gli
  esplosivi NO: stanno in `esplosivi.json` e la pagina tiene l'inline come
  ripiego. ⚠️ MISURATO scrivendo la prova: il commento della pagina diceva
  «i default per litologia riproducono gli A storici» — cinque su sei entro
  0,3, il BASALTO no (12 scritto, 12,8 dai parametri). Il prodotto usa sempre
  l'A calcolato, mai `r.A`: nessun numero a schermo cambia, e gli scarti sono
  pinnati litologia per litologia invece di allargare una tolleranza. Prove:
  run-kpi +4 (2846): i cataloghi completi e coerenti (ogni roccia con UCS ed
  E, un solo default; gli id degli inneschi che `scatterInnesco` conosce), la
  regola di scelta nei quattro versi, il legame nella pagina; la prova
  vecchia che leggeva ROCCE dalla pagina con una regex legge il modulo.
  Copertura genesi-data 112 → **115**; il censimento resta a 152 (i
  cataloghi non sono funzioni), ma «a una o due variabili» sale 48 → 50 e il
  numero che conta 55 → 57: le tre `sel*`, che leggevano il catalogo E `D2`,
  adesso leggono solo `D2` — sono diventate estraibili.
- [x] **I SEI KO VERI DEL GIRO FILTRATO DEL 10/09, LETTI E CHIUSI (11/09):**
  il giro (71 passate su una copia di `526cb2a9`, 2h17, arrivato in fondo)
  dichiarava 13 KO veri; letti con `leggi-giro`, erano SEI difetti (gli altri
  sono lo stesso KO ripetuto per larghezza o per scatto). ① Conti: le unità
  «m³» e «t» nelle intestazioni della tabella delle rimanenze uscivano in
  MAIUSCOLO (`.note .ponte th` è uppercase): avvolte in `<span class="u">`
  con la regola che le esenta, come i badge. ② Scudo: «scaduta da 62 gg» nei
  badge dello scadenzario in maiuscolo: passa da `ggU` come le pillole dei
  requisiti già facevano (la regola era in casa, a trenta righe). ③ Campo: il
  segnaposto «— responsabile da assegnare —» della tendina del responsabile
  chiedeva 281 px in 242 a 320: «— da assegnare —» (l'etichetta sopra dice già
  «Chi la fa»). ④ Conti: la modale «Il file XML non è ancora pronto» spiegava
  in due `<p class="meta">`, che tagliano a due righe: a 320 chiedevano 92 px
  in 31 — il testo che spiega DOVE si scrivono i dati mancanti era testo
  morto. Passano a `form-hint`, che non taglia. ⑤ `scudo-disegni`: l'attesa
  delle persone da sistemare per mansione era scritta a mano (`7·3·1·1·1·1·1·0`)
  e la dimostrazione ha guadagnato un buco: il prodotto disegnava giusto, era
  l'ATTESA a essere invecchiata — adesso è DERIVATA da `riepilogoMansioni`
  sulla stessa copia, come già le altre due del banco. ⑥ `finestra-caricamento`:
  accusava «Carburante mese —» di Flotta, la cui tessera dice nel titolo
  «Nessuna voce di carburante registrata questo mese: … non si sa» — il
  principio del fondatore, non un contatore dimenticato (e la dimostrazione ha
  le voci a date RELATIVE, quindi il caso va e viene col giorno del mese): un
  «—» con la RAGIONE nel titolo si conta a parte e si stampa. Rimisurato sul
  vivo: unità 14 superfici pulite (35 unità cercate); modali Campo 1 pulita
  (18 aperture, 26 voci di tendina) e Conti 1 pulita (60 aperture, 1.386
  elementi); Scudo disegni 82 ok / 0 KO con controprova che cade in 40;
  finestra Flotta 7/0 con la riga «1 contatore a «—» con la RAGIONE nel
  titolo». ⚠️ E il settimo «KO» della lettura — «terra: 41 passati, 1
  falliti» — non era di Terra: è la riga di riepilogo di `finestra-caricamento`
  (che gira tutte le app) caduta sul caso Flotta, attribuita a Terra perché
  stampata dopo la sua sezione. Un totale letto sotto l'intestazione sbagliata.
- [x] **NONA FETTA DI B3 — TRE PEZZI DI DOCUMENTO E UN FORMATTATORE ESCONO
  DA GENESI (10/09, stesso commit dell'ottava):** `_sigSpark` (la miniatura
  SVG del composito, normalizzata sul picco e mai divisa per zero),
  `_ppvBaseHtml` (la base della previsione PPV per il foglio e la scheda, col
  grassetto sul capo dell'avviso) e `shade` (la tinta della roccia dal
  litotipo, tetto a 255 per canale) in `genesi-data.js`, blocco G27; `fmtT`
  (il tempo sull'orologio della scena) in `genesi-formato.js`, perché scrive
  un numero. Entrate identiche (20.000 casi ciascuna → 0 divergenze). Le
  iniezioni del banco `genesi-foglio-in-cava` puntano al CHIAMANTE di
  `_ppvBaseHtml`, che resta nella pagina: non scadono. ⚠️ Un `kill` sul PID
  sbagliato ha spento il giro di verifica dell'ottava fetta insieme alla
  catena che voleva fermare: rilanciato; le due fette escono in un commit.
  Prove: run-kpi +5 (2842), copertura genesi-data 109 → **112** e
  genesi-formato 8 → **9**, censimento 156 → **152** funzioni nella pagina
  (51 → 48 a una o due variabili, 58 → 55 «il numero che conta»).
- [x] **OTTAVA FETTA DI B3 — LE CLASSI DELL'ENERGIA E DEL RELIEF E IL CODICE
  DELLA VOLATA ESCONO DA GENESI (10/09):** `pfCls` + `ENECOL`/`ENELAB` (la
  classe di un foro dal RAPPORTO col consumo specifico di progetto, 75/90/
  115/140 %, col colore e la frase di ogni classe), `classeRelief` + `RELCOL`
  (la finestra scelta a schermo, il 60 % del minimo, `null` è «none») e
  `codiceVolataGenesi` (il codice deterministico `GEN-<data>-<impronta>` con
  cui Sentinella riconosce i doppioni) in `genesi-data.js`, blocco G26 —
  entrate identiche (20.000 casi ciascuna → 0 divergenze). Nella pagina
  `reliefCls` resta come legame con `D2.relLo/relHi`; la mappa delle classi
  CSS del relief, che non leggeva nessuno (`grep -c` → 1, la dichiarazione),
  è stata tolta. ⛔ E la prova G15 chiamava una `pfCls` RICOPIATA «solo per
  dimostrare» — la copia debole dentro la prova: adesso chiama quella vera.
  Le mappe sono provate come la regola 18: coprono tutte le classi che la
  funzione sa dire. Prove: run-kpi +4 (2837), copertura genesi-data 103 →
  **109**, censimento 158 → **156** funzioni nella pagina.
- [x] **SETTIMA FETTA DI B3 — LE FILE DEI FORI, I TAGLI DEI RACCORDI E LE
  CELLE DEL CONFRONTO A/B ESCONO DA GENESI, E IL RITARDO VUOTO SI CHIUDE
  (10/09):** `fileDeiFori` (le file per distanza dalla faccia, tolleranza
  0,45 m), `INN_TAGLI` + `taglioRealizzabile` (il raccordo esiste a ±1 ms,
  l'elettronico programma tutto), `_cmpNum/_cmpKg/_cmpEur/_cmpPf/_cmpCm/
  _cmpFly` (le celle del confronto A/B: «non calcolabile» dal numero, la
  bandiera vale in più) in `genesi-data.js`, blocco G25 — otto funzioni
  entrate identiche (vecchie estratte da HEAD accanto alle nuove, 20.000 casi
  ciascuna → 0 divergenze). Nella pagina `innTaglioOk` resta come legame con
  `D2.innesco`; `_fileDiFori`, la costante e le sei celle spariscono. ⛔ E in
  `tempiDetonazione` (G23) il candidato misurato poche ore prima è CHIUSO: un
  ritardo VUOTO (`null`/`""`) risponde `null` come la griglia illeggibile, non
  N tempi a 0 ms; lo zero scritto resta zero (è un ritardo legittimo). Due
  prove vecchie allargate al modulo: la lettura della bandiera
  `flyCalcolabile` (regola 20) e quella su `_sigDetTimes`. Prove: run-kpi +4
  (2833), copertura genesi-data 94 → **103**, censimento 165 → **158**
  funzioni nella pagina (56 → 51 a una o due variabili, 64 → 58 «il numero
  che conta»).
- [x] **SESTA FETTA DI B3 — LA GEOMETRIA DELLA PIANTA ESCE DA GENESI
  (10/09):** `quotaCresta`, `distanzaDaSpezzata`, `spaziaturaTipica`,
  `tempoInPunto`, `passoIsocrone` e la scala `ISO_PASSI` in `genesi-data.js`
  (blocco G24) — la cresta importata interpolata col clamp −6/+10, il BURDEN
  VERO (la perpendicolare alla faccia libera, che su un fronte storto si
  accorcia dove nascono le proiezioni), la mediana delle distanze al foro
  più vicino, il campo dei tempi delle isocrone (minimi quadrati mobili di un
  piano sui tDet dei fori vicini, regolarizzato) e il passo delle curve.
  Tutte e cinque entrate identiche: vecchie funzioni estratte da HEAD
  accanto alle nuove su 20.000 casi ciascuna → 0 divergenze. Nella pagina
  restano tre legami (`crestZ` con `P.profilo`, `_spazTipico` col ripiego di
  progetto `max(S, B)`, `isoPasso` con la scelta a schermo); il burden e il
  campo dei tempi si chiamano diretti. ⚠️ Il primo confronto dava 12.036 e
  17.472 divergenze: era lo script che passava punti casuali DIVERSI alla
  vecchia e alla nuova — il righello, non il prodotto; rifatto con gli stessi
  ingressi, zero. ⚠️ E la seconda: un commento di legame scritto senza `/*`
  ha rotto la sintassi della pagina, presa da `sintassi-pagine` prima del
  commit. Prove: run-kpi +6 (2829), copertura genesi-data 88 → **94**,
  censimento 167 → **165** funzioni nella pagina (56 e 64 invariati: i tre
  legami leggono ancora una variabile, e le due dirette non erano nella
  lista «una o due»).
- [x] **QUINTA FETTA DI B3 — LA FIRMA DEL FORO SINGOLO E LA SOMMA RITARDATA
  ESCONO DA GENESI (10/09):** `ondaDaCsv`, `tempiDetonazione` e
  `sommaRitardata` in `genesi-data.js` (blocco G23) — il PPV composito
  dell'analisi «signature hole» (l'onda di un foro registrata dal sismografo,
  sommata a sé stessa sui tempi del piano di tiro), che la modale mostra
  accanto al limite di norma. `tempiDetonazione` e `sommaRitardata` entrate
  identiche (vecchie funzioni estratte da HEAD accanto alle nuove: 12.096
  progetti e 20.000 onde × tempi → 0 divergenze); `_sigDetTimes` resta come
  legame. ⛔ `ondaDaCsv` NO, di proposito, ed è un difetto vero chiuso:
  `_sigParse` spezzava ogni riga su `;` `,` e TAB insieme e POI cambiava la
  virgola in punto, quindi una registrazione all'italiana «0,5;1,23» dava
  tempo 0 e ampiezza 5 — un composito calcolato su un'onda mai esistita,
  senza errore. Adesso legge con `leggiCsv` + `numIt` di `shared/`: sui file
  col punto identica (33.507 file generati → 0 divergenze), su 2.000 file
  all'italiana giusta 2.000 volte. ⚠️ Misurato e NON deciso, dichiarato nella
  prova: in `tempiDetonazione` un ritardo VUOTO (`null`/`""`) vale 0 (`+null`
  fa 0) → tutti i fori simultanei, il verso prudente ma su un piano che
  nessuno ha scritto; `undefined` risponde `null`. ✅ **Chiuso in G25 poche ore
  dopo**: null e "" rispondono null, lo zero scritto resta zero. Prove: run-kpi +4 (2823),
  copertura genesi-data 85 → **88**, censimento 169 → **167** funzioni nella
  pagina (58 → 56 a una o due variabili, 66 → 64 «il numero che conta»).
- [x] **QUARTA FETTA DI B3 — IL FATTORE ROCCIA E L'x50 MISURATO SUL CUMULO
  ESCONO DA GENESI (10/09):** `fattoreRoccia(roccia, scelte)` e
  `x50DaMisure(misure)` in `genesi-data.js` (blocco G22), cioè la testa e la
  coda della catena della frammentazione — l'indice di brillabilità di
  Lilly/Cunningham A = 0,06·(RMD+JF+RDI+HF) da cui partono l'x50 di Kuz-Ram,
  il consumo specifico consigliato e il rigonfiamento del cumulo, e la
  pezzatura mediana del campione misurato (pesi per volume d³, interpolazione
  sul 50%). Entrate IDENTICHE: la vecchia `rockFactorA` estratta da `HEAD` e
  messa accanto alla nuova su 5.280 casi (8 litologie × 11 UCS × 10 E × 6
  fratturazioni) → 0 divergenze; `_measFromSizes` contro `x50DaMisure` su
  20.000 campioni generati → 0 divergenze. Nella pagina `rockFactorA` resta
  come LEGAME (`return fattoreRoccia(selRoccia(), D2)`, come `computeMIC`),
  `_measFromSizes` sparisce. ⚠️ Due prove vecchie cadevano per il trasloco e
  sono state ALLARGATE, non allentate: G18 conta le mappe su `D2.frat` in
  tutt'e due i file (2 + 1, denominatore 3), G19 cerca `ucs=D2.ucs||r.ucs` nel
  modulo e pretende che nella pagina NON ci sia più. Prove: run-kpi +4
  (2819), copertura 939/939 dei sei moduli app + shared, genesi-data 85/85 (fondo 83 → **85**), censimento
  `genesi-estraibili` 170 → **169** funzioni nella pagina, 59 → 58 che leggono
  una o due variabili, «il numero che conta» 67 → 66.
- [x] **I LISTINI PER CLIENTE IN CONTI (10/09) — la mancanza «più listini
  nominati e assegnabili» della riga «Listini differenziati per cliente» di
  CONCORRENTI_CONTI (a metà dal 01/08), una delle tre cose indietro rispetto ai
  concorrenti che il codice può colmare:** `listini/{id}` con `nome` e
  `prezzi{prodottoId: prezzo}`; il cliente porta `listinoId` (tendina «Listino»
  nella scheda, «— listino base —» di default); `prodottoPerCliente(prodotto,
  cliente, listini)` sostituisce il prezzo base PRIMA dello sconto e del prezzo
  concordato, che restano e vincono come prima — quindi i quattro punti in
  cui la pagina fa un prezzo (anteprima della pesata, salvataggio, ricalcolo,
  preventivo) passano tutti di lì; `listinoDelCliente` dichiara
  l'assegnazione rotta (`mancante`), un prezzo illeggibile o negativo si
  ignora dicendolo (`listinoIgnorato`), lo zero è un prezzo; `validaListino`
  (numIt, vuoto = base, prodotto ignoto e negativo rifiutati),
  `descriviListino` («2 prodotti su 5 con un prezzo proprio · 1 cliente»),
  `csvListini` col PUNTO e «mc» come `csvListino` — la prima stesura scriveva
  la virgola, cioè una seconda convenzione nella stessa app, presa dal banco.
  Pagina: sezione «Listini per cliente» nel Listino (elenco, scheda con un
  campo per prodotto e il base accanto, modifica, elimina bloccato se un
  cliente lo usa, «Esporta listini (CSV)»); la pesata scrive «Prezzo del
  listino «X»» col listino base accanto e avvisa se il listino assegnato non
  esiste più. Dimostrazione: «Cantieri stradali» (stabilizzato 8,00 e
  pietrisco 11,50) assegnato a Stradesud. Prove: run-kpi +5 (2815; pin dei
  siti di export 34 → **35**), `documenti-dimostrazione` 135 documenti,
  banco `conti-listini.mjs` 38 ok a 430 e 320 (il riepilogo della pesata, la
  sezione, il CSV letto dal gancio, la tendina del cliente) con controprova
  20/38 su 3/3 per file (271 esecuzioni, 115 file), copertura 939/939 (fondo
  Conti 192 → **198**). Scatti guardati con `fette.mjs` a 430 (40 fette, 0
  errori). Docs: CONCORRENTI_CONTI riga a C'È con i comandi, riepilogo
  numerico a metà 2 → 1 (somma 18 ✓).
- [x] **LO STRUMENTO DELLA PASSATA VIVE IN `tests/browser/`, E LE QUATTRO
  PAGINE DI DEEPWORK ID GUARDATE (10/09, dopo il riavvio).** `fette.mjs`: apre
  una superficie qualunque delle 14 a una o più larghezze, va in ogni sezione
  e scatta la pagina intera a fette da 1400 px con `clip` (niente PIL nel
  contenitore), stampa scorrimento laterale ed errori; il core col finto
  Firebase, le pagine di Deepwork ID col finto ID nello scenario scelto
  (`--scenario=member|anonymous|unauthorized|tour`), con il contrassegno del
  pid riletto dal server. È la sonda dello scratchpad sparita col riavvio,
  riscritta dove sopravvive. Con essa: accesso, profilo (owner di
  `org_cava_alfa` con i dati di `DATI_ORG`), amministrazione, non autorizzato
  a 320 e 430 — 0 errori di pagina, niente da correggere: i membri con
  tendina del ruolo e «Rimuovi» a capo a 320, gli inviti con la scadenza
  («scade tra 11 giorni», «scade domani», «scaduto il»), le app
  dell'abbonamento con «Attiva / Non inclusa» (Campo con validità passata →
  non inclusa, giusto).
- [x] **IL RIGHELLO DEL CONTRASTO E IL TESTO DENTRO IL MARCHIO (10/09) —
  `contrasto.mjs` non giudica più i `<text>` degli `svg[aria-hidden]` (il
  testo dentro un marchio si dipinge sul poligono del logo, non sul fondo
  della pagina che il banco risale) e LI CONTA nel riepilogo per superficie e
  in fondo. Sulla vetrina: 5 KO stamattina → 0.** Le tre lezioni della
  giornata sono entrate in CLAUDE.md: `elementFromPoint` non vede chi ha
  `pointer-events:none` (si rende cliccabile il sospettato per il solo
  hit-test); il rosso cronico di un banco nasconde il rosso nuovo; una
  passata per app trova i difetti di tutte perché stanno in `shared/`. Genesi
  guardata a 320 e 430 (tre schermate a scorrimento interno, 0 errori):
  niente da correggere a questo livello.
  ⛔ **E IL CONTENITORE SI È RIAVVIATO A METÀ CICLO (18:45Z)**: il disco è
  tornato a un clone di `main` col nome del ramo di sessione, lo scratchpad
  è sparito con le sonde, gli scatti, il registro del giro filtrato del
  browser (52 passate, arrivato a metà: KO veri solo i 5 della vetrina, già
  chiusi) e le modifiche non committate (queste lezioni e questa patch,
  riscritte). Riallineato con `git checkout -B` sul ramo remoto, senza
  perdere niente di committato. Il giro filtrato va rilanciato.
- [x] **LA VETRINA E IL CONTRASTO DEL «FUMO» (10/09) — letto dal giro filtrato
  del browser (sezione 2 di `leggi-giro`): `contrasto` sulla vetrina dava 5
  KO, e rilanciato su `d82a7871` (stamattina) gli stessi 5: preesistenti,
  non di oggi, e non scritti da nessuna parte.** Quattro erano veri: «Le
  app», «Il sito» (11,5 px) nel capo e «Deepwork · ecosistema per il
  cantiere», «Fotografie di cantiere…» (12 px) nel piè, in `--fumo:#8d8878`,
  a **4,26** al capo peggiore del gradiente su cui stanno (forbice 1,22; sui
  fondi pieni faceva 4,9–5,6, per questo a occhio passava). Con
  `--fumo:#9a9583` il rapporto sale del 18% ovunque, resta un grigio fumo, e
  la vetrina scende a **1 KO su 40 testi**. Il quinto è «FIELD OPERATIONS»
  (6 px, 1,09:1): è il `<text fill="#3a2a10">` DENTRO il marchio, disegnato
  sul poligono scuro del logo — il banco lo misura contro il fondo della
  pagina che risale gli antenati, non contro il poligono, e il marchio non si
  tocca. È un limite del righello, da chiudere nel banco (saltare i `<text>`
  degli `svg[aria-hidden]` e CONTARLI), a giro fermo.
- [x] **PASSATA IN PROFONDITÀ SUL CORE A 320 E 430 px (10/09) — 26 schermate
  × 2 larghezze (36 fette a 320), col finto Firebase montato e l'accesso
  riuscito a tutt'e due le larghezze, 0 errori di pagina.** Niente da
  correggere: le liste (`.sname`/`.ssub` a una riga con ellissi) tagliano a
  320 la data in coda ai progetti di volata e il telefono in coda a Utenti e
  Personale, ma è la struttura del core, e il limite a 320 è già dichiarato
  nel sorgente (commento su `.ssub`: «non ci stanno», misurato a 194 px); il
  dettaglio li ha per intero. Il rapportino da fochino a 320 tiene tre
  campi per riga (Esplosivo 1 / Esplosivo 2 / Innesco) con i segnaposto
  tronchi ma le intestazioni intere; la Dashboard dichiara «i grafici non si
  vedono» perché la libreria non arriva senza rete, che nel banco è vero.
  Con questa passata il giro dei sette prodotti (sei app + core) è chiuso:
  i difetti trovati oggi stavano quasi tutti nel motore e nel foglio
  condivisi, e il core — che li definisce — era pulito.
- [x] **LA VETRINA E IL NASTRO CHE SCORRE (10/09) — `fuori-schermo.mjs` intero
  usciva 1 da prima di oggi (misurato anche su `d82a7871`): 16 comandi «fuori
  dallo schermo» a 390/360/320, tutti nella vetrina.** Erano le voci del
  nastro «Otto app e un accesso unico» (`.striscia .scorre`: nove nomi
  ripetuti due volte per il giro continuo, 2730 px dentro una scatola con
  overflow nascosto, che scorre per animazione). Non sono il modo di aprire
  un'app — le schede sotto lo sono — e un nastro che passa non è un comando
  che una persona raggiunga a colpo sicuro. Decisione: il nastro è
  DECORATIVO — `aria-hidden="true"` sul nastro (così uno screen reader non
  legge la lista due volte) e `tabindex="-1"` sulle 18 voci (non entrano nel
  giro con il tasto Tab); il banco salta i sottoalberi `aria-hidden` E LI
  CONTA nel riepilogo («16 comandi dentro sottoalberi aria-hidden NON
  giudicati»), perché un `aria-hidden` su una lista intera spegnerebbe il
  banco in silenzio. Dopo: 14 superfici × 3 larghezze, 0 fuori; la
  controprova su Sentinella cade come deve; `vetrina-collegamenti` invariato.
  ✅ **E CON MENO MOVIMENTO IL NASTRO VA A CAPO (10/09, un'ora dopo).**
  Misurato con `reducedMotion:'reduce'`: prima 2 nomi visibili su 9 a 390 e a
  320 px (il nastro fermo restava largo 2730 px dentro l'overflow nascosto);
  dopo il nastro si allarga alla riga, va a capo centrato, la seconda copia
  dei nove nomi sparisce (`a:nth-child(n+10)`): 9 su 9 a tutt'e due le
  larghezze. ⚠️ Il primo righello contava 18 visibili su 18 anche coi nove
  nascosti: un `display:none` ha un rettangolo 0×0 che «sta nello schermo».
  Si contano i rettangoli con larghezza, non le coordinate.
  ⛔ **E MISURANDO QUELLO È SALTATO FUORI CHE IL NASTRO STAVA SOTTO LA FOTO
  DELLA SEZIONE DOPO, DAL 25/08 (`386fde4c`).** Lo scatto del nastro
  mostrava solo la gru: `#storia .fondale` è assoluto con `inset:-12% 0` e
  `z-index:0`, sale sopra la propria sezione di 150 px a 1280 e di 225 px a
  390 — cioè copre tutto il nastro (e a 390 anche l'etichetta «Otto app e un
  accesso unico»), che essendo statico si dipinge sotto. `elementFromPoint`
  non lo diceva perché il fondale ha `pointer-events:none`: reso cliccabile
  per il solo hit-test, al centro del nome rispondeva `span.velo`. Con
  `position:relative; z-index:1` sul nastro risponde il nome, a 1280, 390 e
  con meno movimento; la foto continua a salire, ma dietro. Diciassette
  giorni sulla prima pagina che un prospect apre, e nessun banco lo vedeva:
  `contrasto` misura il colore del testo contro il fondo che RISALE gli
  antenati, non contro ciò che si dipinge SOPRA.
  ⛔ **E SOTTO I 27 DELLA VETRINA NE STAVANO 4 DI CONTI**, che nessuno vedeva
  perché il banco usciva rosso comunque: a 320 px «Elimina fattura» delle
  fatture con il bottone del sollecito stava a 296–340 px in una scheda
  larga 300 con overflow nascosto — il cestino FUORI DALLO SCHERMO su tre
  fatture. Causa: nel `@media(max-width:440px)` di Conti la riga delle azioni
  ha `flex:0 0 auto` e prende la larghezza del contenuto (314 px); costretta
  con `max-width:100%` usa il proprio flex-wrap e il cestino scende sotto.
  Dopo: 14 superfici × 3 larghezze, **0 fuori**. È la lezione della CI rossa
  cronica applicata a un banco: un rosso che c'è sempre nasconde il rosso
  nuovo.
- [x] **PASSATA IN PROFONDITÀ SU CAMPO E TERRA A 320 E 430 px (10/09) — 16 +
  22 fette a 320 guardate; chiude il giro delle sei app cominciato con Conti.**
  Campo: niente da correggere — i campi senza etichetta («8» ore del turno,
  «55» minuti di fermo) hanno il segnaposto e il `title`, ed è la forma dei
  moduli del core; l'appello, i fermi, lo storico e i rapportini tengono a
  320. Terra: un segnaposto solo — «vuoto = non si ripete» nel campo a mezza
  larghezza «Si ripete ogni (mesi)» usciva «vuoto = non», che non dice
  niente: adesso «es. 12» come i fratelli, con la frase intera nel `title` e
  nella nota sotto il modulo. Visti e lasciati: i badge dei rilievi
  («DA CUMULO · SURVEY-GRADE · ELABORATO» più la stampa) vanno su due righe a
  320, leggibili; il titolo delle scadenze del Quadro tagliato a due righe col
  badge a destra (struttura del core).
  ⚠️ Il conto della giornata, per chi riprende: sei app, ~130 fette a 320
  guardate una per una, quattro sonde riusabili in `scratchpad/racc/pass/`
  (`cammina`, `tacche`, `catlab`, `tabelle`, `riga`, `fl`), e i difetti veri
  erano quasi tutti nel MOTORE o nel FOGLIO condivisi (tacche, categorie
  mute, numeri sopra le barre, `.fl`, `--info-basis`): una passata per app
  trova i difetti di tutte.
- [x] **PASSATA IN PROFONDITÀ SU SCUDO E SENTINELLA A 320 E 430 px (10/09)
  — 28 + 20 fette a 320 guardate, tabelle misurate (23 su sei app: 4 più
  larghe scorrono, 0 tagliate), i punti d'uscita già aperti dai banchi
  `scudo-documenti` e `documenti-che-escono`.** Scudo: niente da correggere
  oltre alle sette `.fl` già vestite dalla base condivisa (unità 45); visti e
  lasciati con la ragione — le righe dello scadenzario col badge a destra
  tagliano il titolo a due righe a 320 (struttura del core, a 430 respira), e
  «LTIFR (con…» nell'intestazione della tabella degli indici è un `…` di
  cella, la tabella non è tagliata. **Sentinella: l'arretrato dichiarato di
  `fuori-schermo` (22 righe su tre larghezze, dal 03/08) era UNA causa** —
  `--info-basis:110px`, la più stretta delle sei app, lasciava al testo
  121–130 px accanto ai comandi (matita + cestino 93 px, col grafico 142), e i
  badge «In ritardo di 46 giorni» (164 px), «Confine di proprietà» (157),
  «Taratura non dichiarata» (183) uscivano dal proprio riquadro finendo SOTTO
  la matita: misurato dal banco e visto allo scatto. A 190 px i comandi vanno
  a capo sotto il testo quando non ci stanno (come già le righe con tre
  comandi): 390/360/320 → 0 fuori. Sentinella entra in `PRETESE` del banco
  (da qui non ci torna), con la controprova rilanciata. ⚠️ Il metodo che ha
  pagato: leggere l'arretrato DICHIARATO di un banco quando si passa
  sull'app — «22 righe» era un numero che tutti sapevano e nessuno apriva;
  aperto, era una riga di CSS.
- [x] **PASSATA IN PROFONDITÀ SU FLOTTA A 320 E 430 px (10/09) — 6 sezioni ×
  2 larghezze, 23 fette a 320 guardate, i nove punti d'uscita già aperti dal
  banco `flotta-documenti-che-escono` (79/0, letto invece di rifatto). Un
  difetto vero, del MOTORE condiviso, e due varianti della stessa famiglia:**
  1. **etichette di categoria MUTE** — la disponibilità giorno per giorno
     (otto colonne) scriveva «31… 03… 04… 05… 07… 08… 09… 10…», e il mese dei
     rilievi di Terra «n… g… m… a… m… a…»: una banda troppo stretta lascia
     due caratteri più i puntini, che non dicono niente. Misurato prima su 17
     grafici con etichette di categoria delle sei app: a 320 px 7 troncavano
     e 2 a MUTO, a 430 uno e nessuno. Cura: `passoCategorie(banda, largoMax,
     largoLeggibile, respiro)` in `shared/dw-grafici.js` — tre risposte in
     ordine: ci stanno tutte; tronche ma LEGGIBILI (tre lettere più i puntini
     ci stanno: «Impianto e lavoraz…» resta com'è, diradarla toglierebbe il
     nome a barre che ce l'hanno); una parola INTERA ogni k barre, centrata
     nella sua finestra di k bande ritagliata al riquadro. ⚠️ La prima
     stesura centrava sulla barra e la prima etichetta restava «31…»: si
     centra nella FINESTRA. Dopo: «31/08 · 04/09 · 07/09 · 09/09» e «nov ·
     gen · mar · mag · lug · set», 0 mute su 34 grafici con categorie;
  2. **il numero sopra le barre** — «100%100%» su due colonne vicine si
     leggeva come uno: se il più largo non sta nella sua banda lo porta solo
     la barra più alta (la regola che valeva già oltre le otto barre);
  3. il banco `grafici-tacche.mjs` fa adesso TRE domande (tacche, numeri sopra
     le barre, categorie mute), `--solo=` accetta più app, e la controprova
     rompe tutt'e due le guardie nel motore servito e pretende che cadano
     tutt'e due (Conti aging 3 coppie, Flotta disponibilità 8/8 mute). Prove:
     run-kpi +1 (2810: la decisione pura), banchi 269/114.
  Visti e lasciati, con la ragione: le schede «non si sa quanto costa un'ora»
  e «quanto beve» a 320 px tengono il badge a destra e il testo in una colonna
  stretta (5-6 righe) — è la struttura `.item` del core con la pillola a
  destra, a 430 respira; «Di questo passo il budget non basta … € 1.844,79
  in…» tagliato dal `line-clamp`: la frase mette il verdetto PRIMA e il
  dettaglio dopo, che è la regola. Prossimo: la stessa passata su Scudo.
- [x] **PASSATA IN PROFONDITÀ SU CONTI A 320 E 430 px (10/09) — ogni sezione
  scattata a pagina intera e GUARDATA (20 schermate in 82 fette), tre difetti
  veri, nessuno dei quali si vedeva leggendo il codice:**
  1. **le etichette dell'asse si leggevano come una parola sola** —
     l'invecchiamento del credito a 320 px scriveva «€ 0 € 5.000 € 10.000€15.000€20.000»:
     il conto delle tacche era fisso a quattro, cioè dipendeva dal VALORE e non
     dallo SPAZIO. Misurato prima di scrivere, su 28 grafici con tacche delle
     sei app: a 320 px collidevano 3 (Conti aging e venduto, Flotta costi), a
     430 nessuno. Cura in `shared/dw-grafici.js`: `tacchePerLarghezza` (quante
     etichette ci stanno, contando che la prima e l'ultima sporgono di mezza
     etichetta) e `tacchePortate` (una ogni k, a partire dallo zero) — le righe
     della griglia restano, si dirada solo il numero; esposte in `geometria` e
     provate in run-kpi (+2). Banco nuovo `tests/browser/grafici-tacche.mjs`:
     sei app a 320 e 430, 56 grafici con tacche, 0 etichette che si toccano,
     con controprova (guardia tolta nel motore SERVITO → l'aging torna a 3
     coppie sovrapposte). ⚠️ Il primo righello accusava un grafico di Scudo per
     «|» sovrapposte: erano tacche SENZA TESTO allo stesso punto — il righello,
     non il prodotto; le vuote non contano;
  2. **`.fl` fuori dalle modali era testo nudo da 16 px** — «Righe dell'offerta»
     e «Prezzi a scaglioni» in Conti, e — misurato con getComputedStyle su sei
     app — sette etichette in Scudo (DUVRI, permessi, ciclo del DSS, ore
     lavorate): il foglio condiviso vestiva `.fl` SOLO dentro `.modal-body`, e
     le app che non se la ridicevano la perdevano. Base in
     `shared/dw-app-ui.css` con la forma del core (13 px, Barlow, maiuscolo);
     Terra la tiene a 10 px con la divergenza dichiarata nel suo foglio, Campo
     sotto `.fermo`. Il contagio dei selettori condivisi su Genesi passa da 22
     a 23 (e da 8 a 9 quelli che cadono sul suo markup: il documento lo dice);
  3. **la tabella «qui in Conti / in Flotta» tagliava l'avviso** — a 320 px la
     quarta colonna restava larga 40 px e «⚠️ in tutt'e due» si leggeva
     «⚠️ in» (celle `nowrap`): l'avviso sta sotto la voce, in `<small>`, e la
     colonna vuota non c'è più.
  Visti e lasciati, con la ragione: la tabella delle rimanenze a 320 px scorre
  di lato (`.ponte-wrap`, colonna «valore» oltre il bordo: è il caso ammesso
  per le tabelle); il sub «il volume / non c'è» del cartellone del costo al
  metro cubo va a capo di proposito (commento in pagina); `mm/dd/yyyy` nei
  campi data è la lingua del browser di prova, non della pagina. Prove: run-kpi
  2809, banchi 269 esecuzioni da 114 file. Prossimo: la stessa passata su
  Flotta.
- [x] **IL REGISTRO DELLE VENDITE PER IL COMMERCIALISTA (10/09) — la riga 3
  della lista «quanto le chiede il fisco» di CONCORRENTI_CONTI («non mandami
  un CSV leggibile: importamelo»):** `registroVendite(fatture, clienti, note,
  dal, al)` e `csvRegistroVendite` nel modulo di Conti — una riga per
  documento e per ALIQUOTA (dalle bande di `riepilogoIvaFattura`; le righe
  senza totali scritti dai `totaliDaRighe`), partita IVA, codice fiscale e
  codice destinatario dall'anagrafica, le note di credito col segno meno e
  «storna <numero>», le bozze fuori; una fattura senza IVA dichiarata esce
  con aliquota e imposta VUOTE, non zero (la risposta del foglio e di
  `csvSituazioneFatture`); un documento senza data non sparisce e non entra
  nel periodo («no (senza data)»); `descriviRegistroVendite` dice quanti
  documenti, quanti senza IVA dichiarata, quanti senza data. ⛔ NON è il
  tracciato nativo di un gestionale specifico: quello non si scrive a
  memoria (formato inventato con la faccia di uno vero) — è il registro
  generico che ogni gestionale importa con la mappatura, e la riga del
  documento lo dice per intero. Pagina: «Registro vendite (CSV)» nei Report
  accanto alla situazione, col marchio della dimostrazione e la striscia.
  Prove: run-kpi +6 (2807; pin dei siti di export 33 → **34**),
  `documenti-dimostrazione` 134 documenti, banco
  `conti-registro-vendite.mjs` 22 ok a 430 e 320 (il file letto dal gancio
  dell'ancora) con controprova 6/22 su 3/3 per file (267 esecuzioni, 113
  file), copertura 933/933 (fondo Conti 188 → **192**). ⚠️ La prima fixture
  della prova — una fattura con le sole righe — dava imponibile 0: la
  pagina salva SEMPRE i totali accanto alle righe, e il modulo ora li
  prende dalle righe quando mancano (import, archivi vecchi) invece di
  scrivere zero. Docs: CONCORRENTI_CONTI riga «Export contabilità» a C'È con
  la parte «a metà» detta per intero, riga 3 della lista del fisco risposta;
  B4 invariata (la riga era A METÀ); mondo in RICERCA_CONTINUA_CONTI.
- [x] **LE RIMANENZE DI PIAZZALE PER IL COMMERCIALISTA (10/09) — la riga 2
  della lista «quanto le chiede il fisco» di CONCORRENTI_CONTI, che restava
  «senza risposta»:** `prospettoRimanenze(inventari, prodotti, alla)` nel
  modulo di Conti — l'ultimo inventario dei cumuli di Terra non oltre la data
  (`inventarioAllaData`), cumulo per cumulo in m³ e in t con la densità del
  listino, valorizzato **a prezzo di listino** (`rimanenzeDiInventario`);
  un cumulo senza prezzo, senza densità (col prezzo a tonnellata) o senza
  volume resta FUORI dal totale con la ragione scritta, mai a zero; `null` in
  = `null` out (Terra non raggiungibile non è «nessun cumulo»).
  `variazioneRimanenze(…, anno)` = finali − iniziali, detta SOLO fra due
  inventari che valorizzano gli stessi materiali, se no la ragione;
  `descriviRimanenze` e `descriviVariazioneRimanenze` dicono in ogni frase che
  NON è il valore fiscale (il criterio lo decide il commercialista);
  `csvRimanenze` con «nel_totale;perche». Pagina: il riquadro «Rimanenze di
  piazzale» nei Report sotto le scorte misurate (tabella, ragione sotto il
  nome del cumulo, pastiglia «fuori», piede «Totale (2 su 3)», la variazione
  con la sua ragione, il CSV col marchio). Prove: run-kpi +9 (2801; e il pin
  dei siti di export CSV 32 → **33**), `documenti-dimostrazione` 133
  documenti, banco `conti-rimanenze.mjs` 34 ok a 430 e 320 con controprova
  26/34 su 3/3 per file (265 esecuzioni, 112 file), copertura 929/929 (fondo
  Conti 180 → **188**). ⚠️ Lo scatto a 430 ha bocciato la prima stesura: la
  pastiglia «fuori: volume non leggibile» sfondava la tabella — la ragione è
  scesa sotto il nome del cumulo e la pastiglia dice solo «fuori». ⚠️ E
  `euroIt` non scrive il simbolo: «7.475,75» senza € nella frase, preso dal
  probe. Docs: CONCORRENTI_CONTI riga 2 risposta e riga «Gestione magazzino»
  con la valorizzazione (resta A METÀ per la ragione sua: niente carico/
  scarico, disegno voluto — la B4 NON cambia: 37); mondo in
  RICERCA_CONTINUA_CONTI (seconda mano dichiarata).
- [x] **IL PONTE CONTI → FLOTTA, SECONDA METÀ: LE DUE PAGINE (06/09, mattina):**
  in Conti la tendina «Ordine di lavoro di Flotta (facoltativo)» nel registro
  costi (`db.ordiniFlotta`: dal vivo l'app Flotta, collezione `manutenzioni`,
  forma di `ordiniFlottaPerConti`; `null` = «Flotta non raggiungibile» detto
  nella tendina, disabilitata), il riferimento `ordineFlotta` scritto al
  salvataggio e la pastiglia «ordine di lavoro» con l'ordine nella riga; in
  Flotta la riga «In Conti» sull'ordine aperto, col verdetto di
  `confrontoOrdineConti` e lo stato dichiarato (`data-stato-conti`). ⚠️ **Il
  banco ha preso un difetto vero alla prima passata**: `CC` in Flotta ha TRE
  valori (`undefined` non chiesto, `null` non risposto, elenco) e aprendo
  l'ordine prima della schermata Costi la pagina leggeva `undefined` come «non
  raggiungibile» — adesso chiede, scrive «in lettura» e ridisegna. Prove:
  run-kpi +3 (2792); banco `ponte-conti-flotta-odl.mjs` 34 ok a 390 e 320 su
  Conti E Flotta, controprova 14/34 su 3/3 per file (263 esecuzioni, 111
  file). Scatti guardati (il form di Conti, l'ordine di Flotta). Docs:
  CONCORRENTI_FLOTTA da C'È A METÀ a C'È con la prova; MAPPA_ECOSISTEMA §3a
  (seconda cosa sulle stesse direzioni, il conto resta 16).
- [x] **IL PONTE CONTI → FLOTTA COME REGOLA, PRIMA METÀ (06/09, mattina) — «Link
  fatture a ordini di lavoro» della B4 di Flotta:** la fattura dell'officina
  esterna è una spesa in Conti che porta `ordineFlotta: {id, titolo, mezzo}`;
  Flotta legge le spese di Conti (le legge già, per non contare due volte) e
  su ogni ordine dice quante lo citano, per quanto, e se il conto torna. In
  `shared/dw-ponti.js`: `riferimentoOrdineFlotta`, `etichettaOrdineFlotta`,
  `ordiniFlottaPerConti` (null resta null: Flotta non raggiungibile non è
  «nessun ordine»), `costiDiOrdine` (Conti non raggiungibile ≠ nessuna spesa;
  la riga senza importo si conta e non si somma; importo `null`, non zero),
  `confrontoOrdineConti` (sei stati con la frase). Conti e Flotta le
  ri-esportano, identità provata. Dimostrazioni: la fattura 214 dell'officina
  (`c90` in Conti, `k5` in Flotta) collegata a `n2`, e in Conti l'elenco
  `ordiniFlotta` scritto a mano (nessuna app importa il modulo di un'altra).
  run-kpi +7 (2789), copertura di shared 241/241 (dw-ponti 87/87). ⏱️
  **MANCANO LE DUE PAGINE**, unità successiva: in Conti la tendina «ordine di
  lavoro di Flotta (facoltativo)» nel registro costi (`db.ordiniFlotta`, live
  dall'app Flotta) e la riga con l'ordine; in Flotta la frase del confronto
  sull'ordine aperto (`CC` c'è già); banco con controprova per file.
- [x] **IL VERBALE DI ISPEZIONE SU CARTA (06/09, notte) — la riga «Report PDF
  automatico — ispezioni» della B4 di Scudo:** `fogliaIspezione(isp, {cantieri,
  lavoratori, azioni, oggi})` nel modulo, stessa forma della cartella (titolo,
  sottotitolo, quattro sezioni, chiusura, firme, `nonMisurati`): intestazione
  con sito e responsabile per nome (le mancanze in grassetto), esito
  complessivo con le voci **senza esito** contate, le voci una per una con
  esito, nota e foto contate (non stampate), le azioni nate dall'ispezione con
  stato, scadenza e responsabile; una non conformità senza azione è la sezione
  vuota in rosso, non «nessuna azione»; una chiusa con voci senza esito dice
  «non sono conformi, non sono state guardate». Pagina: UN disegnatore per i
  fogli a sezioni (`disegnaFoglioSezioni`, la cartella e il verbale passano di
  lì — la copia da firma troppo stretta evitata), «Stampa il verbale» nel
  pannello della checklist, la finestra prima della stampa che dichiara le
  voci senza esito e le non conformità senza azione. Prove: run-kpi +8 e le
  prove del punto unico dei fogli ADATTATE (tre fogli, l'inoltro della frase
  letto un salto più su, iniezioni riancorate — non allargate); `documenti-
  dimostrazione` compone anche i 21 verbali della dimostrazione (132
  documenti) — e ha preso un `[object Object]` alla prima stesura (l'etichetta
  dell'azione è un oggetto: `.label`, `.testo`); banco
  `scudo-verbale-ispezione.mjs` 46 ok a 390 e 320 (con `window.print`
  sostituito da un contatore e lo scatto del foglio in `emulateMedia print`),
  controprova 22/44 su 3/3 per file (261 esecuzioni, 110 file); copertura
  921/921 (fondo Scudo 214). ⚠️ Il banco a 320 cliccava il CENTRO della riga
  dell'ispezione e finiva sulla pastiglia delle azioni: si clicca il NOME.
  Scatti guardati (pannello, finestra, foglio). Docs: CONCORRENTI_SCUDO riga a
  C'È e mancanza chiusa con le tre prove rilanciate; B4 scudo 4 → **3**,
  totale **38**; mondo in RICERCA_CONTINUA_SCUDO.
- [x] **LE VERSIONI DI UN DOCUMENTO IN SCUDO (06/09, notte) — la prima riga
  della B4 di Scudo che un ispettore chiede davvero:** un DVR nuovo non
  cancella il vecchio, lo SOSTITUISCE, e si chiede quale valutazione era in
  vigore il giorno dell'infortunio. Modulo: `documentoPrecedente` (stesso tipo
  e stesso ambito — sito, lavoratore, impresa e qualifica; «Altro» senza
  impresa non ha un ambito; il già sostituito non è un candidato),
  `sostituzioneDocumento` (le due scritture, con `timbroLocale`),
  `catenaDocumento`/`descriviCatena` (all'indietro e in avanti; un anello
  mancante o un giro si DICONO), lo stato `sostituito` (neutro, `superato`,
  non un problema), `dssDiCantiere` e `qualificaAppaltatore` che non contano
  il sostituito, `aggiornaCicloDss`/`storicoDss`/`descriviStoricoDss` (la
  revisione precedente del DSS si conserva quando la data cambia, al più
  venti); nella dimostrazione l'edizione 2025 del DVR, sostituita. Pagina: la
  DOMANDA all'aggiunta («Sì, lo sostituisce» / «No, sono due documenti» — la
  decisione è di chi registra, non del modulo), la catena sotto la riga in un
  `form-hint`, il sostituito senza striscia e senza il tocco che cambia stato
  (toast), il DSS che scrive la patch del modulo e mostra lo storico. ⚠️ **Il
  banco ha preso un difetto vero alla prima passata**: la striscia del DSS
  diceva come «precedente» la data appena scritta, perché nella dimostrazione
  `db.aggiorna` scrive sullo stesso oggetto di `DOC` — la data conservata si
  legge dalla PATCH, non da `doc`. Prove: run-kpi +11 (2774), banco
  `scudo-versioni-documenti.mjs` 46 ok a 390 e 320 con controprova 14/46 su
  3/3 per file (259 esecuzioni, 109 file). Scatti guardati (la domanda, il
  sostituito). Docs: CONCORRENTI_SCUDO riga a C'È e mancanza chiusa con la
  prova rilanciata; B4 scudo 5 → **4**, totale **39**; mondo in
  RICERCA_CONTINUA_SCUDO (seconda mano dichiarata).
- [x] **LE OSSERVAZIONI DI SICUREZZA DI SCUDO (06/09, notte) — la riga più
  chiesta della B4 che non vuole hardware né backend:** una buona pratica
  vista, o una cosa da correggere PRIMA che succeda qualcosa. Modulo:
  `TIPI_EVENTO`, `etichettaTipoEvento`, `OSSERVAZIONE_ESITI`,
  `etichettaEsitoOsservazione`, `bozzaOsservazione` (chiama la STESSA
  `bozzaNearMiss` di `shared/` e aggiunge l'esito: un compositore solo per il
  documento), `riepilogoOsservazioni` (per luogo e per tema, `pochi` sotto
  `MIN_TENDENZA`, i due versi) e `descriviLetturaOsservazioni`; il lettore CSV
  accetta «osservazione»; `origineAzione` la nomina; tre osservazioni nella
  dimostrazione. Pagina: «0 · Che cosa segnali» nel modale della segnalazione
  rapida (near-miss già scelto; la prima etichetta cambia verbo), la buona
  pratica NON apre la domanda sull'azione correttiva, la cosa da correggere sì;
  filtro «Osservazioni»; pastiglia dell'ESITO (verde solo la buona pratica);
  `#oss-riep` sotto il riepilogo dei near-miss, stesso periodo; niente «e se
  fosse andata male» su un'osservazione. Prove: run-kpi +12 (2763), banco
  `scudo-osservazioni.mjs` 52 ok a 390 e 320 con controprova 18/52 su 3/3
  iniezioni per file (257 esecuzioni, 108 file), copertura 913/913 (fondo
  Scudo 206). Scatti guardati (modale in cima, riepilogo, filtro). ⚠️ Due
  regex del banco indovinavano la forma della descrizione (`descrizioneNearMiss`
  col dettaglio scrive SOLO il dettaglio): corrette leggendo il modulo, non
  allargando. ⚠️ E la controprova ha ucciso il banco al primo giro: il difetto
  rimesso lascia aperto il modale dell'azione e il click dopo aspettava 30 s —
  adesso il banco chiude il modale, aspetta 4 s e DICHIARA il passo non
  raggiunto invece di morire con meno prove. Docs: CONCORRENTI_SCUDO tre righe
  a C'È e la mancanza chiusa; B4 scudo 6 → **5**, totale **40**; mondo in
  RICERCA_CONTINUA_SCUDO.
- [x] **LA PASSATA A 320 PX DIVENTA UN BANCO (05/09, notte):**
  `tests/browser/numeri-tranquilli-a-320.mjs` — ogni schermata delle sei
  app a 320 px, linguette chiuse aperte, e il VERDETTO solo sulle quattro
  parole che non devono comparire mai in una riga visibile («NaN»,
  «undefined», «null», «[object»); gli zeri con unità e i trattini «—» si
  CONTANO e si stampano col denominatore (41 schermate, 4.588 righe, 39
  zeri, 390 trattini — candidati, non verdetti). Registrato in `tutti.mjs`
  (255 esecuzioni, 107 file); perimetro dichiarato (core e Genesi fuori,
  con la ragione). ⚠️ **La controprova ha bocciato la prima stesura**: il
  «undefined» rimesso nel titolo «Registra misura» NON cadeva, perché
  `innerText` rispetta `text-transform` e i titoli di sezione sono in
  maiuscolo — «REGISTRA MISURA UNDEFINED» — e la regex era sensibile alle
  maiuscole. È la trappola già scritta in CLAUDE.md (il maiuscolo e
  `innerText`) nel verso opposto. Con la `i`: 2 caduti su 24, 2/2 rimessi.
- [x] **LA PASSATA IN PROFONDITÀ A 320 PX SU TUTTE E SEI LE APP, E LE REGOLE
  DEI PONTI SOTTO L'EMULATORE (05/09, notte):** (1) uno stesso strumento
  (`scratchpad/pass-app.mjs`, per ora fuori dal repository: è una MISURA) ha
  aperto ogni schermata delle sei app a 320 px, aperto ogni linguetta chiusa
  visibile, e cercato zeri con unità, «0/N», «—», «NaN», «undefined». Esito
  onesto, con gli scatti guardati: **niente da correggere** — le corrispondenze
  erano etichette degli assi dei grafici («0 € · 2.000 € · 4.000 €», «0% 25%
  50%», la scala del calibro «0% … SOGLIA 80%»), i segnaposto delle tendine
  («— scegli l'impresa —»), le granulometrie («0/30», «0/4») e assenze
  dichiarate accanto al loro perché («CARBURANTE MESE —», «PPV —»). In Genesi
  la scheda a 320 px con la carica «abc» non cambia: la guardia del campo la
  rifiuta prima che entri, e «RAPPORTO DI RIGIDITÀ H/B — FRAMMENTAZIONE» è un
  trattino di etichetta, non un valore. (2) Le regole di Firestore: i tre
  ponti nuovi leggono le collezioni di un'ALTRA app con la seconda istanza —
  `apps/genesi/previste`, `apps/genesi/piani`, `apps/campo/pianocarico` — e
  la regola che lo consente è la generica `apps/{appId}/**` dentro
  l'organizzazione. Dieci prove in `run.mjs` sotto l'emulatore, nei due
  versi: il membro della propria org legge e scrive, il concorrente NON
  legge, chi non ha nessuna org NON legge. **91 passati, 0 falliti** (era
  75 al 13/08; il pin in CLAUDE.md era già invecchiato a 81 senza che nessuno
  lo lanciasse).
- [x] **GENESI — la passata in profondità, Home e riconciliazione (05/09,
  notte):** due cose viste guardando le schermate a 320 px. (1) In Home una
  volata con una data che non esiste (record da un altro browser, o
  corrotto) scriveva la stringa così com'era («boh · 12 fori»): `gdata`
  restituisce quello che riceve quando non è una data, e la riga lo prendeva
  per una data — adesso «senza data», con `dataISOEsiste` a decidere; (2) la
  frase in cima alla riconciliazione diceva ancora «esporta il CSV e rileggi
  il file» anche in live, dove c'è il bottone che legge dall'organizzazione
  — adesso segue il modo. run-kpi +2 (2751). Scatto della Home guardato. La
  modale «per Sentinella» a 320 px riletta per intero: niente da correggere.
- [x] **GENESI — i ponti in Home, calcolati (05/09, notte):** il pannello
  «Ponte Deepwork» diceva che lo scambio passa «tramite file .volata.json» —
  vero per il core, falso per le altre app da stasera: un testo fisso in una
  schermata è un «non c'è» scaduto che il fondatore legge. Adesso
  `riepilogoPontiGenesi({previste, piani, nuvole, mode})` nel modulo dice per
  Sentinella, Campo e Terra quanti record ha scritto ogni ponte e quando
  l'ultimo (ISO nel modulo, formattato dalla pagina con `gdata`), «su questo
  computer» / «nell'organizzazione» secondo il modo, `null` = non leggibile
  (non zero), e lo stato vuoto dice COME si produce il primo; il .volata.json
  resta per Deepwork. run-kpi +2 (2749), copertura genesi-data 83. Scatto
  guardato, vuoto e pieno.
- [x] **IL PIANO DI CARICO DA GENESI A CAMPO COME DATO (05/09, notte):** il
  terzo dei quattro ponti di file di §4 che passa dai dati — il giro
  Genesi↔Campo è chiuso nei due versi senza file. `pianoCsvGenesi` e
  `pianoDaGenesi` in `shared/dw-ponti.js`: le tredici colonne del piano si
  compongono in UN posto (prima erano scritte a mano nel gestore del
  bottone), byte per byte come prima (provato con la riga letterale), e il
  numero illeggibile esce vuoto. Genesi: collezione `piani` (chiave
  `genesiPiani`, tetto 20, settima di `GENESI_COLLEZIONI`), il bottone
  «Esporta piano di carico» scrive il record oltre al file, senza raddoppiare
  (impronta del testo). Campo: `pianiGenesi()` con la seconda istanza in
  live e dalla chiave da soli (`pianiDaChiave`), `pianiGenesiOrdinati`
  (`null` = non leggibile), il blocco «Piani da Genesi» nella sezione del
  piano con le righe nella forma di Campo, e «carica» che percorre la STESSA
  strada del file: il gestore del file ora DELEGA a `importaPianoDaTesto`,
  che il piano dell'organizzazione ricompone in testo con `pianoCsvGenesi` —
  stesse finestre («Come ho letto il file»), stesso lettore. ⛔ Tre guardie
  hanno parlato e sono state ascoltate, non zittite: la regola «una sola
  decisione su `db.mode`» (tolto il confronto: `null` arriva solo
  dall'organizzazione, non serve chiedere il modo — anche in Sentinella); il
  censimento dei gestori d'import, che ora SEGUE la delega; la prova che
  leggeva l'intestazione dal sorgente di Genesi, che ora la legge da
  shared/ e pretende che la pagina lo usi. run-kpi +5 (2747), copertura
  campo 134 e `dw-ponti` 82, banco `ponte-genesi-campo.mjs` (26 prove, due
  pagine, controprova per file 2/2 e 18 caduti), un'iniezione riancorata in
  `genesi-documenti-che-escono`. Scatto guardato. Mappa: 16 ponti di dati.
- [x] **IL CONSUNTIVO DI CARICO DA CAMPO A GENESI COME DATO (05/09, notte):**
  il secondo dei quattro ponti di file di §4 della mappa che passa dai dati.
  `CONSUNTIVO_COLONNE`, `normalizzaPiano` e `pianoConsuntivoCsv` salgono in
  `shared/dw-ponti.js` (Campo li ri-esporta per identità: `campo.X ===
  ponti.X`, provato); Genesi legge `pianocarico` di Campo con la seconda
  istanza dell'SDK (`pianoCampo`, `null` = Campo non leggibile, da soli
  sempre `null`) e compone il consuntivo con la STESSA funzione con cui Campo
  scrive il file, letto dallo STESSO `_riconParseCampo` del file — le due
  strade non possono dire cose diverse. Bottone «Leggi il consuntivo da
  Campo (organizzazione)» nella riconciliazione, solo in live; da soli resta
  il file. Copertura: campo 135 → 132 e `dw-ponti` 76 → 79 (spostamento, non
  perdita: i fondi lo dichiarano). run-kpi +3 (2742). Mappa: 15 ponti di
  dati, i ponti di file censiti a 4 con i due che hanno anche i dati.
- [x] **IL PONTE 3e — la volata prevista da Genesi a Sentinella SENZA il file
  (05/09, notte):** l'ultima famiglia di sovrapposizioni non collegata della
  mappa, e il primo ponte di dati che ENTRA in Sentinella da Genesi. La forma
  del record è una, `previstaDaGenesi` in `shared/dw-ponti.js` (i `null`
  restano `null`: una MIC non calcolabile non è zero). Genesi: collezione
  `previste` (chiave `genesiPreviste`, tetto 50, sesta di `GENESI_COLLEZIONI`)
  e il bottone «per Sentinella» che, oltre al file, scrive il record — senza
  raddoppiare un progetto riesportato (stesso codice) — e lo dice nel toast e
  nella finestra, in due forme (organizzazione / stesso computer). Sentinella:
  `previsteGenesi()` con la seconda istanza dell'SDK sull'appId di Genesi
  (pigra, sola lettura, forma di `nuvoleGenesi` di Terra) o dalla chiave del
  browser (`previsteDaChiave`); `previsteNuove(previste, volate)` con la firma
  di sempre (`null` = non leggibile, non «nessuna»); `accogliPrevista` con le
  STESSE funzioni del lettore CSV — provato che dal ponte e dal file esce la
  stessa identica volata; blocco «Previste da Genesi» nel registro con la
  riga nella forma delle altre (avatar · info · acts) e il bottone che
  accoglie. ⛔ **E la strada del file aveva un buco, trovato confrontando le
  due strade**: Genesi scrive in coda `ppvPrevProvvisoria;ppvPrevReferti`, il
  registro di Sentinella `comunicataA;comunicataIl;comunicazioneRif` —
  stesse posizioni, nomi diversi, nate in giorni diversi — e `parseVolateCsv`
  leggeva per posizione: il «si» della legge di sito provvisoria finiva in
  `comunicataA` («comunicazione registrata a metà (non dice a chi)» su una
  volata mai comunicata) e la provvisorietà, costruita il 03/08 apposta, non
  veniva letta MAI. Adesso legge per NOME quando l'intestazione c'è (per
  posizione senza). run-kpi +6 (2739: la forma, l'identità fra le due
  strade, il buco rimesso, le nuove, la chiave, le pagine), copertura
  Sentinella 170 e `dw-ponti` 76. Banco `ponte-genesi-sentinella.mjs`: due
  pagine nello stesso browser, 30 prove, controprova per file (2/2 rimessi,
  18 caduti); `genesi-locale` e `sentinella-foglio-volata` rilanciati. Mappa:
  14 ponti di dati, **0** sovrapposizioni non collegate; `GENESI_FUORI_DAL_
  BROWSER` §3c con la sesta collezione. Scatto guardato (e la prima stesura
  della riga aveva una forma sua — `.ico/.body/.az` — che il core non ha:
  rifatta con avatar · info · acts prima di committare).
- [x] **Due righe di documento, prima di aprire cantieri (05/09, notte):** (1)
  **decisione 19** in `DECISIONI_WEEKEND` — il ricettore delle polveri e «da
  che parte sta rispetto alla cava»: il vento ora si registra, ma sulle
  polveri «sottovento» vorrebbe un campo sul ricettore che compila il
  fondatore; scritta la regola (aritmetica sugli otto settori) e le due
  domande, e NON costruita; registrata nella tabella d'ingresso; (2) la riga
  «Gestione magazzino / giacenze prodotto» di `CONCORRENTI_CONTI` era un
  **«non c'è» scaduto** dal 03/09: le giacenze esistono come inventari dei
  cumuli di Terra nel terzo lato del triangolo (`variazioneScorte`,
  `scorteInTonnellate`, `chiusuraTriangolo`, `triangolo`), e la riga diceva
  ancora «confermato assente» — stavo per aprire un cantiere su un magazzino
  che il prodotto ha deciso di non avere. Riscritta «C'È A METÀ» con i comandi
  e con ciò che resta assente (carico/scarico per prodotto, FIFO). B4 conti
  6 → 5, totale 42 → 41.
- [x] **SENTINELLA — il banco del browser sulle condizioni meteo, dal file e a
  mano (05/09, notte):** `tests/browser/sentinella-meteo-import.mjs`, 46
  prove a 320 e 390 px, registrato in `tutti.mjs` (249 esecuzioni, 104 file).
  Cinque tappe: il file del fonometro con la stazione meteo incollato davvero
  (proposte 4/5/6/7/8, «Evento» NON preso per il vento); l'anteprima con le
  condizioni sotto il numero, «non letta: vento» e i due tag «fuori
  condizioni»; l'archivio che tiene le condizioni dopo l'import, coi
  suggerimenti; **«Registra» a mano con vento 7,5 e la striscia che C'È e
  avvisa** (è la tappa che esiste per il difetto `letture` dell'08/08: prima
  di stasera nessun banco premeva quel bottone); il report che conta 4 fuori
  · 3 dentro · UNA senza condizioni e non giudica polveri e vibrazioni.
  Controprova con tre difetti applicati PER FILE — il modo «dentro» che fa
  prendere «Evento», `campiCondizioni` tolto da `unisciLetture`, `letture`
  rimesso dentro la callback — 3 su 3 rimessi, 30 controlli caduti su 46.
  `iniezioni-fresche` 529/529 con i file dichiarati. ⚠️ Una prova ha
  sbagliato la fixture prima di reggere: 63 dB(A) su soglia 70 dà
  «Attenzione», e il prodotto aveva ragione — si registra 61.
- [x] **SENTINELLA — le condizioni meteo entrano anche dal file dello
  strumento (05/09, sera):** il candidato scritto un'unità prima in
  `RICERCA_CONTINUA_SENTINELLA`. `proponiColonneMeteo(righe, conInt,
  escludi)` propone vento, direzione, pioggia, temperatura e umidità
  dall'intestazione (italiano e inglese) in modo «parola» — perché «vento» sta
  DENTRO «evento», che è una colonna del nostro stesso CSV ambiente, e la
  direzione si cerca prima della velocità («Dir. vento» contiene «vento»);
  `direzioneVento` legge la sigla (anche W→O, anche a sedici punte ridotte a
  otto) o i gradi (settore di 45°); `pioggiaDaCella` legge sì/no in tre
  lingue o i millimetri. `preparaLetture` porta le condizioni SOLO dalle
  colonne indicate e, se una cella scelta non si legge, non la trasforma in
  «non registrata» in silenzio: la riga entra (la misura vale) con
  `meteoNonLetti`, e l'anteprima scrive «non letta: vento». `unisciLetture`
  le tiene con `campiCondizioni` (è la copia campo per campo dove si
  perderebbero). Pagina: terzo blocco di tendine nella finestra delle
  colonne, proposta automatica, mappa dell'anteprima, e la riga
  dell'anteprima con le condizioni sotto il numero e il tag «fuori
  condizioni» già prima di importare. Provato nel browser incollando un file
  a nove colonne su un punto di rumore: proposte giuste, tre righe entrate,
  le condizioni sulle righe dell'archivio con i due suggerimenti. run-kpi +5
  (2733), copertura Sentinella 164 → 167, `sentinella-evento-import` 56 ok e
  controprova caduta (il file del sismografo non propone nessuna colonna
  meteo). Scatto dell'anteprima guardato. ⚠️ Dichiarato: le intestazioni
  vere dei produttori non sono verificate — gli indizi sono le parole ovvie e
  la finestra lascia correggere, come per gli assi.
- [x] **`nomi-liberi`: la seconda domanda (lo scope) anche sui riferimenti
  NUDI — e il secondo difetto vero del giorno, in Scudo (05/09):** dal
  «candidato lasciato scritto» dell'unità precedente. `fuoriScopeNudi` con
  la regex del riferimento nudo della quarta domanda, lo scandaglio delle
  dichiarazioni e l'ancora sul blocco della seconda. **Costo misurato prima,
  su una copia**: 74.379 riferimenti nudi su 12 pagine e 121.320 su moduli e
  suite, **1 allarme, e quello vero** — `per` di Scudo, rimasta nella
  striscia «Riepilogo near-miss esportato (…)» quando `csvRiepilogoNearMiss`
  è salita nel modulo la mattina (52cb2fdc): il file usciva (l'`a.click()`
  viene prima) e il gestore moriva subito dopo, con `per` dichiarata in
  UN'ALTRA funzione della pagina a rendere cieca la prima domanda. Corretto
  con `etichettaPeriodoNearMiss(nmPeriodo)` del modulo (non ricopiata);
  premuto nel browser: «Riepilogo near-miss esportato (ultimi 90 giorni).»,
  file scaricato, 0 errori. In `nomi-liberi`: quattro prove nuove (le due
  regole su pagine e su moduli+suite, il denominatore, e le controprove che
  rimettono TUTT'E DUE i difetti di oggi — `letture` di Sentinella e `per` di
  Scudo — pretendendo che le domande sulle chiamate restino cieche e questa
  veda), riepilogo con il conto dei nudi. Paragrafo in CLAUDE.md: «in quante
  forme un nome può comparire?». 26 → 31 prove.
- [x] **SENTINELLA — le condizioni meteo della misura, e la regola del mestiere
  sul rumore (05/09):** due righe di `CONCORRENTI_SENTINELLA` («Umidità,
  temperatura» e «Direzione + velocità vento», confermate assenti dal 02/08)
  chiuse come UNA unità. Sulla lettura cinque campi **facoltativi** (`vento`
  m/s, `ventoDa` fra otto direzioni in italiano, `pioggia`, `temperatura`,
  `umidita`), nel form «Registra misura» sotto il valore. Il mondo [seconda
  mano, `RICERCA_CONTINUA_SENTINELLA` 05/09]: per il rumore il DM 16/03/1998
  All. B non ammette misure con vento oltre 5 m/s o pioggia. La regola qui:
  `misuraFuoriCondizioni(l, m)` risponde **fuori · dentro · non si può dire**
  (né vento né pioggia registrati — l'assenza non è un dato favorevole; una
  metà sola registrata non basta a dire «dentro»), e SOLO sul rumore: sulle
  polveri «sottovento» vorrebbe la posizione della sorgente, che l'app non
  ha, e lo dice il commento. Nessun conto cambia: è un **suggerimento** sulla
  riga («fuori condizioni: vento 7 m/s, oltre i 5 m/s ammessi»), come
  «nessuna volata quel giorno», con la quinta ragione di annullamento
  `meteo`; la striscia di conferma lo dice nell'istante in cui si registra.
  Report: la scheda del punto scrive «una lettura fuori condizioni, 2 dentro,
  una senza vento e pioggia registrati: di quella non si può dire se vale»
  (`contaFuoriCondizioni`) e la riga porta il tag. CSV ambiente: due colonne
  in coda, `condizioni_ultima` e `fuori_condizioni` («sì: …» / «no» / «non si
  può dire»), censimento aggiornato. ⛔ **Due difetti presi facendo l'unità**:
  (1) le due copie delle letture (CSV `lettureLeggibili` e report `grezze`)
  ricostruiscono l'oggetto campo per campo, e i campi nuovi SPARIVANO — la
  prima prova sul CSV rispondeva «vuoto» a una lettura col vento; adesso
  passano da `campiCondizioni`, scritta una volta; (2) **vecchio e in
  produzione dall'08/08** (`81f6e768`, «si rilegge dentro la transazione»):
  `letture` era dichiarata DENTRO la callback di `db.trasforma` e usata
  FUORI, quindi «Registra» scriveva la misura e poi moriva con «letture is
  not defined» — nessuna conferma, nessun refresh, campo non svuotato.
  Nessuna prova rossa: i banchi non premono quel bottone, e `nomi-liberi`
  (seconda domanda) non vede una `const` di un blocco interno usata in
  quello che lo contiene — preso dallo scatto. run-kpi +6 (2728), copertura
  di Sentinella 158 → 164, banchi Sentinella rilanciati (evento-import 56,
  numeri-tranquilli 28, report-dichiarazioni 27, annullate 60, controprove
  cadute), due ancore d'iniezione riancorate. Tre scatti guardati (riga,
  form a 430 px con le tendine rifatte perché tagliavano l'etichetta,
  report). B4: sentinella 13 → 11, totale 44 → 42.
  ✅ **Il candidato lasciato scritto qui** (`nomi-liberi` sui riferimenti nudi)
  **è stato fatto l'unità dopo**: vedi la voce qui sopra.
- [x] **FLOTTA — il budget dell'anno contro la spesa reale (05/09):** la
  riga «Budget tracking vs actual» di `CONCORRENTI_FLOTTA` (4 prodotti su
  14, «oggi è un excel parallelo»), la prima mancanza confermata di B4 a
  passare a C'È per opera del codice. Collezione `budget` ({anno, voce,
  importo}; voce vuota = tutta la flotta), `budgetVsSpesa(budget, costi,
  anno, oggi)` con previsto · speso · **quota attesa a oggi** (pro-rata sui
  giorni dell'anno: il 5 settembre è il giorno 248 di 365) e cinque stati
  (`ETICHETTA_STATO_BUDGET`, letta dal badge): sforato, sopra il ritmo (oltre
  il +10 %), in linea, sotto il ritmo (che NON è «bene»: la frase dice «può
  essere un risparmio, o una spesa non ancora registrata»), nessuna spesa.
  Tre cose che non si fanno: un costo senza data non entra nell'anno (si
  dichiara a parte: «1 costo senza data fuori da ogni anno»); una voce con
  spese ma senza budget non riceve un budget zero (uscirebbe «sforato
  dell'infinito»: si elenca «senza budget»); un budget a zero o illeggibile
  non è un budget. `descriviBudget` scrive la frase; `csvBudget` il file
  (`flotta_budget_<anno>.csv`, censito in `CSV_TABELLE` con `fonte`, con il
  previsto VUOTO dove non c'è). Schermata Costi: blocco «Budget dell'anno»
  con le righe, il form (voce con i nomi già usati nei costi, importo) e
  l'export; ✕ con la modale del core. Dimostrazione: tre budget (carburante
  12.000 → in linea, ricambi 8.000 → sopra il ritmo, flotta 30.000 → in
  linea; gomme e noleggi senza budget). run-kpi +5 (2722), `run-demo`
  controlla la collezione, `documenti-dimostrazione` 111 documenti, siti di
  export 31 → 32, copertura di Flotta 130 → 135. Scatto della schermata
  guardato. B4: flotta 5 → 4, totale 45 → 44; riga del documento aggiornata.
- [x] **SCUDO — i due file composti nella pagina salgono nel modulo (05/09):**
  «che cosa esce, e chi decide i suoi numeri?» rifatta su Scudo. Cinque CSV e
  due fogli; le celle le decidevano già le funzioni giuste, ma la
  COMPOSIZIONE di due file stava nella pagina, provata solo dal browser:
  `csvProspettoAzioni(azioni, {lavoratori, infortuni, ispezioni}, oggi)` e
  `csvRiepilogoNearMiss(infortuni, azioni, giorni, oggi)` (+
  `etichettaPeriodoNearMiss`) nel modulo, la pagina chiama. run-kpi +3
  (2660); il censimento delle intestazioni (`CSV_TABELLE`) li verifica
  chiamando l'export — e «prospettoIndici» era un nome sbagliato che
  trovava nella pagina l'intestazione del riepilogo near-miss: verde per
  caso, adesso nomina il file vero. Banco `scudo-documenti` 89/89, 27/27
  iniezioni riancorate sul modulo (e una senza il «NOME = » davanti, perché
  `iniezioni-fresche` raccoglie ogni costante di stringa come preambolo).
- [x] **SENTINELLA — dalla ricerca del 05/09 (il diario delle volate e la
  relazione per l'ente), delta dal meccanismo.** Il registro volate e i reclami
  ci sono e il report li porta; mancano, misurati con il comando: la
  comunicazione fatta per una volata (a chi, quando, riferimento — «comunicat|
  preavvis» → 0 e 0), la riga di portata del report (danno agli edifici sì,
  disturbo alle persone UNI 9614 no: «9614|disturbo» → 0 e 0), le azioni
  correttive accanto ai superamenti (Scudo le ha, il report non le legge), il
  destinatario e la data di trasmissione sul documento, il foglio della
  singola volata con la misura. Candidati (a)–(e) in
  `docs/RICERCA_CONTINUA_SENTINELLA.md`, in ordine di costo. (a) ✅ **05/09**:
  la comunicazione sulla volata (a chi, quando, riferimento) con
  `campiComunicazioneVolata`/`descriviComunicazione`, tre colonne in coda al
  CSV del registro, l'azione sulla riga, la riga e la tabella del report che la
  scrivono — «nessuna comunicazione registrata» quando manca, mai «—». run-kpi
  +3 (2646); banchi del registro e del report con le prove nuove. (b) ✅ e
  (d) ✅ a metà **05/09**: `PORTATA_REPORT` (il documento dice che giudica gli
  effetti sugli edifici, UNI 9916/DIN 4150-3, e non il disturbo alle persone,
  UNI 9614) e `intestazioneOrigineReport` (quando parte da un adempimento il
  foglio scrive per quale, per quale ente, con periodo e scadenza; la riga
  sparisce se si toccano le date). La data di trasmissione resta un candidato
  a sé. run-kpi +2 (2648). (c) ✅ **05/09**: `rispostaSuperamento` — il report
  riceve le azioni da Scudo (`null` quando non si leggono, che non è
  «nessuna») e la scheda di ogni punto in superamento scrive «Azioni
  correttive: …» con lo stato di `statoPonte`: la prima domanda
  dell'ispettore, «e poi?», ha una riga. run-kpi +2 (2650). (e) ✅ **05/09**:
  `fogliaVolata(v, {monitoraggi, reclami})` — la scheda della singola volata
  (dati e SD, previsione di Genesi, misura dell'evento con la lettura cercata
  per data E ora, provenienza, strumento e taratura che copre quel giorno,
  comunicazione, reclami dello stesso giorno dichiarati coincidenza), aperta
  dal bottone sulla riga del registro in una finestra da stampare o allegare;
  ogni assenza a parole («non ancora collegata», «nessun reclamo registrato
  quel giorno», «non dichiarato»), mai «—»; in dimostrazione il foglio dice in
  testa che sono dati di esempio. La frase «vale come verbale» NON c'è: il
  foglio dice che «la registrazione originale dello strumento resta il
  documento di riferimento». run-kpi +3 (2653); banco nuovo
  `sentinella-foglio-volata` (27 prove, 5 iniezioni viste una per una).
  **Seconda iterazione, affiancata alla relazione di fine lavori di Terra**
  (la prima versione non è mai quella buona): il modulo dichiara «che cosa
  manca» (`nonMisurati`, terzo elemento `manca` su ogni riga) e il foglio lo
  elenca in una sezione a sé con la cella in corsivo — la SD non calcolabile
  NON conta due volte, «nessun reclamo» e «nessuna previsione» NON mancano
  perché sono fatti; firme, piede coi limiti, stampa che non spezza le
  tabelle. Banco 35 prove, 6 iniezioni. **Terza iterazione, affiancata al
  verbale del rilievo di Terra («come è stato ottenuto il numero»)**: sezione
  «Regola del giudizio» — il limite che vale per il punto (`sogliaEfficace`:
  vince il ricettore, mai una conversione di unità), il preset con la stessa
  avvertenza «da verificare» della pagina, l'esito di `statoMisura` col
  rapporto (pari alla soglia è superamento), la frequenza contro la banda del
  preset (`frequenzaFuoriBanda`, e il limite dell'altra banda NON si
  inventa); senza soglia niente esito e la soglia assente sta in «che cosa
  manca». Tre funzioni chiamate, nessuna riscritta. run-kpi +1 (2654); banco
  41 prove, 7 iniezioni (la settima è la copia debole che ignora il
  ricettore). **E il riferimento della soglia va anche nel report per l'ente**
  (05/09): `riferimentoSoglia(m, ricettori)` — il riferimento del valore che
  VALE: se vince il ricettore è «scritta sul ricettore», se vale il punto è il
  preset con l'avvertenza «da verificare» (o «cambiata a mano dopo il
  preset», o «scritta a mano») — usata dalla scheda della volata e dalla
  scheda del punto nel report («Riferimento della soglia: …»); la domanda «la
  soglia è ancora quella del preset?» è `presetDelPunto`, una sola, e
  `frequenzaFuoriBanda` passa di lì. run-kpi +3 (2657); banco del report +2
  prove e un'iniezione (la riga che non arriva nel documento). Resta la
  trasmissione (decisione del fondatore).
- [x] **SENTINELLA — `proponiMappa` e `proponiColonneEvento` sopra
  `mappaColonne` (05/09): i quattro lettori per nome sono UNO.** La mappa
  condivisa ha tre modi dichiarati — «parola» (Conti, Flotta), «esatto»
  (Campo), «dentro» (Sentinella: «vel» prende «velocità (mm/s)», «db» prende
  «dB(L)», com'è sempre stato) — e le colonne già prese da chi chiama
  (`presi`), così l'ordine di Sentinella resta: data, ora, gli assi, la
  risultante, poi il valore generico. Il ripiego sui dati (prima colonna che
  è una data, ultima numerica, mai un asse) non si tocca. Prove esistenti
  invariate, +2 (2643); banco `sentinella-evento-import` 56/0.
- [x] **CAMPO — `mappaPianoCsv` sopra `mappaColonne` (05/09), e l'export per la
  fatturazione elettronica MISURATO già fatto.** La lettura del piano di
  Genesi in Campo usa la mappa condivisa con l'opzione nuova `esatto` (nomi
  interi: «ms» non deve prendere «relief_ms_per_m», «carica (kg)» resta la
  carica) e risponde come prima — prove invariate, +1 (2641). Il secondo punto
  della lista del ciclo («export per la fatturazione elettronica») è stato
  misurato prima di aprirlo: `xmlFatturaPA` scrive già un blocco `DatiDDT` per
  ogni pesata collegata e conta `ddtCitati` (`grep -c "DatiDDT"
  apps/conti/conti-data.js` → 2). Non c'era niente da aggiungere: la riga
  resta per non farlo riaprire. Dei quattro lettori per nome resta solo
  `proponiMappa` di Sentinella, dichiarato nella ricerca Flotta.
- [x] **CONTI — il file della pesa a ponte entra da solo (05/09, punto 3
  della lista del ciclo: «integrazione con la pesa»).** Misurato prima: Conti
  rileggeva solo la PROPRIA copia di sicurezza delle pesate (venti colonne per
  posizione); il CSV del software della pesa non aveva una porta e ogni
  cartellino si ricopiava a mano. Ora «Importa dalla pesa (CSV)»:
  `INDIZI_PESA` + `mappaPesaCsv` (colonne per nome con `mappaColonne` di
  shared; l'unità letta dall'intestazione — «Lordo (kg)» — e altrimenti NON
  indovinata ma SUGGERITA con la ragione e confermata da una persona nella
  finestra), `parsePesaCsv` (date italiane, righe rotte con la ragione),
  `pesateDallaPesa` (cliente e prodotto per nome in anagrafica e listino, chili
  in tonnellate, doppie per cartellino o per data+targa+lordo+tara, mancanze
  dette per nome). Il DDT nasce dalla STESSA strada del bottone «Registra
  pesata» (`rigaPesata` + `numeroProssimoDdt`), con `pesaTicket`/`pesaOra`/
  `pesaFile` come provenienza. run-kpi +3 (2640); banco `conti-banca-colonne`
  sezione 4: file in kg con un cliente ignoto e una data rotta → 1 DDT da
  28,4 t (non 28.400), «Rossi Srl» detto per nome, cartellino 1043 scartato
  con la ragione; controprova con i chili non convertiti. Toast misurato a
  320: le colonne le dice la finestra, non l'esito.
- [x] **FLOTTA + shared — la mappa delle colonne per nome, una volta sola
  (05/09, candidato (c) della ricerca Flotta).** Quattro lettori di casa
  facevano la stessa domanda («quale colonna è X?») in quattro modi. Ora
  `mappaColonne` e `nomeColonna` stanno in `shared/dw-shell.js`; la telemetria
  di Flotta si legge per nome (`INDIZI_TELEMETRIA`, `mappaTelemetriaCsv`,
  carburante facoltativo, posizione di sempre senza intestazione) e l'esito
  dell'import dice le colonne riconosciute e quelle lasciate fuori; Conti ha
  rifatto `mappaMovimentiCsv` sopra la stessa funzione e risponde come prima
  (prove e banco invariati e verdi). Misurato: «Litri;Ore motore;Targa» entra
  giusto — prima la targa finiva nei litri. run-kpi +3 (2637); banco
  `import-righe-perse` con la frase in più sulla telemetria. ⏱️ Campo
  (`mappaPianoCsv`) e Sentinella (`proponiMappa`) restano coi loro lettori,
  candidati dichiarati nella ricerca Flotta.
- [x] **SENTINELLA→CAMPO — il ponte P6, 05/09: le volate del giorno nella
  consegna di turno.** La mappa diceva «app che nessuno legge: Sentinella». Il
  turno entrante deve sapere se e dove si è sparato e se la vibrazione è già
  stata misurata: la consegna (`consegna_turno.txt`) ha la sezione «VOLATE DEL
  GIORNO (registro di Sentinella)» prima dei lavori non conclusi, e lo schermo
  del Turno la stessa frase (`righeVolateDelGiorno`, un posto solo). Registro
  non leggibile → «non si sanno (non vuol dire che non ce ne siano state)»;
  nessuna → «nessuna volata registrata oggi»; altrimenti fronte, fori, chili e
  la PPV con la fonte, SENZA giudizio di conformità (resta di Sentinella, è
  della soglia del punto di misura). Lo stato della volata e la sua PPV
  (`statoDaTesto`, `statoVolata`, `volateDelGiorno`, `ppvDiVolata`, costanti)
  passano in `shared/dw-ponti.js` con `riassuntoVolateDelGiorno`; Sentinella
  ri-esporta gli stessi oggetti (test d'identità). In Campo le CINQUE copie
  dell'apertura dell'SDK su un'altra app (Terra tre, Scudo due) diventano
  `apriApp`/`leggiApp` con l'`appId` come parametro. Dimostrazione: le cinque
  volate di Sentinella copiate id per id (prova che coincidono), nessuna di
  oggi. run-kpi +4 (2634); `campo-foglio-turno --caso=consegna` 21/0,
  controprova con l'iniezione della sezione vuota. Mappa: 13 ponti su 56,
  «app che nessuno legge» 2 → 1.
- [x] **GENESI↔CAMPO — il confronto progettato/reale FORO PER FORO, misurato
  inesistente il 05/09 notte** (`docs/RICERCA_CONTINUA_GENESI.md`, ultima
  sezione): il `foro` del piano di carico è la posizione nella sequenza di
  sparo, ricalcolata a ogni `computeSeq2D` — cancellare un foro rinumera gli
  altri — e `_riconRiassuntoCampo` fa somme e medie sulla volata intera, mai
  un accoppiamento. Tre pezzi che vanno insieme, in ordine:
  (1) ✅ **05/09, ciclo delle 03:47Z** — l'id stabile nasce col foro:
  `idForoMaglia(fila, colonna)` («f2-5», si legge sulla carta) in
  `genMaglia2D`, `idForoNuovo(holes)` («m1, m2…», il primo numero libero) per
  il foro aggiunto sulla tela; l'import XML passa da `genMaglia2D` e lo
  eredita; il piano di carico lo porta come tredicesima colonna `id_foro`
  (in coda: chi ne conosce dodici non si accorge di niente) e il
  `.volata.json` chiama i fori con lo stesso id quando la simulazione viene
  dal progetto 2D (`foro_n` resta per la dimostrazione a una fila, che i fori
  non li ha battezzati). run-kpi +2; `genesi-documenti-che-escono` 75/0 con
  due iniezioni nuove (la colonna vuota; il JSON per posizione).
  ✅ **(4) 05/09, stesso ciclo — e non era una scelta, era un dato perso**: il
  `design` salvato in Home non portava `D2.holes` e «Apri» rigenerava la
  maglia dai parametri, quindi un foro TOLTO ricompariva, uno aggiunto sulla
  tela spariva e un ritardo a mano tornava allo schema. Ora `volSnapshot`
  scrive `holes` (id, posizione, `tMano`) e «Apri» li rimette con
  `foriDaDesign` (null per una volata salvata prima → maglia rigenerata come
  sempre; i fori illeggibili si contano e finiscono nel toast; gli id mancanti
  si assegnano DOPO aver letto quelli dichiarati, se no un «m1» in fondo
  diventava un doppione — misurato prima di scrivere). run-kpi +2; banco
  `genesi-documenti-che-escono` sezione 6: salva → riapri, tre fori coi loro
  id, f1-2 non ricompare, 99 ms a mano intatti; due iniezioni nuove.
  (2) ✅ **05/09, stesso ciclo** — Campo conserva l'id (`PIANO_COLONNE.idForo`,
  FACOLTATIVA: non finisce fra le `mancanti`, se no ogni piano di ieri aprirebbe
  la finestra), lo salva in `pianocarico` come `idForo`, lo mostra nel `.meta`
  della riga solo se c'è, e lo rimanda in coda al consuntivo
  (`CONSUNTIVO_COLONNE` + `id_foro`, censimento aggiornato, banco
  `campo-numeri-tranquilli` 92/0 sui dieci nomi). ⛔ E scrivendo la prova con
  l'intestazione VERA di Genesi è uscito un difetto del ponte che nessuna prova
  vedeva: Campo non riconosceva `fila_m`, `borraggio_prog_m` e `ritardo_ms` —
  il piano di Genesi entrava con fila, borraggio e ritardo VUOTI e la finestra
  diceva «Non ho trovato la colonna di: fila, borraggio, ritardo» a ogni
  import. Tutte le prove di casa usavano nomi corti che non sono quelli del
  file. Corretto; adesso una prova legge l'intestazione DAL SORGENTE di Genesi
  (run-kpi +3). (3) ✅ **05/09, stesso ciclo** — `_riconParseCampo` legge
  `id_foro`; `confrontoPerForo(holes, righe)` in `genesi-data.js` accoppia ogni
  foro del progetto APERTO alla sua riga per id quando piano e consuntivo lo
  portano, per numero altrimenti — DICHIARANDO la chiave — e conta i fori
  senza riga, le righe orfane, le chiavi doppie; `misurabile` solo se almeno
  una carica reale è accoppiata. Lo scarto usa `scartoLivello`, che dal 05/09
  vive in `shared/dw-ponti.js` (Campo lo ri-esporta, il test pretende
  l'identità). La pagina lo disegna sotto la riconciliazione di Campo: due
  colonne (foro · id · badge / progetto → reale con lo scarto sotto), perché
  a 320 px sei colonne finivano oltre il bordo del pannello — misurato con
  lo scatto, tre volte. run-kpi +5 (2628); `genesi-frasi-limite` 36/0 con il
  caso per id (f1-1 in linea, f1-2 fuori, f1-3 senza riga, f9-9 orfana) e il
  caso per numero dichiarato.
- [x] **CAMPO — dalla ricerca del 05/09 notte (il passaggio di consegne fra
  turni), delta dal meccanismo.** La consegna di turno (`consegna_turno.txt`)
  c'è, firmata dai due lati, con produzione, checklist, meteo, fermi; le
  mancano le due cose che il turno entrante legge per prime e che lo schermo
  ha già: (a) ✅ **fatto la notte stessa** — «LAVORI NON CONCLUSI» da
  `lavoriNonConclusi` (fermi prima, poi in corso, poi pianificati; chi ce l'ha
  in carico, «nessuno in carico» dove non c'è un nome; «nessuna attività
  aperta» quando è vuota); (b) ✅ — «SEGNALAZIONI DEL TURNO» con
  `testoSegnalazioniTurno` turno per turno, la stessa frase dello schermo, e
  «non lo sappiamo» quando Scudo non si legge. run-kpi +2; banco
  `campo-foglio-turno --caso=consegna` esteso con la controprova che rimette
  «nessuna attività aperta» su un turno con quattro lavori aperti.
  Vedi `docs/RICERCA_CONTINUA_CAMPO.md`.
- [x] **SCUDO — dalla ricerca del 05/09 notte (la sorveglianza sanitaria),
  delta fatto dal meccanismo.** Tre candidati, nessun termine di legge in una
  schermata: (a) ✅ **fatto la notte stessa** — `idoneitaOperatore` legge il
  giudizio (`giudizio`, `prescrizioni` nella risposta), «non-idoneo» è uno
  stato a sé che vince sui documenti in corso e su «senza scadenze»,
  `idoneitaDiTurno` conta `nonIdonei` e `conPrescrizioni`; Campo lo scrive
  nella nota dell'elenco («N persona NON è idonea secondo il medico competente
  (Scudo): non va mandata in cava finché il giudizio non cambia») e nella riga
  (rossa, col testo delle prescrizioni se Scudo lo ha, «testo non registrato»
  se no); run-kpi +2 con la controprova che cade; (b) ✅ **fatto subito
  dopo** — `giudizioIdoneita` (prescrizioni obbligatorie con «prescrizioni»,
  data facoltativa che deve esistere e non essere futura, azzeramento su
  idoneo/n.d.), il tocco sul badge apre la modale del core con data e testo
  invece di ciclare, la riga scrive «Giudizio del … · Prescrizioni del
  medico: …», il CSV del personale porta `prescrizioni;giudizio` in coda
  (censimento condiviso allineato); banco nuovo `scudo-giudizio-medico` 32/0
  con la controprova; niente «trenta giorni»; (c) ✅ le due dimostrazioni portano un idoneo (d4),
  uno con prescrizioni scritte (d5, in Campo regolare coi documenti) e un NON
  idoneo (d2, schierato nella Squadra A): Campo continua a mostrare tutti gli
  stati, e la prova che le due copie dicono lo stesso giudizio c'è.
  Vedi `docs/RICERCA_CONTINUA_SCUDO.md`.
- [x] **BANCO `stati-non-misurati`: 4 KO su 79, DUE CAUSE, una del banco e una
  del prodotto (04/09 sera).** Rilanciato identico su `6eb001ee`, quindi
  nessuna delle unità di stasera. (1) Sentinella, tre casi su `#rep-doc`: il
  report apre sugli **ultimi 30 giorni** e le volate della dimostrazione sono
  di luglio, quindi la tabella delle volate — dove vivono «norma non indicata
  sul progetto», «non calcolabile» e «non dichiarano tutti i dati» — non si
  disegnava: il banco scrive il periodo dell'anno della dimostrazione
  (`scrivi` su `#rep-dal`/`#rep-al`), che non invecchia con l'orologio.
  (2) Conti, «la fattura senza scadenza compare in #prio-list»: la
  dimostrazione invecchiando ha **quattro** fatture scadute, e la quinta —
  senza scadenza, messa da `prioritaIncasso` dopo quelle in ritardo, com'è
  giusto — cadeva fuori dalle tre righe del Quadro: l'«ordinamento
  tranquillo» descritto nel modulo, tornato come **taglio**. Il Quadro adesso,
  se una fattura aperta senza scadenza resta fuori dalle tre, la dice in una
  riga sua («senza scadenza: non si sa entro quando · fuori dalle tre più
  urgenti», corta perché il meta è a due righe: misurato a 320). Banco 81/81,
  controprova che cade; resta 1 non misurato di Campo (la scena intermittente
  già scritta in CLAUDE.md). ⚠️ Vuole il server esterno: `python3 -m
  http.server PORTA` e la porta come numero nudo.
- [x] **TERRA — dalla ricerca del 04/09 sera (garanzia e chiusura del lotto),
  delta fatto dal meccanismo, non dalla parola.** Tre candidati dichiarativi,
  nessun importo o termine di legge in una schermata: (1) ✅ **fatto la sera
  stessa** — `collaudoChiestoIl` sul lotto, `attesaCollaudo` («collaudo chiesto
  all'ente il … (N giorni fa)» / «recuperato da N giorni, collaudo non ancora
  chiesto» / «non si sa da quanto»), badge «collaudo chiesto» e «collaudo non
  chiesto» al posto di «senza collaudo», campo nel modulo del lotto, `lo2`
  porta la data invece della nota; run-kpi +5, scatti a 320/390;
  (2) ✅ **fatto** — `garanziaEuro` sul lotto (campo nel modulo, dalla
  polizza: Terra non la calcola), `garanziaVincolata` (vincolata sui non
  collaudati, liberabile con l'elenco dei collaudi che la liberano, liberata,
  `senzaQuota` dichiarato come `senzaMq`), riga nel cartellone del divario e
  quota nella riga del lotto; la dimostrazione ha tre quote e tre lotti senza,
  e il cartellone lo dice; run-kpi +4, scatti a 320/390; (3) ✅ **fatto** — `relazioneLotto` nel modulo (le righe, con ogni dato
  mancante scritto come tale e raccolto in `nonMisurati`), `fogliaRelazione`
  nella pagina sullo stile del verbale scritto una volta (`STILE_FOGLIO`),
  bottone nella riga dei lotti recuperati e collaudati; banco nuovo
  `terra-relazione-lotto` 44/0 con la controprova che rimette «0 m³» (6 su
  44); run-kpi +4. Vedi `docs/RICERCA_CONTINUA_TERRA.md`.
- [x] **FLOTTA: IL TAGLIANDO A ORE E IL SUO CONTATORE (04/09, cantiere morto due
  volte per i crediti, raccolto dalla patch in `vault/cantieri-sospesi/` e
  rimisurato in casa prima di tenerlo).** Dopo un contatore sostituito, un
  «Tagliando a 6.000 h» scritto sul vecchio diceva «tra 5.790 h» in verde:
  falso, nella direzione tranquilla. Il tagliando porta `scrittaIl` (chi lo
  crea o riscrive lo salva; `prossimoTagliando` lo mette da sé); scritto PRIMA
  dell'ultimo azzeramento → «non confrontabile» col motivo e le due date, senza
  colore e senza numero, in lista, ordine, scheda del mezzo, Quadro,
  `tagliandiInScadenza` (che senza la guardia lo avrebbe detto «scaduto»:
  `null <= 0` è true) e nei file che escono; scritto lo stesso giorno o dopo →
  il confronto di sempre; senza azzeramenti niente cambia, parola per parola.
  L'ordine porta «Riscrivi sul contatore nuovo»: `propostaRiscrittura`
  (previste − oreVecchie + oreNuove) è una proposta con gli addendi in chiaro,
  una persona la conferma, e la nota tiene com'era. `contatoreDelTagliando`,
  `urgenzaTagliando`, `propostaRiscrittura`; run-kpi 2562 → 2575 con tre
  controprove; banco `flotta-contatore` 42 → 72/0 a 320 e 390 con terza
  iniezione. ⚠️ Due cose che la patch NON aveva e che si sono viste solo
  misurando: il bottone «Riscrivi» era disegnato e nessun gestore lo
  ascoltava (premuto, non faceva niente); e l'icona nel riquadro dell'ordine
  usciva grande quanto il riquadro a 320 px (nessuna regola dimensiona un svg
  dentro `.note`) — visto nello scatto, non nel codice.
- [x] **SENTINELLA: IL FILE DEL SISMOGRAFO A PIÙ COLONNE (04/09, cantiere morto
  due volte per i crediti, raccolto dalla patch e rimisurato in casa).** Un
  sismografo scrive sulla stessa riga la PPV sui tre assi, il vettore somma,
  la frequenza e la sovrapressione: la finestra dell'import prendeva una
  colonna sola e, col solo indizio «ppv», proponeva un ASSE come valore. Ora:
  la risultante si cerca prima del generico e il ripiego sui dati non propone
  mai un asse; cinque colonne facoltative (`proponiColonneEvento`) che
  viaggiano con la lettura da un elenco solo (`campiEvento`: ingresso, ogni
  schermata, report, CSV in coda con `evento` e `valore_da`); senza colonna
  del valore ma coi tre assi il valore è √(L²+T²+V²) (`risultanteAssi`), e
  con un asse vuoto la riga è scartata col motivo — non una risultante a due
  assi; la riga dell'evento sotto il numero va a capo dentro la cella
  (`descriviEvento`); il report dichiara le colonne dello strumento e da dove
  viene il numero (`provenienzaValore`), la sovrapressione senza unità
  inventata. Un punto di polveri resta identico e la dimostrazione non cambia.
  run-kpi 2575 → 2585 con tre controprove; banco nuovo
  `sentinella-evento-import` 52/0 a 320 e 390, controprova 14 su 52. ⚠️ Due
  cose che la patch non aveva: il ripiego sui dati proponeva la verticale
  come valore su «Longitudinale;Trasversale;Verticale», e il report scriveva
  «per tutte» con 2 risultanti su 6 letture (contava le letture con le
  colonne, non quelle del periodo). ✅ E il candidato (c) è fatto la notte
  stessa: il punto ricorda il preset da cui nasce la soglia (`sogliaPreset`,
  alla creazione; in modifica resta solo se soglia e unità non cambiano), i
  preset dichiarano la banda scritta nella loro etichetta (`bandaPreset`), e
  `frequenzaFuoriBanda` DICHIARA una lettura con la frequenza fuori dalla
  banda della soglia applicata — tag «fuori banda» con la ragione, frase nel
  report — senza inventare il limite della banda giusta, che è un numero di
  norma di seconda mano e resta fuori; quando non si può giudicare (soglia
  cambiata a mano, preset senza banda, frequenza non letta) lo dice. Il tag
  dentro la cella da 55 px a 320 chiedeva 2 px in più e la tabella scorreva:
  misurato dal banco, stretto. run-kpi +4, banco `sentinella-evento-import`
  56/0 con terza iniezione.
- [x] **SENTINELLA: LA LETTURA DICHIARATA NON VALIDA (04/09, cantiere parallelo
  dal delta della ricerca sui sismografi, rimisurato prima di committare).**
  Una lettura si dichiara non valida con la ragione (mezzo di passaggio,
  temporale, prova dello strumento, altro con testo) e resta in archivio col
  suo valore, barrata; il filtro sta in un posto solo (`lettureLeggibili`) e
  ogni conto — conformità, serie, periodo, coperture, report per l'ente, CSV —
  dichiara quante ne ha lasciate fuori; il ripristino lascia traccia; sui
  punti di vibrazione la lettura senza volata quel giorno porta il
  suggerimento, che non toglie niente. Di passaggio un difetto latente: la
  modale della lettura si apriva sull'indice della lista filtrata (con una
  riga senza valore in mezzo, la misura sbagliata). run-kpi 2531 → 2545,
  Sentinella 150/150, banco `sentinella-annullate` 60/0 a 320 e 390 con la
  controprova che cade, giro node sulla copia 38/0. ⏱️ Visto negli scatti e
  rimisurato su HEAD, quindi NON di questo cantiere: nella scheda del punto a
  320 px il numerone «44,2 µg/m³» si tronca in «44,2 …» (`.v` 53 px, nowrap +
  ellissi: l'unità sparisce), e la tabella delle misure scorre nel suo
  riquadro (335 px in 272) — candidati, unità a sé.
- [x] **CONTI, TERZA TORNATA — PARZIALE (03-04/09): due difetti veri a 320 px,
  rimisurati dal coordinatore e chiusi.** Il cantiere è morto col limite di
  crediti prima del rapporto, lasciando sul disco la correzione con la misura
  scritta nei commenti; niente entra sulla parola di un agente morto: sonda a
  `Range` su `HEAD` e sul disco. (1) Il testo dei cartelloni di cassa aveva lo
  stile IN LINEA (`margin-left:auto;text-align:right`) su dieci cartelloni, e
  uno stile in linea batte qualunque `@media`: a 320 px la colonna del testo
  misurava **105 px per 6 righe** su `HEAD`, **264 px per 2** dopo (a 390
  identico, 137 px). (2) «**il 1%** del cavato»: l'articolo davanti a una
  percentuale si elide quando il numero letto ad alta voce comincia per
  vocale (1, 8, 11, 18, 80-89): ora «l'1%», e il secondo `ilPerc` a un
  decimale con la regola a metà, che nessuno chiamava, è sparito. Undici
  banchi di Conti verdi sul disco. ⏱️ La terza tornata COMPLETA (riconciliazione
  a fondo nei quattro periodi, modali, file, demo svuotata) resta da fare.
- [x] **FLOTTA, SECONDA TORNATA (03/09): un difetto vero, corretto.** 8 banchi
  verdi (280 prove), 7 tendine chiuse aperte, 4 gruppi di filtri, 5 finestre,
  il libretto e l'ordine di lavoro a 390/320 nei due temi (288 misure; 18
  falsi allarmi del righello riconosciuti), 10 file aperti, 10 collezioni
  svuotate più tutte insieme. Il difetto: nelle tessere «Quanto costa»
  dell'ORDINE DI LAVORO il corpo fisso a 32 px con `overflow:hidden` tagliava
  l'importo — «€ 12.750,00» letto **«€ 12.750»** a 320 px, cioè un numero
  diverso, e già sulla demo «€ 178,50» usciva di 9 px — la stessa famiglia
  curata a luglio solo per il libretto. Ora la guardia vale per tutt'e due.
  ⏱️ Da decidere: senza fermi registrati la pagella scrive «100 %» e lo
  dichiara non distinguibile, ma le righe per mezzo restano «IN LINEA» verdi
  sotto quell'avviso; la quarta colonna della tabella del ponte con Conti a
  320 resta fuori dal riquadro scorrevole senza un segno che si può scorrere.
- [x] **SCUDO, PASSATA COMPLETA (03/09): due difetti veri, corretti.** 100
  scatti (8 voci + 4 schede × 390/320 × due temi) più le modali vere e
  un'ispezione e un permesso aperti: zero testi fuori, zero sovrapposizioni;
  26 file aperti (registro infortuni, near-miss, scadenze, azioni, 7 verbali
  DPI, 7 cartelle, 5 promemoria) senza un `undefined`; 19 collezioni svuotate
  una per una più tutte insieme. (1) **`duvriDovuto`: un appalto SENZA SITO
  diventava «A POSTO»** — senza il cantiere valeva la regola del DUVRI, che la
  firma del DSS non la chiede, e l'appalto col DSS coordinato non sottoscritto
  passava da «da sistemare» ad «A POSTO · DUVRI in vigore» (riepilogo «A
  posto: 2» invece di 1). Ora `noto:false, serve:null` → «Non si può dire ·
  NON VERIFICATO» con la ragione; 15 asserzioni in `run-kpi`, 9 cadute con il
  difetto rimesso. (2) La nota «Tutta la cava» col solo ponte di Flotta caduto
  scriveva «i mezzi non è in questo conto»: il verbo seguiva il numero di app,
  non il soggetto. Le 7 tendine tagliate: contate, non ricontate. ⏱️ Da
  decidere: con l'anagrafica vuota il registro DPI dice «27 consegne a 5
  persone · niente da sistemare» su persone che non esistono più (nessuna
  pastiglia verde, per questo lasciata).
- [x] **SENTINELLA, SECONDA TORNATA (03/09): un difetto vero, corretto.** 7
  banchi verdi (222 prove), un banco di 290 asserzioni sulle modali, i filtri
  e le tendine a 390/320 nei due temi (zero fuori riquadro, zero errori), 5
  file aperti (lettura PARI alla soglia: schermo, file ARPA e report dicono
  «Superamento» tutt'e tre), la demo svuotata in 10 casi. Il difetto: su una
  cava SENZA nessun punto di misura il Quadro mostrava due spunte verdi —
  «Nessuna allerta… il quadro resta pulito» e «Niente da rincorrere» — vere a
  vuoto: «tutto a posto» su niente misurato, nella prima schermata di chi
  apre l'app da zero. Ora dicono «Niente da sorvegliare, ancora» / «Niente in
  ascolto, quindi niente da rincorrere», con l'icona del sensore. Le 2 tendine
  tagliate: contate, non ricontate (col puntatore fine restano 6 px fuori; la
  voce «chiuse» qui sotto vale per il tocco, dove il carattere è 16 px).
- [x] **SCUDO, PASSATA IN PROFONDITÀ — PARZIALE (03/09): due difetti veri a
  320/390 px, corretti e RIMISURATI dal coordinatore.** Il cantiere è morto col
  limite di crediti prima del rapporto, lasciando sul disco due regole CSS con
  la misura scritta nel commento e sei apostrofi. Niente entra sulla parola di
  un agente morto: rimisurato con una sonda a `Range` su `HEAD` e sul disco —
  nella checklist di un'ispezione i tre esiti (conforme / non conforme / non
  applicabile) uscivano dal bottone in **24 casi su 24 a 320 px e 8 su 24 a
  390** («Non applicabile», 84 px in 79); dopo, zero a tutt'e due; la pastiglia
  «Verbale di verifica periodica» a 320 (213 px in 199) ora dichiara il taglio
  coi puntini invece di mozzarsi. Banchi di Scudo rilanciati sul disco: tutti
  verdi. ⏱️ La passata COMPLETA (schermate, file, numeri tranquilli) resta da
  fare: è la prossima.
- [x] **CAMPO, PASSATA IN PROFONDITÀ (03/09, con le causali nuove): due difetti
  veri, corretti.** 5 banchi verdi (180 prove), 20 scatti (5 voci × 390/320 ×
  due temi) con 0 traboccamenti misurati, 7 file aperti (nessuna chiave esce:
  sempre l'etichetta), la demo svuotata in cinque fixture. (1) Con `attivita:
  []` il Quadro scriveva «ATTIVITÀ IN CORSO 0» in verde, «ANOMALIE APERTE 0»
  in rosso e «Giornata tranquilla» — su una giornata in cui nessuno ha
  registrato niente: ora «—» e «Nessuna attività registrata oggi — non vuol
  dire che sia tutto tranquillo»; lo zero VERO (attività ci sono, nessuna in
  corso) resta «0». (2) A 320 px la riga del rapportino «senza data» perdeva
  nel `line-clamp` proprio «Produzione: 2.300 t»: la produzione sta ora su una
  riga sua. ⏱️ Restano dichiarati e non corretti quattro tagli secondari a 390
  (squadra/data in tre `.meta` delle azioni correttive, «Mattina» nel Quadro).
- [x] **GENESI, PASSATA IN PROFONDITÀ (03/09): sei difetti veri, uno di cinque
  settimane, e un dato del fondatore in un file pubblico.** 9 banchi lanciati
  (327 prove, 9 KO con UNA causa), 26 schermate a 390/320, 7 file aperti, la
  modalità locale rifatta a mano (54 chiavi identiche dopo la ricarica).
  · **A, regressione dell'unità 7 di ieri**: `designSconosciuti` rimetteva il
    valore di partenza anche alla NORMA del recettore, e una norma sconosciuta
    usciva nel CSV, nel report e nel file per Sentinella come «DIN
    residenziale» con limite e verdetto — la decisione dell'08/08 era il
    contrario. Ora `sostituisci:false` per `recNorma`, la frase lo dice, il
    limite non si calcola; 4 prove in `run-kpi` (una sul sorgente).
  · **B, la HOME NON SCORREVA sul telefono dal 30/07**: un `position:relative`
    aggiunto al ritorno all'ecosistema sganciava `#scr-home` dal viewport; «Le
    tue volate», «Drone & rilievi» e «Ponte Deepwork» irraggiungibili a 390 e
    320 per cinque settimane, e nessun banco lo vedeva.
  · C l'orologio del 3D fuori dalla scheda a 390/320; D la colonna
    «Scostamento» della riconciliazione tagliata a 320; E «SOTTOPERFORAZIONE»
    sotto il chevron a 390; F «0.82 g/cc» col punto accanto a «3,8k m/s».
  ⛔ **E `apps/genesi/calibrazione.json` portava nella `_meta` l'elenco della
  regola ferrea** (maglia, ritardo, numero di fori, litotipo, la ripresa di
  riferimento, ripetuta in una `_provenienza`): non mostrato da nessuna
  schermata né file, ma pubblicato tale e quale sul sito. Il commit `e262c880`
  «rimosse tutte le citazioni» aveva guardato le pagine, non i JSON. Tolto; la
  regola 26 di `run-stile` ora legge anche i JSON delle app e riconosce il
  nome della ripresa.
- [x] **TERRA, PASSATA IN PROFONDITÀ (03/09, dopo le schermate nuove):** 5
  banchi verdi (255 prove, 0 KO, le righe «non ho guardato» lette: 17 barre
  sotto il minimo del motore dichiarate e non confrontate), 24 schermate
  guardate (6 voci × 390/320 × scuro/chiaro) più dettaglio e modale
  dell'inventario a 320, 6 file aperti (4 CSV, il foglio della denuncia, il
  verbale), i numeri tranquilli con la demo svuotata pezzo per pezzo. **Un
  difetto vero, corretto**: nel Piano a 320 px la pastiglia «DENTRO IL
  PROGETTO» non cedeva e il titolo «Fin dove si può scendere» finiva in 48 px,
  con «SCENDERE» sovrapposto alla pastiglia di 12 px (misurato col `Range`,
  scuro e chiaro); ora l'intestazione va a capo e la pastiglia scende sotto a
  destra, a 390 e 430 nessuna coordinata cambia. ⏱️ Osservazione da decidere:
  il CSV dei rilievi esporta il rilievo **pianificato** senza una colonna
  `stato`, e ricaricandolo quella riga viene dichiarata persa («il volume non
  è stato misurato») — un giro di casa nostra che perde una riga, detto ma non
  chiuso; e tre «0» dichiarati di proposito nel codice (ripresa da cumuli,
  mesi senza rilievi nel modulo dell'ente, rilievi drone del mese) che
  seguono un principio diverso dal «—» accanto.
- [x] **TERRA: IL CSV DEGLI INVENTARI CHE ESCE E SI RI-CARICA (03/09,
  decisione 12a applicata agli inventari).** Una riga per cumulo, il volume non
  misurato scritto VUOTO (mai 0), i numeri col punto — con l'asserzione sul
  TESTO, perché il lettore legge anche la virgola e il giro da solo non
  distingue —, le righe perse con la ragione, il file dei rilievi rifiutato
  fra gli inventari. Voce `terra.inventari` in `CSV_TABELLE`. Banco
  `terra-inventario-csv` 29 prove, 3 difetti in controprova.
- [x] **CAMPO: LE CAUSALI DEI FERMI CON CHIAVE (03/09, il candidato unico
  della ricerca di Campo).** L'etichetta faceva da chiave: rinominare una voce
  orfanava lo storico e tutto finiva in «Altro» in silenzio. Adesso la forma di
  Flotta (`{chiave, etichetta}`, etichette identiche a prima), `chiaveCausale`
  legge chiave, etichetta vecchia e etichetta scritta male (normalizzata con
  `chiaveMateriale` di shared), e una causale fuori elenco si CONTA e si
  NOMINA invece di sparire. I tre banchi di Campo verdi senza una riga
  cambiata; `nomi-doppi` dichiara `etichettaCausale` diversa per mestiere.
- [x] **L'ESITO DELLO SPARO E I CHILI PER TIPO (03/09, dal delta sul rapporto
  di volata in `docs/RICERCA_CONTINUA_GENESI.md`).** Sul rapportino fochino
  del core: colpi esplosi contati e colpi mancati con la nota (`esitoSparo` in
  dw-shell decide elenco, scheda, PDF e cronologia del gemello; assenti = NON
  CONTATO, mai «0 mancati»), e i chili di esplosivo per tipo
  (`esplosivoPerTipo`: i chili senza tipo si dichiarano, non si attribuiscono).
  Banco `core-esito-sparo` 47 passate, 11 difetti in controprova. Il ponte
  «colpo mancato → mancato infortunio in Scudo» aspetta la Fase B del core
  (ARCHITETTURA §8): il core non passa da Deepwork ID, misurato. Resta il
  registro di carico e scarico degli esplosivi: candidato — **e il 04/09 ha la
  ricerca (metà sul mondo, seconda mano dichiarata) e il delta fatto dal
  meccanismo** in `docs/RICERCA_CONTINUA_CORE.md`: il core sa il CONSUMO per
  volata (`misureVolataFochino`, `esplosivoPerTipo`, `esitoSparo`), non il
  carico, il lotto, i detonatori contati né la giacenza. Resta candidato:
  registro con valore legale = decisione del fondatore, norma di seconda mano.
- [x] **SEI DOCUMENTI DI RICERCA ESISTEVANO DUE VOLTE, con lo stesso nome a
  maiuscole diverse** (`RICERCA_CONTINUA_CONTI.md` e `RICERCA_CONTINUA_conti.md`,
  e così campo, flotta, scudo, sentinella, terra) — trovati il 03/09 cercando
  la ricerca di Conti. Le minuscole erano nate il **14/08** da un agente che
  cercava il file col nome sbagliato, non lo trovava e ne creava uno: da allora
  le due serie crescevano ognuna per conto suo (la ricerca del 02/09 scriveva
  nella minuscola, il delta leggeva la maiuscola). Su Windows e macOS il
  repository **non si sarebbe clonato intero**. Unite (il contenuto della
  minuscola in coda alla maiuscola, con la nota), riferimenti corretti, e
  `tests/omonimi-a-maiuscole.mjs` in `npm test` guarda tutti i 1.818 file
  tracciati: su `HEAD` prima dell'unione **6 collisioni**, dopo **0**,
  controprova nei due versi.

## Task
- [x] ✅ 02/09 **La fattura elettronica, in tre unità** *(punto 5 di
  `docs/CONTI_FATTURAZIONE_ROADMAP.md`, la cosa che tutti i concorrenti
  hanno e Conti no — `docs/MERCATO_E_CONCORRENTI.md`)*:
  - [x] ✅ 02/09 **A. il generatore nel modulo**: `xmlFatturaPA(fattura,
    cliente, impostazioni, {pesate, progressivo})` → `{xml, mancanti, avvisi,
    pronto}`. Tracciato FPR12 a memoria della v1.2 (dichiarato nel commento:
    va passato dal controllo formale del portale). Niente inventato: regime
    fiscale, CAP, provincia, modalità di pagamento mancanti → non pronto, con
    la ragione. 3 prove in run-kpi (43 asserzioni), controprova sulla guardia
    `quadra` fatta a mano (cade 1).
  - [x] ✅ 02/09 **B. i campi che mancano**: Impostazioni (`aziendaCap`, `aziendaComune`,
    `aziendaProvincia`, `aziendaRegimeFiscale`, `aziendaCodiceFiscale`,
    `modalitaPagamento`) e anagrafica cliente (`cap`, `comune`, `provincia`,
    `codiceFiscale`), nel form, nel CSV dei clienti (andata e ritorno) e nella
    dimostrazione — così la dimostrazione diventa «pronta».
  - [x] ✅ 02/09 **C. il bottone** sulla fattura: «Scarica XML per lo SdI», che con
    `pronto: false` NON scarica e elenca i mancanti col posto dove scriverli;
    la riga fissa di onestà (Conti prepara, l'invio e la conservazione si
    fanno gratis dal portale dell'Agenzia o col commercialista); il file
    aperto da un banco (`conti-documenti-che-escono`, punto d'uscita 13).
- [x] `apps/conti/conti-data.js`: `api.costiFlotta` sul modello di
  `api.rilieviTerra` (istanza SDK pigra, `null` se non raggiungibile)
- [x] dimostrazione: `costiFlotta` coerente con `DEMO.costi`, con almeno una
  voce `daMezzo` presente in tutt'e due (il caso che il ponte esiste per
  mostrare) — e dichiarata, non lasciata al caso *(nel commento accanto ai
  dati: la dimostrazione di Conti non ha un `meta`, e fl1/fl3 sono lo stesso
  gasolio di c02/c05 alla cifra, non un sorteggio)*
- [x] `apps/conti/index.html`: il badge «anche in Flotta» diventa il confronto
  vero; con Flotta assente NON compare uno zero (misurato col browser)
- [x] la riga 3a della mappa aggiornata, e la tabella in §6 (6 → 7 ponti)
- [x] ✅ 02/09 **Il ponte 3b, le scadenze di Terra, Flotta e Scudo in un muro solo**:
  - [x] ✅ 02/09 la misura (34 scadenze, 0 verdetti diversi) e la regola unica
    `statoScadenza` in shared (HSE è lo stesso oggetto; Terra e Flotta
    delegano), più `scadenzeUnite` con `completo`/`nonRaggiungibili`; 2 prove
    (run-kpi +2), copertura dw-ponti 50/50.
  - [x] ✅ 02/09 il muro di Scudo che mostra anche la concessione (Terra) e i mezzi
    (Flotta) — fatto: `api.scadenzeTerra/Flotta`, riquadro «Tutta la cava»,
    banco nei tre esiti, mappa 8 → 10 ponti. Il piano era: `api.scadenzeTerra`/`api.scadenzeFlotta` in `scudo-data.js`
    (istanze SDK pigre, `null` se non raggiungibili), il muro che legge
    `scadenzeUnite` e dice per nome le app che non hanno risposto; banco nei
    tre esiti; mappa §6 → 10 ponti. ⚠️ Da fare quando il cantiere della
    passata su Scudo ha consegnato (stessi file).
- [x] ✅ 02/09 **il verso di ritorno, Conti→Flotta** (cantiere parallelo,
  morto sul limite di sessione a lavoro finito e misurato da chi raccoglie):
  `api.costiConti`, la traduzione delle voci a testo libero
  (`chiaveVoceMezzo`/`costiPerConfronto`, con le non riconosciute contate), il
  contrassegno «anche in Conti» alla cifra (`doppioniAllaCifra`), la nota coi
  tre esiti; banco `flotta-ponte-conti.mjs` (20 + 9, controprova che cade in
  3), run-kpi +10, copertura Flotta 95/95. Mappa: 7 → **8** ponti.
- [x] **26/11 · Genesi — nuovo capitolo «formati di scambio» (mandato del
  fondatore: solo Genesi; reverse engineering da materiale pubblico, niente
  decompilazione). Prima unità: il lettore DXF rimisurato contro 23 file
  scritti da `ezdxf` invece che da noi** — 9 su 23 letti male in silenzio
  (blocchi attorno all'origine, cartiglio letto come terreno, contorni
  chiusi arrivati aperti, mesh letta come polilinea, specchiatura ignorata,
  binario «senza linee»). `dxfLeggi` (al posto di `dxfInTratti`) legge il
  disegno come un CAD e dichiara ciò che lascia fuori; la pagina mostra il
  bilancio. Suite nuova `dxf-da-cad.mjs` (26/0, controprova 8/8) coi
  campioni committati; `genesi-dxf-import.mjs` 11 → 22. Stesso metodo su
  `parseLAS` (19 file di `laspy`): **19 su 19, nessun difetto** — detto
  com'è. Racconto: `docs/RICERCA_CONTINUA_GENESI.md`, sezione 26/11.
- [x] **26/11 · Genesi — il delta della deep-research sui formati**, fatto
  dal codice (`docs/RICERCA_CONTINUA_GENESI.md`, sezione 26/11; rapporto in
  `reports/`). Due difetti veri trovati e corretti: `ondaDaCsv` leggeva una
  tabella a canali di sismografo (senza tempo) come un'onda, e
  `deviazioneForiDaCsv` leggeva il CSV di coordinate di una sonda come
  deviazioni da 1000 m. Ora rifiutano col nome (`ondaPercheNo`). L'aggancio
  al cantiere è la decisione 32, **rimandata dal fondatore**.
- [x] **26/11 · Genesi, foro per foro — fetta F1 (la fondazione).** Un foro
  può portare `kg`, `prof`, `stem` suoi; `valoreDiForo` risponde «quanto vale
  per questo foro?» ripiegando sul progetto (zero dichiarato resta zero, mai
  zero al posto di un dato che manca); `.volata.json`/Home li salva e li
  riapre, e un valore illeggibile si conta invece di diventare quello del
  progetto. Primo consumatore: il piano di carico. Provato che un progetto
  senza valori per foro esce IDENTICO a prima (file di HEAD e file nuovo:
  873 caratteri su 873). Banco `genesi-foro-per-foro.mjs` 12/0, controprova
  che cade in 2. ⚠️ Nessun comando per l'utente ancora: F3 viene dopo F2.
- [x] **26/11 · Genesi, foro per foro — F2, primo pezzo: la carica massima
  per ritardo (MIC) somma le cariche VERE dei fori.** `micFinestra` calcola
  per ogni finestra `fori × carica del progetto` più gli scarti dei soli
  fori con una carica propria: senza cariche proprie è il numero di prima
  ALLA CIFRA (4000 volate a caso, `Object.is`, zero differenze); con, la
  finestra che vince può essere un foro isolato più carico. Banco
  `genesi-foro-per-foro.mjs` 12 → 15 (controprova: cadono in 3). Restano di
  F2: carica totale e consumo specifico.
- [x] **26/11 · Genesi, foro per foro — F2, secondo pezzo: la carica totale
  VERA nel report e nella scheda volata (CSV).** `scartoCaricheProprie` +
  terzo argomento facoltativo di `caricaTotale` + `scartoKg` in
  `costoVolata`: senza cariche proprie il conto è «fori × carica» alla
  cifra. Collegati i due chiamanti dove i fori sono quelli DISEGNATI e non
  c'è un verso inverso. Banco 15 → 17 (controprova: cadono in 4).
  ✅ Stesso giorno, ciclo automatico: collegati anche la scheda dei costi
  del Progetto (`Q` lì È `D2.kg`) e il registro per Sentinella — tre
  superfici, una carica (banco 17 → 21, controprova che cade in 7).
  ✅ `syncKgTot`, il campo «Esplosivo totale» a due versi: mostra la carica
  vera, e un totale scritto si distribuisce sui fori SENZA una carica
  propria (`caricaProgettoDaTotale`); tutti con carica propria o totale
  troppo basso → si rifiuta col motivo.
  ✅ `computeKPI` (la scheda dei numeri, che conta sulla GRIGLIA): segue le
  cariche proprie quando i fori in pianta sono tanti quanti la griglia;
  altrimenti resta il nominale di progetto. **Tutti e sei i chiamanti della
  carica totale sono coerenti.**
  ✅ Volume servito e consumo specifico PER FORO (`energiaSuMaglia`): usano
  la profondità e la carica di quel foro — nel piano di carico e nella
  mappa a colori del consumo. Banco 35 → 39 (controprova: cadono in 18).
  ✅ Metri perforati (e costo della perforazione) con la profondità di ogni
  foro: `scartoProfonditaProprie` + quarto argomento di `metriPerforati`,
  quattro chiamanti. Banco 39 → 42 (controprova: cadono in 19).
  **F2 È CHIUSA per i conti.** Resta la domanda di MODELLO, scritta come
  decisione 33 per il fondatore: frammentazione, simulazione 3D e consumo
  «di progetto» prendono UNA carica per la volata.
- [x] **26/11 · Genesi — ⛔ difetto vero trovato dal banco e corretto: la
  maglia si rigenerava a OGNI parametro toccato.** Cambiando solo il
  borraggio: il foro spostato a mano tornava al suo posto, quello aggiunto
  spariva (13 → 12), ritardo a mano e carica propria si perdevano — i primi
  due senza avviso. Ora `applyDesign` rigenera solo se cambia la geometria
  (`firmaMaglia`: spalla, interasse, file, fori per fila, sfalsamento);
  quando rigenera dice anche dei fori con valori loro. Banco
  `genesi-foro-per-foro.mjs` 21 → 32 (controprova: cadono in 15).
- [x] **26/11 · Genesi, foro per foro — F3: il comando per l'utente.** Nella
  scheda del foro tre campi (carica, profondità, borraggio); con più fori
  scelti con Maiusc+clic la scheda è quella della SELEZIONE e ciò che si
  scrive vale per tutti. Regole nel modulo (`foriConValoreProprio`,
  `foriSenzaValoriPropri`, `valoreComuneDiFori`, `contaValoriPropri`,
  `LIMITI_PER_FORO`): un valore uguale al progetto non resta proprio; il
  borraggio mai più lungo del foro, tutto o niente (il prototipo ha trovato
  il caso «tolgo il solo borraggio proprio a un foro corto»); si annulla; coi
  fori bloccati non si scrive. Sulla pianta un rombo segna il foro con
  valori suoi. Accanto alla X50 «foro tipo»: la frammentazione non legge le
  cariche per foro (decisione 33) e lo dice. Tre passate sugli scatti a 430
  e 320 px (alla terza: etichetta e campo vanno a capo INSIEME — vale anche
  per x e spalla, che avevano lo stesso difetto). run-kpi 3241 → 3244; banco
  `genesi-foro-per-foro.mjs` 42 → 69 (controprova: 15 iniezioni su 15,
  cadono in 34).
- [x] **26/11 · Genesi — ⛔ difetto vero misurato con la tastiera: il tasto
  Tab perdeva il campo successivo nella scheda del foro.** Scritto un valore
  e premuto Tab, il `change` ridisegnava la scheda prima che il fuoco
  arrivasse al campo dopo, che quindi non esisteva più: fuoco sul corpo
  della pagina e numero successivo perso. Valeva per x, spalla e ritardo (da
  sempre) e per i tre campi nuovi. Ora la scheda si ridisegna dopo che il
  fuoco si è spostato e glielo ridà (`renderInspectorDopo`). Le prove che
  lanciano `change` a mano non lo potevano vedere: nel banco adesso si
  premono i tasti (`genesi-foro-per-foro.mjs` 69 → 72; controprova 16
  iniezioni su 16).
- [x] **26/11 · Genesi, foro per foro — F4: la tabella dei fori.** Sotto la
  scheda del foro, richiudibile (chiusa non disegna niente; il titolo conta
  i fori e quelli con valori loro). Una riga per foro: numero, x, spalla,
  ritardo, carica, profondità, borraggio. Le righe le prepara il modulo
  (`tabellaFori`: valori che VALGONO, quali sono suoi, ordinamento stabile
  coi «non lo so» in fondo in tutti e due i versi); la pagina disegna.
  Scrivere in una cella usa la STESSA regola della scheda
  (`applicaValoreForo`, portata fuori da `valoriForoCollega`). L'ordine è
  della vista: ordinando non si sposta nessun foro, e chi scrive in una riga
  scrive sul foro di quella riga. Struttura della tabella del core
  (`.tbl`/`.thead`/`.trow`) nei colori di Genesi. Tre passate sugli scatti:
  intestazioni che si toccavano → su due righe; a 430 px usciva di 16 px →
  colonne rimisurate, ci sta intera; a 320 px per il borraggio si doveva
  scorrere di lato → sotto i 380 px restano le tre colonne che si scrivono.
  run-kpi 3244 → 3245; banco `genesi-foro-per-foro.mjs` 72 → 97, coi tasti
  veri (controprova: 23 iniezioni su 23, cadono in 49).
- [x] **26/11 · Genesi, foro per foro — F5a: ⛔ il piano d'innesco XML
  scriveva per OGNI foro i valori del progetto.** Misurato: dato a un foro
  0 kg (lasciato scarico), 8,5 m e 1,5 m di borraggio, il suo `<Hole>`
  usciva con 58 kg, 10 m e 2,2 m. È il file che legge chi programma i
  detonatori e chi perfora. Ora ogni `<Hole>` porta i valori che valgono per
  lui, e quando qualche foro ne ha di suoi il file dichiara a parte quelli
  del progetto (`DesignDepth/Charge/Stemming`, `HolesWithOwnValues`); senza
  valori per foro esce byte per byte com'era. Il lettore: prende il progetto
  dai `Design` (prima lo prendeva dal PRIMO foro, che può essere quello
  diverso) e riporta i valori per foro sulla maglia rigenerata agganciandoli
  per posizione (`valoriPerForoDaPiano`); ciò che non trova posto o non è
  ammesso si conta e si dice. run-kpi 3245 → 3247 (controprova: due difetti
  rimessi, due prove cadute); banco `genesi-foro-per-foro.mjs` 97 → 110,
  col bottone vero e il lettore vero (controprova 26 iniezioni su 26). La
  controprova ha corretto due volte la PROVA: il lettore si provava col
  file dello scrittore (un difetto copriva l'altro), e uno «0 kg» letto dal
  lettore difettoso dava 5 — proprio la carica del progetto in quella passata.
- [x] **26/11 · Genesi, foro per foro — F5b: ⛔ il `.volata.json` scriveva la
  carica del progetto su OGNI foro.** Misurato nel browser: un foro da
  35 kg / 8,5 m e uno lasciato scarico uscivano tutti e due con 58 kg e
  10 m. Ora il progetto 2D, diventando scena, fotografa i valori propri di
  ogni foro (`suoi`) e il file li scrive (il borraggio per foro solo se è
  suo); senza valori per foro esce identico, chiave per chiave. ⛔ La
  SIMULAZIONE non li usa (decisione 33): una prova lo sorveglia, e la scena
  lo DICE — nella riga del pannello Parametri e, siccome quel pannello nasce
  chiuso (riquadro 0×0 nello scatto), con l'etichetta «◆ foro tipo» accanto
  ai comandi dello sparo. Banco `genesi-foro-per-foro.mjs` 110 → 121
  (controprova 30 iniezioni su 30). DXF dei fori: porta solo posizione e
  diametro, niente da correggere (letto `dxfPianoFori`). Aggiornata la
  decisione 33 in `docs/DECISIONI_WEEKEND.md`: diceva «il comando non
  esiste ancora», vero al mattino.
- [x] **26/11 · Genesi — la carica che NON ENTRA nel foro, foro per foro.**
  Emersa dal censimento per F6: con carica, profondità e borraggio per foro
  si poteva scrivere un foro impossibile senza che niente lo dicesse — una
  carica più grande della sua colonna, o (il caso che non si vede) un foro
  ACCORCIATO che si tiene la carica del progetto: 58 kg dove ne stanno 11.
  `capienzaFori` nel modulo usa la capienza che il prodotto ha già
  (`caricaForoDaGeometria`) coi valori di QUEL foro; è un avviso, non un
  rifiuto, con la soglia dichiarata (sopra la capienza = al limite, sopra il
  110% = non entra) e i non verificabili contati a parte. Lo dicono quattro
  posti con un conto solo: il messaggio di chi ha appena scritto, la scheda
  del foro, la tabella (cella bordata, ⚠ sulla riga, nota), e una riga nuova
  della scheda volata («Carica nel foro») che quando è rossa entra fra gli
  indicatori gravi — quindi anche negli avvisi dei file che escono. Nessun
  falso allarme sul progetto com'è (carica derivata = capienza). run-kpi
  3247 → 3248; banco `genesi-foro-per-foro.mjs` 121 → 133 (controprova 35
  iniezioni su 35). Dallo scatto a 320 px: rombo e avviso insieme uscivano
  dalla colonna del numero → colonna rimisurata, e misura nel banco.
- [x] **26/11 · Genesi — i campi della scheda del foro sono campi di Genesi.**
  Erano i campi bianchi del browser, alti 19 px (x, spalla, ritardo e i tre
  nuovi): accanto alla tabella dei fori e ai parametri sembravano di un'altra
  app, e su un telefono non si toccano. Ora stesso campo della tabella
  (fondo, bordo, fuoco color rame, 16 px, 40 px di altezza), bottoni della
  scheda alti 40. Seconda passata dallo scatto: «Elimina» di fianco toglieva
  un quarto della larghezza (285 px utili su 372 a 430 px) → sotto i 480 px
  va sotto la scheda. Misure prima/dopo: campi 19 → 40 px; scheda a 430 px
  319 → 384 px. `fuori-schermo --solo=genesi` pulito a 390/360/320,
  `contrasto --solo=genesi` 338 testi, 0 sotto soglia (⚠️ quel banco non apre
  la scheda del foro: la coppia di colori è la stessa dei campi dei
  parametri, che misura). Banco `genesi-foro-per-foro.mjs` 133 → 134
  (controprova 36 iniezioni su 36).
- [x] **26/11 · Genesi, foro per foro — F6a: il DIAMETRO per foro.** Quarto
  campo per foro (50–160 mm, intero, come nel progetto). Censimento prima:
  25 letture di `D2.diam` nella pagina, divise in CONTI e FILE — portati per
  foro — e PREVISIONI, che restano sul diametro del progetto. Per foro: la
  capienza (un foro ristretto a 76 mm che si tiene la carica del progetto
  viene segnalato: 58 kg dove ne stanno 32), il cerchio nel DXF, il piano
  d'innesco XML (dentro il foro solo se è suo: il progetto è già in
  PlanData), il `.volata.json`, il salvataggio, il lettore XML. Nella pagina:
  quarto campo nella scheda del foro; in tabella la colonna c'è sopra i
  480 px (su un telefono le sette colonne ci stanno al pixel, e la nota dice
  dove si scrive). Senza diametri per foro ogni file esce com'era. NON per
  foro, e dichiarato: il piano di carico CSV (l'intestazione è in `shared/`
  e la legge Campo), e tutte le previsioni. run-kpi 3248 → 3249 (cinque
  prove che fissavano «tre campi» aggiornate una per una, con la ragione);
  banco `genesi-foro-per-foro.mjs` 134 → 146 (controprova 40 su 40).
- [x] **26/11 · Genesi — nuvole LAS e LAZ contro file scritti da un altro
  programma.** Nove coppie LAS/LAZ scritte da `laspy` + `lazrs` (LAS 1.2, 1.3,
  1.4; formati punto 0-3 e 6-8), in `tests/campioni/las-da-laspy/` con
  `genera.py` e `verita.json`: il lettore legge giusti tutti e nove i LAS e
  riconosce tutti e nove i LAZ come compressi (mai letti come punti). La
  misura fatta a mano la mattina (19 LAS) adesso è una prova che gira sempre
  (`run-pointcloud.mjs` 36 → 38; controprova: guardando il bit sbagliato ne
  cadono 2). Il messaggio del LAZ era scritto DUE volte con due testi (per
  nome e per contenuto): ora è uno, nel modulo (`LAZ_NON_LETTO`), e il
  visualizzatore passa il `.laz` dallo stesso lettore — provato nel browser
  con un LAZ vero e con lo stesso file rinominato `.las`.
  ⛔ Il decodificatore LAZ NON è entrato: è codice di terzi (`laz-perf`,
  Apache 2.0, ~300 kB) e la regola di sicurezza della sessione ne ha fermato
  l'esecuzione. È la decisione 34 in `docs/DECISIONI_WEEKEND.md`.
- [x] **26/11 · Genesi — il lettore DXF legge gli ARCHI.** Prima un ARC e un
  cerchio finivano fra le entità «non lette» e un tratto ad arco di una
  polilinea entrava come corda dritta (un semicerchio di 5 m di raggio
  diventava un segmento di 10 m). Ora entrano come spezzate: i lati si
  contano dalla FRECCIA (scarto massimo 2 cm, `DXF_FRECCIA_ARCO_M`), mai
  meno di uno ogni 30°; estremi esatti; l'estrusione (disegni specchiati) si
  applica dopo, a ogni punto. La pagina dice quanti archi sono entrati come
  spezzate e con che scarto. Verità scritta da ezdxf come GEOMETRIA ESATTA
  (segmenti, archi con centro e raggio, cerchi): 29 campioni (6 nuovi:
  arco specchiato, POLYLINE R12 con curvatura, curvatura negativa,
  polilinea specchiata con arco, cerchio da 100 m e da 1 cm, ARC attraverso
  lo zero e curva a S). ⚠️ Il primo riferimento provato — la curva
  «appiattita» da ezdxf — su un cerchio di 100 m sbagliava di 27 mm (curve
  di Bézier): più della tolleranza che doveva giudicare. `dxf-da-cad.mjs`
  26 → 32, controprova 8 → 13 difetti tutti distinti; banco
  `genesi-dxf-import.mjs` 22 → 25. ⏱️ Conseguenza dichiarata: riaprendo il
  NOSTRO DXF dei fori, i cerchi dei fori ora entrano come contorni (mai come
  fori). Restano fuori, dichiarati: blocchi inseriti, spline, ellissi.
- [x] **26/11 · Genesi — il lettore DXF ESPLODE i blocchi inseriti.** Prima
  un INSERT si contava («3 blocchi inseriti») e il suo contenuto restava
  fuori — e in un disegno vero è spesso un blocco l'intera planimetria
  ricevuta da un altro studio. Ora il contenuto entra dove il disegno lo
  mette: punto base, scala (anche diversa sui due assi, anche negativa =
  specchio), rotazione, estrusione, blocchi dentro blocchi (fino a otto
  livelli), schiere righe × colonne. Si legge con lo STESSO ciclo delle
  entità del disegno, quindi ciò che là non entra (testi, retini, spline)
  qui si conta uguale, una volta per inserimento. La freccia degli archi
  (2 cm) vale NEL MONDO: un cerchio di raggio 1 in un blocco a scala 50 ha i
  lati di un cerchio di 50 m. Dichiarati invece di sparire: il riferimento
  esterno («riferimento a un altro file»: il contenuto va chiesto), gli
  attributi visibili (testi), e ciò che non si può esplodere — blocco
  sconosciuto, scala nulla, blocco che richiama sé stesso, oltre otto
  livelli, oltre 20.000 copie. La pagina dice «N blocchi inseriti sono
  stati esplosi». Verità scritta da ezdxf (che espande ogni INSERT; un arco
  in un blocco a scale diverse è un tratto d'ELLISSE, e come tale si
  misura): 40 campioni (11 nuovi), `dxf-da-cad.mjs` 32 → 43, controprova
  13 → 31 difetti tutti distinti; i casi che un CAD sano non scrive stanno
  in `run-kpi` (3249 → 3250), controprovati uno per uno (9 su 9); banco
  `genesi-dxf-import.mjs` 25 → 32. Restano fuori, dichiarati: ellissi,
  spline, testi, retini, quote.
- [x] **26/11 · Genesi — il lettore DXF legge le ELLISSI.** Prima
  un'ELLIPSE restava fra le non lette («1 ellisse»). Ora entra come
  spezzata: è scritta in coordinate MONDO (l'estrusione non sposta il
  centro come per un arco: dice solo in che verso gira), punto = centro +
  M·cos t + m·sin t. I lati si contano come per un cerchio di raggio pari
  al semiasse più lungo, a passi uguali di parametro — l'ellisse è quel
  cerchio schiacciato, e schiacciando una spezzata non la si allontana dalla
  sua curva: la freccia di 2 cm vale senza un conto a parte, anche dentro un
  blocco stirato. Intera = chiusa esatta; senza rapporto, con rapporto zero
  o semiasse nullo si dichiara. La pagina ora dice «N curve (archi, cerchi,
  ellissi) sono entrate come spezzate». Verità da ezdxf come ellisse ESATTA
  (centro, i due semiassi, parametri): 45 campioni (5 nuovi: intera, ad
  arco anche attraverso lo zero, schiacciata 40 × 2 m, specchiata, dentro un
  blocco). `dxf-da-cad.mjs` 43 → 48, controprova 31 → 38; `run-kpi` 3250 →
  3251, casi limite controprovati 5 su 5; banco `genesi-dxf-import.mjs`
  32 → 34. ⏱️ Imparato sul commit prima: `iniezioni-fresche` va letta dal
  codice d'uscita — la sua riga di riepilogo conta le iniezioni sul
  bersaglio e resta uguale anche quando una prova cade.
- [x] **26/11 · Genesi — il lettore DXF legge le SPLINE**, l'ultima curva
  che dichiarava e non leggeva. Una SPLINE è una B-spline (NURBS coi pesi):
  grado, nodi, punti di controllo — codici ripetuti dentro l'entità — e la
  curva si calcola con l'algoritmo di de Boor, nel suo dominio (da
  nodi[grado] a nodi[n+1]). I lati non hanno una formula: ogni tratto fra
  due nodi si dimezza finché la curva, a un quarto, a metà e a tre quarti,
  sta entro METÀ della freccia dalla corda (una S simmetrica passa per il
  mezzo della sua corda: chi guarda solo la metà la prende per una retta).
  Chiusa = chiusa esatta. ⛔ La spline scritta coi SOLI punti di adattamento
  non ha la sua curva nel file — ogni CAD la ridisegna a modo suo — quindi
  NON si uniscono i punti: si dichiara col suo nome, e la pagina dice la
  strada (convertirla in polilinea nel CAD). Verità: la definizione più 41
  punti calcolati da ezdxf; la suite ha un calcolo SUO della curva, scritto
  per un'altra via (funzioni di base di Cox–de Boor), e prima di usarlo come
  righello lo misura contro quei punti. 51 campioni (6 nuovi: aperta e
  razionale, a S, chiusa periodica, come la scrive un CAD, soli punti di
  adattamento, dentro un blocco stirato per traverso). `dxf-da-cad.mjs`
  48 → 54, controprova 38 → 46; `run-kpi` 3251 → 3252 su curve di cui si
  conosce la formula (spezzata, parabola, quarto di cerchio coi pesi),
  controprovato 12 su 12; banco `genesi-dxf-import.mjs` 34 → 37.
  ⏱️ Tre difetti rimessi non facevano cadere la prima stesura della prova a
  mano: il caso «chiusa» si chiudeva esatto da solo (coi nodi a passo 0,1
  no: 1e-15 m), e due guardie erano doppie — una tolta, l'altra provata con
  un caso che arriva fin lì. Il lettore DXF ora lascia fuori, dichiarati,
  solo ciò che non è una linea: testi, retini, quote, punti, superfici.
- [x] **26/11 · Genesi, foro per foro — F6b: l'INCLINAZIONE per foro**, il
  quinto e ultimo campo. Censimento prima: le letture di `D2.incl` erano 9,
  non 14, e NESSUN conto di carica la usa — è geometria (il piede sulla
  pianta, la rotazione nel 3D), più la gittata, che è una previsione e resta
  sul progetto (decisione 33). Fatto: campo nella scheda del foro (0–30°,
  zero è un valore: un foro verticale in una volata inclinata), colonna in
  tabella sopra i 560 px, rombo sulla pianta; il piede di ogni foro sta dove
  lo portano la SUA lunghezza e la SUA inclinazione (`scostamentoPiedeForo`
  — ⛔ prima la pianta usava la profondità del progetto per tutti: un foro
  accorciato a 6 m mostrava il piede di uno da 10); nel 3D ogni foro ruota
  della sua; il piano d'innesco XML la scrive nel foro solo se è sua, con
  quella del progetto dichiarata a parte, e rileggendolo torna; il file di
  scambio della volata la scrive per foro e — ⛔ difetto di prima — adesso
  porta anche l'inclinazione del PROGETTO, che non usciva affatto e
  riaprendo il file restava quella di prima. Senza inclinazioni per foro
  piano d'innesco, DXF e CSV escono identici. `run-kpi` 3252 → 3253
  (controprova 10 su 10), banco `genesi-foro-per-foro.mjs` 146 → 170 con 12
  iniezioni nuove. ⏱️ Dallo scatto, non dal banco: la nona colonna andava a
  capo sotto ogni riga (soglia aggiunta, griglia di base rimasta a otto):
  corretta, e ora il banco misura che le celle stiano su UNA riga.
- [x] **26/11 · Genesi — il progetto FORO PER FORO: le sei fette sono
  chiuse.** Carica, profondità, borraggio, diametro e inclinazione si danno
  foro per foro (scheda, selezione multipla, tabella), si vedono (rombo,
  piede, 3D), entrano nei conti che li riguardano (carica massima per
  ritardo, carica totale, metri perforati, volume e consumo per foro,
  capienza) e nei file che escono, e un progetto senza valori per foro è
  identico a prima. Resta UNA cosa, e non è un'unità: quale carica debbano
  usare le PREVISIONI (pezzatura, simulazione) — decisione 33 del fondatore.
- [x] **26/11 · Genesi — i cinque campi per foro, uscita per uscita: il
  censimento, premendo i bottoni** (una volata con un foro scarico, uno
  accorciato a 8,5 m, uno con 1,5 m di borraggio, uno da 76 mm, uno a 20°;
  otto uscite aperte e lette):

  | Uscita | carica | prof. | borraggio | diametro | inclinazione | lo dice? |
  |---|---|---|---|---|---|---|
  | piano d'innesco XML | per foro | per foro | per foro | per foro | per foro | sì |
  | file di scambio `.volata.json` | per foro | per foro | per foro | per foro | per foro | sì |
  | report (stampa) | per foro | per foro | per foro | per foro | per foro | sì (da oggi) |
  | piano di carico CSV | per foro | per foro | per foro | assente | assente | ⏸️ l'intestazione sta in `shared/dw-ponti.js` e la legge Campo: fuori dal mandato «solo Genesi», annotato |
  | piano fori DXF | — | — | — | per foro (il cerchio) | assente: disegna il boccaforo, non il piede | no → voce aperta |
  | scheda volata CSV | solo il totale (vero) | progetto | — | progetto | — | ✅ da oggi: «Fori con valori propri» e i due avvisi sul foro tipo |
  | confronto A/B CSV | solo il totale (vero) | progetto | — | progetto | — | no → voce aperta |
  | file per Sentinella | totale e MIC (veri) | — | — | — | — | non serve: è un registro di volate, non di fori |

  ⛔ **E la cosa trovata che conta di più non era nella tabella**: la
  GITTATA e le distanze di sgombero sono calcolate col borraggio del
  progetto anche quando un foro ne ha meno. Misurato: un foro a 1,5 m in
  una volata a 2,2 → gittata 101 m, sgombero persone 404 m; la stessa
  formula con quel borraggio → 193 m e 772 m. Il prodotto non lo diceva
  (l'etichetta «foro tipo» stava solo accanto alla pezzatura). Fatto
  subito, senza toccare formula, soglie né quale foro usa il conto: la riga
  della gittata porta «foro tipo» e la frase intera (`avvisoForoTipo`: per
  quanti fori NON è calcolata, e con quali campi propri), non resta verde,
  e la stessa frase sta sul report e nella scheda CSV; la frase accanto alla
  pezzatura ora nomina i campi veri (diceva sempre «carica, profondità o
  borraggio»). Conta «fuori» solo chi ha di suo un campo che quella
  previsione legge: un foro con la sola profondità sua non fa scattare
  l'avviso sulla gittata. Quale foro debba usare il conto è in cima alla
  decisione 33. `run-kpi` 3255 → 3256 (controprova 5 su 5); banco
  `genesi-foro-per-foro.mjs` 176 → 186, `genesi-foglio-in-cava.mjs`
  52 → 55. ⏱️ La controprova ha bocciato una mia asserzione («la riga non
  resta verde» passava anche col difetto: la riga era già gialla per la
  distanza del recettore): ora la prova la porta prima al verde.
- [x] **26/11 · Genesi — il piano fori DXF disegna anche il piede dei
  fori inclinati.** Disegnava solo il boccaforo: con fori inclinati il piede
  — il punto che chi traccia e chi controlla il fronte vuole vedere in CAD —
  non c'era. Ora, per ogni foro con uno scostamento (`scostamentoPiedeForo`:
  i valori del foro, se no quelli del progetto), una linea boccaforo→piede
  sul livello `PIEDI`, verso la faccia. `dxfPianoFori` ha guadagnato un
  argomento (`progetto`), non una copia. ⛔ Neutralità: senza progetto, a
  fori verticali o dove lunghezza o inclinazione non si sanno non esce
  niente di nuovo — il file è byte per byte quello di prima; e tolte le
  linee dei piedi il resto del file è identico. Il messaggio dice quanti
  piedi sono usciti. ⏱️ Riaprendo il NOSTRO DXF, i piedi entrano come
  tratti (come già i cerchi dei fori). `run-kpi` 3256 → 3257 (controprova
  5 su 5); banco `genesi-foro-per-foro.mjs` 186 → 190, 63 iniezioni.
- [x] **Genesi — il confronto A/B dice i fori con valori loro, e non
  premia una gittata che per un foro non è calcolata** *(27/11)*: due
  progetti con la stessa maglia e valori diversi foro per foro uscivano con
  le stesse righe; e, misurato sulla dimostrazione, il progetto B con la
  gittata più bassa (65 m contro 119) restava in VERDE anche con un foro dal
  borraggio corto, per il quale quel numero non è calcolato. Ora lo scatto
  porta tre conti presi dalle funzioni della scheda (`foriPropri`,
  `flyTipo`, `fragTipo` in `computeKPI`), e li legge `cmpForiPropri` nel
  modulo. Schermo: tre righe («↳ fori con valori propri», «↳ pezzatura non
  calcolata per», «↳ gittata non calcolata per») che compaiono solo se in
  almeno uno dei due c'è qualcosa da dire; il verde sulla gittata si dà
  solo se vale per tutti i fori di TUTT'E DUE, e la ragione esce sotto come
  per la PPV. CSV: quattro righe, coi conti accanto ai numeri. ⛔ Uno
  scatto salvato prima non ha i tre conti: «non noto» sullo schermo, cella
  VUOTA nel file con la riga che dice che è un «non lo so» — mai zero, e
  niente verde. ⛔ Neutralità: due progetti senza valori per foro danno il
  confronto di sempre (nel CSV i tre zeri sono zeri registrati). Il numero
  della gittata non cambia: quale foro usi la previsione resta la decisione
  33. ⚠️ Scelta dichiarata: il verde su X50/X80 resta (la pezzatura è una
  media sulla volata, e la riga sotto dice per quanti fori non è calcolata);
  sulla gittata no, perché lì basta un foro. `run-kpi` 3257 → 3258
  (controprova 8 su 8); banco `genesi-foro-per-foro.mjs` 190 → 208, 70
  iniezioni; guardati gli scatti a 430 e 320 px (0 px fuori dalla griglia).
- [x] **Genesi — la riga che resta nello storico dice i fori con valori
  loro** *(27/11, dalla seconda passata coi valori per foro accesi)*: chi
  salva una volata lascia in Home una riga («12 fori · 600 kg · X50 34 cm»)
  che si rilegge mesi dopo. La componeva la pagina, nessuna prova la
  guardava, e non diceva che la volata aveva fori con valori loro: due
  volate con la stessa maglia e cariche diverse si leggevano uguali. Ora la
  compone `sintesiVolata` nel modulo: «12 fori · 1 con valori propri ·
  550 kg · X50 34 cm (foro tipo)» — la carica totale era già quella vera;
  «foro tipo» compare solo se per qualche foro la pezzatura non è calcolata
  (un foro con la sola inclinazione sua non lo fa scattare). ⛔ Neutralità:
  senza valori per foro la riga è quella di sempre, carattere per
  carattere. Le volate già salvate tengono la riga che avevano (è un testo
  archiviato). `run-kpi` 3258 → 3259 (controprova 9 su 9); banco
  `genesi-foro-per-foro.mjs` 208 → 214, 72 iniezioni; guardato lo scatto
  di Home a 320 px (la riga va a capo, non esce).
- [x] **Genesi — il NOSTRO disegno DXF letto da un altro programma**
  *(27/11, il «metodo nuovo» applicato allo scrittore)*: `dxf-da-cad.mjs`
  provava il lettore con disegni di `ezdxf`; lo scrittore (`dxfPianoFori`)
  era riletto solo da noi, e il nostro lettore i testi non li legge. Fatto
  leggere a `ezdxf` su sette casi: lo apre col lettore normale, come R12,
  zero errori alla sua verifica — e **due difetti veri**: (1) un nome con un
  accento arrivava storpiato («Foro n°1 (àèì)» → «Foro nÂ°1 (Ã Ã¨Ã¬)»),
  perché il file esce in UTF-8 e un DXF di questa forma si legge in
  Windows-1252; (2) un foro senza nome lasciava un TESTO VUOTO nel disegno.
  Corretto in `_dxfTesto`: i caratteri fuori dall'ASCII escono `\U+XXXX`
  (la forma del DXF: il file resta ASCII puro), il circonflesso come lo
  scrive il DXF, e senza nome non si scrive nessun testo. ⛔ Neutralità:
  coi nomi che Genesi dà ai fori il file è byte per byte quello di prima
  (sei casi su sei identici, misurato). Nuova suite `dxf-nostro-da-cad.mjs`
  (22 asserzioni; controprova 23 su 23: 7 difetti nel modulo, 16 letture
  guastate) con `campioni/dxf-nostro/` (nove disegni, i loro ingressi, lo
  script che li scrive e quello che li fa leggere a ezdxf): la suite
  pretende che i file letti siano ANCORA quelli che Genesi scrive, e non ha
  bisogno di Python. ⚠️ Che cosa non dice: ezdxf non è AutoCAD — nessun CAD
  commerciale è stato aperto. ⚠️ Dichiarato e non curato: un nome con due
  percento di fila seguiti da una lettera in CAD diventa un simbolo.
  Giro `node`: 43 → 45 comandi, 4422 → 4470 (22 + 23, più 3 file nuovi
  contati da `import-esistenti`).
- [x] **Genesi — i due record che escono verso le altre app, coi valori per
  foro accesi** *(27/11, misura senza modifiche)*: premuti i bottoni veri con
  un foro scarico e uno col borraggio corto. La volata prevista per
  Sentinella porta la carica totale vera (696 → 638 kg) e la carica massima
  per ritardo vera (58 kg); il piano per Campo porta la carica di ogni foro
  (la riga del foro scarico dice 0). Niente da correggere. Resta annotato:
  il piano di carico non porta diametro e inclinazione per foro
  (intestazione in `shared/dw-ponti.js`, letta da Campo: non toccata).
- [x] **Genesi — il lettore delle nuvole PLY contro file scritti da un
  altro programma** *(27/11, l'ultima riga aperta del «metodo nuovo» sui
  lettori)*: `parsePLY` era provato con buffer costruiti da chi l'aveva
  scritto. Fatti scrivere 21 PLY a `plyfile` (testo e binario nei due
  ordini di byte, 32 e 64 bit, colori a 8 e 16 bit, interi e in virgola
  mobile, normali, commenti, facce dopo e PRIMA dei vertici, un altro
  elemento prima): **7 su 21 si leggevano male, tutti in silenzio**. (1) Un
  elemento prima dei vertici: i punti venivano letti dai byte dell'altro
  elemento (coordinate come −1,7·10²⁹), in binario e in testo. (2) Colori a
  16 bit divisi per 255: valori fino a 257 su una scala da 0 a 1. (3) Colori
  in virgola mobile divisi per 255: nuvola quasi nera. Corretto leggendo
  l'intestazione elemento per elemento (anche quelli a lunghezza variabile)
  e col tetto del colore preso dal TIPO; per la virgola mobile lo dice il
  massimo letto (sopra 1 → su 255), dichiarato come l'unica cosa dedotta.
  In più due errori col loro nome dove prima c'era silenzio o un messaggio
  del motore: file più corto di quanto dichiara (in testo tornavano meno
  punti senza dirlo — una nuvola a metà dà un volume a metà) e tipo di dato
  sconosciuto (valeva zero byte). `run-pointcloud` 38 → 40; controprova 11
  difetti su 11 (uno non era visto perché il campione non lo metteva alla
  prova — un contatore a un byte non ha ordine dei byte: corretto il
  campione, non l'asserzione); le prove nuove contro il lettore di prima
  cadono tutt'e due. Campioni in `campioni/ply-da-plyfile/` (86 kB) con
  `genera.py` e `verita.json`.
- [x] **Genesi — il piano d'innesco XML letto da un altro parser** *(27/11,
  stesso metodo del DXF, sull'altro file che Genesi scrive per le macchine)*:
  `xmlPianoInnesco` era riletto solo dal browser, su progetti dai nomi
  puliti. Fatto leggere al parser severo della libreria standard di Python
  (expat) su nove casi: ben formato, UTF-8 dichiarato e vero, numeri giusti
  foro per foro — **tranne uno**: un nome con un CARATTERE DI CONTROLLO
  (arriva da un file importato) rendeva l'intero piano «non ben formato»: il
  parser si fermava alla riga dell'esplosivo e del file non si leggeva
  niente. E un mezzo carattere (un surrogato rimasto solo) faceva crollare
  l'esportazione nel browser («URI malformed», misurato). Corretto in
  `_xmlEsc`: ciò che l'XML 1.0 non ammette esce uno spazio, il mezzo
  carattere il segnaposto. ⛔ Neutralità: gli altri casi escono byte per
  byte com'erano (quattro su quattro, misurato). Suite
  `xml-nostro-da-altri.mjs` (21 asserzioni; controprova 26 su 26: 6 difetti
  nel modulo, 20 letture guastate) con `campioni/xml-nostro/`; pretende che
  i file letti siano ancora quelli che Genesi scrive, e non ha bisogno di
  Python. ⚠️ Che cosa non dice: non c'è uno schema pubblico contro cui
  validare — il file è una bozza «in stile IREDES», dichiarata tale.
  Giro `node`: 45 → 47 comandi.
- [x] **Genesi — i CSV che escono, letti da un altro programma** *(27/11,
  misura; nessuna modifica al prodotto)*: premuti i bottoni veri di scheda
  volata, piano di carico, file per Sentinella e confronto A/B con nomi
  difficili (un `;`, virgolette, accenti, un a capo, una formula), e letti i
  file col modulo `csv` di Python in modo severo. Scheda, confronto e file
  per Sentinella: colonne costanti su ogni riga (2, 3 e 21), il `;` e le
  virgolette dentro un nome protetti. **Due cose trovate**, tutt'e due
  portate fuori da questa unità invece che corrette di iniziativa: (1) il
  piano di carico non protegge l'id del foro — voce aperta qui sotto, perché
  la funzione sta in `shared/` e la legge Campo; (2) i quattro file sono
  UTF-8 senza marca iniziale, e un programma che presume Windows-1252 legge
  «3Ã—3.5 m Â· Ã˜102»: è la **decisione 36**, che comincia chiedendo al
  fondatore di aprirne uno con Excel.
- [x] **Genesi — gli ultimi comandi del Progetto 2D andavano da bordo a
  bordo** *(27/11, dalla passata sugli scatti coi valori per foro accesi)*:
  guardando lo scatto del fondo della schermata a 430 px, i due scatti A/B
  col confronto e i quattro comandi sotto (riconciliazione, signature-hole,
  legge di sito, Sentinella) toccavano i due lati dello schermo. Misurato:
  erano figli diretti della schermata (una colonna flessibile) e si
  allargavano quanto lei — margini 0 e 0 a ogni larghezza, e a 1280 px
  bottoni larghi **1280 px** sotto una colonna di 560. La stessa misura ha
  trovato un caso che lo scatto non mostrava: a 320 px «Confronta spalla
  (burden) per lo stesso obiettivo» arrivava a 4 px dai bordi. Corretto con
  un contenitore (`#d2-altri`) nella stessa colonna di tutto il resto, e un
  tetto ai comandi centrati (oltre la colonna il testo va a capo). Banco
  nuovo `genesi-colonna-progetto.mjs`: a 320, 430, 768 e 1280 px, 71 comandi
  misurati, nessuno a meno di 12 px dai bordi né più largo di 560 (15
  controlli; controprova: 3 difetti rimessi, cadono 8). ⚠️ Perché nessun
  banco lo vedeva: `fuori-schermo` chiede «esce dallo schermo?», e un
  bottone largo esattamente quanto lo schermo non esce. ⏱️ Dalla stessa
  misura, NON fatto qui: quei comandi sono alti 26-32 px, sotto i 44 che
  servono a un dito — è la prossima unità.
- [x] **Genesi — i comandi del Progetto 2D alti quanto un dito** *(27/11,
  un pezzo di E7: l'allineamento del 2D al core)*: misurando i margini è
  uscito che **49 comandi su 71** della schermata erano sotto i 44×44 px che
  lo stile condiviso chiama `--tap`: intestazioni delle sezioni 36 px,
  strumenti 30, comandi in fondo 32 e 26-27, annulla e ripeti 32×32, e
  l'occhio e il lucchetto di ogni livello **17×17**. Alzato il BERSAGLIO
  (altezza e larghezza minime), non il carattere né i colori: da 49 a 0
  sotto misura, a 430 e a 320 px; la pagina si allunga di circa 390 px. A
  320 px gli strumenti prendono la riga intera, e annulla, ripeti e «Reset
  fronte» stanno insieme su quella sotto (prima «ripeti» andava a capo da
  solo). Le regole stanno in fondo al foglio della pagina, dove vincono la
  cascata. Stesso banco `genesi-colonna-progetto.mjs`, una domanda in più:
  15 → 19 controlli, 6 difetti rimessi su 6, cadono 12. Scatti a 430 e 320
  guardati prima e dopo. ⚠️ Non guardati: i comandi che compaiono solo in
  certi momenti (strumenti sulla selezione e sui tratti — hanno la stessa
  classe e quindi la stessa regola, ma il banco non li fa comparire), i
  comandi dentro le finestre, la Home e la scena 3D.
- [x] **Genesi — la Home alta quanto un dito, e un banco riparato** *(27/11,
  secondo pezzo delle due domande di E7)*: in Home i tre comandi di ogni
  volata salvata erano **34×19, 49×19 e 24×19 px** — con «✕» (elimina) a 8
  px da «Duplica» — e i comandi sotto gli elenchi 30 px. Ora 44 px; e sul
  telefono i tre comandi stanno SOTTO la riga che descrive la volata, che
  così ha tutta la larghezza (prima si spezzava in quattro righe accanto ai
  bottoni). `genesi-colonna-progetto.mjs`: 19 → 26 controlli, 9 difetti
  rimessi su 9, cadono 15.
  ⛔ **E la modifica di prima aveva rotto un banco, trovato rigirandoli
  tutti**: dopo «i comandi alti quanto un dito» ho rilanciato i 54 banchi
  del browser di Genesi — 52 a posto, 2 caduti. (1) `genesi-snap-estremo`
  cadeva PER la mia modifica: muove il mouse vero a coordinate di schermo
  senza portare la pianta in vista; con la pianta scesa di 62 px il primo
  clic cadeva sulla barra in basso (tasto «Home») e la schermata cambiava
  sotto il banco. Il prodotto non c'entrava: riparato il banco (la pianta
  si centra prima), 8 su 8 e controprova che cade. Era l'unico dei dodici
  banchi che cliccano la pianta a non farlo. (2) `genesi-campi-assenti` cade
  anche sul commit di prima, e dal **14/09**: vedi la voce aperta qui sotto.
- [x] **Genesi — con la pianta non disegnabile nessun documento esce come se
  lo fosse** *(27/11, trovato inseguendo il rosso cronico qui sotto)*: dal
  14/09, senza spalla o interasse, Genesi non disegna la maglia e lo schermo
  lo dice («Pianta non disegnabile: manca burden»). Ma i comandi che fanno
  uscire qualcosa non lo sapevano. Misurato premendoli tutti su una volata
  salvata senza spalla: la scheda CSV usciva con **«Maglia;null×3.5 m»**,
  «Fori;0» e «Carica totale (kg);0» e il messaggio «✓ esportata: 39
  parametri»; il piano di carico usciva **vuoto e veniva scritto nella
  raccolta che legge Campo**; DXF e piano d'innesco a zero fori; il report
  con «Maglia — × 3,5 m»; «Simula» portava in una scena senza maglia; lo
  scatto A/B salvava un progetto a zero fori; e salvando la volata la riga
  in Home diceva «12 fori · 696 kg». Nessun errore, nessuna riga rossa.
  Corretto con UNA frase nel modulo (`nonEsceSenzaPianta`) e UNA guardia
  nella pagina (`_senzaPianta`) davanti a nove comandi: niente esce, e il
  messaggio dice che cosa manca e dove scriverlo. Salvare la volata resta
  permesso, e la riga in Home dice «pianta non disegnabile — manca burden».
  ⛔ Neutralità: con la pianta disegnata la guardia non c'è (provato: i
  quattro file escono, il piano arriva a Campo, lo scatto si salva).
  `run-kpi` 3259 → 3260 (controprova 5 su 5); banco
  `genesi-maglia-assente.mjs` 16 → 31 controlli, con una **seconda
  controprova** (`--controprova=documenti`: 2 difetti rimessi, cadono 11) —
  a parte, perché la prima spegne lo stato stesso e sotto di lei la domanda
  sui documenti non si può nemmeno fare. Pagina: 150 → 151 funzioni.
- [x] **Genesi — `genesi-campi-assenti.mjs` era rosso dal 14/09: chiuso**
  *(27/11)*: la sua terza domanda («con la spalla assente la gittata non
  esce da un burden inventato») apriva una volata salvata SENZA spalla e
  pretendeva una scheda con più di venti righe; dal commit `1b904f01`
  (14/09, scelta voluta) quella volata non disegna nessuna maglia. Il banco
  rispondeva «NON MISURATI (2)» e usciva 1 — onesto, scritto nel suo
  commento — ma era un **rosso cronico** da due mesi e mezzo, trovato con
  una bisezione su 35 commit mentre cercavo se l'avessi rotto io.
  Riscritta la sezione sulla verità di oggi, senza allentare niente: senza
  spalla (anche col borraggio corto) zero fori, la scheda dice che cosa
  manca e non mostra NESSUN numero, e la scheda CSV non esce; con la spalla
  i numeri di sempre (101 m, 202/404 m, il verdetto del flyrock inverso;
  174 m col borraggio 1,6). **64 controlli su 64, zero non misurati**;
  controprova 21 iniezioni su 21, e sotto di lei cadono i sei controlli
  nuovi (aggiunta l'iniezione che fa ridisegnare la maglia senza spalla: le
  due vecchie sulla spalla dalla pagina non si vedono più). ⚠️ Dichiarato
  nel banco: la FORBICE della gittata senza spalla («fra 101 e 133 m») non è
  più raggiungibile dalla pagina e resta provata dalle due prove
  `gittataSenzaSpalla` di `run-kpi`. Inseguendo questo rosso è uscito il
  difetto dei documenti che uscivano senza pianta (voce chiusa qui sopra).
  ✅ La parola («manca burden» dove il campo si chiama «Spalla») è stata
  corretta nell'unità dopo — voce chiusa qui sotto.
- [x] **Genesi — dove la pianta non è disegnabile, il messaggio usa la parola del campo e sulla tela si legge**
  *(27/11)*. Due difetti nello stesso punto, il secondo trovato misurando il
  primo.
  **La parola.** Schermo, scheda, i nove comandi fermati e la riga in Home
  dicevano «manca burden»: è il nome dello STATO nel codice, mentre il campo
  da riempire si chiama «Spalla (m)» — e con due dati mancanti il verbo
  restava al singolare. Adesso `fraseMagliaAssente` (genesi-data.js) dà la
  frase intera: «manca la spalla», «manca l'interasse», «mancano la spalla e
  l'interasse» (e «Scrivi i due dati…»). Lo stato NON è cambiato: lo leggono
  tre banchi e la guardia del disegno. Il banco legge il nome del campo
  **dalla pagina** e pretende che il messaggio usi quello.
  **La tela.** La frase sulla pianta era scritta a 13 punti di una tela
  larga 960, mostrata a 292 px sul telefono da 320: misurata nei pixel,
  **alta 4 px** (5,9 a 430) — una riga gialla, non una frase. Lo scatto
  l'ha fatto vedere, la misura l'ha deciso. Adesso `scalaTestoTela` riporta
  il corpo alla misura dello schermo, la frase sta su due righe, e se lo
  schermo cambia larghezza si riscrive. Il banco la misura **nei pixel della
  tela** a 430 e a 320 (due righe alte almeno 8 px, 12 px di margine).
  Numeri: `run-kpi` 3260 → 3262; `genesi-data.js` 211/211;
  `genesi-maglia-assente` 34 → 40 controlli (controprova: 4 iniezioni su 4,
  22 controlli cadono); `genesi-campi-assenti` 64/64.
  ⚠️ Non toccato, e detto: «Confronta spalla (burden)», «Burden di progetto
  → burden vero» e simili restano — lì «burden» è il termine tecnico messo
  accanto a «spalla», non il nome di un campo che non c'è.
- [x] **Genesi — la pianta si legge e si tocca dal telefono (era scritta in punti di tela)**
  *(27/11)*. La tela della pianta ha 960 punti di larghezza e il foglio la
  mostra a `width:100%`, al massimo 560 px. TUTTO era misurato in punti: su
  un telefono da 320 (tela a 292 px) il numero di un foro era alto **2,7
  px**, le quote 3,3; sul computer 5-7 px. E misurato premendo: il raggio
  con cui si prende un foro era 18 punti = **5,5 px** — un tocco a 6 px dal
  centro di un foro non lo sceglieva, **ne creava uno nuovo** (a 430: da 8
  px; sul computer: da 14).
  Adesso `drawDesign2D` disegna in px di schermo (la tela tiene i 960 punti:
  è la nitidezza), con una trasformazione sola in cima; `D2._m` — la
  mappatura per chi tocca — resta in punti di tela, così i conti di chi
  trascina e i 14 banchi che toccano i fori non cambiano.
  · testi a 9-12 px veri a ogni larghezza; pianta alta il giusto (prima 98
    px su un telefono);
  · un foro si prende col dito fino a 22 px (mai più di metà del passo fra i
    fori, mai meno di 8): `raggioPresaTela`; aggancio a un estremo 10 px e
    guida di allineamento 6 px, di schermo;
  · il pallino si stringe quando i fori sono fitti (`raggioForoTela`), e
    sotto i 6,5 px il numero non si scrive;
  · sotto i 420 px le righe in alto vanno una sotto l'altra; quando fra il
    fronte e la prima fila ci sono meno di 44 px, la scritta del fronte sale
    sopra la linea e interasse, spalla e quote del foro scelto si scrivono
    in alto invece che sopra i fori (visto negli scatti, tre giri);
  · legende e suggerimento vanno a capo (`righeDiVoci`), e il posto glielo
    fa l'impaginazione PRIMA di disegnare la maglia;
  · il piede del foro si disegna sopra il pallino (col pallino da 9 px veri
    quello di un foro corto ci finiva sotto: trovato dal banco «foro per
    foro», non da me).
  Prove: `run-kpi` 3262 → 3266; banco nuovo `genesi-pianta-schermo.mjs` —
  chiede al BROWSER ogni testo e ogni cerchio scritti sulla tela, a 320, 430
  e 1280, in otto viste, e tocca col dito: **117 controlli**; due
  controprove, e nella seconda i sei dettagli sono rimessi **uno per volta**
  (insieme, uno solo ne copriva quattro: 40 KO e non si sapeva di chi).
  I 54 banchi di Genesi rigirati sulla copia: 53 verdi, e il 54° — «foro
  per foro», 3 controlli — cercava rombo e piede alle distanze di prima.
  ⚠️ Che cosa cambia per chi usa: sul computer la pianta è più alta (da 186
  a 226 px per due file) e i pallini più grandi rispetto ai metri.
- [x] **Genesi — il dito nelle finestre, nella scheda del foro, nella tabella dei fori e sopra la scena 3D**
  *(27/11, terzo pezzo delle due domande di E7 — il banco dichiarava di non
  guardarle)*. Misurato prima di toccare, a 320 e 430 px:
  · finestre (riconciliazione, foro singolo, legge di sito, Sentinella,
    confronto A/B, salva, confronta spalle) e scena 3D: **35 comandi su 74**
    sotto i 44 px — bottoni piccoli alti 26, campi 28, play 40×40, la ✕
    dell'approfondimento 30×30;
  · pannello dei parametri della scena 3D: **22 su 22** (campi 28, spunte
    dei livelli 16, «Genera volata» 32);
  · scheda del foro **9 su 9** e tabella dei fori **53** — tutti a 40;
  · le opzioni dei livelli accesi (passo delle isocrone, finestra del
    relief, passo della griglia): **4 su 9** a 38-40.
  Nessun comando toccava il bordo. Ora tutti a 44 (`.btn.sm` una volta sola
  per tutta la pagina). ⚠️ Una regola ha una condizione, e detta: il
  pannello dei parametri sul COMPUTER resta fitto com'era (è un pannello
  laterale da 248 px usato col mouse) — i 44 px lì valgono sotto i 900 px o
  con un puntatore grosso.
  **Due difetti in più, trovati guardando gli scatti e poi contati:**
  · **cinque campi BIANCHI** come quelli nudi del browser nel pannello dei
    parametri (profondità, carica, vento, x50 obiettivo, misure reali — uno
    usciva dal pannello): la regola che li vestiva chiedeva `type=number`,
    e i campi decimali sono `type=text` per la regola della casa. Ora 0 su
    135 campi contati;
  · **la tabella dei fori scorreva di lato fra 381 e 414 px di schermo**
    (35 px a 381, 26 a 390, 23 a 393, 4 a 412): cioè sugli iPhone da
    390/393 e sui Pixel da 412. La soglia della tabella compatta era 380,
    quella a sette colonne ci sta da 428; i banchi misurano a 320 e 430 e
    in mezzo nessuno aveva guardato. Soglia a 429: zero scorrimento a
    quindici larghezze.
  Prove: `genesi-colonna-progetto.mjs` da 26 a **71 controlli** — apre le
  sette finestre coi bottoni veri, sceglie un foro, fa comparire gli
  strumenti (due fori scelti, il tratto) e le opzioni dei livelli, apre la
  tabella a sette larghezze (320-561), va nella scena 3D e apre il
  pannello; controprova 22 iniezioni su 22, 53 controlli caduti — e lo
  scorrimento di lato cade solo a 390 e 412, dove scorreva davvero. ⚠️ La prima stesura misurava anche il
  bottone che apre la tabella: sotto controprova la tabella «cadeva» a
  cinque larghezze su sette per un difetto non suo. Divise le due domande.
  ⚠️ Non guardata: la modellazione del fronte nella scena 3D — sul
  telefono il suo bottone non c'è (misurato: nascosto a 320 e 430).
- [x] **Genesi — sul telefono una passata o un pizzico sulla pianta non creano e non spostano più fori**
  *(27/11; trovato cominciando l'ingrandimento DAL MECCANISMO, cioè
  chiedendosi che cosa fa oggi il secondo dito)*. Misurato coi tocchi veri,
  a più dita, a 320 e 430 px:
  · una passata verticale partita dal vuoto della pianta — chi vuole
    scorrere la pagina — **creava un foro**;
  · un pizzico sul vuoto ne creava **due**;
  · un pizzico partito su due fori ne **spostava uno di 14 metri** (l'indice
    del foro in trascinamento è uno solo, e i due diti se lo contendevano).
  Nessun errore, nessun avviso. E `pointercancel` non era ascoltato: un
  tocco ripreso dal browser lasciava un foro «in trascinamento».
  Ora, sopra `d2Down`/`d2Move`/`d2Up` (che restano quelli): un puntatore
  conduce; il secondo dito ANNULLA il gesto del primo (un foro appena nato
  non c'è più, uno in trascinamento torna dov'era); e col dito ciò che crea
  sul vuoto nasce quando il dito si alza senza essersi mosso (`eUnTocco`,
  10 px). Col mouse resta com'era: si crea premendo e si trascina subito.
  Prove: `run-kpi` 3266 → 3267; `genesi-pianta-schermo.mjs` 117 → 129
  controlli (i tre gesti, il secondo dito a metà di un trascinamento, e —
  verso opposto — un dito solo che trascina ancora); nella controprova dei
  dettagli il settimo difetto, da solo, fa cadere il suo controllo.
  ⚠️ **Lasciato al fondatore, decisione 37**: una passata che parte entro
  12-16 px da un foro lo trascina di metri (misurato: 5,7 m). È il gesto
  previsto, non un difetto — ma se sul telefono un foro vada prima scelto
  è una scelta sua. Non toccato.
- [x] **Genesi — la pianta si ingrandisce e si sposta (pizzico, due dita, tre bottoni)**
  *(27/11, sera; la voce diceva «la pianta non ha l'ingrandimento»)*. Senza
  ingrandimento, con 20 fori per fila su un telefono i pallini si stringono
  a 4,6 px e i numeri non si scrivono. Ora:
  · **pizzico**: ingrandisce attorno al punto fra le dita (misurato: da 40 a
    120 px fra le dita → 300% esatto, e il foro che stava fra le dita resta
    lì, scarto 0 px); due dita che si muovono insieme spostano;
  · **un dito** sul vuoto, a pianta ingrandita, sposta la vista; a pianta
    adattata non fa niente — non si trascina via per sbaglio;
  · **tre bottoni** sotto la tela, sempre a schermo: «−», «+», «Adatta»,
    con la percentuale (il pizzico da solo non basta: chi usa un dito solo
    o il mouse deve poter ingrandire); col mouse anche Ctrl + rotella,
    attorno al puntatore; senza Ctrl la rotella resta della pagina;
  · ciò che si ingrandisce è **ritagliato** fra le righe in alto e la
    legenda: la cornice resta ferma;
  · ⛔ un foro finito SOTTO la cornice non è disegnato ma la mappatura sa
    dov'è: a pianta ingrandita un tocco fuori dall'area non prende e non
    crea niente, sposta solo la vista (era un difetto che l'ingrandimento
    avrebbe portato con sé; visto prima di consegnarlo);
  · la vista NON è un dato del progetto: non si salva, e torna «adattata»
    quando si apre una volata.
  Chi disegna e chi tocca usano la STESSA mappatura (`vistaApplica`, un
  punto solo): a pianta ingrandita un tocco sceglie il foro che si vede.
  Prove: `run-kpi` 3267 → 3268 (i limiti, il punto sotto le dita, andata e
  ritorno, due dita); `genesi-pianta-schermo.mjs` 129 → 143 controlli
  (pizzico vero via CDP, numeri che ricompaiono, cornice ferma, foro
  nascosto, «Adatta» al pixel, bottoni e Ctrl + rotella); controprova dei
  dettagli: 10 difetti rimessi uno per volta, ognuno fa cadere il suo.
  ⚠️ Il banco dei gesti ha dovuto imparare che un pizzico di prova ora
  ingrandisce davvero: toccava alle posizioni di prima e accusava il
  prodotto («un dito non trascina più»). Era lui.
  ⚠️ Limiti detti: col mouse, DENTRO l'area, trascinare sul vuoto crea un
  foro come sempre — per spostare la vista si trascina sulla cornice o si
  usa Ctrl + rotella. Niente doppio tocco. Tetto a 600%.
- [x] **Genesi — il report stampabile ha il disegno della pianta e la tabella di tutti i fori**
  *(27/11, sera)*. Misurato aprendo il report: «img 0, canvas 0, svg 0». Il
  foglio che si porta in cava era solo testo — la maglia come due numeri, la
  sequenza come una parola — e i fori uno per uno non c'erano. Ora:
  · in cima, **«Pianta della volata»**: fronte (col profilo, se modellato),
    piede, tratti, un cerchio per foro col **numero d'ordine di sparo**
    dentro e il **ritardo** sotto, bordo spesso ai fori con valori suoi,
    segmento di scala di lunghezza tonda, freccia della sequenza, legenda;
  · in fondo, prima della firma, **«Tabella dei fori»**: una riga per foro
    nell'ordine di sparo — posizione lungo la fila, spalla, ritardo, carica,
    profondità, borraggio, diametro, inclinazione — coi valori propri in
    grassetto, «0 (scarico)», e quello che manca scritto «non noto» / «non
    assegnato» invece di un trattino;
  · il foglio stampa il **progetto, non la vista**: pianta ingrandita o
    strati nascosti sullo schermo non cambiano il disegno (provato:
    identico carattere per carattere);
  · dove non c'è posto il disegno **tace e lo dice**: sotto i 26 px di passo
    i ritardi vanno «nella tabella dei fori», sotto i 6,2 px di raggio anche
    i numeri (misurato: 180 fori su un telefono);
  · sul telefono il disegno è largo quanto la finestra (a 680 punti fissi le
    scritte scendevano a 5 px) e la tabella, che a corpo pieno chiede
    474 px, si stringe e sotto i 390 scorre nel suo riquadro — la pagina no.
  Su carta, misurato stampando 180 fori: 5 pagine, intestazione della
  tabella ripetuta a ogni pagina, 180 righe.
  Le due funzioni sono del modulo (`piantaPerFoglio`,
  `tabellaForiPerFoglio`; `genesi-data.js` 220 → 222 provate). Prove:
  `run-kpi` 3268 → 3269 (30 asserzioni; rimessi 12 difetti uno per volta,
  cadono tutti — il dodicesimo solo dopo aver corretto i DATI della prova,
  che avevano l'ordine di sparo uguale a quello lungo la fila). Banco nuovo
  `genesi-foglio-pianta.mjs`: 68 controlli sul foglio che esce davvero
  (base, valori propri, telefono a 390 e 320, maglia più fitta ammessa) e
  controprova a 11 difetti, ognuno da solo sul suo controllo.
  ⚠️ Il banco ha trovato un difetto MIO prima della consegna: la voce di
  legenda per i fori fitti era lunga 91 caratteri e usciva dal disegno
  proprio sul telefono. Accorciata, e ora una prova pretende che ogni voce
  stia da sola nel disegno più stretto.
  ⚠️ Limiti detti: la tabella non ha una riga dei totali (carica totale e
  metri perforati stanno già nelle sezioni sopra, calcolati dalle funzioni
  che li calcolano a schermo: una seconda somma qui sarebbe una copia); il
  disegno non porta coordinate di cantiere (decisione 32, rimandata).
  Fonte dell'idea, di seconda mano: `docs/RICERCA_CONTINUA_GENESI.md`,
  «blast reports with pattern layouts, charge details, timing diagrams».
- [x] **Genesi — la MIC dice quali fori la formano, e quando**
  *(27/11, sera)*. La scheda e il foglio dicevano «MIC 116 kg (finestra
  8 ms)» e basta: chi deve abbassarla non sapeva QUALI fori partono insieme
  e doveva cercarli a occhio fra i ritardi. Il conto delle finestre c'era
  già, dentro `micFinestra`, e buttava via tutto tranne il massimo. Ora:
  · sulla scheda (riga «MIC», aperta) e sul foglio, sotto il numero: «La
    MIC la formano i fori 4 e 5, che partono fra 121 e 126 ms. Altri 4
    gruppi arrivano alla stessa carica.» — oppure «Ogni foro parte da solo:
    nessun altro entro 8 ms.»;
  · i fori si chiamano col numero che hanno sulla pianta e nella tabella;
  · a parità di chili si nomina il gruppo che parte prima, e si dice
    quanti altri arrivano alla stessa carica;
  · «ogni foro parte da solo» si scrive solo se è vero di TUTTE le
    finestre: un foro grosso che da solo batte una coppia non lo rende
    vero (caso provato);
  · un foro senza ritardo assegnato per il conto vale 0 ms, come prima —
    ma adesso la frase lo dice invece di scrivere «partono insieme a 0 ms».
  ⛔ **Il numero non è cambiato di una cifra**: `micFinestra` e la funzione
  nuova (`finestraDellaMic`) contano sulle STESSE finestre
  (`_finestreDiCarica`, un posto solo; `FINESTRA_MIC_MS` al posto dell'8
  scritto a mano). Identità provata con `Object.is` su 4000 volate a caso
  contro la forma committata prima: zero differenze. Nessuna formula e
  nessuna soglia toccata.
  Prove: `run-kpi` 3269 → 3270 (19 asserzioni; 11 difetti rimessi uno per
  volta, tutti visti — fra cui la «seconda copia» del conto). Il banco
  `genesi-foglio-pianta.mjs` passa da 68 a 73 controlli: la frase del
  foglio è verificata SULLA TABELLA DELLO STESSO FOGLIO (i fori nominati
  stanno entro 8 ms, le loro cariche fanno il numero scritto, e quel numero
  è il massimo che si riconta dalla tabella, nel banco, a mano), e la
  scheda dice la stessa frase; controprova da 11 a 16 difetti.
  ⚠️ Limiti detti: la frase nomina UN gruppo (il primo nel tempo) e conta
  gli altri, non li elenca; sulla pianta i fori della MIC non sono ancora
  evidenziati. ✅ Il CSV della scheda volata la porta, dalla sera stessa:
  riga «Fori che formano la MIC», in coda al gruppo della MIC. Guardato
  prima chi rilegge quel file: solo i banchi, e per NOME del parametro
  (`grep -ln "scheda_volata\|MIC carica per ritardo"` su test, app e
  shared → tre banchi e la pagina), quindi una riga in più non sposta
  niente. Il banco preme il bottone, apre il file e pretende la stessa
  frase del foglio (84 controlli, 21 difetti in controprova).
- [x] **Genesi — sul report, il disegno «Cariche nel tempo»** *(27/11, sera)*.
  La frase dice quali fori formano la MIC; il disegno fa vedere TUTTE le
  finestre: una barra per ogni istante in cui parte un foro, alta quanto i
  chili che partono negli 8 ms da lì; riga tratteggiata e numero della MIC;
  in arancio le finestre che ci arrivano; asse dei tempi con tacche tonde.
  Sta dopo «Carica & sequenza».
  · È lo stesso conto di `micFinestra` (stesse finestre): la barra più alta
    È la MIC, non una sua stima — provato con `Object.is` su 400 volate;
  · uno zero si disegna zero: una finestra di soli fori scarichi non ha
    barra (niente altezza minima «per farla vedere»);
  · tutti scarichi, nessun foro o MIC non contabile: nessun disegno e
    nessun titolo vuoto;
  · sul telefono è largo quanto la finestra, come la pianta (la larghezza
    si decide una volta sola, `_rLarga`).
  Prove: `run-kpi` 3270 → 3271 (16 asserzioni; 10 difetti rimessi uno per
  volta, tutti visti). `genesi-foglio-pianta.mjs` 73 → 82 controlli: barre
  contate e misurate CONTRO LA TABELLA dello stesso foglio (una per ritardo
  distinto, altezze nel rapporto dei chili ricontati — due valori diversi,
  non un campione solo — e in arancio quelle, e solo quelle, che arrivano
  alla MIC); controprova da 16 a 20 difetti.
  ⚠️ Con una fila sola tutte le barre sono in arancio: è vero (ogni foro è
  una finestra da MIC), ma è un muro di colore che dice poco. Lasciato
  così: la frase sotto la MIC lo spiega («Ogni foro parte da solo»).
  ⚠️ Di seconda mano, non letto alla fonte: che i report dei concorrenti
  portino «timing diagrams» (`docs/RICERCA_CONTINUA_GENESI.md`). Che forma
  abbiano i loro non lo so: questa è la forma che discende dal conto della
  MIC, non una copia.
- [x] **Genesi — sulla pianta del report, il fondo arancio ai fori che arrivano alla MIC**
  *(27/11, sera)*. Chiude il filone: la frase NOMINA un gruppo, le barre
  fanno vedere QUANDO, la pianta fa vedere DOVE. Hanno il fondo arancio (lo
  stesso delle barre) i fori di TUTTI i gruppi che arrivano alla MIC, e la
  legenda lo dice («fondo arancio: nei gruppi che fanno la MIC»). Guardato
  sullo scatto: con 100 ms fra le file sono cinque coppie a cavallo delle
  due file (4-5, 6-7, …), le stesse cinque barre arancio.
  Nessun colore, e nessuna voce in legenda, quando colorare direbbe il
  falso o niente:
  · ogni foro parte da solo (li colorerebbe tutti);
  · la MIC non si conta, o tutti i fori sono scarichi;
  · un foro di quei gruppi non ha un ritardo leggibile: il gruppo esiste
    solo perché il conto, per prudenza, lo mette a 0 ms — sul disegno
    sembrerebbe una coincidenza del progetto.
  I fori si riconoscono per INDICE, non per numero: due fori possono avere
  lo stesso numero (uno senza sequenza), e colorare l'omonimo sarebbe
  un'accusa falsa (caso provato).
  Stesse finestre di `micFinestra` (`_indiciNellaMic`, interna: il conto
  delle funzioni provate non cambia). Prove: `run-kpi` 3271 → 3272 (11
  asserzioni; 7 difetti rimessi uno per volta, ognuno cade sulla SUA
  asserzione); tre liste di legenda attese aggiornate con la voce nuova.
  `genesi-foglio-pianta.mjs` 84 → 87 controlli (i fori colorati
  confrontati con quelli ricontati sulla tabella dello stesso foglio),
  controprova da 21 a 23 difetti.
  ✅ Il limite detto qui («sulla tela i fori della MIC non sono
  evidenziati») è chiuso dalla voce che segue.
- [x] **Genesi — sullo schermo, il bottone «MIC» cerchia i fori che partono insieme**
  *(27/11, sera)*. ⚠️ È un comando NUOVO sulla pianta, additivo e spento
  alla nascita: sta nella riga dei livelli di lettura, accanto a Isocrone,
  Relief, Energia e Innesco, fatto come loro.
  Acceso, mette un anello arancio — il più largo di tutti — attorno ai fori
  di tutti i gruppi che arrivano alla MIC: lo STESSO insieme che il foglio
  colora (`foriNellaMic`, una regola sola per i due). E dice che cosa ha
  fatto: «MIC 116 kg — cerchiati 10 fori. La MIC la formano i fori 4 e 5…».
  ⛔ Quando non c'è niente da cerchiare lo DICE («niente da cerchiare. Ogni
  foro parte da solo…», oppure «MIC non calcolabile: …»): un livello
  acceso che non disegna niente sembrerebbe rotto, o — peggio — una buona
  notizia non verificata.
  È un modo di guardare: non entra nella volata salvata (come gli altri
  livelli).
  Prove: `run-kpi` 3272 → 3273 (su sette casi la tela cerchierebbe gli
  stessi fori che il foglio colora, uno per uno). `genesi-pianta-schermo`
  143 → 148 controlli: col dito, gli anelli stanno sui fori — e solo su
  quelli — ricontati nel banco dai ritardi della pagina; il messaggio dice
  il numero vero; spento, spariscono; con una fila sola non cerchia niente e
  lo dice. Controprova dei dettagli da 10 a 13 difetti.
  Guardato sullo scatto a 430 px: cinque coppie cerchiate a cavallo delle
  due file. A 320 il bottone resta 65×44 dentro lo schermo, la pagina non
  scorre di lato.
  ⚠️ Limiti detti: gli anelli di due fori vicini si toccano (come già gli
  altri anelli); il bottone acceso ha l'icona arancio su fondo arancio, che
  si distingue poco.
- [x] **Genesi entra nel controllo automatico dei documenti** *(27/11, sera)*.
  `documenti-dimostrazione.mjs` componeva in due secondi tutti i documenti
  delle sei app e li passava al setaccio («undefined», «null», «1
  rilievi»…): Genesi non c'era per niente (`grep -c genesi` → 0). Adesso ci
  sono i pezzi del suo foglio che sono già funzioni pure del modulo — la
  pianta (a 680 e a 358 px), la tabella dei fori, le cariche nel tempo, la
  frase della MIC, lo storico della riconciliazione — in cinque vesti:
  com'è, coi valori propri e il fronte modellato, una fila, la più fitta, un
  foro solo. **169 documenti, 27 di Genesi.**
  · Ai plurali cercati si aggiungono «fori», «gruppi», «istanti» (provato
    prima: sulle altre sei app zero allarmi su 142 documenti).
  · ⛔ Controprova sul prodotto, tre difetti rimessi uno per volta nel
    modulo: «1 fori» e «1 istanti» visti subito; «Altri 1 gruppi» NO — in
    nessuna veste gli altri gruppi erano esattamente uno. Aggiunto il caso
    (due gruppi alla pari): ora lo vede. Senza quella controprova il
    plurale «gruppi» sarebbe stato sorvegliato solo sulla carta.
  · La controprova dello scanner passa da 6 a 7 documenti sporcati.
  ⚠️ NON è tutto Genesi, e il conto lo dice: il foglio intero e quattro CSV
  (scheda volata, confronto A/B, legge di sito, piano di carico) li compone
  ancora la pagina — quelli li aprono solo i banchi del browser. Portarli
  nel modulo è la voce B3, aperta.
  ⚠️ La prima stesura passava a `csvRiconciliazione` righe con i campi
  indovinati (`x50p`, `x50r`…): sollevava. Letta la funzione, la forma vera
  è `{ ts, nome, prev:{…}, real:{…} }`. È la regola «prima si apre il
  lettore», pagata un'altra volta — qui l'ha detto subito un'eccezione.
  Nessun file di prodotto toccato; i numeri dichiarati non cambiano.
- [x] **Genesi — il CSV della legge di sito lo compone il modulo (fetta di B3)**
  *(27/11, sera)*. Era uno dei quattro CSV di Genesi composti dentro un
  `onclick`, dove `node` non arriva. `csvLeggeDiSito(punti)` è entrato
  IDENTICO, carattere per carattere (provato sugli stessi referti contro la
  riga di prima: tre casi, tre uguali): stessa intestazione, stessi referti
  di `sitoFit`, distanza scalata a due decimali, celle da `csvCell`. La
  pagina lo chiama e, se torna vuoto, dice «Nessun referto da esportare».
  Il comportamento per chi usa l'app NON cambia.
  Che cosa si guadagna: il file entra in `documenti-dimostrazione` (170
  documenti, 28 di Genesi) e ha la sua prova in `run-kpi` (3273 → 3274):
  testo esatto, tanti referti quanti ne conta `sitoFit`, andata e ritorno
  col lettore condiviso, stringa vuota senza referti, nessuna seconda copia
  rimasta nella pagina. Quattro difetti rimessi uno per volta, tutti visti.
  La prova «i tre file chiamano DAVVERO csvCell» leggeva quella riga nella
  pagina: riancorata sul modulo, con un'ancora che non combacia anche con
  `csvRiconciliazione`.
  ⚠️ Restano nella pagina tre CSV (scheda volata, confronto A/B, piano di
  carico) e il foglio intero: la voce B3 resta aperta.
  ⚠️ Visto e NON toccato: quel file scrive i decimali col punto («6.4»,
  «39.39»). Lo rilegge Genesi stesso; che cosa ne faccia Excel in italiano
  è la stessa domanda della decisione 36 (prima la prova con Excel).
- [x] **Genesi — anche il CSV del confronto A/B lo compone il modulo (fetta di B3)**
  *(27/11, sera)*. Quarantotto righe dell'`onclick` di `cmpExport`,
  traslocate com'erano — commenti compresi — in `csvConfrontoAB(A, B)`:
  non toccavano niente della pagina (il trasloco lo PRETENDE: si ferma se
  nel corpo trova `document.`, `D2.` o `$(`), solo i due scatti e tre
  funzioni che erano già nel modulo. Identità carattere per carattere
  provata su quattro coppie di scatti (uguali; legge di sito provvisoria e
  valori propri; senza costo e senza carica; scatti vecchi) contro il
  corpo di prima. Per chi usa l'app non cambia niente.
  Il file entra in `documenti-dimostrazione` (172 documenti, 30 di Genesi)
  e ha la sua prova in `run-kpi` (3274 → 3275): testo esatto di un caso
  (ventiquattro righe), la legge cambiata detta accanto ai numeri, gli
  scatti vecchi («base non registrata», cella vuota e non zero), le celle
  protette, nessuna seconda copia nella pagina. Cinque difetti rimessi uno
  per volta, tutti visti e ognuno sulla sua asserzione.
  ⚠️ Restano nella pagina due CSV (scheda volata, piano di carico) e il
  foglio intero. La scheda volata è la più intrecciata con la pagina
  (legge `D2`, `computeKPI`, il costo): non è un trasloco puro.
  ⚠️ Visto e NON toccato: nello stesso file «Maglia 3,0 × 3,5 m» ha la
  virgola e «Powder factor 0.55» il punto. Decisione 36.
  ⛔ **UN DIFETTO MIO, DUE VOLTE, E UNA DELLE DUE È FINITA IN UN COMMIT
  PUSHATO.** Traslocando le righe che componevano i due file ho lasciato
  nella pagina il messaggio di conferma, che contava l'ARRAY da cui il file
  nasceva:
  · confronto A/B — `R.length-1`, e `R` nella pagina non c'era più: il
    gestore moriva DOPO aver fatto scaricare il file. Preso PRIMA del
    commit da tre parti: `nomi-liberi` e due banchi («R is not defined»);
  · legge di sito — `P.length`, e nella pagina esiste un `P` GLOBALE (i
    parametri del progetto): nessun errore, il messaggio diceva
    **«esportata: — referti»**. È rimasto nel commit `32a0b024` (ramo di
    sessione, non `main`) per una ventina di minuti, perché nessun
    controllo leggeva quella frase: `nomi-liberi` non può vederlo (il nome
    esiste), il banco apriva il file e non il messaggio.
  La cura: `righeDiDatoCsv(csv)` conta le righe del FILE uscito (riletto
  col lettore condiviso: una cella con un a capo non fa due righe) — il
  messaggio non dipende più da come il file nasce. `genesi-numeri-tranquilli`
  ora legge la frase e la confronta con le righe del file, con la sua
  iniezione (il difetto esatto, rimesso).
  ⚠️ La regola che ne esce per le prossime fette di B3: dopo un trasloco,
  per OGNI nome dichiarato nel corpo che si sposta (`const X=`), cercare
  `X` nel resto del gestore. Il mio controllo guardava solo che il corpo
  non toccasse la pagina, non che la pagina toccasse ancora il corpo.
- [x] **Genesi — le righe del piano di carico le prepara il modulo (fetta di B3)**
  *(27/11, sera)*. Il TESTO del file per il fochino lo scriveva già
  `pianoCsvGenesi` (condiviso con Campo, non toccato); le RIGHE le
  preparava l'`onclick` di `btn-piano-csv`. Ora `righePianoDiCarico(holes,
  progetto)`, identiche campo per campo (sei casi contro l'espressione di
  prima: maglia com'è, ritardi alla pari, valori propri e campi locali,
  progetto senza carica, senza ritardi, nessun foro). Per chi usa l'app
  non cambia niente.
  Applicata la regola nata un'ora prima: il trasloco PRETENDE che i nomi
  dichiarati nel corpo spostato siano solo `righePiano` — che resta nella
  pagina, assegnato dalla funzione — e chi lo usa dopo (il file, il piano
  per Campo) lo trova.
  Il file entra in `documenti-dimostrazione` (177 documenti, 35 di Genesi)
  e ha la sua prova in `run-kpi` (3275 → 3276). ⛔ Fra le altre: **il
  numero «foro» del piano è lo stesso che il foro ha sulla pianta e nella
  tabella del foglio**, anche coi ritardi alla pari.
  ⚠️ Quella prova aveva una premessa scritta («con 84 ms fra le file ci
  sono fori alla pari») e la premessa è CADUTA al primo lancio: con 84 ms
  gli istanti sono sedici su sedici (lo sfalsamento sposta la seconda
  fila). Con 63 sono dieci su sedici. Senza la premessa scritta il caso
  «alla pari» non avrebbe provato niente — e infatti il difetto «ordine
  rovesciato fra i pari», rimesso, lo vede solo il caso a 63 ms. Cinque
  difetti rimessi uno per volta, tutti visti.
  `genesi-documenti-che-escono` applicava le iniezioni alla sola pagina:
  ora anche al modulo (quella su `idForo` è salita con le righe).
  ⛔ **E il «contare prima chi cita quelle righe» l'ho sbagliato per la
  TERZA volta di fila**, un'ora dopo aver scritto la regola: sette righe a
  campione invece di tutte, e quella che un banco citava
  (`prof:valoreDiForo(h,'prof',D2), …`, in `genesi-foro-per-foro`) non era
  nel campione. L'ha detta ancora `iniezioni-fresche`, prima del commit.
  Una regola applicata a mano e a campione non si applica: ora c'è lo
  strumento, `apps/deepwork-id/tests/chi-cita.mjs` (misura dichiarata, non
  suite) — prende il corpo che si vuole spostare, cerca OGNI sua riga e
  ogni suo pezzo in tutti i file di prova, e stampa i nomi che il corpo
  dichiara, da cercare nel resto del gestore. Provato sui due corpi già
  traslocati: trova tutte e quattro le citazioni. ⚠️ Anche lui, alla prima
  stesura, ne perdeva una: scartava le righe che «non sembrano codice»
  (senza `=`, `(`, `;`, `:`), e `['Fori con valori propri',_fpA.fori,
  _fpB.fori],` non ne ha nessuno. Tolto il filtro.
  Il file in più porta il giro `node` a 4543 (`import-esistenti` conta i
  file: 344 → 345).
  ⚠️ Resta nella pagina il CSV della scheda volata, e il foglio intero.
  *(⏱️ 28/11: il CSV della scheda volata è salito — voce qui sotto. Resta il foglio.)*
- [x] **Genesi — il CSV della scheda volata lo compone il modulo (l'ultimo CSV di B3)**
  *(28/11)*. Era l'ultimo file CSV che la pagina componeva da sé: 148
  righe dentro l'`onclick` di `btn-scheda-csv` — il conto sui fori
  disegnati, il costo, i verdetti, quaranta righe di file. Ora
  `csvSchedaVolata(progetto, kpi)`: dalla pagina prendeva solo il progetto
  e i KPI di `computeKPI`, e sono i due argomenti. Per chi usa l'app non
  cambia niente, ed è misurato: **il file scaricato nel browser prima e
  dopo è lo stesso carattere per carattere in quattro casi** (volata
  com'è; senza recettore; norma non riconosciuta e presplit; valori
  propri, un foro in più e un prezzo vuoto), messaggio di conferma
  compreso. E da `node`, coi KPI scritti a mano, esce lo stesso file del
  browser.
  La prova in `run-kpi` (3276 → 3277): il testo esatto delle quaranta
  righe; i fori contati sul DISEGNO (17 su una griglia da 16); quindici
  celle VUOTE con undici esiti accanto dove niente si conta — mai uno
  zero, mai «null»; legge di sito, norma non riconosciuta, celle con
  formula o `;`. **Quindici difetti rimessi uno per volta, quindici
  visti.** ⚠️ Uno sembrava non visto ed era l'iniezione: `csvCell(null)`
  dà già la cella vuota, quindi togliere una sola delle due guardie non
  cambia il file (difesa in profondità) — tolte tutt'e due, la prova cade.
  ⚠️ E alla prima passata la controprova diceva «0 visti su 15» con zero
  righe rosse: `run-kpi` scrive le righe rosse su stderr e io leggevo
  stdout. Quindici «non visto» identici sono il segno del righello.
  Otto prove di SORGENTE cercavano quelle righe nella pagina («Esito
  costo», «Esito MIC», le quattro chiamate a `costoVolata`…): riancorate
  sul CORPO di `csvSchedaVolata` — non sul modulo intero, dove «Esito
  costo» lo scrive anche `csvConfrontoAB` — e nessuna resa più larga: i
  conti delle chiamate sono diventati coppie (tre nella pagina, una nel
  modulo). Tre banchi riancorati (`genesi-csv-fori-disegnati` rimette il
  difetto nel modulo: 7 su 7; `genesi-foro-per-foro`: 72 su 72;
  `genesi-foglio-pianta`).
  `documenti-dimostrazione`: 177 → **183 documenti, 41 di Genesi** (la
  scheda nelle cinque vesti, più quella dove niente si conta).
  Tolto dal gestore un `F=flyrockEst()` che nessuno leggeva.
  ⛔ **`chi-cita.mjs` ne aveva lasciate fuori OTTO**, e adesso le trova.
  Cercava le righe del corpo «alla lettera»; ma `run-kpi` guarda il
  sorgente con espressioni regolari, e lì una riga è scritta con le
  sfuggite. Le otto asserzioni le ha trovate la suite lanciata sulla copia
  di prova. Due domande aggiunte: ogni STRINGA del corpo cercata nelle
  suite `node` (così una regex nomina una riga), e ogni FUNZIONE chiamata
  nel corpo cercata nella forma con cui una regex ne conta le chiamate.
  Rilanciato sul corpo di prima contro le prove di prima: le trova tutte
  e otto. E il «resto del gestore» adesso lo prende dalla pagina (il mio
  estratto a mano finiva prima del messaggio di conferma, e `rows` — che
  lì veniva contata — non risultava).
  ⚠️ Di B3 resta nella pagina il FOGLIO stampabile (`btn-report`), che è
  il pezzo grosso: i suoi tre disegni sono già nel modulo, il resto no.
  *(⏱️ 28/11, stesso giorno: salito anche il foglio — voce qui sotto.)*
- [x] **Genesi — il foglio stampabile lo compone il modulo (fetta di B3)**
  *(28/11)*. Il report che si stampa e si porta in cava lo componeva
  l'`onclick` di `btn-report`: duecento righe fra conti, verdetti e
  sezioni, e nessuna prova `node` le poteva chiamare. Ora
  `foglioReportVolata(progetto, daPagina)`: restituisce il documento, e
  dalla pagina riceve solo quello che la pagina sa — i KPI, le tre voci di
  catalogo, la MIC, la legge di sito, la larghezza della finestra, il
  consuntivo di Campo e l'ora già scritta (`toLocaleString` non scrive
  uguale in Node e nel browser). Tre righe cambiate, il resto com'era.
  Per chi usa l'app non cambia niente, ed è misurato: **il documento
  aperto nel browser prima e dopo è identico carattere per carattere in
  nove casi** (volata com'è; senza recettore; norma non riconosciuta e
  presplit; valori propri e foro in più; telefono a 390 e a 320; legge di
  sito su quattro referti; una fila a V; la maglia più fitta, 180 fori).
  La prova in `run-kpi` (3277 → 3278) legge il foglio PER SEZIONI
  («Esplosivo» è una riga di «Carica & sequenza» e un'altra della stima
  economica): geometria e carica riga per riga, le previsioni, la stima
  (2.979 €, lo stesso costo del CSV), i fori propri, dove niente si conta
  (sei «non calcolabile» con la ragione accanto), le tre risposte sul
  consuntivo di Campo, la legge di sito, i nomi protetti, e che la
  funzione è PURA. **Ventisette difetti rimessi uno per volta,
  ventisette visti.**
  Dieci prove di SORGENTE riancorate sul corpo della funzione, e due
  guardie NEGATIVE («la forma vecchia non c'è più nel foglio») portate a
  guardare anche il modulo — sulla pagina, da cui il foglio è uscito,
  sarebbero passate a vuoto per sempre. Tre banchi riancorati.
  `documenti-dimostrazione`: 183 → **190 documenti, 48 di Genesi**.
  ⛔ **`chi-cita.mjs` sul foglio trovava 12 citazioni in 3 file; erano 82
  in 29.** Cercava le righe del corpo nei file di prova: trova una
  citazione solo se è una riga INTERA. Ma il foglio ha righe da mille
  caratteri e un'iniezione ne cita un pezzo. Domanda ROVESCIATA: ogni
  stringa (e regex) di ogni file di prova, cercata dentro il corpo.
  ⚠️ E la prima stesura della domanda rovesciata sbagliava DUE volte, col
  segno di sempre: prendeva le stringhe con una regex su tutto il file e
  perdeva la fase al primo apostrofo di un commento (trovava
  «genesi-data.js» in dieci file e NON tre iniezioni che la domanda
  diritta vedeva); passata alla scansione di `tokenizza.mjs`, ne trovava
  2 — perché la scansione dà «dentro la stringa» anche al delimitatore
  che la chiude. È la lezione della scansione che perdeva la fase,
  rifatta in piccolo dentro lo strumento nato per non sbagliare.
  ⚠️ Di B3 resta nella pagina `computeKPI` e chi gli sta intorno
  (`micDaMostrare`, `flyrockEst`): è quello che il foglio e la scheda
  ricevono già come argomento.
- [x] **Genesi — la barra del tempo col dito, e la qualità che si abbassa senza fermare lo sparo**
  *(28/11)*. Due difetti veri della schermata 3D, tutt'e due sul
  telefono, tutt'e due MISURATI prima di toccare il codice, e trovati
  inseguendo un banco caduto una volta su quattro.
  **1 · Col dito la barra del tempo non si trascinava.** Coi tocchi veri
  (390 e 320 px): dopo uno o due movimenti il browser si riprendeva il
  gesto (`pointercancel`: la barra non aveva `touch-action`) e il tempo
  restava dov'era — sei prove su sei. E `scrubbing` restava vero per
  sempre: la fine del gesto si ascoltava solo su `pointerup`. Ora la barra
  tiene il gesto (la schermata 3D non scorre: non si toglie niente), il
  gesto finisce in tre modi e tutti e tre la liberano, e l'area che si
  tocca passa da 26 px a 49 sul telefono (44 sopra la barra di
  navigazione), senza cambiare il disegno: il pannello fotografato prima
  e dopo è identico byte per byte, a 390 e a 900 px.
  ⚠️ L'area cresce verso l'ALTO sul telefono, ed è una misura a deciderlo:
  5 px sotto la barra comincia la navigazione, e un tocco lì il browser
  lo porta sul bottone più vicino (alla prima stesura del banco un tocco
  7 px sotto apriva la Home). Oltre i 480 px restano 40–44 px: sopra c'è
  solo il margine di 9 px e i bottoni della velocità non vanno coperti —
  limite dichiarato, non nascosto.
  **2 · Abbassando la qualità, lo sparo tornava a zero e si fermava.**
  Sotto i 24 fotogrammi per tre secondi il regolatore scende di qualità
  (Piena → Media → Base) e rifà la scena con `rebuild()`, che azzera il
  tempo e mette in pausa. Misurato a 10 fotogrammi al secondo: premuto
  Play, a 12–17 secondi lo sparo era a 0 ms, «pronto», fermo; e di nuovo a
  20–25. Due interruzioni nella prima riproduzione, sui dispositivi lenti
  — quelli per cui il regolatore esiste. Ora il tempo resta dov'era e, se
  stava andando, prosegue: la forma che usavano già gli altri tre punti
  che rifanno la scena senza cambiare volata.
  **Due banchi nuovi, ognuno con la controprova un difetto per volta**:
  `genesi-linea-tempo-dito.mjs` (39 prove; sul commit di prima ne cadono
  30; cinque difetti rimessi, cinque visti) e
  `genesi-qualita-non-ferma.mjs` (22 prove su quattro stati — in corsa,
  in pausa, mai partita, in fondo; sul commit di prima ne cadono 8; due
  difetti su due). Tutt'e due dichiarano la precondizione e, se manca,
  dicono NON MISURATO invece di accusare.
  ⛔ **COME SI È FATTO TROVARE, che vale più dei due difetti.**
  `genesi-timeline-play-scrub` è caduto una volta nel giro di conferma, a
  macchina carica («pronto» e 0% dopo un trascinamento); rilanciato da
  solo, tre volte verde. Tutti i segni del banco ballerino. Sotto c'era il
  difetto 2: la scena rifatta sotto i suoi passi. E trentasei giri a CPU
  rallentata SUL TRASCINAMENTO non l'hanno riprodotto, perché la causa non
  stava lì: l'ha trovata l'elenco di chi riporta il tempo a zero — quattro
  punti, uno solo non comandato da chi usa l'app.
  ⚠️ E quel banco, dal 21/09, scrive nell'intestazione «nessun segno di un
  bug mai corretto»: vero per il MOUSE, che è il solo puntatore con cui
  guarda. Col mouse `pointercancel` non arriva mai. Annotato lì accanto.
  ⚠️ Il righello ha sbagliato tre volte prima di reggere, sempre contro
  il prodotto sano: pretendeva `lostpointercapture` col dito (Chromium,
  rilasciata la cattura di un tocco, non lo consegna: la prova è passata
  al mouse, dove succede davvero); aspettava mezzo secondo invece dello
  stato «in corsa»; e arrivava «in fondo» con un clic sull'ultimo pixel,
  che dà 99,7%.
  Numeri: 475 esecuzioni nel browser da 218 file.
  *Visto e non toccato:* a 390 px la scritta «5 m» della scala della scena
  3D finisce sotto la barra di navigazione (dallo scatto). Da misurare.
- [x] **Genesi — «che cosa fare di una MIC» sale nel modulo (fetta di B3)**
  *(28/11)*. `micDaMostrare()` è il punto unico da cui passano i lettori
  della MIC (la scheda, i KPI, il foglio, il CSV, l'XML, il riquadro per
  Sentinella, il diagramma): undici righe che decidono il numero, la
  frase sui fori, la distanza scalata e l'airblast — e nessuna prova
  `node` le poteva chiamare. Ora `micDaMostrareDi(progetto)` nel modulo,
  com'era, con un solo cambio (chiede la MIC a `micFinestra` invece che a
  `computeMIC()` della pagina, che faceva la stessa chiamata). Nella
  pagina resta `function micDaMostrare(){ return micDaMostrareDi(D2); }`:
  i dieci punti che la chiamano non cambiano.
  `computeMIC()` è sparita: la chiamava solo lei. ⚠️ Il 15/09 era stata
  tenuta DI PROPOSITO («per tenere in un punto solo la composizione fori +
  carica → MIC»): la ragione è rispettata e resa più stretta — quel punto
  adesso è dentro `micDaMostrareDi`, e la prova pretende che nella pagina
  NESSUNO chiami `micFinestra`. Annotato accanto alla prova che portava
  quella decisione, perché non rinasca.
  Sei import che usava solo lei tolti dalla pagina (`micFinestra`,
  `finestraDellaMic`, `fraseFinestraMic`, `esitoMic`, `micSenzaConto`,
  `airblastDb`): due prove dicevano «la pagina importa esitoMic» come se
  volesse dire «la legge» — riancorate su chi la chiama davvero.
  Prova nuova (`run-kpi` 3278 → 3279): la volata di tutti i giorni campo
  per campo; senza MIC (nessun foro, carica vuota, carica «abc») `null` con
  la ragione e i due figli nulli; i due «non lo so» che restano due;
  distanza vuota, zero, «abc», negativa; la guardia sul chilo. Quattordici
  difetti rimessi: tredici visti, e il quattordicesimo («la frase anche
  senza MIC») è una doppia protezione — `fraseFinestraMic` tace già da sé
  dove la MIC non si conta — dichiarata, non nascosta.
  `genesi-recettore-assente`: due iniezioni riancorate sul modulo (15 su 15
  trovano il loro pezzo). La pagina scende a **161 funzioni**.
  ⚠️ *Misurato e non toccato:* la pagina importa 24 nomi che non usa
  (contati con la scansione, un nome che compare solo nell'`import`):
  quattro li ho lasciati io coi traslochi di ieri e di oggi. Unità a sé.
- [x] **Genesi — un foro scarico non «forma» la MIC** *(28/11)*.
  Difetto vero in una cosa scritta il 27/11 (la frase «la MIC la formano i
  fori…», i cerchi del bottone «MIC», il fondo arancio sul foglio),
  trovato chiamando da `node` la funzione appena salita nel modulo — cioè
  dalla prima prova che ha potuto farle una domanda scomoda.
  Le finestre di 8 ms elencavano i fori che vi PARTONO; ma un foro scarico
  parte e non mette chili. Il NUMERO della MIC era giusto (uno scarico
  somma zero), la descrizione no:
  · carica di progetto a zero e UN foro da 40 kg → «la formano i fori 8 e
    9» (uno dei due scarico) «…un altro gruppo arriva alla stessa carica»
    (che era lo stesso foro, visto dalla finestra accanto);
  · nessun foro carico → «la forma il foro 1, che parte da solo. Altri 15
    gruppi arrivano alla stessa carica», su una MIC di zero chili.
  Ora le finestre sanno quali dei loro fori sono carichi (`carichi`,
  accanto a `dentro`): a formare la MIC sono quelli, i tempi detti sono i
  loro, due finestre coi medesimi fori carichi sono un gruppo solo, e gli
  scarichi nella stessa finestra si DICONO («…parte anche un foro scarico,
  che non conta») — se no la frase e la pianta non tornerebbero. A MIC zero:
  «Nessun foro è carico.»
  **Misurato su 6.000 volate a caso, prima contro dopo**: il numero della
  MIC non cambia mai (0 differenze, `Object.is`); senza fori scarichi la
  descrizione è identica (0 su 2.765); con fori scarichi prima 723 volate
  nominavano uno scarico fra chi forma la MIC e 625 ne cerchiavano uno —
  dopo, 0 e 0. Dodici difetti rimessi uno per volta, dodici visti.
  Due iniezioni di banco riancorate (`genesi-foglio-pianta`,
  `genesi-pianta-schermo`): le ha dette `iniezioni-fresche`, prima del
  commit.
  ⚠️ La lezione: la prova del 27/11 sommava a mano le cariche dei fori
  nominati e trovava la MIC — vero anche con uno scarico in mezzo, perché
  somma zero. Passava per un motivo diverso da quello nel suo nome («i
  fori che la FORMANO»): mancava la domanda «ce n'è uno che non mette
  niente?». Adesso c'è, sulle stesse 600 volate.
- [x] **Genesi — la stima della gittata sale nel modulo (fetta di B3)**
  *(28/11)*. `flyrockEst()` è il numero da cui escono le distanze di
  sgombero (mezzi a due volte, persone a quattro): ventotto righe nella
  pagina, con le sue DUE metà (`confinamentoColletto`,
  `gittataSenzaSpalla`) già nel modulo e lei no. Ora
  `stimaGittata(progetto, { esplosivo, roccia })`, com'era, con due soli
  cambi: l'esplosivo e la roccia scelti dal catalogo arrivano come
  argomento. Nella pagina resta una riga che glieli passa: la scena 3D, i
  KPI e la scheda la chiamano come prima.
  ⛔ **Le formule non sono state toccate, ed è misurato**: il corpo di
  prima (preso dalla pagina com'era) contro la funzione nuova su 20.000
  progetti a caso — carica, borraggio, diametro, spalla e UCS anche vuoti,
  a zero o «abc» — zero differenze, alla cifra.
  Prova nuova (`run-kpi` 3279 → 3280): la volata di tutti i giorni (103,68
  m, McKenzie, sgomberi a due e quattro volte ESATTE); ogni ingresso
  mancante dà `null` con la sua ragione; la spalla assente; l'UCS dalla
  roccia scelta e non da un cento inventato; il tetto di Lundborg.
  ⛔ **La controprova ha bocciato la prima stesura della prova, due volte**:
  rimesso un esponente sbagliato nel face burst, restava verde — nei casi
  scelti (spalla di 3 m) il face burst non governa MAI, vince McKenzie;
  e rimesso «mezzi a una volta» nel ramo senza spalla, verde pure. Sono la
  quinta causa di «non distingue» (il caso difeso non c'è nella prova).
  Aggiunti: la spalla stretta (1,5 m → face burst, 139,74 m) e gli
  sgomberi anche da quella strada. Tredici difetti su tredici.
  Quattro prove di sorgente riancorate; `genesi-campi-assenti` rimette il
  suo difetto nel modulo (con il 3 scritto per esteso: `SPALLA` è un nome
  della pagina, e là sarebbe un nome libero che ferma tutto invece di
  rifare il difetto). Tolto dalla pagina l'import di `gittataSenzaSpalla`,
  che non usa più.
- [x] **Genesi — la pagina non importa più i nomi che non usa (24)**
  *(28/11)*. Ogni trasloco di B3 porta una funzione nel modulo e lascia
  nella pagina l'`import` del pezzo che stava sotto di lei. Contati: 237
  nomi importati, **24 mai usati** — i conti sotto i legami di G24-G41
  (`spaziaturaTipica`, `passoIsocrone`, `taglioRealizzabile`,
  `classeRelief`, `innescoSuMaglia`, `reliefSuMaglia`, `energiaSuMaglia`,
  `puntoTela`, `indicePiuVicino`), i quattro pezzi del foglio stampabile,
  il lettore e lo scrittore di CSV (`leggiCsv`, `csvCell`: i file li
  compone il modulo). Un import inerte non rompe niente: mente sul legame
  fra due file — chi tocca il modulo crede di avere un chiamante in più.
  ⛔ **E sette prove li PRETENDEVANO**: «la pagina importa tutte e sette»,
  con l'elenco scritto il giorno del trasloco. Poi anche il legame era
  salito, il chiamante sparito, e l'import restava — tenuto vivo da una
  prova. Non si è accorciato l'elenco (invecchierebbe uguale): ora ogni
  prova pretende che «importato» e «usato» diano la **stessa risposta**,
  nome per nome, e una prova nuova lo pretende su tutti gli import della
  pagina. Controprova: rimesso un import inutile (due file diversi) e
  tolto un import usato — quattro su quattro visti.
  ⚠️ `nomi-liberi` tiene la stessa domanda come MISURA su tutte le pagine
  e di proposito non ne fa una regola (là conta anche i commenti, e nelle
  altre app gli inerti sono residui giusti). Qui è regola per la sola
  pagina di Genesi, col costo misurato prima: 24 allarmi, 24 veri.
  `run-kpi` 3280 → 3281.
- [x] **Genesi — i numeri della volata salgono nel modulo: `kpiVolata` (fetta di B3)**
  *(28/11)*. `computeKPI()` è l'oggetto da cui leggono il pannello, il
  confronto A/B, la scheda CSV, il foglio stampabile, lo storico e la
  riconciliazione: 135 righe nella pagina, con ogni suo pezzo già nel
  modulo e l'oggetto che li mette insieme no. Ora
  `kpiVolata(progetto, { esplosivo, roccia, sito })`, com'era, commenti
  compresi; nella pagina resta una riga che raccoglie le tre scelte di
  catalogo e chiede al modulo.
  ⛔ **Le formule non sono state toccate, ed è misurato**: il corpo di
  prima contro la funzione nuova su 20.000 progetti a caso, campo per
  campo — zero differenze. ⚠️ La prima fixture non provava niente su metà
  dell'oggetto: le norme le avevo scritte «din», «uni», «usbm» (i nomi
  veri sono `din-res`, `usbm-old`…), quindi il limite era `null` in
  **20.000 casi su 20.000** e nessuno aveva mai tutto calcolabile. L'ha
  detto il conto dei rami toccati, stampato accanto allo zero.
  ✅ **E i numeri che le prove dei documenti copiavano dallo schermo ora
  li dà una funzione**: le prove di `csvSchedaVolata` e del foglio
  scrivevano i KPI a mano «con i valori che la pagina dà su questa
  volata». Rifatti da `node` col catalogo vero: sono quelli (0,55 kg/m³ ·
  13/28/50 cm · PPV 11 su 15 mm/s · MIC 116 kg · 101 m).
  ⛔ **La porta che il trasloco apre: senza catalogo.** La pagina passa
  sempre esplosivo, roccia e costanti; chi chiama da `node` può non
  averli. Misurato sul corpo appena salito: `ppv` e `fly` uscivano
  **NaN**, e `flyCalcolabile` restava **true**. Adesso senza legge di sito
  vale la stima dalla litologia che userebbe la pagina (e lo dichiara), e
  `stimaGittata` senza la resistenza della roccia risponde «non
  calcolabile» con la ragione (`FLY_SENZA_UCS`): la guardia sta sul
  coefficiente, quindi dove prima usciva un numero esce lo stesso numero.
  Prove nuove (`run-kpi` 3281 → 3283), controprovate con 18 difetti
  rimessi uno alla volta: 18 visti. Undici prove di sorgente riancorate
  sul corpo della funzione; tre iniezioni di `genesi-foro-per-foro`
  portate dalla pagina al modulo (dette da `iniezioni-fresche`).
  ⚠️ Trovato riancorando: la prova «`costCalcolabile` la leggono in tre»
  contava la parola nella pagina, **commenti compresi** — nessuna riga di
  codice la legge per nome (i lettori giudicano su `cost === null` o
  rifanno il conto). Ora pretende ciò che protegge davvero: il numero è
  `null` esattamente quando la bandiera è falsa.
- [x] **Genesi — l'indice di uniformità in un posto solo: tre ingressi che non si leggevano**
  *(28/11, trovato chiamando `kpiVolata` da node e poi MISURATO sullo
  schermo)*. Aprendo una volata salvata con la carica scritta a mano e un
  valore illeggibile, la pagina avvisa: «finché manca, i numeri che
  dipendono da lui restano "non calcolabile" invece di essere inventati».
  E poi, premendo i due bottoni che fanno uscire un documento:
  · **diametro illeggibile** → CSV della scheda e foglio stampabile:
    **«6 / 28 / 93 cm», «calcolata»** (la volata sana dà 13 / 28 / 50).
    `14·B/diam` va a infinito e il clamp che viene dopo lo chiude sul minimo
    dell'indice — la curva più dispersa che il modello sappia dire, su un
    dato che nessuno ha letto. Un clamp non è una guardia;
  · **borraggio illeggibile** → foglio «Non calcolabile — . », CSV con la
    ragione vuota;
  · **sottoperforazione illeggibile** → «12 / 28 / 53 cm» dichiarati
    calcolati (contata zero da un `||0`).
  La formula di Cunningham era scritta **due volte** (numeri della volata e
  simulazione 3D), con due pavimenti diversi per la lunghezza di carica.
  Ora è `indiceUniformita` nel modulo, usata da tutt'e due, con le quattro
  ragioni in `INDICE_SENZA_CONTO`; ognuno tiene il suo pavimento e il suo
  modo di chiudere l'indice. ⛔ **La formula non è cambiata**: contro le
  due copie di prima, 0 differenze su 50.000 casi della simulazione, e
  su 20.000 progetti le sole differenze sono quelle volute (1.742 dove
  diametro o sottoperforazione non si leggono, 955 dove cambia solo la
  ragione).
  Prova `node` nuova (`run-kpi` 3283 → 3284, controprova 14 su 14) e banco
  nuovo `genesi-indice-uniformita.mjs`, che apre la volata dalla via vera
  e legge i due documenti: lanciato PRIMA della cura **9 KO**, dopo 23 su
  23; la sua controprova rimette i difetti nella risposta HTTP (4/4
  iniezioni, 6 righe mirate su 6 cadute).
  ⚠️ **Il banco ha corretto me una volta**: pretendevo che senza la chiave
  `sub` la curva fosse «12 / 28 / 53» (sottoperforazione a zero). È ciò che
  fa la FUNZIONE a chi la chiama così; la PAGINA tiene il valore che aveva
  (0,9 m) e dà 13 / 28 / 50. Misurato, non dedotto.
  ⚠️ **E la sonda ha corretto la deduzione di partenza**: con la carica
  AUTOMATICA il difetto non esce — senza diametro la carica stessa non si
  deriva e spegne tutto. Il caso che mordeva è chi scrive i suoi chili.
- [ ] **Genesi — la carica automatica conta zero una sottoperforazione illeggibile**
  ⏱️ *misurato il 28/11 con la stessa sonda, non ancora toccato.* Volata
  salvata con `sub: null` e carica automatica: la pagina avvisa che la
  sottoperforazione non si legge, e la carica per foro diventa **52 kg
  invece di 58** (`caricaForoDaGeometria` fa `+o.sub || 0`), con consumo
  specifico 0,50 invece di 0,55 e x50 30 invece di 28 — tutti dichiarati
  calcolati. Con diametro o borraggio illeggibili invece la carica risponde
  «non calcolabile», ma la ragione nomina «la carica per foro» e non il
  campo che manca davvero.
  ⏸️ **È una DECISIONE, non un difetto da correggere da soli** (letto il
  28/11 prima di toccare): `caricaForoDaGeometria` conta zero la
  sottoperforazione di proposito (G31, 11/09: «non perforo sotto il piano è
  il caso normale»), e una prova lo pretende anche con `sub: null`. L'avviso
  all'apertura (`volataSenzaValori`, agosto) dice l'opposto. Due regole
  scritte in casa che non vanno d'accordo: scritta come **decisione 38** in
  `docs/DECISIONI_WEEKEND.md`, con i numeri. Resta da fare senza aspettare
  nessuno solo la seconda metà: la ragione che nomina «la carica per foro»
  quando a mancare è il diametro o il borraggio.
- [x] **Genesi — un prezzo non scritto costa zero… ma dalla pagina NON si raggiunge** *(chiusa il 28/11 con la misura, senza toccare niente)*
  ⏱️ *trovato il 28/11, da misurare nel browser; tocca un numero di soldi:
  se è una scelta va in `DECISIONI_WEEKEND`.* `costoVolata` legge un prezzo
  assente come 0: senza il prezzo della perforazione la volata di prova
  costa 816 € invece di 2.979, con `calcolabile: true`. Il campo vuoto
  nella pagina fa `gvv(...)||0`. Zero è anche un prezzo legittimo («la
  perforazione non la conto»): la domanda è se VUOTO e ZERO vadano distinti.
  ⏱️ *28/11, misurato dal tappeto (da node, sul foglio composto dal modulo):*
  senza il prezzo della perforazione il foglio scrive «Metri perforati 174 m
  → €0», «Costo totale volata €1.584» (invece di €2.979), e il **margine
  SALE** da €149.901 a €151.296 — nel verso che rassicura. Gli addendi si
  vedono (lo «€0» è scritto), ma il CSV dice solo il totale con «contato sui
  prezzi unitari inseriti». Resta da vedere nel browser che cosa fa il CAMPO
  quando lo si svuota, poi va scritta come decisione.
  ✅ **MISURATO NEL BROWSER IL 28/11, E LA VOCE QUI SOPRA ERA SBAGLIATA COME
  DIFETTO DI PRODOTTO** (la lascio scritta: chi la ritrova deve vedere anche
  la smentita). Sonda vera, dalla via vera:
  · **svuotando il campo** «Perforazione (€/m)» e uscendo, la pagina
    **rimette il valore di prima** (8): il campo torna «8», il progetto resta
    a 8, e CSV e foglio dicono €2.234 come prima. La guardia che fa questo
    c'è già (`guardiaVuoto`, con il prezzo nel suo elenco);
  · una **volata salvata con il prezzo rovinato o senza prezzi** si apre col
    prezzo di partenza della pagina (8 · 1,5 · 12), che si VEDE nei tre campi.
  Quindi nella pagina un prezzo non è mai vuoto: è zero solo se qualcuno
  scrive zero. Il «costa zero» esce solo a chi chiama `costoVolata` da `node`
  senza passare un prezzo — ed è il perimetro che la prova «a tappeto»
  dichiara di lasciare fuori. **Non è una decisione per il fondatore e non
  c'è niente da correggere.**
  ⚠️ La lezione, che è quella di sempre: l'avevo scritta come difetto dopo
  averla vista SOLO da `node`. Una funzione chiamata da fuori ha un dominio
  più largo della pagina che la chiama: prima di scrivere «difetto» si
  guarda se la pagina ci arriva. (Stessa cosa, misurata lo stesso giorno,
  per i fori: un foro senza posizione fa sollevare `misuraGeom2D` e un
  ritardo scritto «abc» svuota il diagramma dei tempi — ma i fori entrano
  da `foriDaDesign`, che li scarta e li CONTA, e i ritardi li scrive
  `computeSeq2D`. Sonda in `scratchpad/assenze/tappeto-fori.mjs`: nessun
  difetto raggiungibile, niente toccato.)
- [x] **Genesi — le prove dei documenti usano i KPI VERI, non una volata copiata dallo schermo**
  *(28/11)*. `documenti-dimostrazione` componeva scheda CSV e foglio di
  Genesi con un oggetto di KPI scritto a mano («0,55 · 13/28/50 · PPV 11 ·
  101 m»), **uguale per tutte le vesti** — anche per «un foro solo» e «la
  più fitta» (180 fori), che quei numeri non li hanno. Ora che `kpiVolata`
  sta nel modulo ogni veste porta i suoi, col catalogo vero; il caso «dove
  niente si conta» porta le ragioni che il prodotto scrive davvero invece di
  una frase inventata nella prova; e si aggiungono i tre ingressi
  dell'indice di uniformità (senza diametro, borraggio, sottoperforazione).
  Da 190 a **196 documenti, 54 di Genesi**, 578.573 caratteri letti, nessun
  «undefined»/«NaN»/«null» a testo. ⚠️ Scrivendolo la suite è crollata una
  volta su un nome libero (`readFileSync` non importato): si è visto subito
  perché crolla, non perché qualcuno lo sorvegli — `nomi-liberi` guarda le
  suite solo dentro il giro.
- [x] **Genesi — A TAPPETO: un campo illeggibile alla volta, e tre zeri inventati sul foglio che va in cava**
  *(28/11)*. «La seconda domanda» — non «il campo resta vuoto?» ma «qualche
  numero si è inventato al posto suo?» — il banco dei campi assenti la fa
  nel browser per DUE campi, perché farla per tutti costava trentadue
  aperture. Ora che KPI, scheda CSV e foglio sono funzioni del modulo si fa
  da `node` per **tutti i 21 campi di `CAMPI_VOLATA`** (elenco derivato) in
  tre forme dell'illeggibile: la stessa volata sana e rovinata, e ogni
  numero che cambia deve essere diventato un «non lo so» — oltre 6.000
  confronti in un attimo. Lanciata la prima volta ha trovato, oltre ai due
  già chiusi dell'indice di uniformità, **tre righe del foglio stampabile**:
  · sottoperforazione illeggibile → «Profondità / sottoperf. **10 / 0 m**»;
  · **inclinazione illeggibile → «0°»**, cioè «fora verticale», su un valore
    che la pagina stessa all'apertura dichiara di non saper leggere;
  · carica per foro illeggibile, con le cariche spezzate → «**~0 kg/deck**»,
    due righe sotto un «Carica per foro — kg».
  Ogni altro dato di progetto il foglio lo stampava già «—»: queste tre
  righe erano scritte con `||0` o con una divisione. Corrette; lo zero VERO
  e la chiave assente (volata salvata prima che il campo esistesse) restano
  zero. `run-kpi` 3284 → 3285; controprova: rimessi otto difetti uno alla
  volta (i tre di oggi, i due dell'indice, tre «assente → 0» nei KPI), il
  tappeto li vede **tutti e otto**. Nel browser `genesi-indice-uniformita`
  apre la volata dalla via vera e legge le due righe sul foglio (29 su 29;
  controprova 6/6 iniezioni, 8 righe mirate su 8).
  ⚠️ **Fuori dal perimetro, dichiarato**: i tre prezzi (non stanno in
  `CAMPI_VOLATA`): vedi la voce qui sotto.
- [x] **Genesi — la mediana c'è anche quando la curva no: la riconciliazione negava un numero che mostrava**
  *(28/11, visto GUARDANDO uno scatto)*. Scattata a 390 px la
  riconciliazione di una volata col borraggio illeggibile, per controllare
  che la ragione nuova (più lunga) stesse nel riquadro. Ci stava. Ma la riga
  sopra diceva «**X50 pezzatura — 28 cm**» e l'avviso sotto «**La pezzatura
  prevista non c'è**… lo scostamento non si calcola e nel CSV la cella del
  previsto resta vuota». Due frasi false: lo scarto si calcolava e la cella
  si riempiva. La mediana (x50) viene da Kuznetsov e non vuole il borraggio;
  sono x20 e x80 — l'indice di uniformità — a mancare. L'avviso stava sulla
  bandiera della curva intera, e quella schermata usa solo x50.
  ⚠️ **E l'avevo allargato io la mattina stessa**: prima l'avviso sbagliato
  usciva solo col borraggio illeggibile (con la ragione vuota); mettendo la
  guardia su diametro e sottoperforazione usciva anche lì. Nessuna prova lo
  poteva dire — tutte guardavano la bandiera, nessuna la schermata.
  Ora: la riconciliazione chiede `prev.x50` (la cosa che usa); il CSV scrive
  «Esito frammentazione; x50 calcolata (Kuz-Ram), x20 e x80 non calcolabili»
  invece di «non calcolabile» accanto a un 28; il foglio stampa «— / 28 / —
  cm» e poi la ragione, invece di nascondere la mediana. Quando la mediana
  non c'è davvero (manca la carica) tutto resta «non calcolabile».
  `run-kpi` 3285 → 3286; il tappeto ora giudica la TESTA di una riga
  diventata «non calcolabile» invece di saltarla per intero (più severo).
  Nel browser `genesi-indice-uniformita` apre la riconciliazione, scrive 30
  cm misurati e legge lo scarto: 35 su 35.
- [x] **Genesi — nel pannello del 3D tre lettori negavano la mediana (e il calcolo inverso non la usa nemmeno, la curva)**
  *(28/11, la stessa domanda della riconciliazione fatta un piano più in
  là)*. Corretta la riconciliazione, ho cercato chi altro decideva sulla
  bandiera della curva intera usando solo la mediana. Tre, nel pannello dei
  parametri del 3D:
  · il riquadro «Granulometria prevista» scriveva solo «non calcolabile»;
  · il **calcolo inverso della maglia** (da un x50 obiettivo propone spalla
    e interasse) rispondeva «proposta non calcolabile: il borraggio non è un
    numero leggibile» — e nel suo conto il borraggio **non compare**;
  · il confronto con la pezzatura **misurata sul cumulo** rispondeva «non
    c'è una pezzatura prevista con cui confrontarla».
  Misurato PRIMA sullo schermo con il banco nuovo
  (`genesi-mediana-nel-3d.mjs`: volata salvata → «Apri» → «Simula questa
  volata» → pannello, e scrive davvero nei due campi): **10 KO su 19**.
  L'oggetto della granulometria porta ora anche `medianaCalcolabile`; i due
  strumenti chiedono quella, il riquadro ha tre stati (tutto · solo la
  mediana · niente), e la curva prevista si disegna solo se c'è. Col
  borraggio illeggibile il calcolo inverso propone la STESSA maglia della
  volata sana (è la prova: quel campo non entra nel conto).
  `run-kpi` 3286 → 3287 (prova di sorgente, controprova 5 su 5).
- [x] **Genesi — IL RITARDO CHE NON SI LEGGE: la sequenza inventava i tempi, e il piano d'innesco usciva con tutti i fori a 0,0 ms**
  *(28/11, trovato rifacendo da `node` la sequenza come la fa la pagina, e
  MISURATO sullo schermo prima di toccare)*. Volata salvata, 24 fori su due
  file, carica a mano, «ritardo tra fori» rovinato. La pagina avvisa:
  «finché manca, i numeri che dipendono da lui restano "non calcolabile"».
  E poi:
  · la sequenza faceva `distanza × null` = 0: **tutta la prima fila a 0 ms**,
    scritti come tempi veri;
  · scheda e foglio: «**MIC 696 kg** — partono insieme a 0 ms» (la vera: 58)
    e «**PPV 44,0 mm/s — SUPERA**: riduci la MIC, meno kg per foro» (la vera:
    6,4) — un allarme fabbricato, col consiglio sbagliato;
  · il **piano d'innesco XML** — il file che legge chi programma i
    detonatori — con `<HoleDelay>0`, ogni foro `<Delay>0.0`,
    `<MaxInstantCharge>696.0` e **nessuna** riga «ATTENZIONE»: l'elenco dei
    valori da dichiarare ne guardava sei, i due ritardi no.
  Col ritardo fra FILE rovinato la sequenza ripiegava in silenzio su due
  volte quello fra fori, e l'XML scriveva `<RowDelay>0` coi fori sequenziati
  a 84 ms: il file in disaccordo con sé stesso.
  **La cura è nella radice**, non riga per riga: `ritardiDellaSequenza` dice
  una volta sola con quali due ritardi si sequenzia (assente o zero ≠
  scritto e illeggibile; la fila non serve se la fila è una; la sequenza
  «riga» non usa il ritardo tra fori); senza un ritardo leggibile
  `sequenzaSuMaglia` lascia i fori **senza tempo** (resta solo quello messo
  a mano). La MIC che si MOSTRA (`micDaMostrareDi`) risponde «non
  calcolabile: il ritardo tra fori non è un numero leggibile» — la regola
  prudente di G11 («foro senza tempo = 0 ms») resta per la volata non ancora
  sequenziata, e `micFinestra` non è toccata. Il piano d'innesco dichiara
  `status="non-calcolabile"` su HoleDelay, RowDelay, LastDetonation e su
  ogni Delay, con le sue righe «ATTENZIONE».
  ⛔ **Con i ritardi leggibili non cambia una cifra**: 30.000 casi contro la
  funzione di prima, zero differenze dove i ritardi si leggono.
  `run-kpi` 3287 → 3288 (controprova 10 su 10). Banco nuovo
  `genesi-ritardo-illeggibile.mjs` (volata → «Apri» → scheda, foglio, e il
  file XML scaricato): 18 su 18; controprova 5/5 iniezioni, 7 righe su 7.
  ⚠️ **Il tappeto della mattina NON lo vedeva, e il perché vale più del
  caso**: sequenziavo i fori UNA volta, sani, e poi rovinavo il progetto —
  ma la pagina rifà la sequenza a ogni cambio. È la fixture che non arriva
  al ramo che vuole provare. Ora rifà la sequenza dopo aver rovinato il
  campo, e col difetto rimesso cade.
  ⚠️ **E la mia prima idea era sbagliata**: lasciare che la MIC contasse i
  fori senza tempo «tutti insieme» (prudente, dichiarato). Sullo schermo
  sarebbe stato «MIC 1.392 kg — PPV 75 mm/s SUPERA» sotto un avviso che
  promette «non calcolabile»: un allarme più grosso di quello di partenza.
- [x] **Genesi — le righe della scheda che parlano di ritardi li chiedono a uno solo** *(28/11)*
  Era la voce aperta «tre righe della scheda usano ancora un ritardo di
  ripiego». Rimisurato sullo schermo PRIMA di toccare, dal percorso vero
  (volata salvata → «Apri»), sei casi:
  · ritardo tra file illeggibile, due file: «Timing inter-fila **14,0 ms/m —
    buono**» (col ritardo tra FORI al suo posto), «Forma cumulo **28,0 ms/m ·
    sovra-throw**», «Scatter **0,8 ms — ~2%** del ritardo inter-foro» — sotto
    una MIC che diceva «non calcolabile»;
  · una parola nel campo: «baricentro ruotato di **~NaN°**», «Be — m»;
  · tutti e due vuoti: «Forma cumulo **0,0 ms/m · serrato/compatto**», cioè
    un'accusa di backbreak su niente;
  · ritardo tra fori vuoto: «angolo isocrono **0°**» e scatter «~84%».
  ⚠️ E una contraddizione sui dati SANI che la voce non conosceva: col
  ritardo tra file a zero (arriva solo da un file: il campo della pagina ha
  il minimo a 8) la sequenza spara a due volte il ritardo tra fori, la forma
  del cumulo lo sapeva (28,0 ms/m) e «Timing inter-fila» no (14,0, «buono»).
  **Cura**: `ritardiDellaScheda(D2)` (chiede a `ritardiDellaSequenza`, cioè a
  chi decide i tempi veri) e `scatterDellaVolata(D2)` (lo scatter con la sua
  ragione; `scatterMs` è la stessa risposta, non un secondo conto). Nella
  pagina `muckShape` e la scheda non hanno più i loro ripieghi; elettronico
  ed elettrico, che hanno una dispersione fissa, si dicono sempre.
  **Prove**: identità col codice di prima su 30.000 casi coi dati leggibili
  (0 differenze, 25 rami); `run-kpi` 3288 → 3289, controprova 10 su 10;
  banco `genesi-ritardo-illeggibile` 18 → 28 asserzioni (controprova: 8
  iniezioni su 8, 12 righe mirate su 12); `genesi-rigidita-timing-null`
  riancorato e corretto — pretendeva il ripiego con `ritardoFila = null`,
  che è un campo SCRITTO e illeggibile: adesso distingue assente (28,0 ms/m)
  da illeggibile («non calcolabile»), 16 asserzioni.
  ⚠️ Con una fila SOLA e il ritardo tra file illeggibile le due righe dicono
  «non calcolabile»: lo usano comunque nel loro conto, e prima lo
  sostituivano in silenzio.
- [x] **Genesi — «Simula questa volata» non parte se un foro non ha il suo tempo** *(28/11)*
  Era la voce aperta «nel 3D l'angolo del lancio e «Simula» usano ancora
  ritardi di ripiego». Misurato sullo schermo PRIMA di toccare (volata
  salvata → «Apri» → «Simula questa volata», quattro casi): col ritardo tra
  fori o tra file illeggibile la simulazione **partiva lo stesso**, con
  **tutti e 24 i fori a 0 ms** (`h.tDet||0`) e l'ultimo tempo a 0 — uno sparo
  simultaneo che nessuno ha progettato — senza una parola, sotto l'avviso
  d'apertura che prometteva «non calcolabile». Lo scatto: la scena «pronto»,
  0 ms, e da lì si esporta anche il `.volata.json`.
  **Cura**: `nonSimulaSenzaTempi(D2)` nel modulo (la frase, o `''`); nella
  pagina `simulaVolata2D` ricalcola la sequenza in TESTA e si ferma, come già
  fa per la pianta che non si disegna, PRIMA di toccare la scena: «La
  simulazione non parte: nessun foro ha un tempo di sparo, perché il ritardo
  tra fori non è un numero leggibile. Reimposta il ritardo tra fori nei
  parametri della volata.» Con una fila sola il ritardo tra file non serve e
  la simulazione parte; coi ritardi scritti a mano su ogni foro, pure.
  E l'angolo del lancio (`_thetaS` in `buildSim`) chiede i due ritardi a
  `ritardiDellaScheda`: prima li ricavava da `ritardo||25` e
  `ritardoFila||50`, cioè con la fila a zero usava 50 ms dove la sequenza ne
  spara il doppio dei fori. Senza ritardi l'angolo è quello neutro (0).
  ⚠️ È una scelta di comportamento, e la dichiaro: ho applicato la regola che
  il prodotto ha già per la pianta («la simulazione non parte»), non ne ho
  inventata una. Se il fondatore preferisce che parta con un avviso, è una
  riga da cambiare.
  **Prove**: la volata sana simula identica (stesso ultimo tempo, 559,7 ms
  col suo scatter); `run-kpi` 3289 → 3290, controprova 9 su 9 (la quinta non
  era vista: mancava il caso «una fila sola, la ragione nomina solo il
  ritardo che serve» — aggiunto); banco `genesi-ritardo-illeggibile` 28 → 31
  asserzioni (preme il bottone per ultimo; controprova 9 iniezioni su 9, 13
  righe mirate su 13).
- [x] **Genesi — nel 3D la precisione dell'innesco non divide per uno, e il riquadro conta i fori veri** *(28/11)*
  Era la voce aperta «nel 3D la correzione dell'uniformità divide per un
  ritardo che può mancare». Misurato sullo schermo PRIMA di toccare: sequenza
  «riga per riga» (che il ritardo tra fori non lo usa, quindi la simulazione
  parte) con quel campo illeggibile → l'indice di uniformità usciva **1,17
  invece di 1,74**, x80 **58 cm invece di 45**: `_sdT/Math.max(1,rit)`
  divideva lo scatter per UNO e l'indice prendeva la penalità massima.
  **Cura**: in `buildSim` la quota la dà `scatterDellaVolata` (che senza il
  ritardo tra fori risponde `null`): l'indice resta `null`, la curva è «non
  calcolabile» col nome del campo e la mediana resta — la stessa regola di
  quando manca il borraggio. Coi ritardi leggibili la quota è quella di
  prima alla cifra (4.000 casi nella prova), e sullo schermo «riga» sana
  dice ancora n 1,74.
  ⚠️ **E guardando lo scatto di verifica è uscito un difetto che non c'entra
  coi ritardi, e che c'era sui dati SANI**: il riquadro in alto del 3D
  diceva «**12 fori**» su una volata da 24. Stampava `P.fori`, che dal
  progetto 2D arriva come fori PER FILA: con due file, la metà del vero,
  accanto a una sequenza e a un consumo specifico contati su tutti. Adesso
  conta i fori della scena. La controprova ne ha stampato la forma di prima
  sulla volata sana: «12 fori · maglia 3,0×3,5 · … · sequenza 560 ms».
  **Prove**: `run-kpi` 3291 → 3292, controprova 6 su 6; banco
  `genesi-ritardo-illeggibile` 31 → 35 asserzioni (controprova 11 iniezioni
  su 11, 15 righe mirate su 15); lo scatto del riquadro guardato a 430 px.
- [x] **Genesi — nessuna parola del codice sullo schermo, qualunque campo sia rovinato** *(28/11)*
  Nata cercando altro (la ragione della carica automatica, vedi sotto):
  misurando è uscito «**Ø null mm**» sullo schermo. Allora la domanda è stata
  fatta **a tappeto**, dal percorso vero (volata salvata → «Apri»): 27 campi
  del progetto, ognuno rovinato in due modi (vuoto e con una parola), e letto
  tutto il 2D più il foglio stampabile cercando «null», «NaN», «undefined»,
  «Infinity». Su 54 casi ne uscivano **due**:
  · **diametro vuoto** → «la spalla o il diametro non danno un rapporto
    leggibile (spalla 3,00 m, Ø null mm)»: la riga chiedeva a
    `volataSenzaValori` della sola spalla. Il banco che porta quel nome
    (`genesi-spalla-diametro-null`) provava solo la spalla vuota;
  · **una parola nella resistenza della roccia** → «Brillabilità — A · BI —»,
    «HF NaN», sotto «roccia dura/massiccia: serve PF alto», e «**Carica
    consigliata ~71 kg/foro** (PF 0,55–0,80)» dove con la roccia vera sono
    ~50. Quattro copie dello stesso ternario (`A<=6 ? … : A<=10 ? … : dura`):
    su un NaN tutt'e due i confronti sono falsi e vince l'ultimo ramo — un
    consiglio a caricare di più nato da un campo rovinato.
  ⚠️ E una terza cosa che il tappeto NON vedeva, perché il testo era pulito:
  con una parola nel **modulo elastico** il fattore roccia usciva pieno (8,1).
  `'abc'<50` è falso, quindi la durezza prendeva il ramo `UCS/5` come se E
  fosse sopra i 50 GPa. Trovata leggendo `fattoreRoccia`, non lo schermo.
  **Cura**: nel modulo `classeBrillabilita(A)` (le soglie 6 e 10 e le tre
  fasce di consumo specifico in un posto solo: quelle di prima) e
  `fattoreRocciaSenzaConto` (la ragione, che nomina solo il campo guasto — un
  campo vuoto vale «quello della litologia» e non viene accusato);
  `fattoreRoccia` non tiene più per buona una parola. Nella pagina le quattro
  copie del ternario sono sparite e «Spalla / Ø» nomina il diametro.
  ⛔ Nessuna soglia e nessuna formula toccata: `fattoreRoccia` identica su
  30.000 casi coi dati leggibili (49 combinazioni di ingressi × 6 litologie).
  **Prove**: `run-kpi` 3290 → 3291, controprova 10 su 10; banco NUOVO
  `genesi-parole-del-codice` (la sonda a tappeto diventata banco: 60
  asserzioni; controprova 5 iniezioni su 5, 6 righe mirate su 6, e cadono
  esattamente le sei previste). ⚠️ Il suo perimetro è dichiarato: guarda le
  PAROLE nel 2D e nel foglio, non i numeri sbagliati scritti bene.
  **La ragione della carica automatica — misurata, non toccata.** Con la
  carica automatica e il diametro (o il borraggio, o l'altezza) illeggibile
  le righe dicono «la carica per foro non è un numero leggibile — reimposta
  la carica per foro». È vero (la carica automatica non si è potuta
  calcolare) e l'azione funziona (scriverla a mano la sgancia
  dall'automatico); la causa prima la nominano l'avviso all'apertura e la
  riga del campo guasto («Borraggio / B», «Rigidità H/B», adesso anche
  «Spalla / Ø»). Renderla più precisa vorrebbe dire passare la ragione a
  quattro tabelle di frasi: non lo vale, e resta scritto qui perché nessuno
  lo riapra credendolo un difetto.
- [x] **Genesi — B3: la frase della capienza del foro vive nel modulo** *(28/11)*
  `capienzaFrase(q, soggetto)` — tre righe, pura, che dice la riga calcolata
  da `capienzaFori` («74 kg in questo foro che ne tiene circa 58 (10,0 m di
  foro, 2,2 m di borraggio, Ø102 mm)») — è salita dalla pagina a
  `genesi-data.js` com'era. La usano cinque punti della pagina (la scheda del
  foro, la tabella dei fori, la scheda volata, il messaggio dopo una
  modifica), che adesso chiamano quella del modulo.
  Prima del trasloco `chi-cita.mjs` sul corpo: zero iniezioni e zero
  asserzioni sul sorgente da riancorare. `run-kpi` 3292 → 3293 (la frase
  esatta su tre righe, i valori mancanti senza parole del codice, e composta
  sulla riga vera di `capienzaFori`). ⚠️ La prima stesura della prova
  indovinava la forma dell'uscita di `capienzaFori` (`fuori`, `righe`): è
  `nonEntra`. L'ha detto la suite al primo lancio.
  La pagina scende a **160 funzioni**; fra quelle che leggono una o due
  variabili ne restano 49, e le estraibili senza rifare lo stato sono 58.
- [x] **Genesi — seconda passata sul 3D: il pannello non finisce sotto la barra, e i numeri sono quelli del 2D** *(28/11)*
  Scatti del pannello «Parametri» su una volata a due file, GUARDATI a 430 e
  320 px e poi misurati. Tre difetti, tutti sui dati sani:
  · **l'ultima opzione non si toccava.** Sotto i 480 px la barra del tempo va
    su due righe ed è alta 141 px; il pannello, fermo a 154 px dal fondo, le
    finiva sotto per 66 px. Misurato a 5 larghezze × 4 altezze col browser
    (`elementFromPoint` al centro dell'ultimo comando): **20 casi su 20** in
    cui rispondeva la barra. Dopo: 20 su 20 il comando; e sugli schermi bassi
    il pannello non sale sui bottoni in alto (116 px contro i 107 dei bottoni);
  · **«sequenza 560 ms» dove il 2D dice 567.** Il riquadro stampava l'ultimo
    tempo DOPO lo scatter d'innesco che la simulazione aggiunge apposta (il
    campione), non il nominale — la famiglia già scritta in CLAUDE.md per il
    file che esce, qui su un riquadro. Adesso mostra il nominale;
  · **«n=1.68» e «<2.5 cm» col punto**, accanto a «PF 0,55 kg/m³» con la
    virgola: passano dal formattatore.
  **Prove**: banco NUOVO `genesi-pannello-3d` (44 asserzioni; DUE controprove,
  perché due difetti si escludono — togliendo la regola intera il pannello non
  sale mai sui bottoni, quindi il limite sull'altezza ha la sua); `run-kpi`
  3293 → 3294 con la guardia sul sorgente (controprova 5 su 5).
  ⚠️ Il banco alla prima stesura si è dichiarato «non misurato»: usavo
  `offsetParent`, che per un elemento `position:fixed` è sempre nullo. La
  precondizione ha fatto il suo mestiere, invece di un verde su zero soggetti.
- [ ] **Genesi — nel pannello del 3D «Numero fori» mostra i fori PER FILA di una volata a più file**
  ⏱️ *visto nello scatto il 28/11, non toccato.* Quando la scena arriva dal
  progetto 2D con due file da 12, il campo «Numero fori» del pannello dice
  **12** (è `P.fori`, i fori per fila), sotto un riquadro che adesso dice
  giustamente 24. Cambiarlo butta via i fori del progetto e torna alla volata
  dimostrativa a una fila. Serve una scelta piccola ma di prodotto: nasconderlo
  quando la scena viene dal progetto, o chiamarlo «fori per fila», o
  bloccarlo. Da decidere prima di toccare.
- [x] **Genesi — seconda passata sul 3D, gli strumenti del pannello: la virgola, l'ingresso muto, la legenda** *(28/11)*
  Lo strumento «Maglia da pezzatura-obiettivo» e il «Confronto con misure
  reali», provati con cinque ingressi a 430 e 320 px, lo scatto guardato e
  poi quattro misure. Tutti difetti sui dati sani, tutti nella pagina:
  · **«35,5» veniva letto 35.** Il campo era letto con `parseFloat`, che alla
    virgola si ferma: «35,5» dava la stessa maglia di «35» (B 3,45 × S 4,03),
    «35.5» un'altra (3,48 × 4,06). Adesso lo legge `gLeggi`, come gli altri;
  · **l'ingresso illeggibile restava muto**: «abc» nell'obiettivo e «boh»
    nelle misure non ricevevano una parola. Adesso dicono come scriverlo;
  · **il campione «Kuz-Ram» della legenda non si disegnava** — in OGNI
    grafico della granulometria. Era una linea orizzontale col tratto a
    gradiente: un gradiente si misura sul riquadro dell'elemento, e una linea
    orizzontale ha il riquadro alto zero. Misurato contando i pixel colorati
    su uno scatto del suo rettangolo: **0 su 644**, contro i 205 del campione
    «Misurato». Adesso è un rettangolo alto 2: 60 pixel;
  · il vento nasceva «0.8», col punto.
  **Prove**: `genesi-pannello-3d` 44 → 48 asserzioni (il conto dei pixel sta
  nel banco; controprova 8 iniezioni su 8, 7 righe mirate su 7); `run-kpi`
  3294 → 3295 con la guardia sul sorgente (controprova 5 su 5).
  ⚠️ La famiglia del campione invisibile vale per ogni SVG: una `<line>`
  orizzontale o verticale non può avere `stroke="url(#gradiente)"`.
- [x] **Genesi — seconda passata sulla Home: ogni volata salvata ha un nome che si legge** *(28/11)*
  Sei volate salvate di forme diverse (nome lungo, nome senza spazi, nome
  vuoto, data assente, data che non esiste), scatti guardati a 430 e 320 px e
  poi misurati. Due difetti:
  · **i nomi lunghi erano tagliati su UNA riga coi puntini** («Gradone 3 lato
    strada provinciale — second…»), senza un modo di leggerne la fine: due
    volate dello stesso gradone diventavano la stessa riga, accanto al
    bottone che elimina. Adesso il nome va su due righe, una parola senza
    spazi si spezza, e il nome intero sta anche nel `title`;
  · **una volata col nome vuoto usciva SENZA NOME**: solo «senza data · » e
    tre bottoni, col separatore appeso al niente. Adesso «Volata senza nome»,
    dichiarato (in corsivo), e sotto solo i pezzi che ci sono.
  **Cura**: `rigaVolataSalvata(v, dataScritta)` nel modulo compone la riga;
  nella pagina il foglio della Home e la riga che la costruiva.
  A posto e rimisurati: una data che non esiste (30 febbraio, mese 13) dice
  «senza data»; i tre comandi restano da 44×44; nessuna parola del codice.
  **Prove**: `run-kpi` 3295 → 3296; banco NUOVO `genesi-home-volate` (12
  asserzioni; controprova 4 iniezioni su 4, 3 righe mirate su 3);
  l'iniezione di `genesi-autore-volata` che citava la riga vecchia
  riancorata (presa da `iniezioni-fresche`), 6 su 6 e controprova a posto.
  ⚠️ Dichiarato, non toccato: l'elenco è alto 172 px (meno di due righe
  visibili su un telefono); e un nome più lungo di due righe resta tagliato.
- [x] **Genesi — seconda passata sulla tabella dei fori: la cella non taglia il numero** *(28/11)*
  La tabella dei fori provata a 430 e 320 px con una virgola, una parola, un
  fuori-limite e una cella svuotata; lo scatto guardato. Quasi tutto era a
  posto e rimisurato: la virgola letta («61,5»), la parola spiegata («abc non
  è un numero. Va bene sia la virgola sia il punto»), il fuori-limite
  spiegato, la cella vuota che torna al progetto, i comandi da 44×44.
  **Un difetto**: la cella è larga 49 px a ogni larghezza da telefono e ne
  restavano 35 utili; una profondità con due decimali («10,25», 38 px) usciva
  con l'ultima cifra tagliata dal bordo. Cura: sotto i 480 px il margine
  interno della cella scende da 6 a 3 px (il corpo resta 16 px: sotto, il
  telefono ingrandisce la pagina a ogni tocco).
  **Prove**: banco NUOVO `genesi-tabella-celle` (12 asserzioni, a quattro
  larghezze; la domanda è `scrollWidth` contro `clientWidth` del campo;
  controprova 1 iniezione su 1); `run-kpi` 3296 → 3297 (guardia sul sorgente).
  ⚠️ Dichiarato e contato dal banco, non curato: un numero di SEI caratteri
  («100,25») esce ancora di 6 px. Allargare le colonne farebbe scorrere di
  lato la tabella a 430 px, dove oggi sta tutta.
  ⚠️ E una cosa che NON era un difetto: il messaggio «carica già a 61,5 kg»
  subito dopo averla scritta veniva dalla mia sonda, che mandava l'evento di
  modifica due volte.
- [ ] **Genesi → Campo — il piano di carico CSV non protegge l'id del foro**
  ⏸️ *fuori dal mandato «solo Genesi»: la riga la compone `pianoCsvGenesi`
  in `shared/dw-ponti.js`, e Campo la ricompone e la rilegge con
  `parsePianoCsv`.* Misurato il 27/11 premendo il bottone vero con tre id
  difficili: l'ultima colonna esce come `String(r.idForo || "")`, nuda. Un
  id con un `;` dà una riga da **14 colonne invece di 13**; un id con un a
  capo spezza la riga in due (la seconda è una sola cella); un id che
  comincia con `=` esce come **formula** (`=SOMMA(A1:A9)`), senza
  l'apostrofo di guardia che gli altri file di Genesi mettono con `csvCell`.
  ⚠️ Quanto è probabile: gli id che Genesi dà ai fori sono `f1-3`; un id
  così arriva solo da un file importato (un `.volata.json` scritto altrove).
  La cura è una riga (`csvCell` sull'id) ma va fatta insieme al lettore di
  Campo, provando l'andata e ritorno nei due versi — e con un lettore che
  non sia il nostro, come qui. Da fare quando il mandato torna su `shared/`.
- [ ] **Genesi — il piede che esce dalla faccia** ⏸️ *in attesa della
  decisione 35*: con l'inclinazione per foro la pianta mostra il piede di
  ogni foro; in dimostrazione, un foro da 10 m a 20° con 3 m di spalla ha il
  piede 3,4 m più avanti, cioè OLTRE la linea del fronte. Può essere giusto
  (fronte inclinato quanto il foro) o un foro che sbuca: oggi nessuno lo
  dice. Letto il codice il 26/11: Genesi NON conosce la pendenza del fronte
  (il «piede» modellato nel 3D è un'altra cosa: quanto varia la profondità
  lungo il fronte), quindi la spalla al piede non si può calcolare senza
  un'ipotesi o un campo nuovo — scelta del fondatore. Il mondo, di seconda
  mano, è in `docs/RICERCA_CONTINUA_GENESI.md` (26/11, «spalla al piede»).
- [x] **26/11 · Genesi — il report di volata elenca i fori con valori
  loro.** Il foglio che si porta in cava stampava diametro, profondità,
  borraggio, inclinazione e «Carica per foro» DEL PROGETTO e da nessuna parte
  i fori diversi: un foro lasciato scarico o accorciato, su quel foglio, non
  esisteva (i totali sì, erano già quelli veri). Ora c'è la sezione «Fori
  con valori propri»: i soli fori diversi, le sole colonne in cui qualcuno
  si scosta, il valore suo in grassetto, il foro scarico scritto «0
  (scarico)»; e accanto a ogni riga del progetto la nota «del progetto — N
  fori ne hanno una loro». Che cosa stampare lo prepara il modulo
  (`foriPropriPerFoglio`, controprova 4 su 4); senza valori per foro il
  foglio è com'era. `run-kpi` 3253 → 3254; banco `genesi-foglio-in-cava.mjs`
  38 → 52 con 4 iniezioni nuove (11 in tutto), foglio misurato sulla carta
  (718 px) e guardato nello scatto a 390 px.
- [x] **26/11 · Genesi — riaprendo il file di scambio di una volata il
  progetto non è più la media dei fori.** MISURATO prima di toccare: con un
  foro lasciato scarico e uno accorciato, riaprendo il `.volata.json` dal
  bottone vero la scena ripartiva da **53,17 kg** e **9,875 m** per foro —
  numeri che non sono di nessun foro — col solo messaggio «Volata
  importata: 12 fori». È un difetto nato da F5b (stamattina): finché i fori
  uscivano tutti uguali la media ERA il progetto. Ora il file dichiara
  anche la carica del progetto (`default.carica_kg`, accanto a
  `profondita_m` che c'era e non veniva riletta), il lettore usa i valori
  dichiarati (`valoreProgettoDaFile`: dichiarato → quello; se no la media,
  esatta quando i fori sono tutti uguali; quanti senza dato, quanti
  diversi), e il messaggio dice ciò che prima taceva: «N fori hanno nel file
  una carica diversa da quella del progetto: la simulazione riparte dal
  progetto», oppure — per un file che non la dichiara — «uso la media (… kg),
  che non è la carica di nessun foro». Rimisurato dopo: 58 kg e 10 m.
  `run-kpi` 3254 → 3255 (controprova 5 su 5; due prove che leggevano il
  sorgente della pagina ora CHIAMANO la funzione); banco
  `genesi-foro-per-foro.mjs` 172 → 176, 3 iniezioni nuove (56).
  ⏱️ Dichiarato: i valori dei singoli fori NON rientrano nel progetto 2D —
  questo lettore ricostruisce la scena 3D da una riga sola, per scelta già
  scritta lì; la profondità di ogni foro rientra come altezza del fronte.
- [x] **26/11 · Genesi — il piano d'innesco XML porta l'inclinazione del
  progetto.** Non la portava affatto (da F6b, solo quando un foro ne aveva
  una sua): chi perforava da quel file non sapeva se i fori erano verticali,
  e riaprendolo restava l'inclinazione che il progetto aveva per caso. Ora
  `PlanData` ha `<HoleInclination unit="deg">` accanto al diametro, e il
  lettore la rilegge (0–30°). ⛔ Cambio di formato dichiarato: ogni piano
  che esce dalla pagina ha una riga in più. Un chiamante che NON dichiara
  l'inclinazione non la vede inventata a zero (la riga non esce), tranne
  quando un foro ne ha una sua: lì esce «non-calcolabile». Un piano di ieri,
  senza la riga, lascia l'inclinazione che c'è. `DesignInclination` — il
  nome usato per poche ore il 26/11 — si rilegge ancora e non si scrive
  più. Prove nel test F6b di `run-kpi` (controprova 4 su 4) e nel banco
  `genesi-foro-per-foro.mjs` (170 → 172: andata e ritorno dal bottone vero,
  e il piano di ieri).
- [ ] checkpoint per ogni unità

## Sospeso, non annullato
- ⏸️ **Nomi e temi delle app** (fondatore, 27/08): stato e strade scartate in
  `docs/NOMI_E_MARCHI.md`. I nomi restano quelli attuali.

## Vincoli
- Niente push su main: PR. Nessuna spesa. Marchio Deepwork e marchio Genesi
  intoccabili. Le decisioni commerciali sono del fondatore.

## Riferimenti
- Mappa: `docs/MAPPA_ECOSISTEMA.md` · Mercato: `docs/MERCATO_E_CONCORRENTI.md`
- Ultimo checkpoint: vedi `node apps/deepwork-id/tests/date-checkpoint.mjs`

---

# Settimane precedenti (archivio, in questo stesso file)

## Roadmap Settimana — lunedì 03/08 → venerdì 07/08/2026
### v6.0 "LO STANDARD DELLE FUNZIONI" — dalla sequenza dichiarata dal fondatore il 27/07

> La settimana precedente (27/07 → 01/08, l'estetica) resta nella storia di git:
> `git show 934b3c3:vault/ROADMAP_SETTIMANA.md`. Questo file rappresenta **solo
> la settimana in corso**. I checkpoint invece non si sovrascrivono mai.

---

## 🔴 Quello che aspetta te, Giuseppe

Domenica **02/08 abbiamo lavorato insieme, passo per passo**, e due sono
chiuse. Le aperte sono **24**; la pagina d'ingresso di
`docs/DECISIONI_WEEKEND.md` le ordina per quanto costano **a te**.

- ✅ **Chiusa la 3** — i dati di default del core sono **dimostrativi**, e non
  sulla parola: l'IBAN è quello d'esempio dei manuali, i telefoni sono in
  sequenza, i cognomi sono i segnaposto classici. Niente da bonificare, e cade
  anche l'urgenza della rotazione password (la **4** resta, ma solo come «da
  togliere prima del primo cliente vero»).
- 🟡 **La 2 è a un click**: le regole del Firebase esistente erano
  `allow read, write: if true` — **chiunque su internet poteva leggere,
  scrivere e cancellare** quel database. Le regole nuove sono scritte e
  versionate (`firestore.rules.core-vecchio`); manca solo che il fondatore
  prema «Pubblica» in console. ⚠️ Chiudere **non spegne il sito**: il core ha
  già `initDBOfflineFallback`, e il suo commento nomina alla lettera il caso
  «security rules bloccanti».
- ⏸ **La 1 (Firebase nuovo) è rimandata con la ragione**: serve a far entrare
  persone vere con un account vero, e finché non c'è un cliente pilota non ha
  nessuno a cui servire. Si fa in dieci minuti quando arriva, e si collauda
  con lui.
- 🟡 **Le quattro gemelle — 13, 14, 16, 17** — sono la stessa domanda e
  aspettano una riga sola. ⚠️ *Erano state annunciate come «dieci»: sono
  quattro, contate una per una. Lo stesso difetto che togliamo dal prodotto,
  fatto da noi in un documento.*
- Le altre **quindici** sono scelte di prodotto: se entro venerdì non arriva
  risposta si procede con la colonna «la mia risposta», **dichiarandolo nel
  commit**.

- [x] ✅ **D-bis. SETTE DELLE QUINDICI PRESE il 07/08 — e otto restano aperte,
      dichiarate.** Il piano preparato alle 14:45 si è rivelato giusto nella
      divisione e va tenuto per la parte che resta. Applicate scrivendole:
      **6** (la geometria del fronte resta chiusa finché la 7 non porta un volo
      vero), **8** (il criterio: quella che l'ispettore chiede per prima),
      **10c** (più utenti, e ne segue che la 10b va chiusa PRIMA del primo
      cliente), **11a/11b/11c** (diario e tavolo da disegno; le tre
      sovrapposizioni si tolgono da Deepwork in ordine dichiarato; due app e il
      ponte), **12b** (si dice in chiaro comunque, anche quando la 12a
      esisterà). ⛔ Ognuna porta scritto **decisa dal ciclo, non dal
      fondatore**, e si cambia con una riga.
      ⚠️ Le **otto che vogliono un cantiere** (5a, 5b, 10a, 10b, 12a, 15,
      18a, 18b) NON sono state spuntate: la risposta c'è, ma dichiararle prese
      senza averle costruite sarebbe esattamente la faccia tranquilla su un
      lavoro non fatto. E per la **5b** la prima unità resta la **misura** (che
      cosa succede a due persone che scrivono la stessa riga), non la funzione.

- [ ] **D-ter. Le otto verdi che vogliono un cantiere** — 5a, 5b, 10a, 10b, 12a,
      15, 18a, 18b, con la risposta già scritta in `docs/DECISIONI_WEEKEND.md`.
      - [x] **5b — la MISURA, che viene prima della funzione** *(08/08)*: fatta e
            scritta in `docs/DUE_PERSONE_STESSA_RIGA.md`, con lo strumento che la
            rifà (`tests/due-persone-stessa-riga.mjs`, sotto emulatore). Sei casi
            misurati con due contesti autenticati e le regole vere. Campi diversi
            **convivono**; lo stesso campo **vince l'ultimo**; ma il caso che le
            app usano davvero — la lista letta, cambiata in un punto e
            **riscritta intera** — fa **sparire in silenzio** la spunta
            dell'altro. Censiti **12 punti in 4 app**; la cura è una riga per
            punto (il percorso puntato), provata nella misura stessa.
            ⚠️ La **funzione** (coda offline) NON è fatta e non va fatta prima:
            mettere in coda scritture che si cancellano a vicenda moltiplica il
            problema invece di risolverlo.
      - [ ] **Il tema del SOLE su quattro superfici su dieci — proposta misurata
            (08/08)**. Nata da 24 righe «NON misurata» del giro del browser, che
            si leggono prima dei KO. Misurato con `<script src>` (non a
            occhio, e non contando i commenti — sbagliato una volta oggi):
            caricano `shared/dw-tema.js` **solo le sei app verticali**. Fuori
            restano il **core** (che ha un suo impianto a due temi, chiaro e
            scuro, dichiarato nel suo commento), e — **senza nessun tema** — la
            **vetrina**, **Genesi** e **Deepwork ID**.
            ⚠️ Perché conta e non è un dettaglio: il sole è il tema che rende
            leggibile un telefono **in cava**. Genesi si usa **al fronte**, e la
            schermata di **accesso** è la prima cosa che si apre, all'aperto.
            ⛔ **NON fatto di proposito**: l'estetica è una direttiva vincolante
            del fondatore (palette propria per app, scelta con ricerca cromatica
            vera e verificata per contrasto). Qui c'è la misura e il perché;
            la scelta è sua.
      - [x] ✅ **5b — i 12 punti**: **11 su 12** non riscrivono più l'elenco
            intero (percorso puntato, contrassegno di cancellazione,
            transazioni); il dodicesimo (`atmosfera`) è fuori **con la ragione**,
            e una prova pretende che resti così.
      - [x] ✅ **5b — la MISURA del lavoro senza rete** *(08/08)*, che il
            fondatore aveva messo prima della funzione. Fatta col ponteggio
            nuovo (`tests/browser/ponte-emulatore.mjs`) e
            `tests/browser/coda-offline.mjs`. Esito in
            `docs/DUE_PERSONE_STESSA_RIGA.md`: la coda **arriva da sola** al
            ritorno della rete (buono), ma **chi era staccato sovrascrive in
            silenzio** chi era in linea — la stessa perdita silenziosa che
            questa settimana sta togliendo, un piano più in su, e **le
            transazioni non la coprono**.
      - [ ] **5b — la DECISIONE che ne segue, ed è del fondatore**: accendere la
            coda offline vuol dire scegliere *chi vince* e *come si dice a chi ha
            perso*. Senza quella risposta, accenderla introdurrebbe una perdita
            silenziosa: quindi **non è stata accesa**.

- [x] ~~**D-bis. Il piano di applicazione delle quindici verdi**~~ — preparato il
      07/08 alle 14:45 perché a fine giornata l'applicazione sia meccanica e non
      improvvisata. ⚠️ **Sono quindici, non diciannove**: le quattro gemelle
      (13, 14, 16, 17) le ha decise il fondatore il 02/08 con «vai» e sono già
      attuate — il conto va detto giusto, e il documento lo dichiara già.
      Si dividono in due mucchi, e vanno trattati in modo diverso:
      · **Sette sono decisioni da SCRIVERE**, e si applicano in minuti perché
        non toccano codice: **6** (la geometria del fronte resta com'è finché
        non c'è un volo vero — dipende dalla 7, che è gialla), **8** (si sceglie
        la funzione che l'ispettore chiede per prima, non quella più citata dai
        concorrenti), **10c** (più utenti al primo cliente), **11a/11b/11c**
        (Deepwork è il diario, Genesi il tavolo da disegno; le tre
        sovrapposizioni si tolgono da Deepwork; alla presentazione due app e il
        ponte), **12b** (lo si dice in chiaro prima del pilota **comunque**,
        anche con l'export).
      · **Otto vogliono un cantiere**, con la sua misura: **5a** (il messaggio
        di un salvataggio non riuscito: «non è stato salvato», mai un codice),
        **5b** (il lavoro senza rete — e la mia risposta dice «prima misuro cosa
        succede a due persone che scrivono la stessa riga», quindi la **prima
        unità è la misura**, non la funzione), **10a** (l'abbonamento come
        barriera vera), **10b** (chi può cancellare), **12a** (export
        ri-caricabile), **15** (dove vive «Il Quadro»), **18a/18b** (il volume
        del recupero e l'anno in cui conta).
      ⛔ **E ognuna, quando si applica, va scritta nel commit come decisa dal
      ciclo e non dal fondatore** — è la condizione con cui è stata concessa, e
      serve a poterla cambiare in qualunque momento.
      ⚠️ Le quattro fuori dal mucchio restano ferme: due non si prendono da
      soli mai (sicurezza), due vogliono che il fondatore apra qualcosa di suo.
- [ ] **D. Le 24 decisioni ancora aperte** *(⏱️ **verificato il 09/08, e il 24 è
      giusto — ma la derivazione non era scritta da nessuna parte, quindi la
      scrivo qui perché nessuno debba rifarla**: `docs/DECISIONI_WEEKEND.md` ha
      **18** titoli `## N`, di cui **cinque** (5, 10, 11, 12, 18) si aprono in
      **dodici** sotto-decisioni con la lettera. Gli atomi contabili sono quindi
      13 + 12 = **25**, meno la **3** che è chiusa → **24**. Un numero senza la
      sua derivazione si ricontrolla da capo ogni volta, e ogni volta può dare un
      risultato diverso — è la lezione del 42/41/47 di stamattina.)* —
      `docs/DECISIONI_WEEKEND.md`,
      pagina d'ingresso in cima al file.

---

- [x] ✅ **B11. IL RIPIEGO SILENZIOSO — censito a tre gradini in quattro app, e
      il conto onesto è 343 → 144 → 1 vivo.** ⏱️ *14/08.* Nasce dal caso
      capostipite chiuso stanotte in Genesi (`B = D2.B || SPALLA`: la distanza a
      cui si mandano via le persone usciva da una spalla che nessuno aveva
      scritto) e dal `Math.max(0, a − b)` di Conti, che reggeva su un invariante
      non scritto da nessuna parte. La domanda: **un ingresso che l'utente non
      ha scritto, sostituito da una costante di mestiere, e il numero che ne
      esce si presenta come misurato.**
      **I tre gradini, dichiarati perché il primo NON è il conto dei difetti:**
      · **343 candidati** per forma (campo 55 · conti 122 · flotta 96 · terra
        70). ⚠️ Un `grep` nudo ne dà **407**: i 64 di scarto sono **commenti** —
        questo repository cita per esteso i difetti di questa famiglia, quindi
        un censimento che non toglie i commenti **si conta addosso la propria
        documentazione**;
      · **144 pertinenti** (l'ingresso lo scrive l'utente e la costante è di
        mestiere). I 199 scartati con la ragione: 186 ripieghi a zero su
        contatori, 11 finestre di visualizzazione, 2 fra ordinamenti e conteggi;
      · **1 difetto vivo, 1 latente, 2 non raggiungibili.**
      **Il vivo — Flotta, `consumoRicambi`.** Un intervento *vecchio* nomina il
      ricambio senza dire quante unità, e il conto ne mette **1**. Da lì passano
      soglia proposta, pezzi da ordinare e spesa. Rimisurato da me sulla copia
      di quello che si committa, con sei interventi identici salvo la quantità:
      **6 pezzi col ripiego contro 18 col dato vero**, `attendibile` **false**
      contro **true**. Direzione: **rassicura** — «non devi ordinare niente»
      dove il magazzino va sotto. ⚠️ Ma il verso **non è garantito**: con un
      pezzo che si consuma a frazioni l'errore va dall'altra parte. L'unica cosa
      certa è che quel numero poggia su quantità mai scritte, ed è quello che
      adesso l'app dichiara.
      ⛔ **E il conto ESISTEVA GIÀ e non lo leggeva nessuno**: `grep -c
      'daInterventiVecchi' apps/flotta/index.html` sul committato → **0**,
      contro `senzaData` → 10 nello stesso file. Una dichiarazione che nessuno
      legge non protegge niente — è la regola 20 di `run-stile`, e la cura è la
      forma già in casa: la bandiera `attendibile` (vocabolario chiuso) letta in
      **due** punti della pagina.
      **Lasciato fermo, con la misura:** `canonePeriodo` di Conti risponde
      `dovuto: 0` con l'aliquota mai impostata — uno zero tranquillo su soldi
      dovuti all'ente — ma l'unico lettore rifà la guardia per conto suo e
      mostra «—». Spostarla nel modulo è un cambio di contratto: **il rischio
      resta la copia debole**, il giorno che un export chiami quella funzione.
      E `rigaPesata`: forma pertinente, ingresso **non assentabile** (il form
      pretende `prezzo > 0`, il lettore CSV filtra i nulli).
      **Sano, verificato**: i 17 `volumeM3 || 0` di Terra sono protetti a monte
      da `rilievoUsabile`; `fineTurno` di Campo si rifiuta di dare per scontate
      «otto ore»; il `Math.max(0, parco − mezziLista.length)` di Flotta regge
      per costruzione. I punti d'uscita (CSV/PDF) scrivono celle vuote, non zeri.
      **Controprova**: 3 iniezioni indipendenti — bandiera sempre vera (cadono 2
      prove su 3), costante da 1 a 3 (cade la terza, e le altre due no), e la
      lettura tolta dalla pagina (**la regola 20 di `run-stile` diventa rossa**:
      la bandiera è sorvegliata, non può tornare scollegata in silenzio).
      **Misure**: `run-kpi` 2249 → **2252**, 0 falliti.

- [x] ✅ **CONTI · LO ZERO SUI SOLDI DOVUTI ALL'ENTE — e il fratello VIVO che
      nessuno aveva censito.** ⏱️ *14/08, nata dal censimento B11 che l'aveva
      lasciata ferma con la misura.*
      `canonePeriodo` faceva `+cfg.canoneAliquota || 0`: con la tariffa **mai
      impostata** rispondeva `dovuto: 0` e `motivo: ""` — uno zero tranquillo su
      soldi dovuti a un ente. Non era vivo perché l'unico lettore rifaceva la
      guardia per conto suo: cioè la guardia stava nella **pagina**, non nella
      funzione, che è la definizione di copia debole. Misurato sulla
      dimostrazione: aliquota vera **98,62 €**, aliquota assente/`null`/`""`/
      `"abc"`/`0` → **0** con `perProdotto[].calcolabile: true`.
      ⛔ **E misurando è saltato fuori il fratello, che era VIVO** (aliquota
      presente): senza nessuna consegna dotata di densità il totale usciva
      **`€ 0,00`** mentre **tutte** le righe sotto dicevano «—». Adesso dicono
      la stessa cosa.
      · La cura è nel modulo, col vocabolario chiuso: `noto` (la tariffa c'è) e
        `calcolabile` (la base si misura), `dovuto: null` e un `motivo` che dice
        **quale dei due** manca. I **quattro** punti che componevano il dovuto
        sono diventati **uno**: due dei quattro moltiplicavano per l'aliquota
        senza chiedersi se ci fosse.
      · La pagina **legge le bandiere** invece di rifare la guardia; `senzaAli`
        resta solo per scegliere la frase, non il numero. Tutti e cinque i punti
        che leggevano `c.aliquota`/`c.base`/`c.dovuto` sono guardati.
      ✅ **Nessuna regressione, misurata riga per riga**: dove l'utente vedeva
      «—» vede «—», e l'unico caso che cambia è quello in cui prima leggeva
      `€ 0,00` su un conto non calcolabile.
      ⚠️ **Il canone non ha nessun punto d'uscita** (né CSV né stampa): è la
      ragione per cui era latente, e la ragione per cui andava corretto lo
      stesso. Chiamati comunque tutti e sei i compositori CSV e le tre stampe:
      nessuna copia debole, i «non si può dire» escono **vuoti**.
      ⛔ **Una prova esistente BENEDICEVA lo zero**: si chiamava «`canonePeriodo`
      senza aliquota non inventa un dovuto» e pretendeva `dovuto === 0` — cioè
      passava per un motivo diverso da quello nel suo nome. Riscritta più
      **giusta**, non più permissiva.
      **Controprova**: 3 iniezioni → 5 e 1 prove cadute; la terza («tolgo la
      lettura dalla pagina») **non distingue**, ed è la causa 2 di `CLAUDE.md`
      (difesa in profondità): `noto` lo consuma anche il modulo, che è il
      disegno giusto — e adesso la correttezza non dipende più dalla pagina.
      **Misure**: `run-kpi` 2252 → **2259** (delta isolato per sottrazione),
      0 falliti.

- [x] ✅ **SENTINELLA · LA CONFERMA DI UNA VOLATA INVENTAVA TRE NUMERI, E
      «CONFORME» SU UN SUPERAMENTO.** ⏱️ *14/08, seconda metà del censimento
      B11 — le due app che parlano con gli enti.*
      **Censimento a tre gradini, coi comandi**: `grep` nudo **884** → nel
      codice vivo **872** (12 erano commenti) → tolta la coda dei segnaposto di
      stampa (`|| ''`, `|| '—'`: 498) **374** → di cui **ripiego di mestiere
      72** → **pertinenti 56** (Scudo 28, Sentinella 28) → **difetti veri 2,
      tutti e due in Sentinella. Scudo: zero.**
      ⚠️ Il conto grosso è vero e inutile: quattro quinti sono `|| ''` di
      stampa, che non entrano in nessun calcolo. Il confine è **dichiarato**,
      non indovinato. E un classificatore automatico è stato **provato e
      scartato**: lasciava 306 righe da leggere a mano, cioè non separava
      niente.
      **1. La conferma della volata — VIVO.** Tre penne scrivono i quattro campi
      numerici del registro; due rispondevano già `null` su un dato non
      dichiarato, la terza scriveva **0**, in due metà indipendenti: nel modulo
      `+null` fa **0** e `Number.isFinite(0)` risponde `true`; nella pagina i
      quattro campi erano **prestampati** con `num(+v.X || 0)`, cioè uno zero
      già scritto nella casella che l'utente firma.
      ✅ **Rimisurato da me, prima e dopo, sullo stesso caso** (volata prevista,
      confermata senza toccare niente): `kgTotali/kgMaxRitardo/distanzaRicettore`
      **`0 / 0 / 0` → `null / null / null`**. Nel CSV del registro la riga
      passava da `;24;0;0;0;regolare;` a `;24;;;;regolare;`.
      ⛔ **Direzione: RASSICURA, su un file che va all'ente** — «il ricettore è
      a **zero metri**» dove nessuno ha misurato. E il denominatore che doveva
      dirlo **esisteva già** ed è letto in due punti: il ripiego lo teneva a
      zero.
      ⚠️ `refertoDaVolata` **non è toccato** (guardia `> 0`): le distanze di
      sicurezza e il ponte con Genesi erano e restano al sicuro.
      **2. `statoMisura` diceva «Conforme» su un superamento — latente.**
      `(+mm.valore || 0) / Math.max(0.001, +mm.soglia)`: una **seconda lettura**
      dello stesso numero, con una guardia più debole di quella tre righe sopra.
      ✅ Rimisurato da me con soglia 5 e ultima lettura **9**, `valore`
      illeggibile: **prima** `{cls:"ok", label:"Conforme", ratio:0,
      calcolabile:true}` — **dopo** `{cls:"danger", label:"Superamento",
      ratio:1.8}`. La stessa parola finisce in `csvAmbiente`, il file per
      l'ARPA.
      ⚠️ **Raggiungibilità dichiarata, non gonfiata**: tutti gli scrittori di
      `monitoraggi` tengono `valore` in sincrono con l'ultima lettura, quindi ci
      si arriva con un dato scritto a mano o con una riga più vecchia del filtro.
      ⛔ **E UN'ECCEZIONE ERA IL POSTO DOVE IL DIFETTO VIVEVA**: `sonda-vuoto`
      aveva **trovato** questo punto e l'aveva perso — lo scusava come «è il
      valore PRECOMPILATO di un campo di modulo», citando il commento che
      giustificava il ripiego. Quella ragione non è il motivo per cui il caso è
      innocuo: **è il meccanismo del difetto**. Due righe che si davano ragione
      a vicenda.
      **Punti d'uscita**: chiamati, non letti — otto compositori, tutti
      dichiarano il «non si può dire» (cella vuota più la colonna `nota`,
      «senza data», indici `null` col `motivo`, esito «senza-soglia»). Nessuna
      copia debole: il lavoro del 03/08 regge.
      **Controprova**: 3 iniezioni indipendenti → **7 · 1 · 2** prove cadute.
      Ogni metà è sorvegliata **da sola**: nessuna delle due poteva bastare.
      **Misure**: `run-kpi` 2259 → **2270**, 0 falliti.
      ⛔ **E QUESTA RIGA, CHE AVEVO SCRITTO IO, ERA UNA DECISIONE GIÀ PRESA CHE
      RINASCEVA.** Diceva: «`accorciaVoceTendina` vivrebbe in `shared/dw-ponti.js`
      (il suo commento dice che serve anche a Scudo), è la regola del `shared/` e
      va fatta». **Falsa**, e il cantiere mandato a farla si è fermato **prima di
      spostare qualunque cosa**, con le prove:
      · chi la chiama, sul codice **senza commenti**, in 51 file di prodotto:
        **3 occorrenze, tutte in Sentinella**. Prima Sentinella, dopo Sentinella;
      · l'unica occorrenza in Scudo è **un commento, e dice l'opposto**: «`#vf-esito`
        è un'etichetta NOSTRA, non il titolo di un documento scritto dall'utente…
        qui il testo lo scriviamo noi, e allora lo si scrive corto»;
      · e la decisione era **già stata presa con la misura il 09/08**, dodici
        minuti dopo che quel commento era nato: *«oggi il secondo consumatore NON
        esiste, e la regola scatta su "serve a due app", non su "potrebbe
        servire"»* (`048af9f5`).
      ⚠️ **La forma da riconoscere**: il commento diceva «**VIVREBBE** in
      `shared/`» — una **previsione**, scritta onestamente da chi non poteva
      toccare `shared/`. Cinque giorni dopo un cantiere l'ha letta come un
      **fatto**, e io l'ho riportata in roadmap senza rileggere i checkpoint. Una
      previsione scritta in un commento **sopravvive alla decisione che la
      respinge**, perché la decisione sta in un checkpoint e il commento sta
      accanto al codice.
      ⏱️ **Quello che invece è vero e resta aperto, misurato dallo stesso
      cantiere**: il taglio di un testo è scritto **tre volte**, e non fra
      Sentinella e Scudo — fra Sentinella e **`shared/dw-grafici.js`**. `tagliaA`
      (in `shared/`) e `accorcia` (in Scudo) **spezzano le coppie surrogate**
      (UTF-16), `componi` dentro `accorciaVoceTendina` no (`[...t]`); e i tre
      tolgono separatori diversi. Misurato: **6 casi su 8 divergono** fra
      `tagliaA` e `componi`, e su 6 casi mirati `accorcia` lascia un separatore
      appeso in **4** e mezzo carattere in **1**.
      ⚠️ **Ma sui dati veri non morde**: passando i **56 testi della
      dimostrazione** dai punti d'uso reali, **27 vengono tagliati, 0 con
      separatore appeso, 0 con mezzo carattere**. È **latente**, e va scritto
      così — la prima fixture del cantiere usava `D.eventi` e
      `D.modelliIspezione`, che **non esistono**: la solita tabella indovinata.

- [x] ✅ 15/09 **B12. IL RIPIEGO SILENZIOSO NEL CORE — censito, e sono CANDIDATI, non
      difetti.** ⏱️ *14/08, censimento statico fatto da me; il core è l'unica
      superficie che i tre cantieri di questa notte non hanno guardato, ed è
      quella che il fondatore mostra per prima.*
      **I tre gradini, coi numeri** (commenti tolti con `senzaCommenti` di
      `tests/tokenizza.mjs`, sui blocchi `<script>` del core — il programma sta
      lì dentro):
      · **407 candidati** per forma nel codice vivo (**418** col grezzo: **11
        erano commenti**);
      · di quei 407: **271** sono segnaposto di stampa (`|| '—'`, `|| ''`) che
        non entrano in nessun calcolo, **95** sono ripieghi a **zero** su
        contatori, e **41** sono ripieghi di **mestiere** — una costante che non
        è né zero né una stringa;
      · dei 41, **una buona metà non è di questa famiglia**: `clientWidth||360`,
        `devicePixelRatio||1`, `M.userData.op||0.5`, `power||1`, `quality||0.8`,
        `d.channels||1` sono misure del **disegno**, non dati che scrive
        l'utente.
      ✅ **IL CAPOFILA È CHIUSO dal commit `5bcaf0b3` del 14/08 — rimisurato il
      14/08 alle 15:14Z prima di scriverlo, e la ragione è più stretta di quella
      che stavo per scrivere a memoria.** Diceva: «`getBorraggio` e
      `getSpaziatura` finiscono su `|| 3.5` e `|| 4`, e non servono solo al
      disegno: `generaMagliaFori` calcola i fori per fila con `Math.floor(L/S)`,
      cioè un **conteggio che l'utente legge** poggia su una spaziatura
      inventata». La prima metà è ancora vera **per il disegno, dichiarato**; la
      seconda no, e a dirlo è il conto dei **chiamanti**, non la lettura della
      funzione:

          grep -n "generaMagliaFori" index.html
          5378:  v.fori=tipo==='galleria'?generaGalleria(v):generaMagliaFori(v);
          5438:function generaMagliaFori(v){
          7368:      v.fori=v.tipo==='galleria'?generaGalleria(v):generaMagliaFori(v);

      · **7368** è «Rigenera maglia», e da `5bcaf0b3` è **dietro
        `magliaGenerabile(v)`**: se le misure non ci sono il bottone non genera
        niente e lo **dice** («Schema non generabile: manca …»);
      · **5378** è la creazione di una volata **nuova**, e lì la maglia viene
        **scritta** un attimo prima (`borraggio: B||3.5`, `spaziatura: S||4`
        dentro l'oggetto): è il default legittimo che questa riga stessa
        dichiarava, non un numero inventato a valle.
      Cioè non c'è nessuna terza strada per cui un conteggio di fori nasca da
      una spaziatura mai scritta. ⚠️ **Stavo per scrivere «già chiuso» sulla
      fiducia nel mio commit di stamattina, ed era la conclusione giusta con la
      prova sbagliata** — che è il difetto che questo file chiama «una prova che
      invecchia non rende la riga sbagliata: la rende non credibile».
      ⛔ **QUELLO CHE RESTA APERTO, e va misurato prima di chiamarlo difetto**,
      è il **fronte**, non la maglia: `v.fronte.lunghezza_m || 20` alla riga
      4814 contro `|| 5` alle righe 4897, 5480, 5482 e 5564 — **lo stesso campo
      con due costanti diverse**, venti metri in un punto e cinque nell'altro —
      più `altezza_m || 4`, `calotta_m || 1`, `pref.fori || 5`,
      `pref.diametro || 89`.
      ⚠️ **Perché è un candidato e non un difetto**: `borraggio: B||3.5` alla
      creazione di una volata **nuova** è un default legittimo — l'utente poi lo
      cambia. La domanda vera è l'altra: *che cosa succede a una volata che quel
      campo non ce l'ha* (importata, o vecchia)? A rispondere non è la lettura
      del codice: è aprire la pagina con quel campo assente e guardare il numero
      dei fori. **Il core non si importa da `node`** (tutto il suo programma sta
      in un `<script type="module">` che carica Firebase da `gstatic`), quindi
      la misura vuole il **browser** con `tests/browser/finto-firebase.mjs`
      montato prima di `goto` — e va fatta **quando nessun giro sta girando**.
      ⛔ **E il vincolo del fondatore vale doppio qui**: nulla di quei valori
      deve **comparire** come se fosse un dato misurato, e le soglie di
      sicurezza non si toccano.
      **Altre due famiglie contate nello stesso passaggio**, da guardare con la
      stessa domanda: **3** punti `Number.isFinite(+x)` — dove `+null` fa **0** e
      `Number.isFinite(0)` risponde **true**, il tranello per cui esiste
      `numeroDichiarato` in `shared/` — e **10** punti `Math.max(0, …)`, dove
      quello zero di comodo nasconde un invariante che nessuno ha scritto.
      ⛔ **E IL CENSIMENTO ADESSO È UNO STRUMENTO, non un `grep` a memoria**:
      `apps/deepwork-id/tests/ripieghi-silenziosi.mjs` (misura dichiarata, non
      va in `npm test`), con `--solo=<superficie>`. Era stato **riscritto da
      zero quattro volte in due notti**, una per cantiere, ognuna con un
      righello un po' diverso — che è alla lettera la regola «gli strumenti di
      misura vivono nei test, non nello scratchpad».
      **Il quadro completo, misurato in un colpo su 15 superfici:**

      | superficie | candidati | commenti | stampa | zero | **MESTIERE** | `+finite` | `max(0,` |
      |---|---|---|---|---|---|---|---|
      | core | 407 | 11 | 271 | 95 | **41** | 3 | 10 |
      | genesi · pagina | 248 | 23 | 52 | 77 | **119** | 0 | 38 |
      | campo · pagina | 122 | 0 | 100 | 1 | **21** | 2 | 2 |
      | sentinella · pagina | 120 | 3 | 101 | 5 | **14** | 6 | 4 |
      | campo · modulo | 153 | 2 | 111 | 31 | **11** | 7 | 23 |
      | flotta · modulo | 132 | 7 | 88 | 34 | **10** | 2 | 25 |
      | terra · pagina | 78 | 2 | 54 | 14 | **10** | 1 | 4 |
      | conti · modulo | 226 | 11 | 165 | 52 | **9** | 7 | 21 |
      | flotta · pagina | 167 | 2 | 115 | 44 | **8** | 3 | 5 |
      | sentinella · modulo | 193 | 5 | 179 | 6 | **8** | 3 | 7 |
      | conti · pagina | 223 | 8 | 164 | 52 | **7** | 1 | 6 |
      | terra · modulo | 106 | 5 | 52 | 48 | **6** | 8 | 11 |
      | genesi · modulo | 24 | 14 | 5 | 14 | **5** | 1 | 1 |
      | scudo · modulo | 154 | 3 | 131 | 21 | **2** | 1 | 7 |
      | scudo · pagina | 157 | 1 | 155 | 1 | **1** | 0 | 1 |
      | **totale** | **2.510** | **97** | **1.743** | **495** | **272** | **45** | **165** |
      ✅ **IL FRONTE È CHIUSO (03/09), e il difetto vero non era dove la riga lo
      cercava.** Letti tutti e otto i punti: `lunghezza_m||20` (4814) è la
      scena 3D, `||1` (7720) è la scala della planimetria PDF, `pref.fori||5`
      è il numero di righe vuote del rapportino — DISEGNO e moduli, nessun
      numero che l'utente legge. I `||5`/`||4` della galleria non partono mai
      su un campo vuoto: `magliaGenerabile` pretende larghezza e altezza
      scritte prima di generare, e la creazione le scrive. Quello che restava
      era `calotta_m||1` in QUATTRO punti: **uno zero scritto** («cielo
      piatto», campo «Freccia calotta» dell'editor) veniva letto come «mai
      scritta» — misurato estraendo `galleriaArcY` dal sorgente: con la
      calotta a 0 il contorno a lato stava a **3,29 m su un cielo a 4,00**,
      identico al caso assente, e i fori di contorno venivano GENERATI su
      quell'arco. È la famiglia «un controllo che guarda com'è scritto un
      dato invece di che cosa vale», nella veste `0||1`. Adesso
      `calottaDetta(v)` (null = non scritta) e `calottaDisegno(v)` (ripiego
      1 solo per il disegno, dichiarato); chi genera si ferma se non è
      scritta. Prova **sul sorgente** in `run-kpi` (le tre funzioni si
      estraggono e si eseguono: 0 → 4,00; assente → 3,29; «1,2» → 3,15), più
      il conto che nessun `calotta_m||1` resti. Le due famiglie in coda
      (`+finite` ×3, `max(0,` ×10) restano candidati da leggere.
      ✅ **LETTI TUTTI E TREDICI (03/09, cantiere di analisi + correzione):** 7
      sono DISEGNO (meteo con `null` già escluso, contatore prelievo, opacità
      3D, nome file, clamp dell'arco, clamp del contenitore), 4 erano
      CANDIDATI e 2 DIFETTI — e la radice comune stava a monte, in
      `aggiornaVolata`: `parseNum0('')` scriveva **0** su un campo SVUOTATO,
      quindi la barra diceva «0 file» (o la parola «null» su una volata
      importata), la calotta svuotata diventava «cielo piatto», e con la
      lunghezza svuotata `Math.min(Lm, x)` inchiodava a **x = 0** ogni punto
      del profilo e ogni foro trascinato. Corretto: svuotato = `null`,
      `fileDetti(v)` per barra e generatore, i due clamp guardano `Lm>0`.
      Il secondo difetto era il più visibile: «Carica max/ritardo: **0,0 kg**»
      su una volata appena generata, perché un foro senza chili pesava zero;
      il NUMERO di `calcolaCaricaMaxRitardo` non si tocca (soglia di
      sicurezza, del fondatore), la PAROLA sì: `caricaMaxDetta` dice «—» senza
      chili scritti e «≥ 16,0 kg» quando i chili sono su una parte dei fori.
      Prove sul sorgente in `run-kpi` («i residui di B12»); la prova ⏱️ che
      inchiodava il vecchio «0,0 kg» è diventata ✅. Restano due candidati
      geometrici (`Math.max(0,Hm-cal)` con freccia > altezza) da misurare, e
      la nota che «B12» come censimento è chiuso.
      ✅ **IL CANDIDATO GEOMETRICO È MISURATO E CHIUSO (15/09).** `Math.max(0,
      Hm-cal)` nei due disegni (3D, canvas) era già al sicuro — il clamp tiene
      `wallH` non negativo comunque. Il difetto vero stava un piano sotto, in
      `galleriaArcY`, che quella difesa NON aveva: `(H-cal)+cal*Math.max(0,
      1-t*t)` scende sotto zero vicino alle pareti quando la freccia supera
      l'altezza — misurato, non dedotto: altezza 4, calotta 10 → **-3,06** a
      x=0,4. `generaGalleria` piazza lì i fori di contorno
      (`add(x, galleriaArcY(v,x)-0.15, 'cont')`), e `add()` scarta ogni punto
      con y<0,25: quei fori sparivano in silenzio dallo schema generato,
      senza nessun avviso — la stessa famiglia del `calotta_m||1` già chiuso
      in questo stesso cantiere, sul lato opposto (lì un valore scritto letto
      come assente, qui un valore assurdo letto come valido).
      La difesa non tocca `galleriaArcY` (un secondo clamp lì avrebbe rotto
      l'invariante «al centro vale sempre l'altezza intera», misurato prima
      di scriverlo): `magliaGenerabile` blocca la generazione con un
      messaggio quando la calotta scritta supera l'altezza scritta, PRIMA
      che `galleriaArcY` venga mai chiamata con quello stato. Prova sul
      sorgente in `run-kpi` (estrazione a graffe bilanciate, non a riga
      sola: `magliaGenerabile`/`magliaDetta` sono multi-riga, a differenza
      delle tre funzioni della calotta già estratte con quel metodo più
      semplice), con la controprova che il difetto tolto fa cadere il test.
      **B12 è chiuso per intero, censimento e i due residui.**

      ⛔ **La riga che salta agli occhi è Genesi · pagina: 119 ripieghi di
      mestiere, tre volte il core e cinque volte chiunque altro** — ed è
      esattamente l'app dove il capostipite viveva. Non vuol dire 119 difetti:
      vuol dire che è **lì** che questa domanda va fatta per prima.
      ⚠️ E i **97 commenti** contati a parte sono la misura del pericolo
      opposto: senza toglierli, il censimento si conta addosso la propria
      documentazione.
      ⛔ **E `Math.max(0, …)` VA SPACCATO IN DUE, se no quel 165 non dice
      niente.** Quasi tutti sono **clamp** — tengono un valore dentro il suo
      dominio, e vanno benissimo. Quella pericolosa è la **sottrazione fra due
      insiemi**, dove lo zero di comodo nasconde un invariante che nessuno ha
      scritto: il 13/08 in Conti, rotto l'invariante, non diventava negativa —
      **faceva sparire delle consegne**. Misurate: **38 su 165**, e non sono
      sparse — `conti · modulo` **9**, `flotta · modulo` **8**, `terra · modulo`
      **5**, `core` **3**, `conti · pagina` **3**, `genesi · pagina` **3**.
      ⚠️ **E il righello ha sbagliato DUE VOLTE prima di reggere, con lo stesso
      segno**: la prima stesura chiedeva che il carattere prima del meno non
      fosse uno spazio (per escludere il meno unario) e quindi perdeva
      `Math.max(0, tot - persi)`, **la forma più comune di tutte**; la seconda
      prendeva il corpo con una regex non-greedy, che si ferma al primo `)` e
      quindi non vedeva `Math.max(0, f(x) - g(y))`. Il numero è passato da **6**
      a **38**, cioè la prima misura era una sottostima di sei volte — e a
      dirlo è stata la **controprova scritta dentro lo strumento**, che gira a
      ogni lancio e lo **ferma** se non distingue le due forme. La rilettura
      non l'aveva vista né la prima né la seconda volta.
      *(La tabella qui sopra è misurata sul commit `f1ae57ee`; i numeri di
      Genesi si muovono perché un cantiere ci sta lavorando. Il numero vero lo
      dà lo strumento, non questa tabella.)*
      ⛔ **E IL 14/08 LO STRUMENTO HA DICHIARATO UN PROPRIO PUNTO CIECO, MISURATO:
      la sinistra del `||` poteva essere un'ESPRESSIONE FRA PARENTESI**, e la
      prima stesura voleva un identificatore — quindi `(f() && f().x) || 100` e
      `parseNum(x) || 30` gli sfuggivano. L'ha visto un cantiere su Genesi (30
      in più nella sua sola pagina); misurato su **tutte** le superfici il salto
      è **269 → 370 ripieghi di mestiere, cioè 101 entrati**: il censimento
      vedeva il **73% della famiglia** e lo stampava come se fosse il totale.
      ⚠️ Non è rumore — il valore a destra è comunque una costante di mestiere, e
      che a sinistra ci sia un nome o una chiamata non cambia che cosa succede
      quando il dato non c'è. **I numeri buoni sono quelli nuovi**: core **59**
      (era 41), `genesi · pagina` **146** (era 119), `scudo · pagina` **7** (era
      1), totale **370** su **2.844** candidati.
      ⚠️ **È la seconda volta in un'ora che questo strumento sottostima** — prima
      le sottrazioni (6 contro 38), adesso la forma. Tutt'e due le volte il
      numero sbagliato era **già stato stampato e citato**, e tutt'e due le volte
      a prenderlo è stata una **misura del costo fatta prima di allargare**, non
      la rilettura. Un righello nuovo si prova contro il difetto **anche quando
      il difetto è nel righello**.
      ⛔ **E la terza volta è nel verso opposto: SOVRASTIMAVA.** La destra della
      forma combacia con la sola **iniziale maiuscola** di una chiamata o di un
      membro — `) || String(x)`, `) || Math.abs(y)`, `IC[k] || IC.altro` — e li
      contava come costanti di mestiere. L'ha dichiarato il cantiere che ne aveva
      **14 su 56** (il 25% della colonna su quattro app); misurato su tutte le
      superfici sono **58 su 362, il 16%**. La colonna adesso guarda **il
      carattere dopo il match**: se è `(` o `.`, non è una costante.
      **Il numero onesto è 304**, e i tre movimenti di questo strumento in due
      ore — 269 → 370 → 304 — sono la ragione per cui un censimento che dichiara
      un totale deve dire **su quale forma l'ha contato**: senza, il suo numero è
      una misura della propria regex.
      ⛔ **E QUELLA CORREZIONE NON AVEVA CORRETTO NIENTE — per tre giorni, con la
      diagnosi giusta scritta accanto.** `String` non è tutto maiuscolo: la
      destra è `[A-Z_][A-Z_0-9]*`, quindi combacia con la sola `S` e il
      carattere dopo il match è la `t`, non `(`. La guardia guardava un punto
      **in mezzo a un nome**, e il commento sopra di lei dichiarava il difetto
      chiuso. L'hanno rimisurato **due cantieri indipendenti lo stesso giorno**
      (11 su 18 in Conti, 7 su 22 in Flotta), il che è anche il segno da
      riconoscere: due misure indipendenti che accusano lo stesso strumento.
      La domanda che mancava è la terza — *il match è finito, o si è fermato
      dentro un nome più lungo?* Sullo stesso albero: **300 → 225**, il core
      **invariato a 50** (i suoi erano tutti veri).
      ⚠️ E stringere non produce rumore, produce **cecità**: quindi non si sono
      contati gli allarmi nuovi ma **i nomi che escono**, e gli 80 sono `String`
      57, `Number` 5, `Math` 3, `NaN` 3, `Array` 1, sei variabili in
      maiuscoletto — e **cinque numeri in notazione scientifica che erano
      ripieghi VERI**: i `|| 1e9` che mandano in fondo a un ordinamento un
      recettore la cui distanza non si legge, e l'`|| 1e-9` che salva una
      divisione. Per quelli si è **allargato il numero** invece di stringere, se
      no la stretta si portava via cinque casi buoni insieme a settantacinque
      cattivi. Adesso il righello **si interroga sui suoi 16 punti di
      decisione** all'avvio e si ferma se ne sbaglia uno (col difetto rimesso ne
      sbaglia 7): un buco trovato per caso vuol dire che gli altri aspettano il
      prossimo caso.

- [x] ✅ **TERRA · «RISERVA RESIDUA STIMATA: 0 m³ · DURATA ~0 ANNI» DOVE NESSUNO
      AVEVA SCRITTO QUANTO RESTA.** ⏱️ *14/08, terza metà del censimento dei
      ripieghi silenziosi — Campo e Terra.*
      **I tre gradini**: **659 candidati** per forma (Campo 393, Terra 266) →
      fuori **482 per dichiarazione** (segnaposto di stampa `|| ''` e contenitori
      `|| []`: non sono numeri che si presentano come misurati) → **85
      pertinenti** guardati uno per uno → **2 difetti veri**, più uno lasciato
      fermo con la misura. ⚠️ E **3 commenti in Campo, 9 in Terra** venivano
      contati come codice da un `grep` nudo.
      **Il difetto corretto — `riservaResidua`, direzione ACCUSA.** La guardia
      era sulla **forma** (`riserveM3 == null`), quindi accettava `""`, `"  "`,
      `"abc"`, e due righe sotto `(+riserveM3 || 0)` li leggeva **zero**.
      ✅ Rimisurato da me, prima e dopo, con la firma vera:
      `"" | "  " | "abc"` → **`{residuo: 0, anni: 0}`** prima, **`null`** adesso;
      e uno **zero scritto** resta `{0, 0}` in tutt'e due — un dato dichiarato
      non si perde. Sullo schermo quel `{0,0}` diventava «**Riserva residua
      stimata: 0 m³ · durata ~0 anni**»: dice che la cava è finita dove la verità
      è che nessuno ha scritto quanto resta.
      ⛔ E c'era la **seconda lettura più debole**, il segno di questa famiglia:
      la pagina si era riscritta la stessa guardia (`!= null`, che accetta `""`).
      Adesso legge solo la risposta del modulo — una regola, un posto. La cura usa
      `numeroDichiarato` di `shared/dw-ponti.js`, **già importato**: nessuna
      guardia nuova.
      ⚠️ **Raggiungibilità dichiarata**: `riserveM3` non ha un campo nel form
      (l'unico id che gli somiglia è il riquadro che *mostra*), quindi il caso
      arriva da dati scritti fuori dall'interfaccia o da un archivio vecchio —
      **latente, non impossibile**.
      **I punti d'uscita, chiamati e non letti**: cinque uscite di Campo e due di
      pagina scrivono **celle vuote**, mai zeri; e su una cava senza nessun
      rilievo schermo, foglio stampato e CSV dicono ormai la stessa cosa
      (`—` / «non misurato» / cella vuota) — **il difetto del 13/08 è chiuso**.
      **Il setaccio a tappeto, come denominatore**: chiamate **tutte** le funzioni
      esportate dai due moduli senza dati (Campo 112 funzioni/1069 chiamate,
      Terra 78/778); i numeri che ne escono sono contatori, tranne il `residuo: 0`
      di cui sopra.
      ⚠️ **Due candidati che sembravano difetti e non lo erano**, con la prova:
      `produzioneDi` e `statoObiettivo` ripiegano su `UNITA_PRODUZIONE[0]`, ma i
      due writer sono `<select>` popolati con l'elenco intero e non c'è nessun
      import CSV di rapportini. **Non raggiungibili dall'interfaccia.**
      **Controprova**: 3 iniezioni → **1 · 10 · 4** prove cadute.
      **Misure**: `run-kpi` 2270 → **2275**, 0 falliti.

## 🧭 Le voci APERTE, per nome — indice

*Questo file è lungo **migliaia di righe** e cresce appendendo sezioni datate in
fondo: le voci aperte più recenti finiscono **in coda**, dopo i «Riferimenti»,
dove chi legge la sezione «Task» non le trova. Questo indice esiste per quello.*

⛔ **Per NOME, non per riga.** I numeri di riga di questo file scadono a ogni
commit — misurato il 09/08: **87 riferimenti su 91** non trovavano più il loro
nome. Un nome si cerca con `grep`; una riga si sposta.
⏱️ **Si rigenera così** (e chi lo rigenera non deve fidarsi di questo elenco):

```sh
grep -n "^- \[ \] \*\*" vault/ROADMAP_SETTIMANA.md
```

- `Genesi — la carica automatica conta zero una sottoperforazione illeggibile`
- `Genesi — nel pannello del 3D «Numero fori» mostra i fori PER FILA di una volata a più file`
- `Genesi → Campo — il piano di carico CSV non protegge l'id del foro`
- `Genesi — il piede che esce dalla faccia`
- `F1. \`vitaComponenti\` non distingue un componente sostituito da`
- `F2. La rampa sequenziale dei grafici (\`--dwg-s1\`) non raggiunge`
- `Una passata in profondità su un'app`
- `D-ter. Le otto verdi che vogliono un cantiere`
- `D. Le 24 decisioni ancora aperte`
- `B3. Genesi continua a uscire dalla pagina`
- `B0-bis. TRE FAMIGLIE DI INIEZIONI CHE NESSUN CONTROLLO SORVEGLIA — e`
- `B0. I CANTIERI DEL BROWSER E IL GIRO SI RUBANO LA MACCHINA — misurato`
- `B4. Le mancanze confermate del delta`
- `C2. Ricerca a rotazione`
- `E0`
- `E7`
- `E8`
- `G7–G9`
- `G46 (candidato, non preso)`
- `Q1`
- `LA TELA DELLA VETRINA È IN ATTESA DEL FONDATORE` *(la fotografia di cava,
  e il sì o il no alla sezione chiara)*
- `DECISIONE DEL FONDATORE:` *(la vetrina sostituisce `apps/index.html`? e le
  immagini restano dentro la pagina o diventano file accanto?)*

## 🎯 L'obiettivo della settimana

La sequenza l'hai dichiarata tu il 27/07: **prima l'estetica, nei giorni
successivi lo standard di ogni funzione e funzionalità, con lo stesso livello di
approfondimento.** L'estetica è la settimana scorsa. Questa è **lo standard
delle funzioni** — e la notte fra l'1 e il 2 agosto ha detto da dove si comincia.

⛔ **Il filo che tiene insieme tutto quello che è saltato fuori: i numeri che
mentono con la faccia tranquilla.** In una notte sola, su codice che passava
tutte le prove:

| dove | che cosa diceva all'utente | che cosa era vero |
|---|---|---|
| Flotta · costo orario | «63,03 €/h», e la macchina in cima alla classifica | **28,61 €/h** (+120%), e la macchina cara era un'altra |
| Conti · scadenze | «fattura insoluta da 152 giorni» | la scadenza era il **30 febbraio**, un giorno che non esiste |
| Genesi · soglia vibrazioni | «50,8 mm/s», la più permissiva | la frequenza era illeggibile: **non si poteva dire** |
| Terra · densità | conversione fatta a 1,6 t/m³ | un valore **prestampato nel form**, che nessuno aveva scelto |
| Sentinella · grafico letture | «30/02/2026» come un giorno qualunque | idem |

Nessuno era un errore di calcolo. Erano tutti **la stessa cosa**: un numero
scritto dove non era stato misurato niente. È il principio che hai dato tu, e
questa settimana serve a farlo valere **funzione per funzione**, non a memoria.

## Task

### A — Chiudere ciò che la notte ha lasciato a metà (lunedì)

- [x] ✅ **A1. Flotta — la metà gasolio del costo orario.** Chiuso il 02/08. I
      tre scarti confermati alla cifra (Pala P1 **+93,7%**, Dumper D1 +50,4%,
      Escavatore E1 +49,2%), e la prova che vale più dei numeri: l'identità
      `euroOra = euroOraOfficina + euroOraCarburante` **prima non tornava** e
      adesso torna al centesimo su tutti e tre. `totale`, `officina` e
      `carburante` **identici** prima e dopo su tutti e sei i mezzi: nessun euro
      speso è sparito.
      ⛔ Ma la parte che conta è il **buco nelle prove**, non la correzione: le
      sedici prove della pagella erano tutte **relative** («la media è la spesa
      diviso le ore»), quindi restavano verdi **con qualunque numeratore**,
      difetto compreso. Ora i numeri della dimostrazione sono fissati accanto a
      come sarebbero col primo pieno dentro — il confronto affiancato **dentro
      la suite**, non in uno scratchpad che alla sessione dopo non esiste.
      ⚠️ E un esito che **smentisce** l'ipotesi del mandato, detto com'è: nessun
      verdetto della pagella cambia e la classifica non si muove. Quello che
      cambia è la **Pala P1, che esce dalla banda dal lato buono** — «un'ora sua
      costa meno della media del parco», la buona notizia che prima la
      schermata non diceva.
      *Il difetto era*: `consumoPerMezzo` scarta il primo pieno (il gasolio
      della finestra è quello messo *dopo* la prima lettura) e
      `costoOrarioMezzo` lo rimetteva nel numeratore — due conti della stessa
      cosa che divergono, dieci righe sotto il commento che lo vieta.
- [x] ✅ **A2. `shared/` — la densità della cava, una sola.** Chiuso il 02/08, e
      il difetto **misurato prima** sullo stato precedente: con la stessa
      autorizzazione Terra dava **1,95** t/m³ (dal certificato di laboratorio) e
      Campo **1,90** (il valore tipico). A valle, sulla stessa
      `riconciliazioneTurni`: scostamento **2,56% in Terra e 0% in Campo**,
      stessa cava, stesso mese. Nessuna delle due sbagliava da sola.
      ⛔ **E il buco vero era altrove.** L'identità difendeva il lato `shared/`,
      ma rimettendo il difetto **su Campo** — import compreso — `run-kpi`,
      `run-stile`, `nomi-doppi` e `copertura-funzioni` restavano **tutte e
      quattro verdi**: le suite `node` non aprono le pagine, quindi il lato dove
      il difetto nasce era scoperto. Aggiunte quattro prove che leggono **chi
      chiama** `riconciliazioneTurni` invece di elencarlo a mano.
      ⚠️ **La lezione non prevista**, e vale più dell'unità: la copia
      «identica» della funzione **è divergesa nell'atto stesso di copiarla** —
      un controllo scritto diverso su una riga, e con quella versione una
      densità **0** scritta per errore veniva sostituita di nascosto dal valore
      tipico. L'ha presa una prova, non una rilettura. È la regola del `shared/`
      dimostrata dal vivo.
      *Il difetto era*: Terra leggeva la densità dall'atto o dal laboratorio e
      Campo restava sul preset, pur costruendo la stessa riconciliazione.
      Adesso la regola sta in `shared/dw-ponti.js` con la prova di **identità**
      (`terra.X === ponti.X`), non di somiglianza.
- [x] ✅ **A3. Conti — il DDT eredita il prezzo dell'ordine.** Chiuso il 02/08.
      Misurato prima di scrivere: un camion da 25,6 t fatturato **291,84 €**
      invece di 255,36 (**+14,3%**), e su una fattura differita di 32 camion
      **+1.167,36 €**; sui due DDT già agganciati in dimostrazione, +24,50 €
      (il 5% concordato non arrivava). `prezzoDaOrdine` è l'unico posto che
      decide, con `fonte` e la bandiera `calcolabile`; dove non si sa (5 casi:
      prodotto fuori ordine, due righe a condizioni diverse, densità mancante,
      riga senza prezzo, documento non accettato) **non si ripiega**.
      La decisione, con la ragione scritta nel modulo: **vale il pattuito** —
      un'offerta firmata è un impegno preso su un numero, e seguirlo al listino
      la farebbe smettere di essere una promessa in tutt'e due i versi.
      8 controprove su 8 sanno fallire. ⚠️ Due volte hanno risposto «non
      distingue»: era la **quarta causa** (iniezione puntata su una prova che
      guarda un'altra funzione), corretto il puntamento, non il codice.
      Visto **solo negli screenshot**: la tendina tagliava proprio «10,50/t −5%»
      a 1280px, e una frase di conferma diceva il contrario del riquadro sotto.
- [~] **A4. Un banco per le modali.** In scrittura (`modali-dentro.mjs`, già
      nel LEGGIMI dei banchi). Non chiuso: il ciclo si è interrotto due volte.
      **Originale:** Stanotte due difetti veri dentro le
      finestre di dialogo li ha trovati **solo un occhio umano**: un'unità in
      maiuscolo in Sentinella, e in Terra le etichette di una tendina tagliate a
      320px — dove il taglio si portava via *esattamente la differenza fra le
      due fonti*. Nessun banco apre le modali: quella classe di difetto oggi è
      scoperta dall'automatico.

### A-bis — Quello che la domenica ha aggiunto, e non era in programma

- [x] ✅ **La decisione 2 chiusa e verificata dall'esterno.** Il fondatore ha
      pubblicato le regole chiuse del Firebase pubblico; una lettura anonima
      dell'API REST risponde **403 PERMISSION_DENIED** (prima tornava con i
      documenti dentro). Le regole sono versionate in
      `firestore.rules.core-vecchio`, con dentro quelle vecchie e come si torna
      indietro.
- [x] ✅ **Il messaggio che il core dava a TUTTI era falso.** Chiuse le regole,
      il ramo di ripiego non è più il caso raro: prende ogni visitatore, e
      diceva «⚠ Modalità degradata — connessione database non disponibile» —
      falso (la connessione c'era) e muto sulla cosa che riguarda chi legge:
      che **quello che scrive non viene salvato**. Ora `motivoDatiNonSalvati`
      in `shared/` (tre teste, una coda sola, e la causa detta solo quando si
      sa), badge «NON SALVA» acceso per tutta la sessione, banco
      `ripiego-messaggio.mjs` — 36 asserzioni, controprova che ne fa cadere 10.
      ⛔ E lo **scatto** ha trovato quello che il codice non mostrava: il toast
      era `nowrap` + `ellipsis`, e a 320px **dieci messaggi del core** venivano
      tagliati (il più lungo 109 caratteri, ne entravano ~45). Misurato su 125
      messaggi: prima tagliati, ora **zero**, al massimo tre righe.
- [x] ✅ **La nuvola di punti, e il 30% di volume che non c'era.** Il fondatore
      non può volare col drone: misurata la rete (`raw.githubusercontent` sì,
      `github.com`/`api.github.com`/OpenTopography no), scaricati **due file
      LAS pubblici veri** e letti dal nostro `parseLAS` (110.000 punti in
      **34 ms**). Ma di un rilievo vero non si conosce la risposta giusta:
      quindi `nuvola-di-prova.mjs`, un fronte di cava il cui volume esatto si
      **integra** (14.880 m³).
      ⛔ Ha trovato subito che `volumeCumulo` difendeva la **base** dai punti
      spuri e la **cima** no: **40 punti volanti su 120.000 — lo 0,03% —**
      valevano **+29,9%** del volume con la cella a 2 m (200 punti: +118,7%).
      Corretto con la «cima sostenuta»: dopo, +4,92%. E non taglia il vero —
      sul file LiDAR pubblico cambia lo **0,00%** (2 celle su 103.951), su una
      guglia di roccia il −0,003%, su una nuvola pulita **zero celle toccate**.
      Imparato: il **piazzale non è scenografia** (senza, il 2° percentile
      alzava la base e lo scarto era −8,51%) e la **nord UTM perde 25 cm in
      `float32`**, non «un paio di centimetri».
- [x] ✅ **Un controllo che gira solo in CI si scopre dopo il push.** La CI è
      caduta su un `${...}` fuori da ogni template in `sentinella/index.html`:
      errore di sintassi duro, pagina morta, e **tutte** le suite `node` verdi
      perché nessuna importa le pagine. Ora `sintassi-pagine.mjs` compila i
      blocchi `<script>` di tutte le 15 pagine dentro il giro di casa, con
      l'elenco **derivato** dalla cartella e la controprova a tappeto (14 su 14).

### A-ter — La notte fra il 2 e il 3 agosto: il core e le date impossibili

*Sette unità, ognuna con la misura prima e dopo. Il filo è sempre quello: **un
numero scritto dove non era stato misurato niente**.*

- [x] ✅ **La tabella del delta scritta sei volte era già divergente.** Gli
      addendi non facevano il totale (Sentinella `15+4+1+0` su 22, Conti
      `9+5+0+2` su 18) **e** le sei copie erano già diverse fra loro. Tre
      controlli, controprova su due piani.
- [x] ✅ **Il core: una data illeggibile diventava un OK verde.** `null` dava
      «scaduta da 56 anni», `30/02/2026` dava `NaN` — e con `NaN` sono false
      **tutt'e due** le domande, quindi un mezzo mostrava il badge **OK verde**
      e un promemoria **spariva** da entrambi gli elenchi e dal pallino rosso.
      Sei punti corretti; la regola giusta era in `shared/` da mesi.
- [x] ✅ **Un rapportino appena aperto dichiarava «0,0 mc».** La media di zero
      fori misurati non è zero: non c'è. La stessa espressione era scritta
      **quattro volte**, e una delle quattro era già giusta.
      ⏳ **Resta aperto**: le due copie nel percorso di **salvataggio** scrivono
      `0` nel documento, e non c'è guardia che impedisca di salvare un
      rapportino senza un solo foro misurato. È una decisione di prodotto (vedi
      il commit `7050dea`), non una correzione ovvia.
- [x] ✅ **Conti: la premessa di una decisione dichiarata era falsa in tre
      punti**, e i totali della fattura erano **più bassi del vero con la
      spunta già messa**. Più il DDT **stampato** che scriveva «€ 0,00».
- [x] ✅ **Sentinella: una misura di vibrazione portata a zero e registrata
      come correzione di qualcuno.** `+null` è 0, la guardia lo lasciava
      passare. E lo zero scritto davvero continua a passare.
- [x] ✅ **Flotta e Campo: gli ultimi punti del censimento.** Una data
      impossibile faceva scrivere «Disponibilità reale **NaN%**» su tutta la
      pagina dei fermi, e in Campo una registrazione con «2026-02-32» mandava
      la sezione in **ciclo infinito**: la schermata non si disegnava affatto.
      Corretto **un solo predicato** invece di otto chiamanti.
      ⚠️ E la lezione: correggere non bastava, perché togliendo il dato
      sbagliato la disponibilità **saliva**. Ora le tre schermate dichiarano
      che cosa è rimasto fuori.
- [x] ✅ **Genesi esce dalla pagina: 174 → 168 funzioni.** Estratta la
      riconciliazione previsto-vs-reale, +25 prove, i quattro scatti identici
      byte per byte. Cinque difetti trovati e **dichiarati senza correggerli**
      (fra cui un CSV che esce dall'azienda senza la difesa contro la
      CSV-injection): sono il mandato del cantiere che gira adesso.
- [x] ✅ **Le due righe perse di Conti ritrovate**, non coperte con un numero.
      Arretrato di Conti da 12 commit a **zero**.
- [x] ✅ **Genesi: i cinque difetti dichiarati sono corretti** (`7cb8df7`). Il
      più grave era il CSV dello storico senza la difesa contro la
      CSV-injection — `@SUM(1+1)` usciva **nudo** dal file che si apre in Excel
      a casa del cliente — e il più insidioso `_ricColore(null)`, **verde**
      perché `Math.abs(null)` fa 0: era la trappola in cui sarebbe caduta la
      correzione principale. Ogni prova che li **blindava** è stata riscritta
      più giusta, non più permissiva.
- [x] ✅ **La regola 20 guardava sei app su sette, e non lo diceva** (`2dfd3d8`).
      Genesi ne restava fuori perché la sua pagina si chiama `genesi.html` e
      l'elenco era costruito per convenzione; e la dichiarazione aveva **due
      forme** (`bandiera:` e `const bandiera =`) di cui se ne cercava una sola,
      quindi per Genesi la regola non poteva scattare **in nessun caso**. Due
      righe di prosa erano false e sono state rimisurate: la copertura non è
      «tre app su sei», è **sette su sette, 18 bandiere**.
- [x] ✅ **Terra: i documenti che escono dall'azienda** (`ae26773`). Cinque zeri
      tranquilli trovati alla **seconda passata**, aprendo la pagina: il
      prospetto annuale per l'ente diceva «Totale 2026 · **0**» su un anno che
      nessuno ha misurato, il verbale di rilievo «fra **0 e 0** m³» su un volume
      illeggibile, e il riquadro del valore «**€ 0**» a due gesti di distanza.
      Banco nuovo del browser, 26 prove, 8 difetti rimessi su 8.

- [x] ✅ **Il core stampava «Fori: 0 · Metri: 0,0 · Mc: 0,0»** su un turno mai
      misurato (`f035a13`), e il caso peggiore era l'altro: la maglia è un
      campo **opzionale**, quindi venti fori veri e sessanta metri perforati
      davano «0,0 mc» per una moltiplicazione per zero. La regola sta in
      `shared/`, e sistema elenco, scheda, quattro documenti che escono
      dall'azienda, la riconciliazione (che scriveva «+0,0%» in verde) e i
      grafici. ⏳ Il **salvataggio** resta la decisione di prodotto di
      `7050dea`.
- [x] ✅ **Scudo: il permesso di lavoro** (`22999aa`), perché la nostra
      checklist chiedeva una spunta su un documento che l'app non sapeva
      produrre: 27 funzioni, copertura 130 → 157, otto controprove.
- [x] ✅ **La riga del documento che l'aveva proposto è aggiornata**
      (`1d53ce7`) — direttiva 7, che era una regola scritta e non applicata:
      confermate di Scudo 7 → 6, tabella del delta riscritta in tutti e sei.
- [x] ✅ **Un banco del browser difende i rapportini non misurati**
      (`62fc449`): 18 prove, quattro difetti veri rimessi ne fanno cadere otto.
      Prima quella difesa viveva solo negli scatti di uno scratchpad.
- [x] ✅ **Campo: la pillola della squadra copriva il badge** (`613c3b6`) —
      198 px in un blocco da 131, e **+9 anche a 390 px**. Il banco diceva «2
      schermate pulite» prima e dopo, perché chiedeva «esce dallo schermo?» e
      quella usciva dal **proprio riquadro**: adesso `fuori-schermo.mjs` ha due
      domande, con l'arretrato di Sentinella stampato e non preteso.

- [x] ✅ **Conti: sei zeri nei file che escono dall'azienda** (`e8933c0`), e uno
      **rientrava dall'import**: la gara col bando appena uscito usciva `;0;` e
      rientrando diventava una gara da zero euro, facendo sparire l'avviso che
      spiega il totale. Più l'IVA `0` su tutte e sette le fatture a importo
      unico, mentre il foglio stampato si rifiuta di scriverla.
- [x] ✅ **Sentinella: il file per l'ARPA usava un'altra soglia** (`380fb76`).
      Col ricettore più severo del punto lo schermo diceva **Superamento** e il
      file **Conforme**: il documento che va al consulente assolveva un punto
      segnato in rosso. Più «undefined», «tra NaN gg» e i chili del mese sommati
      come zero.
- [x] ✅ **Il fochino: «0 kg» non è «nessuno ha scritto i chili»** (`34db532`).
      Dodici fori caricati con la colonna in bianco davano `tot_kg: 0` — ed è il
      numero dietro cui stanno autorizzazione, deposito e denuncia. Il caso a
      metà adesso dice «almeno X kg».
- [x] ✅ **Flotta: un badge VERDE che diceva «NaN gg»** (`394ca35`), e il gasolio
      a **1,000 €/l invece di 1,500** perché i litri senza spesa restavano al
      denominatore: −33% nella direzione che rassicura. Più il contatore sceso
      che dava 0,68 l/h invece di 2,22 — e `ritmoOreMezzi` quel caso lo
      rifiutava già.
- [x] ✅ **La barra alta si tagliava in tutte e sei le app** (`66b570a`),
      perdendo sempre «Deepwork». Era una copia più debole del `.role-sm` del
      core, e il banco che avrebbe dovuto vederla portava scritto nel commento
      che il taglio era «apposta».
- [x] ✅ **La ricerca continua riverificata** (`0b4d8a1`): tre mancanze
      proposte, **due false** — l'esplosivo ha già un rapportino fochino suo,
      foro per foro. Fermate prima di diventare lavoro.

- [x] ✅ **Il PDF del fochino non diceva quanto esplosivo era stato usato**
      (`396449b`): stampava tutto tranne il numero per cui quel documento
      esiste. E i chili per foro mancavano anche dalla scheda, che è la ragione
      per cui il totale può essere «almeno».
- [x] ✅ **Campo, seconda passata** (`5b10204`): nel CSV una giornata con **tre
      guasti mai misurati** era identica a una senza fermi, **2.300 t** sparivano
      dallo storico senza che niente lo dicesse, e il ponte con Terra contava i
      rapportini con una sottrazione che toglieva UN rapportino per qualunque
      numero di viaggi.
- [x] ✅ **La regola generale scritta in CLAUDE.md** (`9a6689d`): la copia debole
      non è sparsa, sta **dove il documento si compone** — 24 difetti in 5 app,
      tutti nello stesso posto, e il censimento statico su quelle app era a zero.
- [x] ✅ **Le parole del mestiere** (`91d0a3a`): il vocabolario regge, nessuna
      parola sbagliata; e una proposta su due era falsa, fermata dalla
      riverifica.
- [x] ✅ **Il core si fermava sulla schermata d'accesso per tutti i banchi** —
      chiuso in `71875c1`. ⏳ Resta scoperta la **seconda causa**: le modali del
      core continuano a non aprirsi (0 su 68, con 6.800 comandi provati).

- [x] ✅ **Genesi, seconda passata** (`efac49a`): un campo svuotato lasciava **28
      righe su 28** calcolate su un valore che nel campo non c'era più, senza un
      avviso; `Limite PPV (mm/s);null` nel CSV archiviato; due copie deboli di
      `csvCell` sopravvissute alla correzione del mattino; e la bandiera `pochi`
      letta da una schermata sola su tre.
- [x] ✅ **Scudo, seconda passata** (`395c165`): pastiglia **verde «tutte
      regolari»** su tre visite mediche dalla data illeggibile, l'assegnato
      cancellato che accorciava il denominatore da solo, la cartella per
      l'ispettore che stampava la chiave interna del DPI, e il badge «In
      miglioramento» su un indice che deve ancora salire.
- [x] ✅ **Il core era un guscio per tutti i banchi** (`71875c1`): 258 caratteri
      di testo e **un** bottone. Con l'accesso vero sono uscite **5 violazioni
      AA** mai viste: quattro corrette, la quinta era il banco che misurava una
      **dissolvenza** — adesso le salta e le conta.
- [x] ✅ **SECONDA PASSATA CHIUSA SU TUTTE E SEI LE APP**: Terra 5, Conti 6,
      Flotta 6, Sentinella 5, Campo 4, Genesi 4, Scudo 5, più quattro nel core.
      **Trentanove difetti veri**, e il censimento statico su quelle app era a
      **zero**.

- [x] ✅ **Il rapportino stampato non diceva chi chiude il turno** (`2fa4c90`):
      l'app registra chi ha premuto «Salva», che è la creazione di un record,
      non una sottoscrizione di responsabilità. Adesso il foglio lo dice per
      quello che è, con le due righe per la firma — **senza** annunciare una
      «firma digitale» che non c'è.
- [x] ✅ **La consegna di turno elencava le causali dei fermi e non la durata**
      (`a6185f9`), mentre lo schermo scrive già i minuti. E sotto c'era un
      numero tranquillo vero: `paretoFermi` sommava un guasto **mai misurato**
      valendo zero — con **due prove esistenti** che lo blindavano, una delle
      quali pretendeva letteralmente `minuti: 0`.
- [x] ✅ **La regola del banco che confessa** (`7a5e6ba`): «68 da aprire, 0
      aperte» stampato da mesi in fondo a una pagina di verde. Le righe che
      dicono «non ho guardato» vanno lette **prima** dei KO.
- [x] ✅ **LA CECITÀ SULLE MODALI DEL CORE: TROVATA, ED ERA UNA RIGA** (`b627316`).
      **0 → 11 modali su 68**, comandi provati **6.800 → 980**.
      Non era il selettore (`301b5b7` lo aveva già smentito) e non era la
      dimostrazione vuota (riempirla, `7ba9c42`, da sola non è bastata): in
      `SCEGLI` il contrassegno `data-dw-sonda` veniva messo **prima** che si
      calcolasse l'impronta, e `identita`/`forma` leggono il `dataset` — quindi
      la lista dei fatti riceveva `…|dwSonda=1` mentre il confronto del giro
      dopo guardava l'elemento senza contrassegno. Non combaciavano **mai**:
      tutt'e due le difese contro i doppioni erano morte e il banco ripremeva
      lo stesso pugno di comandi. Controprova: col solo difetto rimesso, a
      **12 min 14 s** il core non era ancora finito.
      ⛔ La riga chiedeva «fai stampare al banco quanti candidati ha trovato e
      quanti ne ha aperti» — ed era la strada giusta: è **quel censimento** che
      ha reso visibile il numero, ma la causa non stava nel conteggio. La
      lezione da tenere: *uno strumento che scrive sul soggetto che misura deve
      leggerlo prima di scriverci.*
      ⚠️ Restano «non guardate» vetrina, campo, conti, genesi e terra: adesso
      che il banco funziona, misurarle è un'unità sua e non più una domanda
      aperta.

- [x] ✅ **Due uscite fuori schermo a 320 px, trovate appena il banco ha aperto
      le modali** (`b627316`). Home **343 → 320** (il bottone «ESCI» fuori, e su
      HEAD il blocco dell'identità era largo **zero**) e chat **379 → 320**
      («INVIA» a 379: il messaggio si scriveva e non si mandava). Tutt'e due
      sono la stessa forma — *una regola provata a una larghezza sola* — e in
      tutt'e due la difesa c'era, **scollegata**: `flex-shrink:1` sul figlio
      dentro un padre che non cede. 30 sezioni su 30 adesso senza scorrimento
      orizzontale.
      ⚠️ E il primo verde era una trappola: reso cedevole il blocco, «ESCI»
      stava dentro lo schermo **largo 16 px**. «Ci sta» non è «si usa».
- [x] ✅ **La pastiglia «NON SALVA» non sta più sopra il nome** (`47ab5c8`).
      La stranezza — `position:static` e misura **fuori dalla scatola del
      padre** — era il **traboccamento all'indietro**: con
      `justify-content:flex-end`, quando il contenuto non ci sta esce dalla
      parte opposta, cioè a sinistra, e il documento **non scorre** — quindi
      nessun controllo sull'overflow poteva vederlo. Chiusa con tre cose
      misurate: la pastiglia diventa un punto sotto i 360 px (76 → 23 px, e
      resta il colore, che è quello che dice se si salva), la ricerca si
      stringe alla sua lente e si apre al tocco, e cede **prima** l'identità.
      ⛔ **E ho dato la colpa a due cose sbagliate prima di trovare quella
      giusta**, scritte tutt'e due nel file: (1) «vince l'ultimo `@media`» —
      vero, ma spiegava una dichiarazione su tre; (2) quella vera, lo **stile
      in linea**, che batte qualunque regola del foglio. Il segnale ingannevole:
      il browser rispondeva `mq360: true` e nascondeva il testo, cioè tutti i
      segnali che la regola fosse attiva, mentre tre dichiarazioni su quattro
      venivano buttate. *Quando una regola non morde si guarda chi vince
      davvero, non lo si deduce.*

- [x] ✅ **Le due copie di Genesi dichiarate e non corrette** (`66ae5b1`): la
      seconda Box–Muller che **ombreggiava** l'import (e scriveva `6.2831853`
      dove il modulo scrive `2*Math.PI`), e il corpo di `jitterGeo` ricopiato a
      mano. ⛔ La seconda esisteva **perché mancava un argomento**: il seme era
      inchiodato a 7 e lì servivano `11+k`. È la terza volta oggi che una copia
      nasce da una firma troppo stretta — prima di ricopiare un corpo, la
      domanda è se all'originale manchi un parametro.

- [x] ✅ **IL BANCO DELLE MODALI HA GUARDATO TUTTE E NOVE LE SUPERFICI**
      (`4743c69`). Riparato stamattina, il censimento completo: **core 11/68**
      (2 difetti, le uscite fuori schermo), **sentinella 10/13** (5 difetti di
      maiuscolo, corretti), e pulite conti 12/22, terra 6/11, flotta 6/14,
      campo 5/19, scudo 2/34, genesi 1/2. Vetrina e le due pagine di ID sono
      **non raggiunte**, e il banco lo dichiara invece di dirle a posto.
      ⚠️ E il limite si legge nella colonna: su Scudo apre **2 su 34**, quindi
      «pulita» lì vuol dire pulita **su due**.

- [x] ✅ **Il singolare sale in `shared/`** (`18725f1`): **351** ternari scritti
      a mano nelle app, **8** nel core, **zero** in `shared/`. Nascono `plurale`
      e `conta`; il core ne adotta i dieci punti in cui il conto vale uno più
      spesso che altrove. ⛔ La funzione ha sbagliato **tre volte** prima di
      funzionare, e le tre stesure sono scritte accanto a lei: la terza è la
      trappola `Number(null) === 0` presa **mentre scrivevo il commento che
      diceva che lì non c'entrava**.
- [x] ✅ **IL TESTO CHE MENTE — filo nuovo, e in una sera ha reso 53 frasi**
      (`6c738f7`). Conti (4.746 frasi rese, **22 stringhe in 9 punti**), Terra
      (744 righe, **18 punti**), Genesi (838 censite, **13**). Le tre che
      contano più delle altre:
      · **Conti**: «LORDO (T)», «TARA (T)» a schermo **e sul DDT stampato** —
        su un documento ex DPR 472/1996 la tonnellata diventava un **tesla**;
      · **Terra**: sul foglio che va all'**ente**, «1 **indicativi**», mentre le
        altre due voci dello stesso elenco erano giuste;
      · **Genesi**: una previsione **presentata come un fatto** — la PPV
        cambiava da 6,4 a 2,8 mm/s accendendo una legge di sito che il modulo
        stesso dichiara provvisoria, e tre superfici mostravano solo il numero.
      ⛔ E tutti e tre hanno trovato **una copia debole di `conta`/`plurale`**
      nella propria app senza saperlo l'uno dell'altro (`plur` con 103 usi in
      Conti, `_ricPlur` in Genesi, e Terra ne stava scrivendo una terza).
      Adesso sono alias, e le prove pretendono l'**identità**.

- [x] ✅ **Banco `uno-solo.mjs`**: cerca «1 <plurale>» nel testo **reso** di
      tutte le superfici — 67 schermate, 176.000 caratteri, 33 parole, 6
      invariabili dichiarate («1 foto» è giusto). Nasce da un fallimento del
      `grep`, che nel core aveva detto «non resta niente» mentre la pagina
      diceva ancora «1 rapportini». Ha trovato subito un «1 rapportini» in
      **Campo**, che nessun cantiere stava guardando.
      ⚠️ Al primo giro ha **accusato un innocente** («1 MEZZI» in Flotta: due
      piastrelle di KPI unite dall'a capo di `innerText`).

- [x] ✅ **I ternari del singolare che restano nelle app** *(chiuso l'09/08:
  **115 candidati → 17, e i 17 hanno tutti una ragione scritta**, cioè il filo
  è esaurito e non abbandonato. Verificato oggi anche l'ultimo caso rimasto
  aperto nel testo qui sotto — «e altri 1 documenti» di Campo: la correzione è
  **in pagina** (`apps/campo/index.html`, `plurale(r.scadute.length - 1, "un
  altro documento", …)`), quindi la riga proponeva un lavoro già fatto. Resta
  scritta per intero perché il suo valore è il metodo: il censimento
  precedente vedeva il **14%** dei suoi soggetti conoscendo una sintassi sola,
  e la regola automatica è stata provata e scartata con i numeri.)* — ⏱️
  *censito da capo
      l'09/08, e adesso c'è un numero invece di un'impressione: **54 punti da
      leggere** in 12 file su 16 guardati, con **69 scartati** perché hanno una
      guardia sulla loro variabile e **9** perché sono costanti.* Poi lavorati
      su cinque superfici — Sentinella 7, Scudo 3, Genesi 10 (pagina e modulo),
      Campo 5, core 1 — e il conto è sceso a **24 in 8 file**. Restano Conti,
      Flotta (il gruppo più numeroso: ore motore, giorni di copertura, mesi
      registrati, finestra dei fermi) e Terra — poi chiusa anche Flotta (7).
      ⏱️ **Stato all'09/08 dopo sei unità: 115 candidati → 17, e i 17 hanno
      TUTTI una ragione scritta**, cioè il filo è esaurito, non abbandonato:
      · **6 sono commenti o testo di questo file** (il ruolo di misura, non un
        controllo: non toglie i commenti multi-riga, ed è dichiarato);
      · **4 hanno un dominio che non contiene 1**: `quantiMesi` ∈ {12,6,4} in
        Scudo, `v.slice(1)` ∈ {6,12,24} in Flotta, `c.termine` ∈ {12,24} per
        l'art. 26, e `mesi > c.termine` che ne discende;
      · **4 sono guardati da un'altra variabile che li obbliga a ≥ 2**:
        `p.n` di Sentinella (`abbastanza` = `letture.length >= minLetture`, e
        `minLetture` è un `Math.max(2, …)`), `m.n` di Genesi (`nums.length < 2`
        esce prima), `righe.length` di Conti (≥ `varianti.size` > 1), e la voce
        senza data di Conti (ternario su `una`);
      · **3 sono le ORE MOTORE di Flotta** (`orePreviste`, `ogniOre`, `v.ore`):
        un piano a **un'ora** motore non è un caso del mestiere — dichiarati
        invece che cambiati, perché toccare un soggetto sano è il difetto che
        questa notte ha già evitato due volte.
      Restano al plurale **dichiarati**: «campioni» di un'onda sismografica
      (migliaia; un'onda da un campione non è un'onda) e «foto», invariabile.
      ⛔ **E IL CASO CHE NESSUN CENSIMENTO PUÒ PRENDERE: la guardia c'era, ma su
      un altro numero.** In Campo `r.scadute.length > 1` decide **se** scrivere
      la coda, ma il numero **stampato** è `length - 1`, che vale esattamente
      **1** quando i documenti sono due — il caso più comune. «e altri 1
      documenti». Sono due variabili diverse che sembrano la stessa: quella che
      decide e quella che si legge.
      ⚠️ E una riga segnalata **non è ancora un difetto**: in Scudo una
      correzione è stata fatta e poi **ripristinata**, perché `quantiMesi` vale
      12, 6 o 4 — mai 1. Non si tocca un soggetto sano perché lo dice il
      righello. Non si traducono in una notte; quando si fa,
      si fa con `conta`/`plurale`, non a mano.
      ⛔ **E IL CENSIMENTO PRECEDENTE VEDEVA IL 14% DEI SUOI SOGGETTI**, per la
      ragione di sempre: conosceva **una sintassi sola**. Cercava solo i
      template literal (`${n} fori`) e non la **concatenazione** (`+n+' fori'`),
      che è la forma con cui Genesi e Sentinella scrivono quasi tutto: 16
      candidati contro **115**. È la stessa famiglia del «censimento che cerca
      UN nome» costato trecento righe di banco, e dei commenti da togliere in
      tutt'e tre le sintassi di una pagina.
      ⚠️ E il righello ha sbagliato due volte prima di reggere, tutt'e due col
      segno che si riconosce: (1) l'estrattore del nome pretendeva un `+` che il
      pattern aveva **già mangiato**, e rispondeva «nome vuoto» a **tutti** i
      109 casi — un difetto identico dappertutto è il modo in cui si vede di
      stare guardando il righello; (2) la guardia veniva cercata in **una riga**
      di contesto, mentre un ternario scritto su quattro righe mette
      `x === 1` in cima e il plurale in fondo (il ritmo dei rilievi di Terra,
      **sano**, risultava un difetto). Con tre righe di contesto: 109 → 54.

- [x] ✅ **Il banco delle modali su Terra: 0 difetti** (6 modali aperte su 11,
      22 aperture, 188 elementi). Risultato pulito e onesto, che prima della
      correzione di stamattina quel banco non sapeva produrre.

- [x] ✅ **La dimostrazione del core era vuota dove l'app lavora** (`63928d4`):
      `@volate` da **0 a 4** righe cliccabili. I casi sono scelti — uno senza un
      solo foro misurato, uno misurato senza la maglia — perché sono i due stati
      che l'app ha imparato a raccontare oggi, e metterli nella dimostrazione è
      il modo di mostrarli.
- [x] ✅ **Il numero ha smentito il commit di prima** (`301b5b7`): le modali del
      core restano **0 su 68**, il selettore non era la causa. Scritto nel file
      perché il prossimo non ricominci da lì.
- [x] ✅ **Le 5 violazioni AA del core** (`d2f86db`). Tre erano già state chiuse
      da `71875c1` — la riga era **scaduta**, il difetto della direttiva 7 fatto
      da noi. Le due rimaste sono state trovate solo facendo **una seconda
      domanda che non si era mai fatta nessuno**: ⛔ *e quello che adesso non si
      dipinge?* Il banco del contrasto misura 343 testi e risponde «0 sotto
      soglia» — vero, e muto su tutto ciò che compare solo in un momento
      difficile (il pallino delle notifiche, la pillola «non salva», il toast,
      gli avatar dei ruoli). `.av-su` **2,65:1** (le iniziali di una persona e
      il numero di riga del registro accessi) e `.av-mz` **3,35:1** («MZ», «€»)
      → **5,69** e **5,43**, tinte più profonde della stessa famiglia. Scatto
      prima/dopo guardato; verificate a mano prima di toccare un colore, perché
      `.av` è 12px in 800 e quindi la soglia è 4,5, non 3.
      ⛔ **E il censimento nuovo ha sbagliato tre volte prima di funzionare**,
      tutte e tre «il controllo che non guarda dove crede»: una regola di stile
      **ora ha `cssRules`** (CSS annidato) e `if (r.cssRules) continue` saltava
      **620 regole su 649** rispondendo «0 candidate»; un `.catch(() => [])`
      ingoiava l'eccezione stampando lo stesso zero; e la prima versione
      accusava `.chart-bar` a 1,56:1, cioè un colore per il testo che ce
      **avevo messo io**. Controprova `--controprova-censimento` nel giro:
      una classe che nel DOM non compare mai, trovata e bocciata.
      ✅ **E poi girato su tutte e quattordici le superfici, su una copia
      immobile del committato** (i cantieri stavano scrivendo). Il risultato va
      detto com'è, senza gonfiarlo: **4.443 testi misurati, 0 sotto soglia**;
      **220 classi** con un fondo proprio non compaiono mai durante il giro, ne
      sono state fatte comparire e misurate **41**, e **nessuna** è sotto
      soglia. Cioè: **il core era l'eccezione**, le sei app su questo asse sono
      pulite. Le altre **179** restano dichiarate come «non giudicabili fuori
      dal loro posto» — poggiano sul fondo di chi le contiene, e misurarle in
      un contenitore inventato vorrebbe dire accusarle per dove le ho messe io.
      Un censimento che non trova niente è una risposta, non un fallimento:
      quello che dimostra è che le due del core non erano la punta di nulla.

### B — Lo standard delle funzioni, app per app (martedì → venerdì)

- [x] ✅ **B1. La caccia sistematica ai numeri tranquilli.** Chiusa il 02/08, e
      il numero che conta è il **rapporto segnalati/veri**: sette giri di
      affinamento, dal primo cercatore (1.127 segnalati, illeggibile) al
      finale — **16 segnalati, 12 veri, 3 su 4**. Il 01/08 un controllo era
      stato scartato con 2 veri su 8: qui il rapporto è invertito.
      Perimetro dichiarato: 7 moduli dati, **16.584 righe**. Punti per app:
      campo 2 · conti 4 · flotta 3 · scudo 0 · sentinella 1 · terra 6 · genesi 0.
      I due che pesano di più, misurati: `apertoDi` legge una fattura da mille
      euro come **saldata** (`+null` fa 0 e `Number.isFinite(0)` è true), e
      `giorniFraDate` dà **60 giorni** su una scadenza al **30 febbraio**.
      Scelta di consegna: **stampa e dichiara**, non fa cadere la CI sui punti
      nuovi — con un falso su quattro una regola che ferma un cantiere verrebbe
      spenta. Pretende invece l'altra metà, quella senza rischio: nessun punto
      dichiarato che non si presenta più. *(Testo originale:)* La
      `sonda-vuoto` esiste già e ne dichiara sette: va estesa a cercare il
      **pattern** — `+null`, `|| 0`, `Number.isFinite(0)`, una media senza
      denominatore, un rapporto con numeratore e denominatore su periodi
      diversi — e a **contare quanti ne trova in ognuna delle sei app**. Il
      numero è la misura del lavoro che resta.
- [x] ✅ **B2. Chiusa il 02/08 — ma i due difetti del mandato erano GIÀ chiusi.**
      Corretti il 01/08 alle 23:05 e 23:08 (`b84c594`, `3cfef1d`), con le prove:
      questa riga era un **«non c'è» scaduto**, scritto dal kickoff arrivato
      *dopo* le correzioni. È esattamente il caso descritto in CLAUDE.md —
      rileggere il documento non basta, perché il documento è la cosa vecchia.
      Quello vero, trovato dal cantiere e vivo in HEAD, era un altro: `ppvLimit`
      risponde `null` per **due** ragioni e la scheda le raccontava tutt'e due
      come «frequenza illeggibile», mandando a correggere il campo giusto.
      Ora `ppvSenzaSoglia` le distingue e `ppvLimit` la chiama invece di
      ripetere le guardie. Le soglie USBM/DIN **non sono cambiate**: impronta su
      12 norme × 20.025 frequenze, `sha256` identico prima e dopo.
      E il secondo difetto **non era raggiungibile**, dimostrato invece che
      dichiarato (6.700 insiemi costruiti apposta + il confine analitico): non è
      stata inventata una correzione per un caso che non esiste.
      *(Testo originale:)* un
      **codice di norma sconosciuto** prende in silenzio la soglia residenziale
      (l'etichetta e il numero raccontano due cose diverse), e `sitoFit` scrive
      **`r2: 0`** dove r² non è calcolabile.
- [ ] **B3. Genesi continua a uscire dalla pagina.** ⏱️ *11/09, tredicesima
      fetta (G31): **151** nella pagina, **47** a una o due variabili, **55** «il
      numero che conta» — `node apps/deepwork-id/tests/genesi-estraibili.mjs`.
      ⚠️ Delle 47 a una o due variabili quasi tutte sono ormai legami di una
      riga: la prossima fetta si cerca fra le 3-5 e le 6-10 (44 funzioni), con
      il cambio di firma.*
      ✅ **12/09 (unità 121): la fetta di mezzo era invisibile, e adesso non
      lo è più.** `genesi-estraibili.mjs --elenco` stampava solo gli estremi
      (0, 1-2, 11+): le 44 funzioni «da cercare» non avevano un nome da aprire,
      e chi voleva continuare doveva rifarsi il censimento a mano. Aggiunta la
      stampa delle due colonne di mezzo (3-5, 6-10), stesso stile delle altre.
      Apertane una a mano: `_sitoParseCsv` risultava legata a quattro variabili
      del modulo («n, t, d, g»), ed era un falso positivo del tokenizzatore
      dello strumento — quelle lettere sono dentro le regex della funzione
      (`/\r?\n/`...) e nomi locali di ALTRE funzioni della pagina, presi per
      variabili del modulo dalla sua euristica sull'indentazione (dichiarata
      e accettata: «sbaglia nel verso prudente»). Letta a mano: pura, chiama
      solo `leggiCsv` di `shared/`. Trasloco in `genesi-data.js`, parola per
      parola, nessun cambio di firma (2 nuove prove in `run-kpi.mjs`, fondo di
      `genesi-data.js` alzato 127→128, tabella di `docs/DEVELOPMENT.md`
      corretta 151→150 / 20→19 nel bucket 3-5). Mappa di Genesi: **150**
      funzioni nella pagina, **55** ancora «il numero che conta» (invariato:
      era già contata, solo nel bucket sbagliato).*
      ✅ **12/09 (unità 122), stesso giorno: seconda della fascia,
      `_sentCell`.** Stessa famiglia esatta di `_sitoParseCsv` — legata a
      quattro variabili del modulo («r, n, t, g») per lo stesso falso
      positivo (lettere dentro `/[\r\n\t]+/g`), pura alla lettura. Trasloco
      accanto a `_sentNum`, che già viveva in `genesi-data.js`; portato con
      lei il commento storico sulla terza copia debole di `csvCell` che
      questa funzione correggeva. 1 nuova prova di comportamento +
      aggiornata quella "sono USCITE dalla pagina" per coprire tutt'e tre;
      corretta anche `i tre file che escono chiamano DAVVERO csvCell`, che
      cercava la vecchia definizione nella pagina — ora legge
      `genesi-data.js` per quel terzo export. Fondo di `genesi-data.js`
      128→129, tabella di Genesi 150→149 / 19→18 nel bucket 3-5. Mappa di
      Genesi: **149** funzioni nella pagina.*
      ✅ **12/09 (unità 124), stesso giorno: `esplCardHtml` e `innCardHtml`,
      una veste NUOVA dello stesso falso positivo.** Marcate legate a dieci o
      più variabili del modulo, ma stavolta non per una regex: per il
      CONTENUTO DELLE STRINGHE della funzione (`'ritardi '`, `"es-nome"`),
      spezzato dal tokenizzatore sui trattini e sugli apici. Lette a mano:
      pure, costruiscono solo HTML dall'oggetto di catalogo che ricevono.
      Traslocate accanto a `scegliDaCatalogo`, che produce l'oggetto che
      entrambe consumano; 2 nuove prove in `run-kpi.mjs`. Effetto collaterale
      trovato e corretto: il conto del "contagio" in
      `docs/LA_STRUTTURA_DEL_CORE_SCRITTA_SEI_VOLTE.md` (quante classi del
      foglio condiviso Genesi ha già nel suo markup) leggeva solo
      `genesi.html` — spostando le due funzioni il numero scendeva di 4 senza
      che una classe fosse sparita dalla pagina resa, solo dal testo che la
      dichiara. `numeri-nei-documenti.mjs` ora legge anche `genesi-data.js`
      per quel conto. Fondo di `genesi-data.js` 129→131, tabella di Genesi
      151→147 totali, 55 estraibili invariati. Nessuna iniezione di
      controprova cita queste due funzioni (verificato con
      `iniezioni-fresche.mjs`, 559/559).*
      ✅ **12/09 (unità 126): «Carica per un obiettivo di pezzatura», la
      prima vera funzionalità nuova su Genesi da quando il fondatore ha
      chiesto di concentrarsi solo su questa app.** Nuova funzione
      `caricaDaX50Target` (inversione del modello Kuz-Ram: x50 target →
      kg/foro necessari, con `fuoriDominio` dichiarato per il lato basso
      del dominio), bottone e modale nella scheda 2D, proiezione MIC/PPV
      col verdetto di sicurezza già in uso altrove. Consolidate nel farla
      due duplicazioni preesistenti (`ppvDaSd`; un punto su cinque di
      `rwsEffettiva`/`PENALITA_ACQUA`, gli altri quattro dichiarati non
      toccati). Trovato e corretto un difetto vero: il primo tentativo
      scriveva il campo con `class="dw-input"`, orfana al 100% perché
      Genesi non carica il foglio condiviso che la definisce (CSS locale
      con `.modal-body input`) — presa da `classi-orfane.mjs`, invisibile
      allo screenshot (un selettore generico copriva comunque lo stile).
      Verificato end-to-end col browser (caso normale e casi limite).
      +7 test netti in `run-kpi.mjs`, fondo di `genesi-data.js` 131→137,
      totale prove senza rete/browser 3.399→3.406, giro completo
      3.857→3.864 (tutti i numeri rimisurati, non ricopiati).
      ⛔ **Prossimo passo atomico**: `caricaDaX50Target` non ha un tetto
      per x50 target sub-millimetrici (produce un numero enorme senza
      avviso, dichiarato nel codice, non nascosto). La ricerca di fianco
      (`docs/RICERCA_CONTINUA_GENESI.md`, 2026-09-12) trova che nessuna
      fonte tecnica dichiara un tetto sul powder factor, ma la curva di
      Rosin-Rammler sottostante è dichiarata precisa solo 10-1000 mm: il
      vincolo reale è dimensionale, non sul powder factor. Si decide e si
      implementa `fuoriDominio` su quel range (x50 target < 10 mm →
      segnalato), sul modello di quella già esistente per il lato basso —
      non un numero inventato.*
      ✅ **12/09 (unità 127): fatto, e il vincolo è SIMMETRICO — trovato
      misurando prima di implementare, come pretende questo file.** Il
      dominio dichiarato dalla ricerca (Rosin-Rammler, 1-100 cm) ha due lati,
      e il lato grossolano (x50 > 100 cm) NON è sempre coperto dai due clamp
      di `fragKuzRam` — misurato un caso reale (maglia della scheda
      validatori, x50=120cm) con kg=5,8 e pf=0,055, cioè sopra tutt'e due le
      soglie che avrebbero dovuto proteggerlo. `caricaDaX50Target` ha adesso
      due bandiere distinte, `troppoFine` (xt<1) e `troppoGrossolano`
      (xt>100), entrambe dentro `fuoriDominio`; la pagina mostra il messaggio
      giusto per ciascuna (mai "prova un obiettivo più fine" a chi ha già
      chiesto un obiettivo troppo fine — l'errore opposto sarebbe stato
      peggio di non avere il messaggio). +1 test dedicato con casi isolati
      dai clamp (misurati, non dedotti) e i due confini esatti (1 e 100 cm
      ancora dentro, appena oltre fuori); il test di round-trip sui 50.000
      casi generati è stato rimisurato: fuoriDominio 8.000-15.000 →
      18.000-24.000 (misurato 20.839), perché il generatore copre già
      x50 fino a 155cm. Verificato col browser: i tre messaggi (fine,
      grossolano, normale) tutti corretti. Fondo di `genesi-data.js`
      invariato (137: `troppoFine`/`troppoGrossolano` sono campi dello
      stesso oggetto restituito da una funzione già contata, non funzioni
      nuove). Totale prove senza rete/browser 3.406→3.407.*
      ⛔ **12/09 (unità 128): il prossimo passo dell'unità 127 era SBAGLIATO
      — proponeva di costruire una funzione già fatta.** Prima di scrivere
      il codice di "P0.2 Signature-hole" un `grep` l'ha trovata già scritta,
      testata (2 test/40 asserzioni) e wired in pagina (`ondaDaCsv` +
      `sommaRitardata`). Controllando per lo stesso motivo il resto di
      `docs/GENESI_ROADMAP_COMPETITOR.md` (datato 21/07, mai riverificato):
      anche P0.1 (riconciliazione foro per foro, `confrontoPerForo`) e P1.1
      (burden reale dal 3D, `distanzaDaSpezzata`/`h.burdenVero`) erano già
      fatte — tre gap su sei, e la Sintesi del documento chiamava ancora la
      riconciliazione "il gap più grande". Documento riscritto (non solo
      annotato), cronologia dichiarata. Nessun codice toccato. Il gap vero
      rimasto: P2.1, la pezzatura misurata da una foto del cumulo.*
      ✅ **12/09 (unità 129): import rilievo di deviazione fori (boretrack),
      il P1.1 residuo indicato dall'unità 128.** `deviazioneForiDaCsv` legge
      un CSV `foro/id_foro;dx_m;dy_m` (deviazione MISURATA del piede, non
      simulata); `burdenVeroDaRilievo` ricalcola il burden vero — stessa
      geometria di `simulaPerforazione` (fila per fila, la fila davanti
      nelle sue posizioni vere) ma su UNA realizzazione sola, quella
      successa davvero, non centinaia di sorteggi statistici. Bottone e
      pannello nella scheda 2D, verificati col browser (nessun errore di
      pagina, tre fori misurati su dodici, scarti e colori corretti).
      ⛔ **Prima di scrivere codice**: l'abbinamento foro↔riga era già scritto
      dentro `confrontoPerForo` (la riconciliazione carica, unità precedenti)
      ed è stato ESTRATTO (`abbinaForiRighe`, con due lettori passati da chi
      chiama) invece di essere ricopiato — la regola "una copia nasce da una
      firma troppo stretta". Le tre prove esistenti di `confrontoPerForo`
      restano verdi INVARIATE dopo l'estrazione: è la controprova che il
      comportamento non è cambiato. +3 test netti (abbinamento diretto, CSV,
      burden su due file di fori con la fila davanti nelle posizioni reali e
      il foro senza rilievo dichiarato non misurato — mai un burden inventato).
      Fondo di `genesi-data.js` 137→140 (`abbinaForiRighe`,
      `deviazioneForiDaCsv`, `burdenVeroDaRilievo`), scomposizione condivisa
      301/301→304/304, totale prove senza rete/browser 3.407→3.410.*
      ✅ **12/09 (unità 130): decisione P2.1 registrata, NON presa.** Il
      documento `docs/GENESI_FRAMMENTAZIONE_DA_FOTO.md` (già pronto, con le
      fonti) chiude da solo con "serve la tua decisione": tocca come Genesi
      si presenta ai clienti (misura assistita onesta vs. rischio di far
      sembrare una stima una misura), non solo la tecnica. Registrata come
      decisione #28 in `docs/DECISIONI_WEEKEND.md` (14→15 aperte), con la
      raccomandazione già scritta. Nessun codice toccato.
      ✅ **12/09 (unità 131): le ultime quattro copie della penalità RWS
      chiuse.** Le quattro occorrenze inline di
      `{Nulla:0.70,Bassa:0.40,...}` dichiarate ma non toccate dall'unità
      126 sono state sostituite con `PENALITA_ACQUA` (già esportata).
      Confermato value-identico, nessun cambiamento di comportamento
      (screenshot e numeri invariati).
      ✅ **12/09 (unità 132): tre banchi browser di Genesi non aspettavano
      abbastanza lo splash d'avvio.** Una verifica di qualità di routine
      (`genesi-numeri-tranquilli.mjs`) ha dato 30 falliti su 35, tutti
      "navigato → scr-home" invece che sulla schermata giusta. Misurato con
      `elementFromPoint`: `DIV#splash` resta sopra i bottoni fino a 15-20s
      in questo ambiente (senza GPU, la scena 3D iniziale è lenta), non i
      ~1,85s del suo timer. **Non una regressione**: stesso risultato sulla
      worktree del commit precedente a tutta la sessione. Stesso difetto in
      altri due banchi (`genesi-frasi-limite.mjs`, `genesi-foglio-in-
      cava.mjs`, quest'ultimo si schiantava). Corretto in tutti e tre:
      il click si riprova ogni 400ms per un tetto di 25s invece di
      aspettare una volta sola. Risultato, con le controprove riverificate:
      5/35→35/35, crash→38/38, 8/36→32/36 (i 4 restanti hanno una causa
      diversa, dichiarata non risolta — vedi checkpoint). Nessun codice di
      prodotto toccato.
      ✅ **12/09 (unità 133): gli ultimi tre dei quattro residui di
      `genesi-frasi-limite.mjs` chiusi con lo stesso pattern** (poll ogni
      400ms invece di attesa fissa) — i tre contatori della Home
      (`hgVolN`/`hgNuvN`/`hgNuvole`, dietro `await genesiData()` che prova
      prima una modalità "live") e un toast. 32/36→35/36, controprova
      confermata.
      ✅ **12/09 (unità 134): l'ultimo banco della famiglia,
      `genesi-struttura.mjs`.** I suoi 4 falliti (consenso bloccato, Escape
      che non chiude, campo "salva la volata" introvabile) sembravano tre
      difetti diversi ed erano la stessa causa: `$('disclaimerChk')
      .onchange=...` (riga ~4838) non ancora assegnato quando il banco
      spuntava la casella. Stessa cura (attesa attiva di `#splash`).
      14/18→18/18, controprova confermata (4/18 attese sullo stato
      pre-migrazione). **Con questa si chiude la famiglia "splash lento" su
      tre dei quattro banchi: 66 falliti pre-esistenti sanati, tutti la
      stessa causa unica, nessuna regressione (stesso esito su una worktree
      del commit precedente a tutta la sessione).**
      ✅ **12/09 (unità 135): il quarto banco chiuso davvero — la diagnosi
      dell'unità 134 sul residuo isolato di `genesi-frasi-limite.mjs` era
      SBAGLIATA.** Il fallito «✓ Volata importata: 1 foro» era stato
      attribuito a un "ordine di intercettazione di `window.toast`":
      rimisurato, `window.toast` viene assegnato prestissimo (script
      classico `defer`, prima del modulo lento). La causa vera è la
      STESSA famiglia — `$('fileIn').onchange=...` (riga ~3053) assegnato
      durante lo stesso avvio sincrono lento, e il banco sparava il file
      SUBITO dopo `apri()`, prima che quel gestore esistesse: un evento nel
      vuoto, non un'attesa troppo corta. Stessa cura (poll su `#splash`).
      35/36→**36/36**, controprova confermata (16 prove cadute con gli 11
      difetti rimessi). **La famiglia "splash lento" è chiusa senza
      residui su tutti e quattro i banchi Genesi coinvolti.**
      ⏱️ *Numeri rimisurati
      l'**09/08** lanciando `copertura-funzioni.mjs` e `genesi-estraibili.mjs`,
      non a memoria — ed erano di nuovo invecchiati: la riga diceva **171**
      funzioni nella pagina e sono **166**, e **87** estraibili quando sono
      **82** (57 leggono una o due variabili del modulo e si portano fuori
      passandogliele, 6 scrivono nel DOM con `$(...)` e restano dov'è giusto
      che restino, 25 ne leggono più di dieci e lì è un rifacimento).*
      ⚠️ È la **terza** rimisurazione di questa stessa riga in tre giorni
      («186 → 174» il 04/08, **171** il 06/08, **166** oggi), e ogni volta il
      numero era sceso senza che nessuno lo aggiornasse: un conto che si muove
      da solo va **derivato da un comando**, non ricopiato — la riga adesso
      dice **quale** comando.
      Le altre **84** non sono un trasloco: sono una decisione di architettura,
      e vanno chiamate così invece di finire in una stima ottimistica.
      È l'unico pezzo di prodotto che vive quasi tutto fuori dalla portata
      delle prove.
      ✅ **SECONDA FETTA, 09/08: `computeMIC` → `micFinestra(holes, kg)` (blocco
      G11).** MIC è la **massima carica che parte dentro una finestra di 8 ms**,
      cioè la testa della catena più delicata dell'app:
      `MIC → distanza scalata recDist/√MIC → PPV prevista K·SD^(−β) → confronto
      con il limite di norma`. Sbagliarla non produce un difetto grafico:
      produce un «sotto soglia» su una volata che sotto soglia **non è**. Ha
      otto punti di chiamata, fra cui il foglio stampato, il CSV e il piano di
      innesco XML che leggono software di terzi.
      Le prove nuove fissano tre comportamenti che leggendo il codice si
      deducevano male: il bordo della finestra è **aperto a destra** (due fori a
      7,999 ms contano insieme, a 8,0 esatti no); un foro **senza `tDet` vale
      0**, quindi una volata di cui nessuno ha calcolato la sequenza risulta
      tutta simultanea — che è il verso **prudente**, e va bene così; e
      `holes: null` solleva invece di rispondere un numero.
      ⚠️ **Il conto delle funzioni NON è sceso (163 → 163), e la ragione è una
      misura, non una scusa**: nella pagina `computeMIC` resta come **legame**
      fra lo stato del progetto e la funzione pura
      (`return micFinestra(D2.holes, D2.kg);`), esattamente come `interpFronte`
      per `interpProf` — un punto di legame solo invece di ripetere
      `D2.holes, D2.kg` in otto punti di chiamata, che sarebbe la
      «copia da firma troppo stretta» al contrario. Quindi **`genesi-estraibili`
      conta le DICHIARAZIONI, non la logica**, e un trasloco-con-legame gli è
      invisibile: la misura che vede il lavoro è **189 → 38 caratteri** di
      logica nella pagina, e `t0+8` che nel file compare adesso **0 volte**.
      ✅ Trasloco provato **parola per parola**: la vecchia implementazione
      estratta dal file, non riscritta a mano, messa accanto alla nuova su
      **20.000 casi generati** più 4 di bordo → **0 divergenze**.
      ✅ Sette iniezioni, ognuna fa cadere la sua prova — compresa quella
      anti-trappola, che non si accontenta del **nome** (che nella pagina resta)
      ma pretende che sia sparito il **corpo**.
      ✅ **CHIUSO LO STESSO GIORNO (`6188cdf`), e il conto è cambiato in
      corsa.** `micFinestra` risponde **`null`** quando non c'è niente da
      contare, `micSenzaConto` dice **perché**, `esitoMic` dà il verdetto — e
      sono gemelle esatte di `ppvSenzaSoglia`/`ppvLimit`/`esitoAirblast`, che
      stanno trenta righe più su nello stesso file: convenzione **ripresa**, non
      inventata.
      ⛔ **E metà del lavoro sta nei LETTORI, per una misura che ha ribaltato la
      priorità**: il difetto di partenza vale **7,3×**, ma un `null` **non
      letto** vale **199×** — 0,12 mm/s invece di 23,95 — e l'airblast scende da
      135,4 a 104,5 dB(L). Una bandiera che non legge nessuno non protegge
      niente (regola 20), e col flag importato e non letto `run-stile` cade a
      316. Sette lettori sistemati e **aperti davvero premendo i bottoni**: il
      CSV della scheda volata, il **piano d'innesco XML** (era
      `<MaxInstantCharge>0.0</>` — il file che legge un software di terzi,
      adesso elemento vuoto con `status="non-calcolabile"` e il commento «non
      usare per programmare i detonatori»), il foglio stampabile, il CSV che
      attraversa verso **Sentinella**, la scheda validatori, `sitoGrafico` e la
      riconciliazione.
      ⚠️ Due stesure **bocciate in scratchpad** prima di scrivere nel modulo, e
      valgono: `if(!H.length)` lascia in piedi il **secondo** numero tranquillo,
      quello nel ramo dei fori **pieni**; e `Number.isFinite` **non basta**,
      perché `+null` fa **0**, che è finito — il `null` va nominato per nome.
      ⚠️ Uno zero **misurato** resta `0`: è un fatto, non un'assenza.
      ⛔ Nessuna soglia toccata (133 dB(L), curve USBM/DIN, K e β).
      ⏱️ **Resta aperto e dichiarato**: `k.qtot` porta lo **stesso zero** — col
      `kg` illeggibile la scheda scrive «Carica totale (kg);0». Alimenta costi,
      margine e €/m³, quindi è un cantiere suo.
      ⛔ **IL TESTO QUI SOTTO È COM'ERA QUANDO IL DIFETTO ERA APERTO** —
      `computeMIC()` su un progetto **senza fori disegnati** risponde la carica
      di **un** foro, cioè il valore più basso possibile, cioè la PPV più
      tranquilla. Misurato sul progetto di partenza (60 kg/foro, recettore
      300 m, K=1140, β=1,6): 12 fori sullo stesso ritardo → MIC 720 kg → PPV
      **23,95 mm/s**; nessun foro → MIC 60 kg → PPV **3,28 mm/s**, cioè
      **7,3 volte più bassa**. È «l'assenza di un dato non è un dato
      favorevole» nella sua forma classica, sul numero con cui si decide se una
      volata si può sparare.
      **Raggiungibilità misurata**: cinque punti di chiamata generano la maglia
      prima, ma **otto chiamate a `computeKPI()` no** — `cmpSave`, il CSV,
      `_riconCampoHtml`, `riconRender`, `riconSave`, `sigRender`, `volSnapshot`,
      `simulaPerforazione`. La cura giusta è `null` («non calcolabile») con i
      lettori che lo sanno leggere, ed è **un cantiere a sé**: la prova nuova
      intanto lo **fissa e lo nomina** invece di lasciarlo dedurre.
      ✅ **PRIMA FETTA PORTATA FUORI il 09/08: `interpProf` (blocco G9).**
      166 → **165** funzioni nella pagina, e il numero è di nuovo **derivato**
      dal comando, non ricopiato. Non è la più grossa: è quella che **pesa di
      più**, perché dice di quanto il fronte si scosta dal piano verticale a una
      certa distanza, e da lei dipendono la posizione dei fori sul disegno 2D e
      la **burden reale** di ognuno — quanta roccia ha davanti — che è il numero
      con cui si decide una carica. Nella pagina **nessuna prova poteva
      chiamarla**; adesso ne ha **cinque**, e la quinta è quella che conta:
      *«è USCITA dalla pagina, non copiata»*, cioè la trappola del trasloco che
      lascia la vecchia copia dentro e importa anche la nuova — la pagina
      userebbe la sua e le altre quattro blinderebbero una funzione che nessuno
      chiama.
      ⚠️ **Trasloco, non miglioria**: il corpo è arrivato parola per parola.
      Quello che è cambiato è che adesso il suo comportamento è **scritto**
      invece che dedotto — profilo vuoto → 0, fuori dal rilievo **non si
      estrapola** (estrapolare la quota di un fronte oltre dove qualcuno è
      andato a misurare vorrebbe dire inventare la roccia), l'ordinamento si fa
      **dentro su una copia**, e due punti sulla stessa `x` non producono `NaN`.
      ⛔ **E IL CENSIMENTO È OTTIMISTA, misurato aprendo la sua lista.** Fra le
      «25 che si portano fuori come sono» ce ne sono che **non vanno in un
      modulo dati**: `nomeCampoD2` fa `el.closest('label')` (prende un elemento
      del DOM come **argomento**, quindi il filtro sul `$(...)` non la vede),
      e `skyTexture`/`softTexture` creano una `<canvas>`. Il criterio «nessuna
      variabile del modulo e nessun `$(...)`» è giusto per dire *dove vive lo
      stato*, non per dire *dove può vivere la funzione*: la seconda domanda —
      **tocca il DOM in qualunque modo, anche ricevendolo?** — non è ancora
      nel righello, ed è dichiarata qui invece di far credere che le 25 siano
      25.
      ✅ **SECONDA FETTA, blocco G10: `_sentNum` e `isoColore`.** 165 → **163**
      funzioni nella pagina, `run-kpi` 1928 → **1932**. Tutt'e due decidono
      qualcosa che **esce** o che si **guarda**, e nessuna prova poteva
      chiamarle:
      · `_sentNum` scrive i numeri nel file che Genesi consegna a
        **Sentinella**, e porta il principio del fondatore dentro un file che
        passa fra due app: un valore che non si legge esce **vuoto**, non «0»
        — uno zero in una colonna di PPV si leggerebbe «misurato, ed è zero».
        La prova che dà senso a tutte le altre è quella sullo **zero vero**,
        che deve restare «0»: se anche lui uscisse vuoto la regola non
        distinguerebbe più le due cose. E l'arrotondamento a quattro decimali
        non è cosmetico — senza, `0,1+0,2` finirebbe nel CSV come
        `0.30000000000000004`;
      · `isoColore` dà il colore di un'isocrona, con saturazione e luminosità
        che **calano** insieme: si prova la monotonia, non i tre numeri.
      ⚠️ **E la seconda domanda ha già scartato un candidato**, che è la prova
      che serviva scriverla: `riconStorico` legge `localStorage`, quindi nel
      modulo non ci va — e il commento della pagina lo diceva già («restano qui
      `riconStorico`, `riconSave`… che leggono `localStorage`, il DOM o lo
      stato del progetto»). Il censimento la conta fra le 25: sono **tre** i
      motivi per cui quel numero è ottimista — il DOM ricevuto come argomento,
      la `<canvas>` creata, e ora lo **stato del browser**.
      ⛔ **E ALLORA LA TERZA FETTA NON È STATA ALTRO CODICE SPOSTATO: È IL
      RIGHELLO.** Aperti a mano tutti i candidati rimasti, **quasi nessuno era
      un trasloco** — otto leggono `localStorage`, due creano una `<canvas>`,
      due maneggiano THREE, una ferma nodi Web Audio, una riceve un elemento
      del DOM. Continuare a estrarre dalla lista voleva dire lavorare dove non
      si può; correggere la lista vale per tutte le volte dopo.
      `genesi-estraibili.mjs` fa adesso la **seconda domanda** — *tocca il DOM
      in qualunque modo, anche ricevendolo, o l'ambiente del browser?* — e la
      **propaga per chiamata**, perché senza propagazione rispondeva di no a
      metà dei colpevoli (`sitoLegge` chiama `sitoStore`, `gvv` chiama
      `gLeggi`).
      **Effetto sui numeri, che è il punto:** «si portano fuori come sono»
      **23 → 6**, ed estraibili in totale **81 → 62**. Delle 6 rimaste, aperte
      una per una, **solo `_sentOggi` è davvero pura** — ed è un alias di una
      riga di `shared/`, quindi non serve. **La colonna è esaurita**: il
      cantiere che resta sono le **56** che leggono una o due variabili del
      modulo, cioè un **cambio di firma**, non un trasloco.
      ⚠️ E il righello **dichiara quello che ancora non vede** invece di
      stringere a metà: le tre cause rimaste (uno stato in un `let` che
      l'euristica salta, un oggetto THREE ricevuto come argomento, una funzione
      di libreria) non si distinguono senza sapere i **tipi**, e un righello «un
      po' meno sbagliato» è peggio di uno che dichiara il suo dubbio — regola
      già pagata su `contrasto.mjs`.
      ✅ **13/09 (G35): `measureGeom2D` → `misuraGeom2D`, la prima estrazione
      dalla fetta di mezzo dopo la pausa per il lavoro su richiesta diretta
      del fondatore (DXF export, aggancio alla griglia).** Stessa logica
      (burden minimo, interasse fra vicini di fila, estensione della pianta),
      firma a tre parametri (`holes, Sprog, Bprog`) invece di leggere `D2` a
      mano — la pagina resta un chiamante come un altro (`return
      misuraGeom2D(D2.holes, D2.S, D2.B);`). Portato con lei il commento
      storico sul TypeError del 09/08 (`.toFixed` su un `D2.S` grezzo quando
      l'interasse manca) e la sua controprova strutturale, spostata a leggere
      `genesi-data.js` invece della pagina. 3 nuove prove in `run-kpi.mjs`
      (verificate contro il difetto: tolto il contratto `S:null` nel ripiego,
      due prove cadono da sole). Fondo di `genesi-data.js` 142→143.
      Effetto sui bucket del censimento (era un falso positivo del
      tokenizzatore: due variabili LOCALI, `o` e `minx`, prese per variabili
      del modulo): 3-5 → 17→16, una-o-due → 48→49, estraibili 56→57 su 148.
      ✅ **13/09 (G36), stesso giorno: `_puntiNuvola`, stessa famiglia di
      falso positivo alla quarta occorrenza.** Non leggeva `D2` per niente:
      marcata legata a nove variabili («lo, conta, c, locale, n, riga, a, si,
      su») per lettere e parole dentro le sue STRINGHE e i suoi commenti.
      Traslocata con lo STESSO nome, nessun wrapper in pagina — il call site
      (in `renderHome`) resta identico, importa direttamente dal modulo. 3
      nuove prove in `run-kpi.mjs`, con un caso di bordo pinnato apposta
      (`puntiRitaglio:0` NON entra nel ramo del ritaglio, perché il confronto
      è `>0` non `!=null`: senza quella prova un cambio silenzioso da `>0` a
      `!=null` passava lo stesso — misurato prima di consegnare). Fondo di
      `genesi-data.js` 143→144. Effetto sui bucket: il totale nella pagina
      scende **148 → 147** (la funzione è uscita del tutto, non lascia un
      wrapper), il bucket "6-10" scende 23→22, gli estraibili restano 57
      (una funzione già uscita non è più "da estrarre").
      ✅ **14/09 (G39-G43): 57 → 61 estraibili, questa riga era rimasta
      indietro rispetto al lavoro già fatto e già in `docs/DEVELOPMENT.md`
      — chiusa qui, non un cantiere nuovo.** Quattro traslochi in fila,
      tutti la stessa famiglia di falso positivo del tokenizzatore già
      raccolta sopra: `computeInnesco2D`→`innescoSuMaglia` (G39, 58),
      `computeRelief2D`→`reliefSuMaglia` (G40, 59),
      `computeEnergia2D`→`energiaSuMaglia` (G41, 60),
      `computeSeq2D`→`sequenzaSuMaglia` (G42, 61) — ognuno un legame di
      una riga in pagina, nessun cambio di firma. `genMaglia2D` (G43) è
      stata letta e confermata **non** un falso positivo (orchestrazione
      vera su `D2`, non solo lettura): resta nel bucket "più di dieci"
      di proposito, solo la sua parte di calcolo puro è salita
      (`generaMaglia`, dentro l'estrazione di G39-G42, non una quinta
      voce separata). **Verificato ora, non ricopiato**:
      `genesi-estraibili.mjs` dà oggi 147 totali, 53 "una o due", 37
      "più di dieci", **61 estraibili** — combacia con
      `docs/DEVELOPMENT.md`. La colonna "una o due" (53) resta il
      cantiere che serve un cambio di firma, non un trasloco: **B3 non
      si chiude da solo**, ma il numero che dichiarava è aggiornato.
      ✅ **14/09, ripreso dopo la chiusura di G47: prima fetta VERA con
      cambio di firma (`pfNominale`).** Componeva solo due funzioni già
      pure del modulo (`consumoSpecifico`, `volumeForo`): niente calcolo
      nuovo, solo l'argomento esplicito (`pfNominale(D2)` invece di
      leggere `D2` dalla chiusura) — lo stesso schema già scelto per
      ogni "legame di una riga" di questa fascia, applicato per la prima
      volta a una funzione del bucket "una o due" invece che "sei-dieci
      /più di dieci". I cinque punti che la chiamavano nella pagina
      passano ora `D2`. Due prove storiche in `run-kpi.mjs` sono state
      trovate STALE durante il trasloco (pinnavano il testo sorgente
      esatto della vecchia definizione a zero argomenti): corrette per
      leggere la nuova forma, non cancellate. 1 nuova prova diretta,
      verificata contro un difetto iniettato (argomento `prof`
      sostituito con `B`) prima di committare.
      **Verificato ora**: `genesi-estraibili.mjs` dà **154** totali, 59
      "una o due", **67 estraibili** — scesi di uno perché una funzione
      del cantiere è uscita del tutto (non un wrapper: `pfNominale` non
      esiste più nella pagina). Fondo di `genesi-data.js` 153→154.
      Restano **59** funzioni nel bucket "una o due" da cui pescare la
      prossima fetta con lo stesso schema.
- [x] ✅ **IL GIRO DEL 09/08 LETTO CON `leggi-giro.mjs` — UN SOLO KO VERO, E ERA
      GIÀ CHIUSO QUATTRO ORE DOPO.** Lettura **parziale**: il giro era ancora
      vivo quando l'ho letto, e lo strumento lo dichiara da sé («né una riga
      *USCITA* né il conto finale: il giro NON è arrivato in fondo»).
      Il denominatore, che è la parte che rende leggibile tutto il resto:
      **177 passate lette — 87 controprove (il loro rosso è VOLUTO), 90 sane**,
      **918 KO voluti tenuti fuori**, **74 righe «non ho guardato»**, e
      **KO veri: 1**.
      ⛔ Senza quella separazione il registro dichiara **919** rossi. Con essa,
      **uno**. È la ragione per cui `leggi-giro.mjs` esiste, ed è la stessa
      trappola che il 07/08 aveva fatto aprire un cantiere su dieci difetti
      inesistenti.
      L'unico KO vero: *scudo @320 «Verifica periodica · Autogru 3»: la tendina
      `#vf-ente` mostra «Soggetto pubblico o privato abilitato» tagliato — chiede
      254 px in 214*. **Chiuso da `1040c23`** lo stesso pomeriggio, cioè
      **prima** che il giro arrivasse a stamparlo: adesso la voce è «Soggetto
      abilitato» (172 px) e la parola di legge dell'art. 71 c.11 sta per esteso
      nella nota che va a capo.
      ⚠️ **E la sezione 0 va letta prima di tutto**: il giro attesta `c6694e7` e
      il branch è avanti di **37 commit, di cui 18 toccano le superfici
      misurate**. Ogni KO lì dentro è vero **a quel commit**, non adesso — e
      questo ne è la dimostrazione, non un'ipotesi.

- [x] ⛔ **B0-quater. SORVEGLIANTE E SORVEGLIATO SBAGLIAVANO INSIEME — ed è la
      ragione per cui nessun banco l'aveva mai visto.** È la scoperta più grossa
      del 09/08, e non è un difetto in più: è una **famiglia nuova**.
      `accorciaVoceTendina` di Sentinella accorcia una voce contro un budget di
      pixel. Quel budget lo calcolava `adattaVoci()` così:
      `const spazio = s.clientWidth - paddingLeft - paddingRight;` — cioè **la
      formula identica, carattere per carattere**, che `modali-dentro` usava per
      **giudicare** se la voce ci stesse. Comando: `git show b1cb14c~1:
      apps/sentinella/index.html | grep -n 'clientWidth - .*padding'` → la riga
      c'era, nel **prodotto**.
      ⛔ **Quindi il prodotto accorciava con un righello cieco di 20 px e il
      banco lo assolveva con lo stesso righello cieco.** La frase non era
      sbagliata e nemmeno la funzione: era sbagliata **la misura**, e i due si
      davano ragione a vicenda. **Un errore condiviso fra chi misura e chi è
      misurato è invisibile per costruzione** — nessuna quantità di prove lo
      trova, perché le prove sono d'accordo col difetto.
      ⚠️ Il budget vero contro quello usato: 320 px → **194** invece di 214;
      360 → 234 invece di 254; 390 → **264** invece di 284; 430 → 304 invece di
      324. L'ingombro non testuale è 48 px (28 di padding + 20 di freccia e
      bordi), e il codice ne toglieva 28.
      ⚠️ **La domanda da farsi d'ora in poi**, quando un banco assolve qualcosa
      che a occhio non torna: *il prodotto e il banco stanno usando la stessa
      formula?* Se sì, il verde non vuol dire niente. La cura è un **righello
      indipendente** — qui `tendine-nelle-finestre`, scritto separatamente, che
      infatti dà lo stesso verdetto con un pixel di scarto.
      ⛔ **E LA CORREZIONE FACILE ERA IL VERDE FALSO, sull'altro difetto.** Nel
      core il banco accusava l'etichetta «— nessuna —» (150 px in 142), che è
      **nostra**: accorciarla avrebbe fatto tornare **verde il banco** lasciando
      tagliati i due **nomi di cava** — «Cava Monte Serra» chiede 178 px, «Cava
      Valle Secca» 174 — cioè **il dato dell'utente**. La causa vera era la
      **scatola**: `.frow` è una griglia `1fr 1fr` che si ripiega solo sotto i
      360 px, quindi a 390 la tendina è larga **142**. Tolto quel contenitore
      attorno a Data e Cava: 0 tagliate su 3 a tutte e quattro le larghezze.
      ⚠️ E il limite dei 360 px **non** è stato toccato: `.frow` la usano **54
      righe** del core, quasi tutte con due campi corti che in due colonne stanno
      benissimo. Allargarlo per tutti avrebbe allungato cinquantatré moduli per
      sistemarne uno.
      ⚠️ **Regola che ne esce, piccola e cara**: quando si corregge un righello,
      si rileggono **i numeri che quel righello aveva scritto in giro** — nei
      commenti c'erano misure vecchie («289,6 contro 284 disponibili») che
      raccontavano la versione sbagliata **con la faccia della misura**.
      ✅ Soggetti guardati da `modali-dentro`, prima e dopo: core 38 modali · 176
      aperture · 3.636 elementi · 530 comandi, Sentinella 11 · 50 · 594 · 140 —
      **identici**, KO **1 → 0** su tutt'e due. Il banco è verde perché i difetti
      non ci sono più, non perché guardi meno roba.
      ✅ **E LA FAMIGLIA È CHIUSA, non solo il caso — censita subito dopo, che è
      la domanda che una famiglia nuova impone**: *quella formula cieca è usata
      altrove?* Comando:
      `git grep -n 'clientWidth *-' -- index.html 'apps/<app>/index.html'
      'shared/<x>.js' 'apps/deepwork-id/tests/browser/<b>.mjs'` (scritto con i
      segnaposto perché la stellina seguita da una barra chiude un commento).
      **Undici occorrenze, e nel prodotto ne resta ZERO che calcoli qualcosa**:
      le due in `apps/scudo/index.html` e `apps/sentinella/index.html` sono i
      **commenti** che raccontano il difetto corretto, le altre stanno nei banchi
      — e l'unica che *calcola* è in `tendine-nelle-finestre.mjs`, tenuta
      **apposta** come righello «vecchio» per stampare a ogni giro **quanto è
      larga la banda cieca**. Cioè la formula sbagliata sopravvive solo dove
      serve a misurare sé stessa.

- [x] **B0-quinquies. `#sm-cava` DEL CORE — l'altro dei due tagli, e NON è detto
      che si corregga con la parola.** ✅ *Chiuso: la correzione era **già** in
      `b1cb14c` (18:09), e la scatola era davvero il colpevole — Data e Cava
      tolte dalla `.frow`, quindi 142 → **312 px** a 390. Questa riga è nata in
      `8df983b` alle **21:29**, tre ore e venti DOPO, leggendo il commit vecchio
      (`7717de1`, 17:49): è il «non c'è» **scaduto** di `CLAUDE.md` nella forma
      peggiore — e la riga sotto, che si lamentava che il difetto «viveva solo
      in un messaggio di commit», descriveva senza saperlo anche la sua
      correzione.*
      ⛔ **E il perché dei 142 px non era «metà della riga»: era il campo
      accanto.** Chiesto alla griglia con `min-content`, non dedotto:
      `input[type=date]` ha min-content **161 px** e non sa stringersi (tre
      caselle e l'icona del calendario le disegna il browser); a 390 la riga
      vale 312 meno 9 di gap = **303**, e `1fr` è `minmax(auto, 1fr)` — la data
      si tiene i suoi 161 e alla tendina resta **303 − 161 = 142**. Predetto
      142, misurato 142. Chi divideva per due sbagliava di 9,5 px e cercava nel
      posto sbagliato.
      ⚠️ **E il difetto viveva anche a 430**, dove `modali-dentro` non guarda
      (gira a 390 e 320): lì «— nessuna —» ci stava e a essere tagliati erano i
      **due nomi di cava**. Accorciare la parola avrebbe fatto tornare verde il
      banco lasciando in piedi il taglio del **dato** — cioè la prova che la
      correzione ovvia era quella sbagliata.
      **Soggetti guardati, prima e dopo** (`modali-dentro --solo=core`): KO
      1 → **0**; aperture 176 = 176, voci 106 = 106, comandi 530 = 530;
      elementi 3642 → 3636, e i **sei** in meno sono i tre `<div>` di sola
      impaginazione moltiplicati per le due larghezze — non «vinto misurando di
      meno». Bersagli di tocco rimisurati: 6 × 4 larghezze, **zero** sotto
      44×44.

      ⏱️ *Il testo originale della riga, tenuto perché è la misura di com'era:*
      Trovato il 09/08 dal righello di
      `modali-dentro` una volta corretto: nella finestra «Nuovo sismogramma» la
      voce vuota **«— nessuna —»** chiede **149 px in 142** a 390. Da `7717de1`
      il banco è **rosso lì**, di proposito.
      ⚠️ **Sta scritto qui perché finora viveva solo in un messaggio di commit**,
      che è il posto dove le cose si perdono: `grep -c 'sm-cava'` sulla roadmap
      dava **0**.
      ⛔ **E la correzione ovvia probabilmente è quella sbagliata.** «— nessuna —»
      è **già** la forma più corta della convenzione dell'ecosistema
      («— nessun esito —», «— nessun verbale —»): accorciarla vorrebbe dire
      rompere la convenzione per sette pixel. Il numero sospetto è **l'altro**:
      la tendina è una `.finput` **a tutta larghezza** dentro una modale, e a
      390 px di schermo la sua scatola è **142**. Prima si chiede **perché è
      così stretta** — `getComputedStyle`, non deduzione — e solo dopo si decide
      fra la parola e la scatola.
      ⚠️ Il precedente da non ripetere: il 07/08 una diagnosi scritta con
      sicurezza e **dedotta invece che misurata** ha mandato il cantiere dopo a
      non provare la strada giusta.
      **Come si misura**: `modali-dentro.mjs --solo=core` deve tornare verde
      **senza che i soggetti guardati calino** (aperture, elementi, voci,
      comandi).

- [x] **B0-septies. CHE COSA DISEGNA UNA PIANTA SENZA MAGLIA.** ✅ *Chiuso il
      14/09, decisione presa dal ciclo dopo che la settimana concessa il 04/09
      è passata senza risposta — auto-decide MAI revocato per questa voce
      (a differenza della segnalazione boretrack §6, che resta bloccata sul
      fondatore).*
      **Scoperto scomponendo il lavoro, prima di scrivere codice**: i punti che
      leggono un ripiego (`||3.5`/`||3`/`||10`) sono **11+**, non le cinque
      funzioni nominate qui — e sono tutti nella pagina, non nel modulo. Farli
      convergere uno per uno era esattamente la trappola scritta sopra: bastava
      dimenticarne uno perché la pianta e i numeri raccontassero due volate
      diverse.
      **La cura è alla RADICE, non sui cinque consumatori**: `genMaglia2D` (la
      sola funzione che genera le coordinate, senza ripiego) ora si rifiuta di
      costruire una maglia quando burden o interasse non sono numeri leggibili
      — nuova funzione pura `magliaAssenteMotivo(B,S)` in `genesi-data.js`
      (blocco G37) che dice QUALE dei due manca. Con la maglia dichiarata
      assente restano zero fori, e i cinque consumatori a valle non vengono
      MAI chiamati: ciascuno ha già una guardia su «zero fori» scritta per
      altre ragioni, quindi la scelta fra le due opzioni della domanda di
      prodotto era già decisa dal codice esistente — non li si è mai dovuti
      far concordare. **Scelta A** (pianta vuota con una frase), la
      conservativa, coerente col principio "l'assenza di un dato non è un
      dato favorevole" già applicato al caso gemello (B0-nonies, l'interasse):
      il canvas e la scheda mostrano "Pianta non disegnabile: manca burden/
      interasse" invece di un vuoto muto o di una maglia proposta.
      **Verificato**: prima del difetto, `genMaglia2D` con `design.B:null`
      disegnava comunque N fori — tutti sovrapposti nello stesso punto per
      coercizione di un valore assente a zero (`c*null`, `r*null` fanno 0):
      un conteggio corretto sopra una geometria completamente falsa. Dopo, zero
      fori e il messaggio dichiarato. Gli export (piano CSV, DXF) e il report
      stampabile restano sicuri sulla maglia vuota (verificato: header-only,
      nessun crash) — mostrano onestamente 0 fori invece dei fori fantasma di
      prima, un miglioramento non richiesto dalla decisione ma non evitabile
      dato che condividono `D2.holes`.
      **Come si misura**: apri una volata con `design.B:null` (o `design.S:null`)
      — zero fori disegnati, canvas e scheda dichiarano la ragione, nessun
      valore fabbricato in nessuno dei tre punti. `run-kpi.mjs` prova
      `magliaAssenteMotivo` su tutti i casi (0/negativo/NaN/stringa/entrambi
      mancanti), col difetto rimesso (`B||3` invece della guardia) la prova
      cadrebbe perché tornerebbe a generare fori invece di dichiarare.

- [x] **B0-nonies. CON L'INTERASSE ASSENTE LA PAGINA DI GENESI *MUORE*, E IL
      MESSAGGIO CHE DOVEVA SPIEGARLO NON ARRIVA MAI.** ✅ *Chiuso il 10/08.*
      **Misurato** (server proprio, contrassegno del pid riletto, caso nei dati
      e iniezioni nella risposta HTTP — il file di prodotto mai toccato):
      con `design.S:null` la scheda validatori passa da **0 righe a 28**, gli
      errori di pagina da **1 a 0**, e il toast da **`""`** a una frase che
      **nomina l'interasse**. Sulla volata sana le 28 righe sono confrontate a
      macchina prima/dopo: `diff -u` → **identiche, non è cambiato un carattere**.
      ⚠️ *La riga diceva «29 righe invece di 0»: sono **28**, misurate tre volte.*
      ⛔ **Perché moriva `S` e non `B`, `n`, `Lm`, e non è «per caso»**: quelli
      escono dalle coordinate dei fori, che sono sempre numeri (`c*null` fa 0, la
      maglia degenera ma i `.toFixed` reggono). `Sm` era **l'unico che ripiegava
      su un dato di progetto grezzo**. La guardia scritta è più stretta di quella
      proposta — `Number.isFinite(D2.S)` invece di `Sm===null` — perché la forma
      proposta reggeva su `null` ma **non** su `''`, `undefined` o una stringa,
      che scoppiano identiche. E l'uscita «senza fori», che restituiva `D2.S`
      grezzo, è stata normalizzata: **due uscite con due contratti sono una copia
      più debole**.
      ⛔ **Il toast spostato PRIMA del disegno non era dimostrabile sul caso di
      partenza** (col `.toFixed` chiuso arriverebbe comunque): è difesa in
      profondità, la seconda lettura di «non distingue». Dimostrata a parte con
      un **guasto finto** dentro `renderScheda2D` — ordine nuovo: il messaggio
      arriva lo stesso; ordine vecchio: `"[]"`. *Una dichiarazione che dipende
      dalla riuscita del disegno è una dichiarazione che il prossimo guasto del
      disegno cancella.*
      ⛔ **E il «Rapporto S/B» non era un numero tranquillo: ACCUSAVA** — «maglia
      stretta in larghezza», cioè dava la colpa alla maglia per un campo che
      nessuno aveva compilato; il badge non poteva vederlo perché `null/3` fa
      **0**, finito, dentro la fascia bassa. Ora la domanda è sugli **operandi**.
      Il motivo «non calcolabile» non è stato ricopiato: alla riga che c'era
      mancava **un parametro** (la coda), non un gemello — `nonCalcolabile(lab,
      why, coda)` ha assorbito anche le **quattro copie a mano** già presenti
      nella stessa funzione: markup scritto **1 volta, 7 chiamanti**.
      **Prove**: 4 in `run-kpi` (2034 → **2038**). ⚠️ *Il cantiere prevedeva
      «+43»: `run-kpi` conta i `test(`, non le asserzioni. Il numero giusto
      è +4, e va scritto qui perché la prossima consegna non lo rifaccia.*
      Iniezioni: **5, tutte a segno**, 195 caratteri — e una cambia **zero
      caratteri** (uno scambio di posizione), il caso in cui la conta mente.
      ⏱️ **Restano misurate e NON toccate, per B0-septies**: con l'interasse
      assente i fori finiscono tutti a `mx 0`, quindi il MIC passa da 58 a **696
      kg** (tutti e dodici insieme) e la PPV al recettore da 6,4 a **44,0 mm/s**.
      Genesi *accusa* una volata con numeri nati da una maglia che nessuno ha
      scritto. E nel caso `design.B:null` restano «Spalla/Ø **0·Ø**» con la
      spiegazione falsa, e «Rigidità H/B» con **pallino rosso e spiegazione
      vuota**.

      ⏱️ *Il testo originale della riga:*
- [x] **B0-nonies (com'era, e resta per la MISURA — non è lavoro da fare: la
      chiusura sta più su in questo file). CON L'INTERASSE ASSENTE LA PAGINA DI GENESI MUORE, E IL
      MESSAGGIO CHE DOVEVA SPIEGARLO NON ARRIVA MAI.** ⏱️ *Trovato il 09/08
      misurando i campi di B0-sexies; **pre-esistente**, non nato oggi
      (`git show aec46eb^:apps/genesi/genesi.html | grep -n "isFinite(Sm)"` dà
      la stessa riga).* In `measureGeom2D`: `if(!isFinite(Sm)) Sm=D2.S;` e poi
      `S:+Sm.toFixed(2)` — con `D2.S` assente `Sm` diventa `null` e il
      `.toFixed` è un **TypeError**: `measureGeom2D → renderScheda2D → draw2D →
      setScreen` si spezza, la scheda validatori esce a **0 righe** invece di
      29.
      ⛔ **E il danno peggiore è il secondo**: il toast di `volataSenzaValori` —
      quello scritto apposta per dire *«un valore non si legge»* — sta nella
      riga **dopo** `setScreen('design')`, quindi non viene mai eseguito.
      Misurato: con `design.S:null` il toast è `""` e c'è 1 errore di pagina;
      con `design.B:null` (che non passa di lì) il toast compare regolarmente.
      Cioè la difesa costruita per l'assenza **è disinnescata proprio dal caso
      che deve coprire**.
      ⚠️ La correzione ovvia — `S:(Sm===null?null:+Sm.toFixed(2))` — è stata
      provata **nella risposta HTTP** e la pagina smette di morire (28 righe, 0
      errori, nessun «NaN»), ma **lascia due numeri tranquilli**: «Rapporto S/B
      **0,00**» e «Carica consigliata **~0 kg/foro**». Le due si chiudono col
      motivo già presente due righe sopra (`if(pf===null) … 'non calcolabile'`);
      la terza cosa che resta — «12 fori · **0 m** fronte» — è la maglia, cioè
      **B0-septies**, e farla a metà è la trappola dichiarata lì.
      **Come si misura**: apri una volata con `design.S:null` e guarda se la
      scheda validatori ha righe e se il toast compare.

- [x] **B0-undecies. IL CLAMP USATO COME GUARDIA FUORI DA GENESI — censito su
      cinque app, e ne sono usciti DUE difetti veri, uno dei quali sui soldi.**
      ✅ *Chiuso il 10/08.* Censimento col comando (commenti tolti, e sulle
      pagine solo il contenuto dei `<script>`): **163 clamp, 51 di forma
      sospetta, 79 ripieghi `||` su un campo utente** — scudo 15/5, flotta
      37/13, conti 53/17, terra 26/8, sentinella 32/8. Poi il verdetto uno per
      uno: **48 clamp giusti, 2 difetti, 2 candidati aperti**.
      ⚠️ **Il denominatore dichiarato ha 52 righe contro 51 clamp sospette, e la
      riga in più È il difetto di Conti**: non è una `Math.max`, è un ternario
      che le passa uno zero. **Una ricerca fatta solo su `Math.max(` non
      l'avrebbe trovato.**
      · **TERRA** — `ritmoMedioAnnuo`: `Math.max(0.5, +anni || 0) || 3`, dove il
        `|| 3` era **codice morto** (`Math.max(0.5, x)` non è mai falso).
        Svuotando «Ritmo medio su (anni)» la finestra diventava **sei mesi** e il
        riquadro «Vita della cava» passava da «restano circa 1,6 anni,
        esaurimento verso il 2028» a «**Ritmo medio non ancora calcolabile:
        servono almeno tre mesi di rilievi elaborati**» — cioè **dava la colpa
        ai rilievi**, che coprono 8,6 mesi e ci sono tutti.
      · **CONTI** — `aggiornaNetto`: `rl.ok ? rl.valore : 0`. Il commento sopra
        prometteva già «un peso che non si legge NON diventa zero silenzioso»,
        ma **solo per l'illeggibile**; l'**assente** diventava zero. Con la tara
        vuota, su «Massi da scogliera» a 15,50 €/t: netto **32,50 t** e «Valore
        della consegna **€ 503,75**» dove il vero è 18,30 t / € 283,65 —
        **€ 220,10 di troppo, +77%**, su un riquadro che prepara un documento
        fiscale. Adesso il netto dice «—» e la frase nomina **quale** peso manca.
      ⛔ **E le quattro prove su `ritmoMedioAnnuo` che c'erano già restano VERDI
      col difetto rimesso**: è la misura di quanto quel buco fosse scoperto.
      Le quattro nuove (`run-kpi` 2042 → **2046**) sono metà e metà: due sanno
      fallire, due dichiarano il contratto che **non** doveva cambiare — sono
      quelle che impediscono la «correzione facile» `+anni || 3`.
      ⚠️ **La parte di Conti non ha una prova pura, e va detto**: `nettoPesata`
      non è cambiata (è giusta), il difetto era **nella pagina** — la famiglia
      «le prove chiamano il modulo e i file li compone la pagina».
      ✅ **Il banco che lo preme è stato scritto il 10/08** dentro
      `conti-numeri-tranquilli.mjs` (nessun file nuovo: il banco di Conti c'era
      già e non guardava lì): **quattro stati del modulo pesata** — senza tara,
      senza lordo, coi due, intonso — e **otto asserzioni**, da 20 a **28 ok**.
      La controprova rimette il difetto in due pezzi e riproduce i numeri esatti
      del racconto: con la tara vuota il netto torna **«32,50»** invece del
      trattino, col lordo vuoto il campo si riempie da solo di **«0,00»**.
      ⚠️ E **due** delle otto NON cadono con il difetto dentro, di proposito:
      sono la metà che dichiara il contratto che **non** doveva cambiare (coi
      due pesi il netto resta 18,3; sul modulo intonso il riquadro tace). Un
      banco in cui cadono tutte è un banco che non distingue «non calcola» da
      «non calcola mai».
      ⏱️ **Proposta per `shared/`, non fatta**: `valoreCampo` adesso servirebbe a
      **due** app, quindi il suo posto è `shared/dw-ponti.js` con Genesi che la
      **ri-esporta** con lo stesso nome (alias, non seconda implementazione) e il
      test che pretende l'**identità**. Intanto Terra è stata corretta **senza
      copiare la funzione**: due righe di guardia in loco.
      ⏱️ **Candidato aperto, dichiarato e non misurato**:
      `apps/conti/conti-data.js` — una fattura importata **senza importo** esce
      in silenzio dall'estratto conto e dal sollecito (`apertoDi(f) > 0` la
      filtra). Serve costruire l'import CSV con la colonna vuota.

- [x] **C1. «undefined» DISEGNATO SUI FORI, E «UNDEFINED FILE» NELLA STRISCIA
      DEI KPI — visti in uno SCATTO, non leggendo il codice.** ⏱️ *Trovati il
      10/08 guardando l'immagine della schermata «Sequenza sparo» del core,
      mentre si verificava un'altra correzione.*
      Con una volata i cui fori non hanno il ritardo, il disegno 2D scrive
      **`undefined`** accanto a ogni foro lungo il fronte, e la striscia dei KPI
      sopra il pannello dice **«UNDEFINED FILE»**. È la famiglia già raccolta in
      `CLAUDE.md` — «undefined/undefined/boh» stampato a schermo in 58 punti di
      una pagina — nella sua veste peggiore, perché **non è un numero
      sbagliato: è una parola inglese in un prodotto italiano**, e chi la vede
      pensa che l'app sia rotta.
      ⚠️ **Non è la scena di prova**: la scena è stata resa realistica (numero
      della volata, fori numerati di seguito) e le due scritte **restano**. Le
      due righe della lista dei fori, invece, dicono già «—»: è di nuovo la
      stessa pagina che si racconta in due modi.
      ✅ **Chiuso il 10/08, commit `4263c6d`** — e non cercandola nel codice: una
      sonda ha camminato i **nodi di testo del DOM** e ha detto dove sono, sei
      `<text>` in `#ec-canvas` e un `<b>` in `#ec-stats`. I due punti stavano
      dove nessuna regex li avrebbe accostati (il numero di **sequenza** mai
      assegnato, e il numero di **file** della maglia).
      ⚠️ E il numero di sequenza era scritto in **due** punti del file — la vista
      del fronte e quella della galleria: l'`assert` sul numero di occorrenze ha
      fermato la sostituzione, che ne cercava una. Senza, avrei corretto **metà
      difetto** senza accorgermene, perché le due viste non si aprono insieme.
      La correzione sta in **una funzione sola** (`seqDetta`), e lo zero resta
      zero in tutt'e tre i punti: è un valore vero, non un'assenza.
      Il banco adesso lo pretende: «nessun «undefined» a schermo (0 nodi)», con
      l'elenco dei colpevoli stampato quando ce ne sono.

- [x] ✅ **B0-terdecies. FLOTTA NON AVEVA IL SUO BANCO «NUMERI TRANQUILLI» — e
      appena scritto ne ha trovati due.** *Chiuso il 13/08.*
      Non è nato da un sospetto sul codice, ma **dall'elenco dei controlli**:
      sei app su otto avevano il loro banco della famiglia, Flotta no. È la
      regola della settimana applicata a sé stessa — *un numero è sorvegliato
      solo dove il controllo ARRIVA*, e l'elenco di dove arriva va guardato
      quanto il numero.
      ```sh
      ls apps/deepwork-id/tests/browser/ | grep numeri-tranquilli
      campo · conti · genesi · scudo · sentinella · terra      (Flotta: niente)
      ```
      ⚠️ **La prima cosa misurata è stata che il MODULO non ha difetti**:
      ventotto chiamate a `flotta-data.js` con l'assenza al posto del dato non
      hanno prodotto un solo numero inventato — ogni zero tranquillo uscito era
      una decisione scritta e motivata nel file. I due difetti stavano nella
      **pagina**, dove il documento si compone, e sono **tutti e due la quarta
      copia di una regola già scritta nello stesso file**:
      · **«quanto costa un'ora»: la riga che si spezzava in due «ma».** Il
        totale si incollava davanti al perché con un `, ma ` e l'iniziale
        abbassata; funziona per quattro dei cinque `perche` di
        `costoOrarioMezzo`, e il quinto è già fatto di due parti. A schermo:
        «€ 300,00 spesi, **ma** le ore lavorate si sanno, **ma** nessuna delle
        spese che cadono in questo periodo porta il suo importo». Due «ma», e
        per chi legge una contraddizione (i 300 € ci sono: cadono fuori dal
        periodo coperto dal contatore). La **pagella**, ottocento righe più
        sotto, sullo stesso mezzo e con lo stesso `perche`, la scriveva già
        giusta. Il caso entra da un tocco: due pieni col contatore, il secondo
        col campo della spesa lasciato vuoto;
      · **«€ 0,00» sulla lista dei costi** dove l'importo non è mai stato
        scritto — `eur(null)`. La stessa decisione era già presa **tre volte**
        in questo file (il registro interventi la pastiglia non la disegna, il
        libretto scrive «costo non scritto», il CSV degli interventi lascia la
        cella vuota, col perché per esteso: *chi apre il file in un foglio
        quello zero lo SOMMA credendolo misurato*). Corretti insieme la riga,
        il CSV dei costi e le due finestre di conferma.
        ⚠️ **Onestà su da dove nasce una voce così**: dai form di Flotta non
        nasce (`grep -n "parseCostiCsv" apps/flotta/flotta-data.js` → niente;
        «Registra spesa» pretende un importo maggiore di zero; la voce
        «Carburante» si crea solo `if (v.euro > 0)`). È il record scritto
        altrove o prima — la specie di `m6` senza `tipo` e `n1` senza `stato`,
        che la dimostrazione porta apposta.
      Banco nuovo `flotta-numeri-tranquilli.mjs`: **24 passate, 0 cadute**;
      controprova **20/5** (i difetti rimessi la fanno cadere). Iscritto in
      `tutti.mjs`: esecuzioni **186 → 188**, file di banco **77 → 78**.

- [x] **B0-quaterdecies. IL TEMA CHIARO DEL CORE NON È MAI STATO MISURATO PER
      IL CONTRASTO — e la riga che lo dice porta la ragione SBAGLIATA.**
      ✅ **CHIUSO IL 04/09, rimisurato**: `contrasto.mjs --solo=core
      --tema=chiaro` sul commit `d2ed4e3b` — **455 testi misurati a 430 px, 0
      sotto soglia** (165 su griglia 25×25 per i gradienti), e con `--modali`
      **318 testi dentro 39 finestre aperte su 68** (91 aperture), 0 sotto
      soglia — le 29 non aperte sono il denominatore dichiarato dal banco,
      non un verde; 51 classi con fondo
      proprio fatte comparire e misurate, 0 sotto soglia. I 61 del 13/08 sono
      stati chiusi lo stesso giorno (inchiostri di stato per il chiaro); qui
      resta la misura che lo dice. Il tema «sole» il core non ce l'ha, e la
      riga «non misurata» per lui è vera.
      ⏱️ *Trovato il 13/08 leggendo le righe «non ho guardato» del giro del
      browser, che in questa casa si leggono PRIMA dei KO.* Il banco del
      contrasto stampa, per il tema `chiaro` e per il tema `sole`:
      > ⚠️ core non ha il tema «chiaro»: la classe viene tolta dalla pagina
      > stessa. NON misurata.
      e conta **8 superfici su 14 non misurate** in ognuno dei due temi.
      ⛔ **Per il `sole` la frase è vera; per il `chiaro` è falsa.** Il comando e
      la sua uscita:
      ```sh
      grep -n "body.light-mode{" index.html        →  7971
      grep -n "function temaChiaro" index.html     →  1340
      ```
      Il core il tema chiaro **ce l'ha** (`applyTheme` fa
      `classList.toggle('light-mode', temaChiaro())`); quello che non ha è
      `window.dwTema`, cioè l'interruttore **condiviso** che il banco usa per le
      app. Il banco chiede «questa superficie sa che cos'è questo tema?» e
      risponde giusto alla sua domanda — ma la frase che stampa dice un'altra
      cosa, e chi la legge conclude che non ci sia niente da misurare.
      ⚠️ Il tentativo precedente è **documentato nel banco** e va letto prima di
      rifarlo: appiccicare la classe non funziona, perché il programma del core
      sta in un `<script type="module">` e `applyTheme` non è su `window` — così
      il banco misurò il core in un tema che non poteva avere e sputò decine di
      KO falsi.
      **La via che regge**, ed è quella che gli altri banchi del core usano già:
      si passa dai **dati**, non dalla classe. Nel servito, `index.html:262`
      dichiara `theme:'dark'` dentro le impostazioni di partenza: sostituendolo
      con `theme:'light'` il core entra nel suo tema chiaro **dalla propria
      porta**, e `applyTheme` lo conferma invece di toglierlo. Poi si misura, e
      la riga «non misurata» resta solo per il `sole`, che il core davvero non
      ha (il suo foglio lo dichiara: «Il core ha DUE temi, scuro e chiaro»).
      **Perché conta**: è la superficie che il fondatore mostra per prima, ed è
      la stessa famiglia che l'08/08 fece passare 41 → 182 classi misurate e
      **sei difetti di contrasto veri nel core** che nessun banco aveva visto.
      ⚠️ E la lezione oltre al caso: **una riga «non ho guardato» va letta anche
      nella RAGIONE che porta, non solo nel numero.** Qui il numero era giusto
      (8 superfici non misurate) e la ragione no.

      ✅ **FATTA LA MISURA, il 13/08 — e sotto c'erano SESSANTUNO testi.** Il
      banco adesso fa entrare il core nel suo tema chiaro **dai dati** (le
      impostazioni di partenza dichiarano `theme:'dark'`; servite con
      `'light'`, `applyTheme` conferma la classe invece di toglierla), e la
      sostituzione si **conta**: se non trova quel testo il banco si ferma
      invece di misurare il buio credendo di misurare il chiaro.
      Il confronto che toglie ogni dubbio sul righello — **stessa superficie,
      stessi 451 testi, stesso banco, stesso minuto**:

      | tema | testi misurati | sotto soglia |
      |---|---|---|
      | scuro | 451 | **0** |
      | chiaro | 451 | **61** |

      Cioè a cambiare non è lo strumento: è il tema. E il meccanismo si legge
      in una riga sola del foglio — `body.light-mode` ridefinisce le
      **superfici** (`--bg`, `--card`, `--card2`, `--text`, `--muted`) e **non
      ridefinisce gli inchiostri di stato**. Un verde `#66bb6a` che sul fondo
      scuro regge, su una scheda **bianca** fa **1,9:1**: sono i «35%», «69%»,
      «31%» dell'elenco. È l'immagine speculare della lezione dell'08/08 («il
      bianco su un pieno di stato non regge»): **un inchiostro di stato pensato
      per il buio non regge sul chiaro.**
      ⚠️ **I 61 non entrano in un cantiere sulla parola del banco**: l'08/08, su
      32 KO di contrasto, **quattro erano accuse false**, tutte fra i casi a
      forbice larga. Qui la forbice è stampata accanto a ognuno — `.addbtn` ha
      **5,46**, gli altri stanno sotto 0,4 — quindi si rimisurano a mano i casi
      a forbice larga e si correggono gli altri.

- [x] ✅ **B0-octodecies. CONTI: LA FATTURA CHIEDEVA AL CLIENTE LA METÀ DI
      QUELLO CHE GLI ERA STATO CONSEGNATO.** *Chiuso il 13/08, ed è il difetto
      più caro della giornata.* `valoreDdt` — nata il 03/08 **proprio** per non
      scrivere «€ 0,00» dove non è stato misurato niente — conosceva **un solo
      fattore su due**: sapeva fermarsi sulla **quantità**, e sul **prezzo**
      lasciava lavorare `imponibileRiga`, dove `+null || 0` fa zero. Rispondeva
      `{valore: 0, calcolabile: true}`: **la bandiera alzata sul caso che quella
      funzione esiste per prendere.**
      La regola giusta era già scritta **due volte nello stesso file**
      (`prezzoDaOrdine` risponde `calcolabile:false`, e il form del DDT si ferma
      con «IL PREZZO NON DETERMINABILE FERMA IL DDT»): mancava dove il documento
      è **già salvato**.
      **La porta, misurata e non dedotta**: *Pesate → «Ri-carica copia (CSV)»*.
      `csvPesate` scrive la cella del prezzo **vuota** quando il prezzo non c'è,
      e `parsePesateCsv` la rilegge `null` **di proposito** — un file ritoccato
      a mano o uscito da un altro gestionale arriva così.
      Su un DDT da 25,6 t di pietrisco rientrato senza prezzo:

      | dove | prima | adesso |
      |---|---|---|
      | DDT stampato, colonna Prezzo | `€ 0,00/t` | non indicato |
      | DDT stampato, valore consegna | `€ 0,00` | non calcolabile, col perché |
      | Registro Pesate | `€ 0,00` | `—` · «prezzo non scritto sul DDT» |
      | CSV prospetto DDT | `0` | cella vuota |
      | **fattura differita** (1 DDT sano + 1 muto) | **374,78 €**, bandiera alzata | si ferma, e dice **quale** DDT |
      | la stessa, col prezzo scritto | — | **749,57 €** |

      Cioè si chiedeva al cliente **la metà**, e niente lo diceva. E
      `righeDaPesate` **fondeva** la riga senza prezzo con le forniture a prezzo
      zero vere: il documento raccontava come «regalato» qualcosa che nessuno
      aveva deciso di regalare.
      ⛔ **E la correzione ne ha scoperto un secondo, di quelli che nascono
      dalle correzioni**: `venditePerProdotto` ricavava un conto con
      `Math.max(0, senzaDensita − nonValorizzabili)`, che reggeva
      sull'invariante «non valorizzabile è sempre anche senza densità» — vero
      finché le ragioni erano **una**. Rotto l'invariante la sottrazione non
      diventava negativa: **faceva sparire dalla riga** le consegne che un
      valore ce l'hanno. Sbagliava nella direzione tranquilla. Adesso si
      **conta**, non si deduce.
      ⚠️ Due «€ 0,00» **misurati e non corretti, con la prova che non c'è
      porta**: la finestra «Elimina costo» (quella voce non ha nessuna riga da
      cui premere la ✕) e `csvSituazioneFatture` con `importo: null` (il form
      pretende `> 0` e l'import filtra `> 0`).
      Prove: `run-kpi` **2097 → 2103**, e la controprova rimette **cinque**
      difetti e ne fa cadere **sei su sei**. Il banco `conti-numeri-tranquilli`
      aveva un'iniezione **scaduta** per via della correzione:
      `iniezioni-fresche` l'ha presa in tre secondi (356/357 → **357/357**).

- [x] ✅ **B0-septdecies. SENTINELLA: TRE COPIE PIÙ DEBOLI, TUTTE NEL PUNTO IN
      CUI L'APP *DICE* QUALCOSA.** *Chiuso il 13/08.* I file che escono erano
      **puliti** — il CSV per l'ARPA, i ricettori, le tarature, le volate, i
      referti e il report di conformità passano tutti dal modulo, verificati uno
      per uno. I difetti stavano nelle **finestre di conferma** e nell'**unità
      di misura**:
      · **«Rimuovere il punto di misura»** mostrava la soglia scritta sulla
        scheda invece di quella che vale. È il **settimo** posto della famiglia
        di `conSoglia`. Misurato sulla dimostrazione: la riga sotto il dito
        dell'utente dice «soglia **20** · dal ricettore Confine Nord — mappale
        214», la finestra diceva «(soglia **5** mm/s)». E su un punto senza
        soglia scriveva «(soglia **—** µg/m³)», il trattino con l'unità
        accanto, dove tutta l'app dice «nessuna soglia impostata»;
      · **«Rimuovere la taratura»** accusava dove il modulo assolve: il conto
        era `stato !== "coperta"`, la **quarta** copia del ciclo che
        `contaCoperture` scrive una volta sola. Misurato: la finestra diceva
        «**4 letture** non risulteranno coperte da nessuna taratura», e il
        report dopo la rimozione dichiara **zero** scoperte e 4 «senza taratura
        da confrontare» — l'avviso rosso di un difetto che non c'è, e proprio
        sul caso che il modulo documenta come «accusare l'utente di una cosa non
        misurata». ⚠️ Nel verso opposto le due risposte coincidono: il difetto
        si vede **solo dove divergono**;
      · **l'unità letta dal campo grezzo** `m.unita` invece che da
        `unitaMisura` — in cinque punti, fra cui la prima schermata. Un punto
        senza unità entra davvero (`parseMonitoraggiCsv` chiede nome, valore e
        soglia, **non** l'unità): su quello l'allerta scriveva «**41  / soglia
        40**», cifra nuda e doppio spazio, mentre il file per l'ARPA sulla
        stessa misura scrive `36.8;µg/m³;40;Attenzione`.
      ⚠️ Un «non c'è» **dichiarato con la prova**: un punto senza soglia
      collegato a un ricettore non è costruibile dall'interfaccia (il form
      pretende la soglia e l'import filtra `soglia > 0`), quindi la frase della
      finestra «Rimuovere il ricettore» oggi non può mentire. **Non toccata.**
      Nessuna soglia di sicurezza sfiorata. Prove: `run-kpi` **2092 → 2097**,
      e la controprova ne fa cadere **4 su 5** — la quinta resta verde ed è
      dichiarato perché: è una prova di **identità** fra cinque punti, sorveglia
      che la regola resti una sola, non questo difetto.

- [x] ✅ **B0-sexdecies. TERRA: IL CUMULATO E IL RESIDUO DEL TITOLO SUL FOGLIO
      CHE VA ALL'ENTE.** *Chiuso il 13/08.* La regola c'era **nella stessa
      pagina, con la sua ragione scritta dal 07/08**: senza nessuna misura sotto
      il titolo la frase diceva *«il cumulato arriva a 0 m³ — lo 0% del concesso
      — e restano 1.200.000 m³»*, tre numeri rassicuranti costruiti sul niente.
      Il **foglio stampato** e il **CSV** quella frase la scrivevano ancora,
      identica, coi suoi numeri: leggevano `residuoFineAnno != null` invece
      della bandiera `misurabile`.
      Misurato col titolo compilato e **zero rilievi** — che è lo stato del
      primo giorno d'uso, e ci si arriva compilando la scheda Titolo e premendo
      «Stampa il riepilogo»:

      | dove | prima | dopo |
      |---|---|---|
      | schermo | `—` | `—` |
      | stampa · Cumulato a fine 2026 | **0 m³ (0% del concesso)** | non misurato |
      | stampa · Residuo del concesso | **1.200.000 m³** | non misurato |
      | CSV · Cumulato / Residuo | **`;0`** e **`;1200000`** | celle vuote, col motivo nell'etichetta |

      ⛔ **E la parte che vale più del difetto: il banco scritto apposta non lo
      vedeva.** `terra-numeri-tranquilli` costruisce l'anno cieco svuotando i
      rilievi, ma la dimostrazione dichiara `estrattoPregressoM3: 880000` →
      `misurabile` resta **vero** e la sezione non veniva nemmeno attraversata.
      Il banco sorvegliava la bandiera **per ANNO** e non quella **per TITOLO**:
      *un banco che guarda il posto giusto con la fixture sbagliata risponde
      «pulito» senza aver guardato.*
      · Minore, misurato: il **verbale** arrotondava all'unità il volume copiato
        dall'atto (`n0` → `nD`), mentre il prospetto duecento righe più su
        dichiara la regola opposta — e i decimali sono raggiungibili
        (`1.200.000,50` entra come 1200000,5).
      · Un «non c'è» **dichiarato con la prova**: una quota testuale
        stamperebbe «Quota NaN m» in tre posti, ma non ci si arriva da nessuna
        porta (`parseFrontiCsv` e il form filtrano tutt'e due). Non toccato:
        sarebbe una guardia contro un caso che oggi non esiste.
      Prove: `run-kpi` **2088 → 2092**, con la controprova che rimette le due
      forme vere del difetto e pretende che il conto delle celle scoperte salga
      da 0 a 2.

- [x] ✅ **B0-quindecies. IL TEMA CHIARO DEL CORE: DA 61 TESTI SOTTO SOGLIA A
      ZERO, e la causa era UNA.** *Chiuso il 13/08.* *Aperta il 13/08 dalla misura qui sopra.* Non sono
      sessantuno decisioni: `body.light-mode` ridefinisce le superfici e non gli
      inchiostri di stato. La correzione sta nel **blocco della palette**, non
      nei sessantuno punti — ed è la stessa forma della correzione dell'08/08,
      che diede un nome al valore (`--ink-su-pieno`) con i conti scritti
      accanto. ⚠️ Prima di toccare un colore: rimisurare a mano i casi a
      **forbice larga** (`.addbtn`, 5,46) — è lì che l'08/08 stavano tutte e
      quattro le accuse false.

      ✅ **ESITO, in tre iterazioni col confronto affiancato** (stessa
      superficie, stesso banco, stessi 451 testi):

      | | chiaro | scuro |
      |---|---|---|
      | partenza | **61 sotto soglia** | 0 |
      | 1 · inchiostri di testo nominati e scuriti | **11** | 0 |
      | 2 · i colori scritti dentro le stringhe JS, il gradiente-testo | **0** | 0 |
      | 3 · passata estetica dagli scatti + pallini di sezione | **0** | 0 |

      Gli **11** rimasti dopo la prima iterazione sono la regola «un censimento
      che cerca UN nome»: il censimento cercava `color:var(--X)` e quei colori
      stavano **dentro stringhe JS** (venti punti), in due `#ef5350` scritti a
      mano, e nel **gradiente che dipinge il testo** dei numeroni — che non è un
      colore.
      ⛔ **E il caso a forbice larga aveva la causa sbagliata scritta accanto.**
      `.addbtn` **non compare in nessuna delle 26 sezioni** del core: quel
      numero esiste solo nel campione che il banco pianta. Rimisurato a mano
      nello stesso modo: a riposo fa **6,39 / 7,15 / 6,11**, forbice 1,04, tutte
      sopra soglia. Ma `1,90:1` su bianco è **alla cifra** `#ffab00` su
      `#ffffff`, e l'unico `#ffab00` che quel bottone può avere è il suo
      `:hover`. Quindi **l'accusa era vera su uno stato reale** — col dito
      sopra, in chiaro, quel bottone era illeggibile — e la riga del banco la
      attribuiva a uno scarto **fra superfici** quando lo scarto è **fra due
      stati**. Dopo la correzione: **6,16:1**.
      **La correzione sta nella palette**: undici token nuovi col conto
      misurato scritto accanto, e nel `:root` valgono `var(--…)` — così **il
      tema scuro non può cambiare per costruzione**, ed è verificato.
      ⚠️ **Una strada scartata con la misura**: scurire `--amber` dentro
      `light-mode` invece di dare un nome nuovo. `--amber` non è solo
      inchiostro — sette punti scrivono `background:var(--amber);color:#100d07`,
      dove il nero fa **10,23:1**; scurendola al minimo che serve al testo quei
      sette scendono a **3,78:1**. Sarebbe stato lo scambio di un difetto con
      l'altro.
      · Tre ambra scritti a mano **dentro** `light-mode` erano la copia debole
        di questo token, e **nessuno dei tre passava** (3,62 · 3,62 · 2,93).

- [x] ✅ **B0-novodecies. IL CONTRASTO NON TESTUALE DEL CORE ADESSO SI MISURA —
      e il banco aveva DUE difetti del righello prima ancora del prodotto**
      (`c7ae9fdf`). *La misura è chiusa; le correzioni al core sono la voce
      **B0-duovicies** qui sotto.*
      ⛔ **Le righe «non ho guardato» erano 21 e CINQUE ERANO FALSE**: `usati`
      viveva dentro il ciclo che gira **una volta per sezione**, quindi un
      selettore che vive in una schermata sola veniva dichiarato «mai comparso»
      dalle altre venticinque. Accusava cinque voci che sono **a schermo**.
      Fatta la sottrazione dopo tutte le sezioni: **21 → 16**, verdetti
      invariati.
      ⛔ **E il censimento chiedeva «sta nel DOM?» mentre la misura guarda solo
      il VISIBILE**: un soggetto reso e mai mostrato sarebbe sparito da tutt'e
      due i conti — il buco del `.toast.success` di `CLAUDE.md`. Misurato:
      `.scad-badge.warn`, `.scad-badge.danger` e `.sitem.danger` hanno **22 nodi
      ciascuno e ZERO visibili** in tutte e 26 le sezioni. Adesso il censimento
      fa la stessa domanda della misura, e quei tre **restano** dichiarati.
      Le 16 righe classificate **con la sonda, non dedotte**: 3 sono **CSS
      morto**, 3 esistono e non si vedono mai, 10 non entrano mai nel DOM.

      | tema | elementi | dipinte | con colore di stato | righe | sotto 3:1 |
      |---|---|---|---|---|---|
      | buio | 1915 | 1739 | 135 | 50 | **1** |
      | chiaro | 1915 | 1739 | 53 | 15 | **6** |
      | sole | — | — | — | — | il core non ce l'ha, **verificato** |

      ⚠️ **Il 50 del buio è gonfiato e va detto**: 33 di quelle righe sono
      `--ink-am`/`--ink-am2`, che al buio valgono *letteralmente* `var(--amber)`
      — l'ambra di marca. Le righe di stato vere al buio sono **17**.
      ⛔ **E la controprova del banco stava per essere promossa da un prodotto
      rotto**: il core **non riceve l'iniezione** (non ha i `--bar-…`, `grep -c`
      → 0 contro 3 in Campo), quindi i suoi sei KO veri avrebbero fatto dire «✓
      so fallire» a un banco che non aveva iniettato niente — la terza delle
      cinque cause. Adesso l'iniezione si conta **per superficie**.
      ⛔ **Due verdi falsi chiusi**: `--solo=` con un nome sconosciuto e «zero
      superfici misurate» uscivano **0**. Il primo l'ho incontrato di persona
      lanciando `--solo=core`: rispondeva «0 app misurate» **ed usciva zero** —
      il banco diceva «tutto a posto» proprio mentre dichiarava di non aver
      guardato niente.
      ⚠️ **Da sapere per chi legge il giro**: col core nell'elenco le passate
      225 e 226 di `tutti.mjs` diventano **rosse** su sette difetti **veri**.
      Non è una regressione. E nel giro completo del chiaro (7 superfici, 15.213
      elementi) **le sei app sono tutte a zero**: il core era insieme l'unica
      superficie **non misurata** e l'unica **con difetti** — il costo esatto di
      un elenco scritto a mano.

- [x] ✅ **IL LAVORO DI STANOTTE VERIFICATO NEL BROWSER, sulla copia immobile di
      `904b8385`.** *13/08, 22:09.* I sedici difetti chiusi stanotte erano
      provati dalle suite `node` e dai banchi lanciati **durante** il lavoro,
      cioè su un albero in cui altri cantieri scrivevano. Rilanciati i cinque
      banchi «numeri tranquilli» delle app che nessun cantiere sta toccando, su
      una `git worktree` staccata su HEAD:
      Conti **28/0** · Terra **49/0** · Sentinella **26/0** · Flotta **24/0** ·
      Campo **92/0**. Nessuna regressione.
      ⚠️ Scudo e Genesi **non** sono stati rimisurati, ed è dichiarato invece
      che taciuto: due cantieri ci stanno scrivendo dentro adesso, e un verdetto
      preso a metà scrittura non è un verdetto (regola **B0-ter**). Vanno
      rilanciati alla chiusura di quei due.
- [x] ✅ **UN AGENTE HA DICHIARATO UN LIMITE CHE NON C'ERA, e l'ho creduto per
      trenta secondi.** *13/08.* La ricerca sull'assenza dichiarata nei file di
      scambio è tornata con **tutta la metà sul mondo `[dedotto]`** e la ragione
      in fondo: «l'accesso esterno è bloccato dal proxy». Verificata da me:
      `curl https://ec.europa.eu/eurostat/` → **403 CONNECT tunnel failed**, vero;
      ma lo strumento `WebSearch` — che è **differito** e va caricato con
      `ToolSearch` — risponde, e sulla stessa domanda ha dato **otto risultati
      veri** da `sdmx.org`. La rete c'era: mancava lo strumento.
      ⛔ La regola scritta in `CLAUDE.md`: **«niente entra sulla parola
      dell'agente» vale anche quando l'agente dichiara un LIMITE**, e il mandato
      di ricerca **nomina lo strumento e vieta l'altro**. Un documento tutto
      dedotto sul mondo sarebbe entrato con la faccia di una ricerca.
- [x] ✅ **B0-duovicies. I SETTE CONTRASTI NON TESTUALI DEL CORE — e la causa
      era UNA RIGA CHE NON C'ERA.** *Chiuso il 13/08.* `--success/--warn/
      --danger` erano dichiarati **una volta sola**, nel `:root` del buio, e
      `body.light-mode` ridichiarava solo gli inchiostri dei **testi**: nel
      chiaro una striscia `var(--warn)` restava l'ambra del buio su carta
      bianca. Adesso ci sono i tre `--bar-ok/--bar-wr/--bar-dg` — i nomi che
      `shared/dw-app-ui.css` usa già — in **tutt'e due** i blocchi di palette,
      col conto misurato accanto, e 21 sostituzioni meccaniche nei punti non
      testuali. Stessa superficie, stesso banco:

      | | chiaro | buio |
      |---|---|---|
      | prima | 9 sopra / **6 sotto** | 49 / **1** |
      | dopo | **15 / 0** | **49 / 0** |

      1.914 elementi guardati e 1.739 superfici non testuali, **invariati**; le
      regole mai comparse (il denominatore) restano **16 e 18**. I testi restano
      **450/0** nei due temi.
      ⚠️ **Il `var(--…)` va ripetuto nel blocco chiaro, e la ragione è
      MISURATA**: una custom property è sostituita **dove è dichiarata**, non
      dove è usata — scritta solo nel `:root` dà il verde del buio anche sotto
      `light-mode` (provato in Chromium, non dedotto). La controprova toglie
      **quella sola riga** e i sei KO tornano **alla cifra**: 1,74 · 2,63 ×4 ·
      2,98.
      ⚠️ **Il KO del buio non era della famiglia, e il tratto accusato non era
      il peggiore.** Era l'icona di `.tile-volata`: il banco vedeva il solo
      lampo `#ffd54f` (2,45) perché **combacia per valore** con `--ink-am2`,
      mentre il corpo bianco del trivello — **sette tratti su otto** — stava a
      **2,23** e non lo guardava nessuno. La piastrella aveva già deciso il suo
      inchiostro con la misura («sull'arancione vince l'inchiostro scuro»);
      l'SVG non l'aveva seguita. Otto tratti a `currentColor`: **5,52** sul
      punto che il banco leggeva.
      ⛔ **E qui il denominatore SCENDE di uno** (135 → 134 superfici di stato),
      e va detto: quel soggetto non è a posto perché è migliorato **e**
      invisibile al banco — adesso è legato al colore del **testo** della stessa
      piastrella, che `contrasto.mjs` misura. Un soggetto sorvegliato male
      scambiato con uno sorvegliato bene, **non un KO fatto sparire**.
      · **NON corretto `--info`** (la striscia di serie di `.info-box`, 2,26 nel
        chiaro): il banco la dichiara decorativa, e `shared/dw-app-ui.css`
        spiega con la misura di sei app perché un livello per `--info` non è mai
        stato deciso. Il core aggiunge i **tre** che esistono e non il quarto:
        inventarlo qui sarebbe **divergere proprio nel nome che serve a non
        divergere**.
      · **NON corretti i PIENI**: sotto ci va `--ink-su-pieno` a 8,20 / 9,98 /
        5,56; un `--warn` scurito li porterebbe a **3,78**.
      · in più, due pastiglie in linea scrivevano ancora `color:#fff` su
        `--danger` (**3,49**): portate a `--ink-su-pieno`, **5,56**.

- [x] ✅ **B0-duovicies (seconda parte). LA BARRA IN ALTO SUL RAMO DEL TOCCO: il
      nome dell'utente cedeva al posto della ricerca, e le tre domande del banco
      non potevano vederlo.** *Chiuso il 13/08.* `barra-alto-indietro` dava «0 da
      guardare» sui due rami e i due temi — **e aveva ragione**: il danno stava
      tutto **dentro** i bordi. Col ramo `pointer:coarse` acceso e la pastiglia
      «NON SALVA», nome/ricerca in px:

      | | scrivania | tocco |
      |---|---|---|
      | 320 px | 47,19 / 37,81 | **23,42** / 61,58 |
      | 430 px | 117,88 / 57,13 | 85,91 / 89,09 |
      | 560 px | 153,39 / 69,95 | 122,31 / 106,27 |

      I **23,77 px** che a 320 px il nome perde sono **esattamente** quelli che
      la ricerca guadagna: non spazio sparito, spazio **riassegnato al
      contrario** della decisione scritta nel foglio. Causa:
      `.topbar-search-input{width:120px}` dentro `pointer:coarse` — un ramo che
      **fissa** invece di **scalare**, e che vince per posizione sui gradini per
      larghezza. **Stessa forma del tema del sole.** Tolto (resta
      `min-height:44px`, che è del **dito**), e il bordo della barra sotto i 360
      px portato da 8 a 4: **i due rami adesso danno gli stessi numeri alla
      cifra**, e a 320 px il nome passa da 23,42 a **53,44**.
      Misurato su **14 larghezze × 2 rami × 2 temi**: esce 0 · sovrappone 0 ·
      scorre 0, con **144 figli confrontati** per combinazione. E su 14
      superfici a una larghezza: 0, con «7 superfici senza nessuna barra in alto
      — **zero soggetti, NON a posto**» dichiarato.
      ⚠️ Il giro 7 superfici × 10 larghezze **non è arrivato in fondo**: ucciso
      dal suo `timeout` dopo 30 minuti. **Detto invece che lasciato credere.**
      · **QUARTA DOMANDA AL BANCO**, perché le tre che aveva erano cieche per
        costruzione: *dove una barra ha insieme l'identità e una ricerca,
        l'identità non può restare più stretta della ricerca.* Un **confronto
        fra due elementi**, non una soglia in pixel che invecchia col carattere
        e con la lingua. Controprova: rimessa la larghezza fissa, cade **8 volte
        su 10** larghezze.
      · **UN'ECCEZIONE DICHIARATA E SORVEGLIATA**: a 320 px sul ramo del tocco
        la casella è **39,56×44** invece di 44×44. Quel `width` fisso faceva
        **due mestieri** — la scala, che sbagliava, e il pavimento per il dito,
        che era giusto. Le due strade per riavere il pavimento sono state
        **provate e misurate**: `min-width:44px` rimette **4,44 px di
        traboccamento all'indietro sopra il nome** (cioè alla lettera il difetto
        che questo banco esiste per prendere), e `min-width:min-content` porta
        il nome a **11 px**, peggio dei 23,42 di partenza. Fra «nome 53,44 con
        casella 39,56» e «nome 23,42 con casella 61,58», la scala del foglio
        aveva già deciso. Sta in `TOCCHI_SCUSATI` **con la forbice 38-41 px** —
        se domani scendesse a 20 non sarebbe più lo stesso caso — e il banco
        **pretende che l'eccezione si presenti ancora**.
- [x] ✅ **B0-vicies. LA PASTIGLIA «NON SALVA» SI SOVRAPPONEVA AL NOME UTENTE —
      e la segnalazione aveva ragione sul fatto e torto sulla causa.**
      *Chiuso il 13/08.* La sovrapposizione c'era: a 430 px la pastiglia stava a
      **109,58–186** dentro un genitore che parte da **174,89** — **65,31 px
      fuori dalla scatola del padre**, **59,31 × 18 px sopra il nome**, e
      `scrollWidth == clientWidth` (430 = 430), cioè **nessun controllo
      sull'overflow poteva vederlo**.
      ⛔ **Ma non è un difetto del tema chiaro**: nel buio gli stessi numeri
      **alla cifra**. Nel chiaro si nota di più perché lì il bottone del tema è
      acceso, fondo ambra pieno, e **copre** invece di lasciar trasparire. È la
      seconda volta in una sera che un'accusa è **vera sul fatto e sbagliata
      sulla causa** (la prima è `.addbtn`): uno scatto propone, una misura
      decide — e decide anche **di che cosa** si tratta.
      · **La banda è 361→560 px**, non «430», e il peggiore è **431** (esce
        106,53), dove la ricerca risale da 74 a 130 px;
      · succede **anche senza la pastiglia**: a 431 il bottone del tema esce di
        56,81 e ne copre 44 del nome;
      · ⛔ **il ramo che conta di più non è quello che si misura per primo**:
        Chromium da scrivania **non è** `pointer:coarse`, e il blocco del tocco
        — quello che comanda su un telefono vero — **fissa** la ricerca a 120
        px. Lì il difetto arrivava fino a **320 px** (120,08 fuori, 42,77 sul
        nome), cioè proprio dove la correzione sembrava averlo chiuso.
      ⛔ **E due regole CSS non facevano niente da sempre**: le due
      `.topbar-search-input` dentro il blocco dei 360 px erano scavalcate dalla
      regola base con la **scorciatoia** `padding`, trecentocinquanta righe più
      in basso. Misurato: a 320 px `getComputedStyle` dava `padding-right:10px`.
      CSS valido, nessun errore, e **niente da leggere** — la famiglia della
      classe che nessuno dipinge.
      **Dopo**: 14 larghezze × 2 rami × 2 temi, con e senza pastiglia — **esce
      0 · sovrappone 0 · scorre 0**. Bersagli di tocco sul ramo del tocco: **0
      KO su 40**. Contrasto del core: **450 testi, 0 sotto soglia** nei due
      temi — 450 e non 451 perché a 430 px «NON SALVA» è ora un punto, e la cosa
      è **provata invece che dedotta** (a 600 px, dove il testo c'è, torna
      451/0).
      ⚠️ **Un numero provato e scartato, perché nessuno lo rimetta**:
      `flex-shrink:3` sull'identità torna a traboccare di 2,97 px a 320;
      `flex-shrink:2` porta la ricerca a 40 px sul ramo del tocco, sotto la
      soglia di un bersaglio. **4** è l'unico che dà zero a 14 larghezze per due
      rami.
      Banco nuovo `browser/barra-alto-indietro.mjs`, iscritto con **sei**
      passate: `--tocco` **legge dalla pagina** le regole `pointer:coarse` e le
      rimette in coda (31 trapiantate, **dichiarate**) invece di ricopiarle, così
      non invecchia. Controprova nei due rami: **39** e **76** casi visti col
      vecchio stato rimesso.
      ⏱️ **Arretrato lasciato dichiarato nel file**: sul ramo del tocco con la
      pastiglia accesa il nome resta 18 px a 320 — «Gi…», coi puntini, senza
      sovrapposizione né taglio. Causa: il blocco `pointer:coarse` **fissa** la
      ricerca invece di scalarla, la stessa forma del difetto del tema del sole.
      Scalarla vuol dire tagliare il segnaposto «Cerca…»: è un cantiere suo.

- [x] ✅ **B0-unvicies. IL ROSSO SCRITTO A MANO: MISURATO E *NON* UNIFICATO.**
      *Chiuso il 13/08 con un NO.* Il contrasto è stato letto sul fondo
      **renderizzato** (il velo composto sulla barra), inchiostro e fondo nello
      stesso punto:

      | | rapporto |
      |---|---|
      | buio, `#ff9a95` (il valore a mano) | **7,61:1** |
      | buio, `--ink-dg-vel` (`#ff8f8b`) | **7,05:1** |
      | chiaro (già il token) | **5,34:1** |

      Il token nel buio **peggiora di 0,56**. Passano tutt'e due la soglia, ma
      il vincolo era «se e solo se non peggiora nessuno dei due»: **la copia
      resta, dichiarata**, coi tre numeri scritti nel commento.
      ⚠️ E il commento precedente diceva «4,22:1 contro i 4,5 che servono»:
      quel numero **non si riproduce** sul fondo vero. La riga adesso chiede a
      chi lo rimette di scrivere **su che fondo** l'ha composto — un rapporto di
      contrasto senza il fondo su cui è stato composto non è una misura.
- [x] **B0-duodecies. I CLAMP DELLE TRE SUPERFICI CHE IL CENSIMENTO NON AVEVA
      GUARDATO — core, Campo, Scudo.** ✅ **CHIUSA il 04/09**: tutte e tre le
      superfici erano state lette per intero il 13/08 (Campo, Scudo, il core:
      le righe ✅ qui sotto) e la voce restava aperta solo per le due cose
      «misurate e non corrette perché non spettano a un cantiere». Quelle due
      sono adesso le **decisioni 26 e 27** in `docs/DECISIONI_WEEKEND.md`
      (Campo: lo zero dei minuti di fermo che ha due letture opposte; Scudo: la
      cella delle giornate d'assenza di un near-miss illeggibile). Una voce
      che propone un lavoro già fatto lo fa rinascere. ⏱️ *Censite il 10/08 con lo stesso
      comando delle altre cinque app (commenti tolti con `senzaCommenti`, sulle
      pagine solo il contenuto dei `<script>`).*

      | superficie | clamp | di forma sospetta |
      |---|---|---|
      | core `index.html` | 54 | **8** |
      | `apps/campo/index.html` | 3 | 2 |
      | `apps/campo/campo-data.js` | 27 | **19** |
      | `apps/scudo/index.html` | 3 | 2 |
      | `apps/scudo/scudo-data.js` | 11 | 5 |
      | **totale** | **98** | **36** |

      ⛔ **E «sospetta» vuol dire CANDIDATA, non difettosa**: sulle altre cinque
      app il rapporto vero è stato **48 giuste su 52 giudicate**, cioè meno di
      una su dieci era un difetto. Chi apre questa riga deve **leggere**, non
      correggere a tappeto.
      ✅ **Due già lette e ASSOLTE**, con la ragione, così nessuno le rifà:
      · `scudo-data.js` `giornateAssenza` — sembra la forma del difetto di Conti
        (`vuoto ? 0 : …`) ed è invece il contrario: il vuoto si controlla
        **prima** di convertire e i due significati sono separati per tipo
        (near-miss → 0, infortunio → `null`). È la **decisione 17** del
        fondatore, già costruita;
      · `scudo-data.js` `giorniAssenza:` nel normalizzatore — stessa cosa.
      ⚠️ **La forma più frequente di Campo è `Math.max(0, +x || 0)`**, cioè il
      ripiego **prima** del clamp: l'assenza esce **zero**. Non è
      automaticamente un difetto — Campo ha già `fermiSenzaMinuti` e la guardia
      `(fermi && senza >= fermi)`, cioè la **bandiera letta a valle** — ma è
      esattamente il punto in cui va chiesto *«questo zero lo ha scritto
      qualcuno?»*, una riga per volta.
      **Come si rimisura**: il comando è nella riga **B0-undecies**; qui cambia
      solo l'elenco dei file.

      ✅ **CAMPO LETTO TUTTO, il 13/08** — 29 righe in `campo-data.js` e 3 in
      `index.html`, una per una. **Un difetto vero su 32**, e conferma il
      rapporto delle altre app (meno di uno su dieci).
      · Il difetto è **`apps/campo/index.html:3523`**, il punto in cui si
        SALVANO i minuti di fermo digitati sull'anomalia:
        `Math.max(0, Math.round(+e.target.value || 0))`. Chi **svuota** il campo
        (o digita qualcosa che un `type=number` non accetta, e allora `.value`
        è «») scriveva nel database `fermoMin: 0`, e da lì in poi l'assenza non
        era più recuperabile da nessuno. È l'**unico** punto di scrittura
        numerico della pagina fatto così: gli altri 26 passano da
        `numeroDaCampo` o dalla guardia del vuoto.
        ⛔ E il danno si vedeva **sullo stesso foglio stampato**, in due
        tabelle a poche righe di distanza: la tabella delle causali scriveva
        «Guasto meccanico | 1 | **0 min**» *senza* la coda «N su M senza i
        minuti registrati», mentre la tabella della disponibilità, più giù,
        diceva già «2 fermi (**di cui 1 senza minuti**)». Il CSV delle attività
        usciva con `;0` — una misura, per chi apre il file e somma la colonna.
        La regola giusta era **già scritta in questo file**, sul campo «Persone»
        delle squadre (`3757`): vuoto o illeggibile → `null`. La solita regola
        scritta due volte, la seconda più debole.
        Prove: `run-kpi` **2054 → 2058** (sorgente del punto di scrittura,
        comportamento su quattro forme dell'assenza, le due tabelle dello stesso
        foglio, l'accordo file↔schermo su cinque valori).
      ✅ **SCUDO LETTO TUTTO, il 13/08** — 48 righe in `scudo-data.js` e la
      lettura delle ore nella pagina. **Quattro difetti**, e tutti e quattro
      della stessa famiglia: *una regola già scritta in casa, ricopiata più
      debole dove qualcuno doveva DIRE qualcosa*.
      · **Il cartellone «Giorni senza infortuni» scriveva `NaN`** — o taceva su
        infortuni che ci sono. `riepilogoInfortuni` sceglieva l'ultimo
        infortunio con `/^\d{4}-\d{2}-\d{2}$/`: una **forma**, non un valore.
        «2026-13-45» quella forma ce l'ha, e siccome `ultimo` si sceglie
        confrontando stringhe una data impossibile **vince sempre**. Misurato:
        infortunio vero del 01/06/2026 + una riga «2026-13-45» → `giorniSenza:
        NaN`, cioè il numero grande in cima alla schermata diventa **NaN** (e
        con la cornice gialla, perché `NaN >= 30` è falso) al posto di **73**.
        Nell'altro verso: tre infortuni con tutte le date illeggibili →
        cartellone «**Nessun infortunio registrato**» mentre la riga sotto
        contava «Infortuni: 3». Corretto con `dataISOEsiste` — che questo
        stesso file usa già in `cicloDss` e `parseInfortuniCsv` — più la
        bandiera `dataIgnota`, **letta dalla pagina**: una bandiera che nessuno
        legge non protegge niente.
      · **Gli indici IF/IG/LTIFR sceglievano le ore fra due registrazioni
        contraddittorie.** La pagina faceva `ORE.find(o => +o.anno === annoOra)`
        — la **prima** che capita — mentre il modulo si RIFIUTA di sceglierne
        una, con la ragione scritta: *sceglierne una cambierebbe il risultato
        senza che si veda*. Misurato con 20.000 e 45.000 ore registrate per il
        2026: la scheda in alto scriveva «IF 50,00 · IG 0,60 · LTIFR 50,00 su
        20.000 ore lavorate» e la scheda **subito sotto, sullo stesso schermo**,
        «per il 2026 ci sono DUE registrazioni di ore diverse: l'indice non si
        calcola». Con l'altro record per primo: **IF 22,22**. Sono i tre numeri
        che si portano in gara.
      · **La prognosi ancora aperta valeva «zero giorni»** nell'elenco degli
        eventi da analizzare (`+null` fa 0): l'infortunio di cui le giornate non
        si sanno *ancora* finiva sotto a uno da zero giorni misurati — proprio
        quello su cui l'ente chiede conto, che il commento della funzione
        promette di mettere per primo.
      · **Il fascicolo del lavoratore taceva su una nomina con la data di fine
        illeggibile**, col commento che dichiarava «è la stessa regola di
        `organigrammaSicurezza`»: la copia debole che si annuncia gemella.
        L'Organigramma la contava in `senzaData` dal 07/08; il foglio che si
        stampa per l'ispettore no. E la **quinta** copia era la testata della
        modale «Perché è successo».
        Prove: `run-kpi` **2058 → 2063**, ognuna col suo caso di controllo.

      ✅ **SCUDO — I CLAMP RICENSITI, il 13/08** *(passata diversa da quella qui
      sopra: là si guardava dove il documento si compone, qui i clamp)*, **e il
      censimento del 10/08 era vecchio di 33 clamp.** Rifatto sul commit di adesso: **44 clamp veri** (5 in
      `index.html` su 4 blocchi `<script>`, 39 in `scudo-data.js`), **38 di forma
      sospetta**, **zero difetti nei clamp** — in linea con le altre app. Tutti e
      44 letti uno per uno: i `|| 0` di Scudo stanno quasi sempre nei *lettori*
      delle bandiere (`descriviGiornatePerse`, `descriviLetturaNearMiss`,
      `avvisoGravitaMinima`), cioè sul valore **già dichiarato**, e il punto di
      scrittura della pagina (`giorniAssenza` dell'infortunio) controlla il vuoto
      **prima** di convertire — non è il difetto di Campo.
      ⚠️ **Allargare il censimento all'else-zero (`x ? y : 0`, che è il mirror
      del difetto di Conti) e a `?? 0` è stato provato e SCARTATO con la
      misura**, perché nessuno lo rifaccia alla cieca: da 44 a **81
      occorrenze**, e le 37 nuove sono **tutte** inizializzatori di
      accumulatore, comparatori di `sort` e mappe d'ordine — tranne
      `riepilogoIspezione.percento`, giudicata sana **con riserva e dichiarata**
      (con zero voci `completa` è già falsa e la pagina scrive «0 voci su 0»,
      cioè si dichiara da sé). L'allargamento non paga.
      · ⛔ **E IL DIFETTO NON ERA UN CLAMP: ERA IL SUO VICINO DI CASA** — trovato
        giudicando i due clamp di `indiciInfortunistici`, perché per dire se
        `giornateAssenza(i) || 0` fosse sano bisognava prima stabilire **chi
        entra** nell'anno. È la stessa forma che B0-undecies dichiara di sé.
        **Un infortunio di cui non si legge l'anno spariva da IF, IG e LTIFR
        senza lasciare una riga.** La scelta di chi entra si faceva con
        `String(i.data).slice(0,4) === String(anno)`: una **forma**. Un evento
        senza data non cade in nessun anno, quindi non è al numeratore di
        nessuna riga della serie — e `noto` restava `true`, cioè la bandiera che
        esiste per dichiarare i minimi dichiarava tutto conosciuto.
        Misurato **aprendo la pagina**, non leggendo il codice: su un registro di
        due infortuni, uno con la data e uno senza, il cartellone scrive
        «Infortuni: 2 · 14 giornate perse» e la scheda degli indici, **due righe
        più giù e sugli stessi dati**, scriveva «Anno 2026 · 1 infortunio · 10
        giornate perse · **IF 50,00 · IG 0,50 · LTIFR 50,00**» **senza dire che
        quel 50 potrebbe essere la metà del vero**: se quell'infortunio è del
        2026 gli indici sono **100,00 · 0,70 · 100,00**. Sui tre numeri che si
        portano in gara, e nel verso che **rassicura**.
        ⚠️ *Riletta il 14/08 rimisurando il modulo da me: la prima stesura
        scriveva «dove il vero è 100,00», e sarebbe una promessa che il prodotto
        non mantiene — `indiciInfortunistici` risponde **ancora 50** e deve
        farlo, perché il conto non si tocca. Verificato:*
        `IF 50 · senzaAnno 1` *con l'infortunio senza data,* `IF 50 · senzaAnno
        0` *senza. Il 100 è il valore **condizionale**, non il valore vero: a
        cambiare non è il numero, è che adesso accanto c'è scritto che non si sa.*
        ⛔ **Il conto NON è cambiato** — una soglia di sicurezza non si tocca di
        testa propria: è cambiato che chi manca si **conta** (`senzaAnno`) e si
        **dice** (`avvisoInfortuniSenzaAnno`, scritta nel modulo accanto alle
        sorelle e disegnata dalla pagina in **tutt'e due** i rami della scheda,
        compreso quello «non calcolabili» — che è dove un conteggio più basso del
        vero passerebbe per un conto onesto).
      · ⛔ **E L'ANNO LO LEGGEVANO IN DUE, CON UN COMMENTO CHE PROMETTEVA
        L'IDENTITÀ** («si legge ESATTAMENTE come lo legge `indiciInfortunistici`»):
        la copia debole **che si annuncia gemella**, la stessa forma pagata lo
        stesso giorno dal fascicolo del lavoratore. Provate a tappeto **21 forme
        della data × 4 anni**, le due letture divergevano in **una** combinazione
        sola (`"0000-01-01"` con anno 0), cioè erano gemelle per ogni anno vero.
        ⛔ **E per questo la controprova NON distingueva**: le forme passano anche
        con le due letture separate rimesse — caso **(1)** di «non distingue», i
        dati fanno coincidere la risposta giusta con quella sbagliata. La prova
        che regge pretende l'**identità sul SORGENTE** (nel corpo di
        `indiciInfortunistici` non c'è più nessun `slice(0, 4)`): è la regola di
        `shared/` applicata dentro un file solo.
      Prove: `run-kpi` **2110 → 2116**, con **5 iniezioni** di controprova che
      fanno cadere rispettivamente **4, 1, 1, 1 e 1** prova; ripristino **da
      copia**, mai `git checkout`, e ogni iniezione dichiara il soggetto toccato.

      ✅ **IL CORE LETTO TUTTO, il 13/08** — chiusa così la terza e ultima
      superficie di questa voce. I difetti non stavano nei clamp della
      geometria (una mesh che ha bisogno di una dimensione non dichiara niente
      a nessuno) ma dove il numero **finisce a schermo**:
      · **il meteo del proxy**: `(j.wind||0)*3.6` scriveva «Vento **0 km/h**»
        su un campo che il proxy non aveva mandato — e in cava il vento decide
        la polvere e se far brillare. Gli altri tre campi non avevano nemmeno
        il ripiego: uscivano «undefined°» e «Umidità undefined%»;
      · **la cronologia della cava**: «12 fori · **0 mc**» su una volata con le
        profondità mai scritte, mentre la scheda della stessa volata scrive già
        «né chili né volume». E la risposta era **in casa**: `volMc`, scritta
        insieme a `volKg` e **mai chiamata da nessuno**, a sedici righe dalla
        sua gemella;
      · **i contatori dei mezzi**: «0 ore» e «0 km» scritti in cinque punti a
        mano, e due di quei punti dicevano due cose diverse dello stesso mezzo.
        Adesso è `contatoreMezzo`, uno solo, nella forma di `volKg`/`focKg`;
      · **il contatore mai letto diventava un mezzo nuovo di fabbrica**: «Ore
        iniziali» e «Contachilometri» sono facoltativi e venivano letti con
        `parseNum0`, che del vuoto fa ZERO — e quello zero finiva **nel
        database**. Il lettore giusto (`numDaCampo`, «per i campi
        FACOLTATIVI») era in quel file da mesi;
      · **«5 ÷ 0 =» rispondeva 0**: il principio del fondatore nella sua forma
        più pura, sulla calcolatrice che l'app offre a chi è in cava.
      Prove: `run-kpi` **2063 → 2088** con quelle di Campo qui sotto.

      ⚠️ **Tre cose MISURATE E NON CORRETTE**, perché non spettano a un
      cantiere:
      · **`0` ha due letture opposte, e sono tutt'e due blindate da prove
        verdi.** Sullo stesso record `fermoMin: 0`, `minutiFermoDi` risponde
        «una misura» (e alimenta il CSV), mentre `anomalieAperte`,
        `disponibilitaTurno`, `storicoSettimana`, `registrazioniSenzaGiorno` e
        il `value` del campo dicono «non misurato». Cinque contro uno — e
        cambiare l'uno fa cadere **4 asserzioni** che difendono esplicitamente
        il verso opposto. È una **decisione di prodotto da arbitrare**. Con la
        correzione di oggi quello zero non nasce più da solo: ci arriva solo chi
        digita «0» apposta.
      · **`mediaFermiAlGiorno` dà `media: 0` dove non è stato misurato niente.**
        `fermiPerGiorno` fa entrare nella somma un guasto mai misurato valendo
        zero, e la riga non porta il conto dei «senza minuti», quindi la media
        non può dichiararsi un minimo. Misurato: tre giornate con un guasto mai
        misurato → `media: 0`; e un giorno da 100 min con due giornate di guasti
        mai misurati → `media: 33`, **identico** allo stesso giorno con nessun
        fermo negli altri due. La pagina lo dichiara **a parole** nella nota del
        grafico, quindi è mitigato, non chiuso: il **numero** resta tranquillo.
        Correggerlo vuol dire aggiungere un campo alle righe di `fermiPerGiorno`,
        e due prove le confrontano con `eq` sull'oggetto intero: non è una
        correzione minima.
      · ✅ **CHIUSA il 13/08 — `mediaFermiAlGiorno`**: `fermiPerGiorno` adesso
        porta sulle sue righe `fermiConMinuti` e `fermiSenzaMinuti`, e la media
        ha le stesse **tre** uscite che `minutiFermoTesto` e `csvStorico`
        usavano già («0 min» misurato · `null` quando nessun fermo porta i
        minuti · un **minimo** dichiarato quando solo alcuni li portano). Prima
        le tre situazioni davano `media: 0` e `media: 33` due volte, cioè lo
        stesso numero per casi diversi.
      · **Scudo, `giornateAssenza` ramo near-miss**: un valore *presente ma
        illeggibile* («n.d.», «1,5») diventa **0**, mentre lo stesso valore su
        un infortunio torna `null`. Nel registro consegnato all'RSPP la cella
        esce `…;near-miss;lieve;0;…`. Non corretto perché per un near-miss
        «nessuna assenza» è vero per definizione, e far tornare `null`
        scriverebbe la **parola** `null` in quella cella (`csvRegistroInfortuni`
        fa `aperta ? "" : giornateAssenza(x)`) — cioè il difetto già pagato in
        Conti. Va deciso **insieme a come quella cella deve uscire**.

- [x] ✅ **B0-decies — CHIUSA il 14/08, e la parte che vale è che i tre difetti
      ERANO GIÀ CHIUSI: questa riga stava mandando qualcuno a rifare un lavoro
      fatto il 10/08.** `recDist`, `recFreq` e `psCharge` sono stati sistemati
      dal commit `3cec34f2`, e il 13/08 `browser/genesi-campi-assenti.mjs` ha
      tolto anche le tre eccezioni che li scusavano. La riga era rimasta `[ ]`
      perché nessuno l'aveva spuntata — la **terza forma d'invecchiamento** di
      `CLAUDE.md`, quella per cui una riga che propone un lavoro già fatto lo fa
      **rinascere**. Riverificato prima di crederci, con i comandi:
      `(D2.recDist||300)` → **0**, `+D2.recFreq+' Hz'` → **0**,
      `Math.max(2,Math.min(120,…))` → **0** sul codice **senza commenti**
      (il primo `grep`, coi commenti dentro, rispondeva **1**: erano le righe
      che citano il difetto per raccontarlo).
      ⛔ **E riverificando è saltato fuori il RESIDUO, che è un difetto nuovo di
      famiglia diversa: l'ingresso è quello vero, a mentire è la FRASE che lo
      racconta.** Sulla DIN residenziale la scheda scriveva la frequenza
      arrotondata all'intero: **9,6 Hz** → soglia **5 mm/s** (giusta, 9,6 < 10)
      raccontata come **«5 mm/s @ 10 Hz»** — e a 10 Hz la tabella dice **15**.
      La coppia mostrata **non esiste nella norma**, quindi chi verifica il
      verdetto sulla tabella conclude che l'app sbagli, nel verso permissivo.
      Idem a 49,6 → «15 @ 50» dove a 50 sono 20. E `normaConFrequenza`
      concatenava la frequenza **grezza**: nel CSV archiviato col rapportino e
      nel file per Sentinella usciva «@ **9.6** Hz», l'unica cifra col punto in
      due file italiani.
      Rimisurato da me sulla copia di quello che si committa:
      `9,6 → 5 mm/s · «DIN residenziale @ 9,6 Hz»`, `49,6 → 15 · @ 49,6`,
      `10 → 15`, `50 → 20`, `25 → 15`.
      ⛔ **Nessuna soglia toccata**: `ppvLimit` decide sul numero vero come
      prima: cambia solo quante cifre si scrivono. E `gnum` era **già
      importato** — nessuna funzione nuova, nessuna copia debole.
      ⛔ **E una decisione FERMATA al fondatore, invece che presa**: rendere
      `dRecFreq` un intero all'ingresso porterebbe 9,6 → 10 e la soglia da 5 a
      **15 mm/s**, cioè renderebbe l'app **più permissiva** su un numero che
      decide se si può sparare. È una soglia di sicurezza: sta scritto qui
      invece di essere fatto.
      ⚠️ **Limiti dichiarati**: due decimali (oltre, `9.996` torna «10 Hz», e
      c'è l'asserzione che lo scrive); e una frequenza non intera arriva da una
      volata **salvata**, non dalla tastiera, perché il campo è `type="number"
      step="1"` con la guardia degli interi montata.
      **Controprova**: 2 iniezioni, 2 cadute su asserzioni **diverse** — e la
      seconda cambia **zero caratteri** (`,2` → `,0`), cioè il conto dei
      caratteri da solo avrebbe mentito: a dirlo è stata la prova caduta.
      **Misure**: `run-kpi` 2248 → **2249**, 0 falliti.

- [x] **B0-decies (com'era, e resta per la MISURA — non è lavoro da fare). IL
      RECETTORE ASSENTE FA DIRE A GENESI «SUPERA» CON UN NUMERO
      DI CINQUE CIFRE — e una delle tre esclusioni non regge alla misura.**
      ⏱️ *Misurato il 09/08 sui tre campi che B0-sexies teneva fuori.*
      · **`recDist`**: il danno non è al secondo clic, è a **ZERO clic**.
        Subito dopo «Apri», con la distanza assente, la scheda dichiara **PPV al
        recettore 67.627,4 mm/s** (riferimento 6,4) e **Airblast 172 dB(L)**
        (riferimento 127), col verdetto **«SUPERA»** — e nel «perché» scrive
        «a **— m** (SD 0,0 m/kg^½)»: cioè **sa** di non avere la distanza e
        calcola lo stesso. È il principio del fondatore rovesciato — non un
        numero tranquillo, un'**accusa** — la stessa famiglia della geometria
        chiusa in `aec46eb`.
      · **`recFreq`**: ⛔ **la ragione dell'esclusione era sbagliata.** Era
        «c'è `ppvLimit` in mezzo, e le soglie non si toccano»; misurando, a zero
        clic la scheda dice già *«Non si può dire se è sotto soglia: la
        frequenza dominante attesa non è un numero leggibile»* — cioè
        `ppvLimit` **gestisce già** la frequenza assente, e il `Math.max(2, …)`
        non protegge una soglia: la **distrugge**, trasformando quel «non si può
        dire» in «Soglia DIN residenziale 5 mm/s @ 2 Hz → SUPERA». Si corregge
        **senza decidere niente** su `ppvLimit`.
      · **`psCharge`**: la ragione scritta («metterlo a null farebbe dire
        *carica lineare troppo bassa*») descrive uno stato **che c'è già**: a
        zero clic il valore mostra «— kg/m» e il «perché» dice già «Carica
        lineare troppo bassa», perché `null < 0.25` è vero. Correggere il campo
        cambierebbe solo `0,10` → `—`; l'allarme falso **è già lì** e va chiuso
        comunque.
      ⛔ **Resta fermo il vincolo vero**: le soglie di sicurezza (curve
      USBM/DIN, `ppvLimit`) non si toccano senza conferma del fondatore. Qui non
      si toccano — si smette di **inventare gli ingressi** che ci vanno dentro.

- [x] **B3-ter. «Sui 1 fori già caricati» — e undici righe sotto la guardia
      giusta c'è già.** ✅ *Chiuso il 10/08, e la famiglia CENSITA invece che
      corretta a occhio.*
      **Il censimento**, con lo strumento che usa `classifica` di
      `tests/tokenizza.mjs` (non un tokenizzatore nuovo: un buco lì è un buco
      lì, non uno nuovo) e col denominatore stampato in due gradini dichiarati:
      `apps/campo/index.html` **499 slot, 59 candidati, 36 scoperti → 24**, e
      i 24 + 2 rimasti sono stati **letti uno per uno** e sono tutti
      non-difetti, con la ragione (rapporti `N/M parola`, invariabili come
      «attività», valori che non sono conteggi, un artefatto del righello).
      **Corrette 14 frasi** e **assorbite 3 guardie scritte a mano**.
      ⛔ **Non è stata scritta nessuna funzione nuova per il singolare**:
      `plurale()`/`conta()` sono in `shared/deepwork-id-client/dw-shell.js` e
      Campo le importava già (`index.html:1221`, `campo-data.js:53`) — sarebbe
      stata la **quinta copia**. Quello che mancava è che le frasi del carico
      parziale le componeva **la pagina**, cioè «la copia debole dove il
      documento si compone»: ora `frasiCaricoParziale(par, marca)` sta nel
      modulo, dove una prova può guardarla. E `marca` **è un argomento, non una
      seconda funzione** — il riepilogo vuole il numero in `<b>`, il toast lo
      vuole nudo: la prova in scratchpad ha bocciato la prima stesura proprio
      lì, coi tag stampati come testo dentro il toast.
      **Prove**: 4 in `run-kpi` (2038 → **2042**), e col difetto rimesso cadono
      **tutte e quattro** — nessuna passa per un motivo diverso dal suo nome.
      **Nel browser**: 19 verifiche su 5 scene — 0 registrati → nessuna riga
      «finora»; 1 → «**Sul foro già caricato**»; 3 → **alla lettera come
      prima**, così `campo-numeri-tranquilli` non si muove; il piede → «manca
      ancora **1 foro**»; il toast → senza `<b>`.
      ⛔ **E il righello ha sbagliato due volte, e vale più del risultato**: il
      primo «slot» era *qualunque* codice fra due stringhe (493 candidati quasi
      tutti finti — uno slot è solo un punto in cui il valore **finisce nel
      testo**); e la ricerca della guardia sull'espressione dava
      `par.registrati` **protetta** da una guardia di un *altro* conto, cioè
      **assolveva proprio la riga del difetto**.
      ⛔ **E la ragione per cui nessun banco l'aveva preso** vale da sola:
      `DEMO.pianocarico` è `[]`, quindi `tagliaAUno` su una lista vuota non
      produce niente e **l'intera schermata del piano di carico non è misurata
      da nessun banco che apra la dimostrazione** — è lo stesso «non si vedeva
      perché non c'era mai stata una barra alta». Mettere un piano nella
      dimostrazione è **un'unità a sé** (aprirebbe quella schermata a tutti i
      banchi esistenti, e tocca dati che `campo-disegni` si inietta da sé).
      ⏱️ **Elenco per le altre app, PROPOSTO dal censimento e NON verificato**
      — su Campo il rapporto vero è stato 36 grezzi → 14 difetti, quindi questi
      numeri non si moltiplicano: core 40, conti 39, flotta 27, sentinella 19,
      terra 15, scudo 12, genesi 12 candidati grezzi. I letti a mano che
      sembrano veri: la **stessa frase d'import** in Flotta (2 punti) e
      Sentinella (3), «Ogni ${m} mesi» in Flotta, «Dei ${nPunti} punti» in
      Sentinella, «${length} DPI previsti» in Scudo, «${skipped} saltati» nel
      core. ⚠️ E lo strumento, se lo si vuole stabile, va portato in
      `apps/deepwork-id/tests/` — gli strumenti di misura non vivono nello
      scratchpad.

      ⏱️ *Il testo originale della riga:*
- [x] **B3-ter (com'era, e resta per la MISURA — non è lavoro da fare: la
      chiusura del 10/08 sta più su in questo file). «Sui 1 fori già caricati» — e undici righe sotto la guardia
      giusta c'è già.** ⏱️ *Trovato il 09/08 dal banco del ponte di Campo.*
      Con **esattamente un** foro registrato, `apps/campo/index.html` compone
      «Sui **1** fori già caricati: 118,5 kg contro 100 kg previsti +19%».
      Con «1» cambia anche la preposizione («**Sul** foro già caricato»). ⚠️ E
      la stessa pagina, undici righe più sotto, la guardia ce l'ha:
      `dopo.registrati === 1 ? "sul primo foro caricato" : "sui " + … + " fori
      caricati"`. Cioè **la regola scritta due volte, la seconda più debole** —
      la famiglia raccolta in `CLAUDE.md`, qui in casa e nello stesso file.
      **Come si misura**: un piano con un foro solo registrato, e si legge la
      riga di riepilogo.

- [x] **B4-bis. LE TENDINE DEL CORE NON LE MISURA NESSUN BANCO, E IL BANCO CHE
      DOVREBBE NON DICE «non ho guardato»: MUORE.** ⏱️ *Trovato il 09/08
      chiudendo B0-quinquies.* `tendine-nelle-finestre.mjs --solo=core` **non
      monta il finto Firebase**, quindi non entra nel core e cade su
      `window.__provaUtente is not a function` (uscita 1); vale anche per
      `--tutte`, che il core ce l'ha in `CANDIDATE`. Conseguenza **dichiarata**:
      a 360 e 430 px le tendine del core oggi non le guarda nessuno — e
      `modali-dentro` gira a 390 e 320, cioè proprio le due larghezze dove il
      taglio di `#sm-cava` **non** si vedeva.
      ⛔ È la forma peggiore della famiglia «un banco che dichiara di essere
      cieco»: qui non dichiara niente, **muore**, e un banco morto in un giro si
      legge come una riga rossa qualunque. La cura è un argomento
      (`montaFintoFirebase` passato ad `apriSuperficie`), come già fatto per gli
      altri banchi che aprono il core.
      ✅ **Chiuso il 10/08.** Da **banco morto** a **268 finestre aperte**: 67 per
      larghezza (28 diverse), 14 tendine, **48 voci misurate, 0 tagliate**, a
      320/360/390/430. La prova d'ingresso è stampata a ogni larghezza — **699
      caratteri e 8 comandi** contro i 258 e l'unico bottone del guscio — e il
      guscio si riconosce **per nome** (`#screen-login` a schermo), non per
      soglia: in quel caso la larghezza si dichiara NON GUARDATA invece di
      essere assolta. Scudo, prima e dopo, **identico** (6 finestre, 8 tendine,
      60 voci, 18/12/12/10 tagliate).
      ⚠️ **Il taglio di `#sm-cava` a 430 citato qui sopra NON si è riprodotto**:
      i due nomi di cava chiedono 178 e 174 px in una scatola da **352**. Non è
      una smentita di `modali-dentro` (cammina sui comandi a modo suo e può aver
      aperto quella tendina in un altro stato) — sta scritto perché il prossimo
      non lo cerchi credendo di averlo perso.
      ⛔ **E il banco ha trovato tre difetti in sé stesso**, di cui uno grosso:
      usava `ko === 0` come prova del «rosso voluto», ma su una superficie non
      pretesa quella domanda è «ho guardato?» — vera **anche col difetto
      dentro**, cioè la controprova avrebbe accusato sé stessa. Ora il rosso
      voluto sono le **voci visibili tagliate**, e il core è entrato in
      `PRETESE` (un taglio futuro è un KO, non una riga stampata).
      ⏱️ Registrate in `tutti.mjs` **due passate a sé** per il core: senza
      argomenti il banco guarda solo Scudo, quindi la correzione da sola non lo
      rimetteva nel giro — la morte del banco era la causa, la cecità l'effetto.

- [x] **B0-octies. LA TABELLA DEL CANTIERE DI GENESI ERA FALSA IN SETTE NUMERI
      SU SETTE, SOTTO UN AVVERTIMENTO CHE DICEVA COME SAREBBE SUCCESSO.**
      *(chiuso il 09/08, commit `1805f43`)* `genesi-estraibili.mjs` misura
      quante funzioni si portano fuori dalla pagina senza cambiargli la firma;
      la sua tabella sta in `docs/DEVELOPMENT.md` e, **identica**, dentro il
      commento dello strumento che la produce. Diceva 46 · 64 · 27 · 31 · 24,
      cioè «110 su 192»; lo strumento stampa **29 · 58 · 23 · 28 · 31, cioè 65
      su 169**. Non una svista: nel frattempo tre fette di Genesi sono davvero
      uscite dalla pagina — **il documento invecchiava mentre il lavoro andava
      bene**, che è il verso in cui qui capita sempre.
      ⛔ Sotto quella tabella c'era scritto *«se un giorno divergono, ha ragione
      l'uscita e torto il commento»*. Divergevano da otto giorni. Terza volta in
      due giorni: **dichiarare un punto cieco non lo illumina.**
      E il totale grosso era scritto **a mano dentro il `console.log`** — la
      riga che esiste per dire «guardate il numero giusto» contrapponeva un
      `192` che non era più di nessuno.
      **Adesso lo sorveglia `numeri-nei-documenti.mjs`** (+3 prove), che lancia
      il censimento e pretende la tabella uguale alla sua uscita **scaglione per
      scaglione** — il totale da solo no: il 01/08 la somma era giusta e gli
      addendi vecchi. Controprovato col difetto vero rimesso, in tutt'e due i
      rami (uno scaglione: **zero caratteri** di differenza, quindi l'ancora è
      un `assert` sulla stringa, non una conta).
      ⚠️ E `docs/PIANO_GENESI_MODULO_DATI.md` ha perso la colonna dei valori «di
      oggi», scritta la mattina e già vecchia la sera (diceva `run-kpi` 1979, ne
      esegue 2033): **restano solo i comandi, che non invecchiano**. Portava
      anche un `su b9d4724` che sembrava una verifica e non lo era — quel commit
      non ha mai toccato quel file (`git log b9d4724 -- <file>` → `b964a73`).
      **Come si rimisura**: `node apps/deepwork-id/tests/numeri-nei-documenti.mjs`
      deve stampare «cantiere di Genesi: N funzioni nella pagina, M estraibili,
      5 scaglioni confrontati col documento».

- [x] **B0-sexies. GLI ALTRI QUINDICI CAMPI CHE INVENTANO IL PROPRIO MINIMO —
      contati, non stimati.** ✅ *Rimisurato il 09/08: **ne restano TRE**, non
      quindici, e sono esattamente i tre che questa riga escludeva già —
      `psCharge`, `recDist`, `recFreq`. Gli altri dodici erano stati chiusi da
      `aec46eb`, che è il commit della riga qui sotto: il «15» era vero quando è
      stato scritto e scaduto poche ore dopo.* Il comando che lo dice, ancorato
      ai **nomi** e coi commenti tolti (due commenti dentro `applyDesign`
      **citano** la forma vecchia, e un `grep` grezzo li conta come codice: dà 5
      invece di 3): si prende `senzaCommenti` da `tests/tokenizza.mjs`, si
      taglia il corpo fra `function applyDesign(){` e `function
      syncDesignInputs(`, e si contano le righe con `||D2.` e `Math.max(` →
      **8 ripieghi, 3 col clamp**.
      **Verificato anche nel browser**, campo per campo con `design.<campo>:
      null` e due tocchi: dodici restano **vuoti**, tre si riempiono
      (`psCharge` 0,1 · `recDist` 20 · `recFreq` 2). Statica e browser danno lo
      stesso numero.
      ⚠️ E la controprova che il banco sa fallire: rimettendo `Math.max(1.5,
      Math.min(8, gvv('dB')||D2.B))` **nella risposta HTTP** (mai sul file, +7
      caratteri), `dB` torna a riempirsi di «1,5» **e il powder factor passa da
      «non calcolabile» a 1,10 kg/m³** — un KPI fabbricato.
      ⏱️ *Il testo originale, tenuto perché è la misura di com'era:* Chiuso il clamp della **carica** (B0-quater), il
      cantiere ha censito il resto: in `applyDesign` ci sono **20** ripieghi
      `||D2.x`, di cui **16 numerici col clamp**; corretto quello della carica,
      ne restano **15**. Misurato nel browser aprendo i campi **uno alla volta**
      col proprio valore a `null`: **24 campi su 27 inventano il proprio minimo
      al secondo clic**. I tre che non lo fanno sono `dRit` (nessun clamp) e
      `dErrColl`/`dDev`, che hanno già la guardia esplicita.
      Al secondo clic diventano: `B` 1,5 · `S` 1,5 · `diam` 50 · `perRow` 3 ·
      `file` 1 · `prof` 6 · `stem` 0,5 · `sub` 0 · `ritardoFila` 8 · `ucs` 5 ·
      `eMod` 2 · `psSpacing` 0,3 · `psCharge` 0,1 · `recDist` 20 · `recFreq` 2.
      `valoreCampo` è già in casa: ognuno è **una riga**.
      ⛔ **MA LA GEOMETRIA NON SI CORREGGE SOLO IN `applyDesign`, e questa è la
      ragione per cui non è stata toccata**: `pfNominale()` scrive
      `consumoSpecifico(D2.kg, (D2.B||3)*(D2.S||3.5)*(D2.prof||10))` — una
      **seconda invenzione a valle**, raggiungibile **già subito dopo `apri`**,
      senza nemmeno il secondo clic. Con `B:null` il consumo specifico si
      calcola su una spalla di **3 m che nessuno ha scritto**, e la leggono
      quattro punti (mappa dell'energia, riquadro 3D, relief, scheda ispettore).
      Correggere la geometria a metà **lascerebbe la bugia dov'era**.
      ⚠️ E i due campi del **recettore** (`recDist` 300 → 20 m, `recFreq`
      25 → 2 Hz) inventano nella direzione che **allarma**, non che rassicura:
      resta invenzione, ma è un cantiere con `ppvLimit` dentro.
      ⚠️ I ripieghi `||0` su costi e acqua **non sono un difetto**: `costoVolata`
      dichiara la scelta — «un prezzo non inserito è *non lo addebito*».
      ⚠️ E `psCharge` è una carica, ma metterla a `null` senza toccare la riga
      «Presplit» farebbe dire *«carica lineare troppo bassa: taglio
      incompleto»* su un valore che nessuno ha scritto: **farla a metà è
      peggio**.

- [x] ✅ **B0-quater. IL CLAMP CHE FABBRICAVA 5 kg/FORO ERA GIÀ CHIUSO — E SOTTO
      C'ERA L'ULTIMO NUMERO CHE L'ASSENZA INVENTAVA, NELL'UNICA DIREZIONE CHE
      RASSICURA.** *Rimisurata il 13/08 col browser **prima** di toccare
      qualunque cosa, ed è servito: la prima metà della voce era **scaduta**.*
      I blocchi G14–G16 (commit `a3757c81`, 09-10/08) l'avevano già chiusa.
      Aprendo una volata con `design.kg:null` e toccando la sequenza, il campo
      «Carica per foro» resta **vuoto**, il consumo specifico dice **«non
      calcolabile»** e l'X50 pure — e il toast all'apertura **nomina** il valore
      che manca. Cioè: se il cantiere si fosse fidato della riga invece di
      misurare, avrebbe «corretto» una cosa già corretta.
      ⛔ **Ma affiancando le 29 righe della scheda validatori con la carica e
      senza — il metodo del «rapporto fra due valori diversi» — ventotto erano
      identiche e UNA sola diversa**: «Confin. colletto (SDOB) **5,84 m/kg⅓**»
      contro **1,43**. E 5,84 sta **sopra** la soglia 1,4: il pallino si
      dipingeva **verde**, con «colletto ben confinato: disturbo superficiale
      minimo». Meno carica dichiarata = colletto che *sembra* più sicuro — e lì
      la carica non era poca: **non c'era**.
      ⛔ **E la stessa formula viveva in DUE posti con due ripieghi OPPOSTI**:
      la scheda faceva `Math.min(null, cap)` = 0 → 5,84, e `flyrockEst` faceva
      `Q = D2.kg || P.kg || 50`, cioè si **inventava una carica intera** → 1,43.
      Le due bugie **si compensavano per caso**, quindi la correzione che veniva
      in mente — togliere il ripiego a una sola delle due — avrebbe **dimezzato
      la distanza di sgombero**: misurato, gittata **101 m** con la carica
      inventata e **49,3 m** con lo zero, cioè sgombero persone **404 → 197 m**,
      senza un rosso da leggere. È «il contratto allargato a metà» di
      `CLAUDE.md`, visto **prima** che facesse danno.
      **Fatto** (blocco G17): `confinamentoColletto` in `genesi-data.js` è
      l'**unica** implementazione dell'SDOB e risponde `null` con la sua ragione;
      la scheda, la stima flyrock e il calcolo inverso dicono «non calcolabile»;
      e i **dodici** lettori a valle sanno leggerla — `computeKPI` (dove
      `Math.round(null)` faceva **0 m di sgombero**), il confronto A/B, il CSV
      della scheda volata (tre celle a zero, in un file che si archivia col
      rapportino), il foglio che si porta in cava, il disco a terra nel 3D e la
      legenda dei raggi-X, che scriveva «esplosivo 60 kg».
      ⛔ **NESSUNA SOGLIA TOCCATA**: `ppvLimit`, le curve USBM/DIN, i 133 dB(L),
      la soglia SDOB 1,4/0,9 e le formule Richards&Moore/McKenzie/Lundborg sono
      le stesse.
      ✅ **RIMISURATO DA ME il 14/08**, perché questi numeri sono finiti nel
      documento che il fondatore apre e non potevano restare sulla parola di un
      cantiere: `confinamentoColletto({kg:58, stem:2.2, diam:102})` →
      **sdob 1,4280…**, cioè l'1,43 pubblicato **alla cifra**; con `kg:null` →
      **`sdob:null`, `calcolabile:false`**, con la bandiera `carica:true` e la
      frase che nomina il dato che manca. Regge. Qui si smette solo di **inventare gli ingressi**. Sul progetto
      sano i numeri sono identici alla cifra: SDOB **1,43** · gittata **101 m** ·
      sgombero **202 / 404 m**.
      **Prove**: 8 in `run-kpi` (G17), e `genesi-campi-assenti.mjs` da 36 a **55**
      asserzioni — con `dKg`, che è il campo che dà il nome a questa voce e che
      quel banco **non aveva mai guardato**.
      ⛔ E i suoi «tre esclusi per decisione presa» erano un'**eccezione che non
      serviva più**: `psCharge`, `recDist` e `recFreq` sono corretti dal 10/08 e
      il banco continuava a stampare «atteso 0,1 · 20 · 2», cioè
      un'affermazione **falsa sul prodotto**, scritta sotto la riga «e va detto».
      **Controprova**: **18 iniezioni su 18** a segno, **21 prove cadute su 55**
      (sana 55/0), coi tre KO che stampano i numeri storici — 5,84 · 49 m →
      99/197 m · borr. ≥ 1,9 m. E le due asserzioni nel **verso opposto** («col
      dato vero l'SDOB è ancora 1,43») restano verdi sotto iniezione: se
      cadessero, vorrebbe dire che la difesa ha **spento** la riga invece di
      renderla onesta.

- [x] ✅ **B0-tervicies. LA SPALLA ASSENTE: la gittata del flyrock usava un
      BURDEN CHE NESSUNO AVEVA SCRITTO.** *Chiuso il 14/08, raccogliendo il
      lavoro di un cantiere morto sul limite di sessione **prima di consegnare**:
      le sue misure non sono arrivate, quindi qui c'è solo ciò che ho potuto
      **verificare io** sulla copia di quello che si committa.*
      `flyrockEst` faceva `B = D2.B || SPALLA`: con la spalla mai scritta, la
      distanza a cui si mandano via le **persone** usciva da un ripiego globale
      `let SPALLA = 3.0`. È il fratello del difetto chiuso poche ore prima
      (`Q = D2.kg || P.kg || 50`), sull'altro ingresso della stessa formula.
      ⛔ **E il metodo di G17 — affiancare le righe della scheda col dato e senza
      — QUI NON LO VEDEVA**, ed è la lezione che vale più dell'unità: la riga
      della gittata **non cambiava**, 101 m con la spalla e 101 m senza. Il
      ripiego riempiva il buco così bene da farsi assolvere dal confronto.
      **Un numero identico non è un numero verificato.**
      Adesso `gittataSenzaSpalla` e `FLY_SENZA_SPALLA` vivono in
      `genesi-data.js`, e la gittata si dichiara non calcolabile **solo dove la
      spalla decide davvero**: nell'83,1% delle 40.500 combinazioni provate la
      spalla non sposta la gittata di un millimetro — entra in **una sola** delle
      quattro formule (il face burst di Richards&Moore) e la gittata è il
      **massimo** delle quattro. Un «non calcolabile» secco avrebbe **spento una
      riga utile in cinque casi su sei**.
      Dove invece decide, decide **nel verso che rassicura**: con Ø102, borraggio
      2,2 m e 58 kg, la spalla vera dà «133 m → sgombero 267/533 m» e la spalla
      assente «101 m → 202/404 m» — **129 metri di sgombero persone in meno**.
      ⛔ **Nessuna soglia e nessuna formula toccate**: `gittataSenzaSpalla` non ne
      conosce nessuna, riceve il face burst **come funzione** e gli altri due
      numeri già fatti. Decide soltanto che cosa si fa quando un ingresso manca.
      **Misure mie, sulla copia**: `run-kpi` 2182 → **2193**, 0 falliti;
      copertura `genesi-data.js` 64 → **66/66**, condivisi **173/173**;
      `iniezioni-fresche` **378/378**; `sintassi-pagine` 34/0; giro `node`
      **2.984** asserzioni, **34 comandi a posto, 0 caduti**.
      ⚠️ **Quello che NON posso attestare**, perché il cantiere è morto prima di
      dirmelo: la sua controprova `node`. L'ultima riga che ha fatto in tempo a
      mandare parla del **banco** — «20/20 iniezioni a bersaglio, 25 prove cadute
      su 64», coi quattro KO della sezione spalla che riproducono i numeri
      storici — e quella è una misura sua, non mia. Il giro del browser la
      rimisurerà.
- [x] ✅ **B0-ter. MENTRE UN CANTIERE SCRIVE, UN ROSSO LETTO SULL'ALBERO VIVO NON
      È UN VERDETTO.** Misurato il 09/08 su me stesso: leggendo l'albero mentre
      un cantiere ci scriveva, `run-stile` ha detto **316 passati e 2 falliti**;
      rilanciato **subito dopo**, **318 e 0**. Non era un difetto, era una
      **lettura a metà scrittura**.
      ⚠️ E la parte che vale: **lo stesso cantiere me l'aveva già segnalato
      stamattina** — «una esecuzione di `run-stile` ha detto 316/2 e non si è più
      riprodotta in sei esecuzioni successive» — e io l'avevo **annotato senza
      trarne la conseguenza**. Un avvertimento ricevuto e non convertito in
      regola è un avvertimento che si ripaga.
      ⛔ La regola: il verdetto si prende sulla **copia immobile** (`git
      worktree` + `git diff --cached | git apply` + `git -C "$W" add -A`), non
      sull'albero vivo. Vale in tutt'e due i versi, ed è il verso **rosso**
      quello che costa di più: un rosso falso fa aprire un cantiere su difetti
      che non esistono — è già successo il 07/08 con dieci KO immaginari.
      ⚠️ È il secondo costo dei cantieri paralleli, dopo quello della riga qui
      sotto: il primo allunga il giro, questo **rende inaffidabile ogni misura
      presa di corsa**. Nessuno dei due contraddice la direttiva 3; tutt'e due
      dicono **come** si lavora mentre i cantieri girano.

- [ ] **B0-bis. TRE FAMIGLIE DI INIEZIONI CHE NESSUN CONTROLLO SORVEGLIA — e
      una di loro è già rimasta rotta per giorni.** `iniezioni-fresche.mjs`
      esiste per prendere l'iniezione **scaduta**: quella che cita il codice
      testualmente, non lo trova più perché il codice è migliorato, e allora la
      controprova gira su un prodotto **sano** dichiarando «non distingue». Il
      09/08 ha 309 iniezioni su 309 a bersaglio.
      ⛔ **Ma le famiglie A, B e C di `modali-dentro.mjs` non ci sono dentro**:
      le loro iniezioni si chiamano `inietta(rel, da, a, cosa)`, e non sono né
      una tabella del vocabolario né una `.replace("…")` — cioè nessuna delle due
      forme che il censimento sa leggere. La famiglia **D**, nata il 09/08, ci
      entra perché è stata scritta come **mappa** `rotta → {da, a}`.
      ⚠️ **Non è teoria**: la storia di quel file racconta che **l'iniezione A è
      rimasta rotta per giorni**, ed è esattamente il caso per cui il controllo
      è stato costruito. È dichiarato nel commento del banco, non taciuto — ma
      «un'eccezione dichiarata onestamente resta un posto in cui nessuno
      guarda», e questa casa l'ha già pagata due volte (le sei iniezioni scadute
      di `scudo-documenti`, e il nome dentro la regex che teneva fuori una
      tabella su quattro).
      **Come si misura**: `node apps/deepwork-id/tests/iniezioni-fresche.mjs`
      stampa il denominatore — quante tabelle in quanti banchi. Il giorno in cui
      A, B e C entrano, quel numero sale e le tre spariscono da questa riga.
      ⚠️ **Non fatto perché il file è di un cantiere in corso**, non perché sia
      difficile: portare le tre alla forma a mappa è un'unità sua.

- [ ] **B0. I CANTIERI DEL BROWSER E IL GIRO SI RUBANO LA MACCHINA — misurato
      il 09/08, e ridimensiona la direttiva 3 SOLO per i banchi.** Il giro del
      browser è partito alle **13:03:34Z** e ha fatto **145 passate in 119
      minuti** — 0,82 minuti l'una. Poi ho aperto tre cantieri che aprono
      Chromium (contrasto a tre larghezze, il righello delle tendine, e prima
      ancora Scudo): dalle 15:02 alle 17:12 ha fatto **10 passate in 130
      minuti**, cioè **13 minuti l'una**. **Circa sedici volte più lento.**
      Nel momento della misura: **34 processi Chromium** vivi e **5 banchi del
      browser** in corso fuori dal giro.
      ⚠️ **Il confondimento va dichiarato, se no il numero vale meno di quello
      che sembra**: le passate della coda **non sono le stesse** di quelle della
      testa, e potrebbero essere intrinsecamente più pesanti. Non ho un
      esperimento controllato — ho un rapporto di 16× e trentaquattro Chromium.
      Quindi si scrive **come indizio forte, non come causa provata**, ed è
      esattamente il modo in cui questa casa distingue una misura da una
      deduzione.
      ⛔ **La regola operativa che ne segue, e che NON contraddice la direttiva
      3**: il primo moltiplicatore è misurato sui cantieri che **scrivono file**
      (241 e 258 modifiche in un giorno contro 92 lavorando in fila), e quella
      resta. Ma un cantiere che **apre Chromium** non è dello stesso tipo:
      contende la stessa risorsa del giro, e il giro è la cosa che nessun altro
      può rifare. **Mentre un giro cammina, i cantieri paralleli si aprono su
      lavoro che NON apre il browser** — moduli, documenti, suite `node` — e i
      banchi si mettono in coda.
      ⚠️ E il costo non si vede: il giro non rallenta con un avviso, si allunga.
      Chi lo guarda dopo trova un registro da cinque ore e nessuna riga che dica
      perché.
      ⛔ **E IL MIO RIGHELLO ERA ETICHETTATO MALE — correzione scritta un'ora
      dopo, perché il numero l'avevo già committato.** Ho contato le «passate»
      con `grep -cE '^════════'`, e quelle otto uguali **non sono solo le
      intestazioni del runner**: molti banchi ne stampano una **loro**, a otto
      uguali, ed è scritto in `CLAUDE.md` da ieri — l'avevo letto e ho scritto
      il setaccio lo stesso. Prova: su un giro che ne aveva registrate **161**
      il conto diceva **176**, cioè quindici in più di quelle che esistono.
      ⚠️ Che cosa resta in piedi e che cosa no: il **rapporto** regge, perché
      lo stesso righello sbagliato ha misurato tutt'e due gli estremi; la
      **parola** no. Non sono «passate», sono **intestazioni di sezione** — ed è
      «l'etichetta più larga del suo numero», censita in `CLAUDE.md` e rifatta
      da me nello stesso pomeriggio in cui la citavo.
      **Come si misura, adesso che lo so**: non con un `grep` proprio, ma con
      `node apps/deepwork-id/tests/browser/leggi-giro.mjs <registro>` — che è lo
      strumento scritto apposta per non farsi ingannare da quel registro, e che
      apre dicendo di quanti commit il branch è andato avanti. L'esperimento
      pulito resta da fare: rilanciare **le stesse** passate della coda a
      macchina scarica, e costa un giro.

- [x] **B3-bis. Il bottone d'uscita di Campo che nessun banco preme — e non è
      un bottone qualunque: è il PONTE con Genesi.** ✅ *Chiuso il 09/08.*
      **Perché non era premuto, misurato e non dedotto**: il bottone esiste e
      non è disabilitato, ma nasce `style="display:none"` e `pianoRender` lo
      accende **solo** se `PIANO.length`, mentre `DEMO.pianocarico` è `[]`.
      Con un piano iniettato passa da `display:none` / 0×0 a `flex` /
      267,7×44. ⚠️ La riga diceva «serve un piano in stato utile»: **non
      serve** — basta un piano qualunque, anche di un foro solo.
      **Che cosa guarda adesso il banco** (`campo-numeri-tranquilli.mjs`,
      69 → **92** verifiche): 1 bottone premuto · 5 righe di dato · **15 valori
      confrontati fra schermo, file e lettore di Genesi** · 6 asserzioni sul
      **testo** del file. Tre gambe indipendenti, e servono tutte: `numIt` legge
      `1234.567` e `1.234,567` allo stesso modo, quindi **il solo giro di andata
      e ritorno non avrebbe visto un file scritto all'italiana** — ed è
      esattamente l'avvertimento di `CLAUDE.md` sulle coppie scrivi/leggi.
      **Esito**: 15 valori su 15 tornano identici dal lettore di Genesi, con la
      coppia che conta — il foro mai pesato torna «non lo so», quello a zero
      torna zero. **Nessun difetto di prodotto nel ponte.**
      **Controprova**: il consuntivo ricomposto **a mano nella pagina** invece
      che da `pianoConsuntivoCsv` (la copia debole dove il documento si compone),
      iniettato nella risposta HTTP — 40 KO, 17 iniezioni su 17 a segno, e sotto
      ci sta la conferma che le tre gambe servono: con quel difetto **Genesi
      legge 1.250 kg di progetto come 1,25 kg, in silenzio**.
      ⏱️ *Il testo originale della riga:* ⏱️ *Misurato il 09/08
      chiedendo a Campo la domanda che `CLAUDE.md` fa alle altre cinque app —
      «dove questa app compone qualcosa che ESCE, chi decide i suoi numeri?».*
      ✅ **La parte statica è pulita, e va detto che è la parte DEBOLE**: tutti e
      cinque i punti d'uscita di Campo compongono il file **nel modulo**
      (`csvAttivita`, `csvSquadre`, `csvAppello`, `csvStorico`,
      `pianoConsuntivoCsv`), ognuno con il commento che racconta la volta in cui
      non era così. Ma il censimento statico su quelle cinque app dava **zero**,
      e i ventiquattro difetti li ha trovati **chi ha premuto il bottone**.
      ⛔ **E il bottone, qui, non lo preme nessuno.** Comando:
      `grep -rl btn-piano-export apps/deepwork-id/tests/browser/` → **niente**,
      mentre gli altri quattro (`btn-att-export`, `btn-squ-export`,
      `btn-pre-export`, `btn-set-export`) escono tutti in
      `campo-numeri-tranquilli.mjs`. Quattro su cinque premuti, il quinto no.
      ⚠️ **Perché proprio quello conta più degli altri**: il file che produce —
      `campo_consuntivo_carico.csv` — è quello che il messaggio invita a
      rileggere **in Genesi → Riconciliazione**. Cioè Campo lo scrive e
      **un'altra app lo legge**: è una coppia scrivi/leggi che attraversa il
      confine fra due app, e su quelle `CLAUDE.md` avverte che *«una prova di
      andata e ritorno resta verde se le due metà sbagliano insieme»*.
      ⚠️ La funzione **è provata** al banco `node` (`pianoConsuntivoCsv` compare
      cinque volte in `run-kpi.mjs`, e Campo è a 123/123): quello che non è
      provato è il **gestore del bottone**. È esattamente la forma con cui il
      difetto di Terra è vissuto in produzione per giorni — «Scarica rilievi»
      chiamava un nome che nella pagina non esisteva, **il file usciva** e il
      gestore moriva subito dopo, senza un messaggio.
      **Da fare**: aggiungere la quinta pressione a `campo-numeri-tranquilli.mjs`
      (dove stanno già le altre quattro), con la fixture di un piano importato,
      e pretendere che un foro **senza carica reale** non esca come uno zero.
      ⚠️ Non fatto in questa unità e dichiarato: serve la fixture del piano, ed
      è un'unità sua — non un'aggiunta di tre righe.
      ✅ **FATTO — verificato il 12/09, e la riga qui sopra era invecchiata
      senza che nessuno la richiudesse.** La sezione «il piano di carico e il
      consuntivo che torna a Genesi: il quinto bottone» esiste già in
      `campo-numeri-tranquilli.mjs` (righe 807-978 al 12/09), con la fixture
      del piano (5 fori, uno senza carica reale — foro 4, `reale:null` — uno a
      zero VERO — foro 5 — e i casi limite di testo: punto e virgola,
      virgolette, decimali col punto). Rilanciata a mano per rileggerla invece
      di fidarsi del commento: **94 verifiche passate, 0 fallite**, comprese
      esattamente le due che questa riga chiedeva («il foro che nessuno ha
      pesato esce con le celle VUOTE, non con degli zeri» e «uno zero SCRITTO
      resta uno zero»), più il giro completo fino al lettore di Genesi
      (`_riconParseCampo`/`_riconRiassuntoCampo`, 15 valori confrontati
      schermo→file→Genesi, i totali del riepilogo). Chi ha chiuso questa unità
      non ha aggiornato questa riga: è la regola 7 di questo file applicata al
      contrario.
      ⏱️ **E IL DENOMINATORE DI TUTTO L'ECOSISTEMA, misurato subito dopo: è
      L'UNICO.** Censiti tutti i `<button>` d'uscita delle sette superfici (id
      che contiene `export`, `csv`, `pdf`, `stampa`, `scarica`, `download`) e
      chiesto per ognuno quale banco lo nomina: **39 bottoni, 1 senza nessun
      banco**, e quell'uno è `btn-piano-export`. Cioè la copertura dei punti
      d'uscita è al **97%**, e il buco è esattamente sul ponte fra due app —
      il che lo rende più interessante, non meno.
      ✅ **12/09: `btn-piano-export` ha il suo banco** (vedi la riga ✅ qui
      sopra) — chi rifacesse oggi lo stesso censimento troverebbe 0 bottoni
      senza banco su 39 (o su quanti ce ne sono oggi: il conto non è stato
      rilanciato per intero, solo verificato questo singolo bottone).
      ⛔ **E il primo conto era 44 e 3, con DUE falsi allarmi su tre**: cercando
      gli `id` senza pretendere che fossero `<button>`, il censimento aveva
      raccolto `pdfm-cava` e `pdfm-mese` del core, che sono un `<select>` e un
      `<input type="month">` **dentro** la finestra del PDF — campi di un modulo,
      non bottoni da premere. Accusavano il core, cioè la superficie che il
      fondatore mostra per prima, di due buchi che non ha.
      ⚠️ La lezione è quella di sempre e vale la pena riscriverla perché è
      successa **mentre misuravo un buco vero**: il sospettato è il righello. Un
      censimento che seleziona per **nome** invece che per **cosa è** trova
      soggetti che non esistono — ed è la stessa forma del «un nome dentro una
      regex» che questa settimana è già costata un elenco intero.

- [ ] **B4. Le mancanze confermate del delta**, in ordine di quanto le chiede un
      ispettore. ⏱️ **Ricontate il 07/08 leggendo i documenti**, non a memoria —
      il conto qui scritto era del 02/08 e si era mosso parecchio:

          | app | «CONFERMATA ASSENTE» | «SCADUTA» |
          | campo 11 · sentinella **11** · conti **4** · flotta **3** · terra 4 · **scudo 3** |
          | totale **36** (era 54, 47 fino al 05/09, 45, 44, 42 la sera del 05/09, 41, 40, 39 e 38 nella notte; 36 dall'11/09 perché la «ritenuta d'acconto» di Conti non è applicabile alle vendite di inerti — non una mancanza, una cosa che una cava non usa; 37 la mattina del 06/09 perché «link fatture a ordini di lavoro» di Flotta è passata a C'È A METÀ — la regola c'è, le pagine no · ⛔ NON è il «42»/«41» sbagliato di cui parla la nota qui sotto: quello contava una forma di scrittura, questo è il conto rifatto dopo le righe passate a C'È) | totale **14** (⛔ non 18) |

      ⏱️ **42 → 41 il 05/09 (notte), per un «non c'è» SCADUTO**: «Gestione
      magazzino / giacenze prodotto» di Conti era «confermato assente» dal
      03/08, e dal 03/09 le giacenze ci sono — come inventari dei cumuli di
      Terra nel terzo lato del triangolo, non come magazzino. Riga riscritta
      «C'È A METÀ» con ciò che resta assente (carico/scarico per prodotto).
      Trovato leggendo la riga PRIMA di aprire un cantiere su di lei.

      ⏱️ **44 → 42 il 05/09 (notte), per opera nostra**: «Umidità, temperatura»
      e «Direzione + velocità vento» di Sentinella sono passate a **C'È** come
      UNA unità (le condizioni meteo della misura, e la regola del DM
      16/03/1998 sul rumore). Righe aggiornate nel documento con i comandi.

      ⏱️ **45 → 44 il 05/09 (sera), per opera nostra**: «Budget tracking vs
      actual» di Flotta è passata a **C'È** (`budgetVsSpesa`, schermata Costi,
      CSV censito). Riga aggiornata nel documento con i comandi rilanciati.


      ⏱️ **47 → 45 il 05/09, per opera nostra**: due righe di Conti sono
      passate a «C'È A METÀ» — la fattura elettronica (il file XML c'è dal
      04/09, l'invio no) e la pesa (il CSV del software di pesatura si importa
      dal 05/09, il driver dell'indicatore no). Righe aggiornate nel documento
      con i comandi rilanciati, come pretende la direttiva 7.

      ⏱️ **13 → 14 il 09/08, e il verdetto che si è mosso vale più del numero.**
      La riga *hazard / near-miss tracking* di Campo era «**C'È A METÀ**
      (nell'ecosistema)», e la metà mancante era proprio Campo: è stata
      costruita il **03/08 alle 12:57** (`88bc73f`), **tre ore e quarantotto
      minuti dopo** la verifica di quella mattina. Prova:
      `grep -ciE 'near-miss|mancato infortunio' apps/campo/campo-data.js
      apps/campo/index.html` → **11 e 14**, dove il 03/08 dava 0 e 0.
      ⛔ **E il documento lo sapeva già**: duecento righe più in là il suo
      racconto del 06/08 elencava «il near-miss segnalato dal fronte» fra le
      cose costruite. Il racconto era aggiornato, **la tabella no** — cioè le
      due metà dello stesso file in disaccordo, ed è la ragione per cui la
      direttiva 7 chiede di aggiornare *la riga che aveva proposto il lavoro*
      e non solo di scrivere che il lavoro è fatto.
      ⚠️ **E la correzione facile è stata rifiutata con la misura**: restava
      davvero una mancanza vicina — l'`hazard` come *condizione insicura*,
      distinta dal near-miss (`grep -ciE 'hazard|condizione insicura|
      osservazione di sicurezza'` su Campo e Scudo → **0 ovunque**) — e sarebbe
      bastato appoggiarcisi per tenere in piedi il verdetto vecchio. È una
      mancanza **diversa** da quella dichiarata: sta scritta come nota nuova,
      non usata per non far scendere il numero.

      ⚠️ **Correzione dello stesso pomeriggio: 41 → 42.** Il primo conto cercava
      `CONFERMAT[AO] ASSENTE` e ha perso l'unica riga al plurale, «CONFERMATE
      ASSENTI». Censito il vocabolario intero della colonna del verdetto:
      **C'è 31 · CONFERMATO/A/E ASSENTE/I 42 · C'È A METÀ 19 · FALSA 4**.
      Un conto fatto con un termine invece che col vocabolario sbaglia sempre in
      difetto, ed è la ragione per cui il vocabolario adesso è scritto qui.
      ⛔ **E QUELLA CORREZIONE ERA SBAGLIATA: IL NUMERO GIUSTO È 41, non 42.**
      Rimisurato il 09/08 contando **solo le celle di tabella**, non le
      occorrenze nel file:
      `grep -cE "^\s*\|.*\*\*CONFERMAT[AOEI] ASSENT[EI]\*\*" docs/CONCORRENTI_*.md`
      → campo 11 · conti 8 · flotta 5 · **scudo 1** · sentinella 13 · terra 4.
      Ma quell'uno di Scudo, aperto, è la **riga d'intestazione della sezione**
      — «**CONFERMATE ASSENTI** — in ordine di quanto le chiederebbe un
      ispettore» — non il verdetto di una funzione. Quindi i verdetti veri sono
      **41**, e Scudo resta a **zero**.
      ⚠️ **Il segno c'era e nessuno l'aveva letto: gli addendi non tornavano.**
      La riga scriveva «11 · 13 · 8 · 5 · 4 · 0 = **42**», e quella somma fa
      **41**. È il difetto che `CLAUDE.md` chiama la **quarta forma
      d'invecchiamento** — un numero fuori dalla portata del controllo, con la
      somma scritta accanto che lo smentisce — e stavolta l'aveva prodotto
      proprio la correzione che diceva di aver reso il conto più preciso:
      allargare il vocabolario al plurale ha fatto entrare **un'intestazione**.
      ⛔ La lezione, che è nuova: **un vocabolario più largo prende anche le
      righe che PARLANO del verdetto invece di darlo.** Il filtro che le separa
      non è la parola, è **dove sta**: una cella di tabella con altre due celle
      accanto, non una riga che apre una sezione.
      ✅ **E DA OGGI QUEL NUMERO È SORVEGLIATO**, invece di essere ricontato a
      mano ogni due giorni: `numeri-nei-documenti.mjs` conta i verdetti **dai
      sei documenti** e li confronta con quello che questa riga dichiara. Niente
      soglia scritta a mano — un numero **derivato**, che cade se una mancanza
      si chiude e qualcuno aggiorna il documento senza aggiornare la roadmap.
      Cioè fa scattare esattamente la regola «chi chiude un'unità aggiorna la
      riga che gliel'aveva proposta».
      ⚠️ Controprova fatta (copia + ripristino + `diff -q`): rimettendo «42» il
      controllo cade e **stampa la scomposizione per app**, così chi legge sa
      subito dove guardare.
      ⛔ **E APPENA IL CONTROLLO HA STAMPATO LA SCOMPOSIZIONE, IL NUMERO È
      CAMBIATO UN'ALTRA VOLTA: 47.** Vederlo per app — «scudo **0**» accanto a
      un documento che nel suo riepilogo scrive «Confermate assenti: **6**» —
      ha reso ovvio quello che due conti a mano non avevano visto. Le tre
      stesure di oggi, con la causa di ognuna:
      · **42** — cercava la parola nel FILE: prendeva un'intestazione di sezione;
      · **41** — cercava la forma in **grassetto**, che usano cinque documenti
        su sei: Scudo scrive `CONFERMATA` liscio, e contava **zero**;
      · **47** — il verdetto **comincia** con «CONFERMATA» ed è **maiuscolo**.
        La maiuscola serve: senza, entrava
        `| quando | confermate | false | ⏱️ scadute | a metà | totale |`, cioè
        l'intestazione della tabella di riepilogo di Sentinella. E «comincia»
        serve: «⏱️ **A METÀ** — *era* CONFERMATA» è una mancanza **chiusa**,
        che il verdetto nomina solo per raccontarne la storia.
      ⚠️ **Tre numeri in un giorno, una causa sola**: il righello guardava una
      **forma di scrittura** invece del verdetto — che è alla lettera quello che
      questa riga diceva già in prosa, e che nessuno aveva applicato al proprio
      strumento. Adesso il criterio è *dove comincia la cella, e con che
      maiuscole*: la cosa più vicina al significato che si possa chiedere a un
      testo.
      ⏱️ **E LE «SCADUTE» SONO 13, NON 18** — misurate con lo stesso criterio e
      da oggi sorvegliate anche loro: campo 3 · conti 3 · flotta 0 · scudo 2 ·
      sentinella 3 · terra 2.
      ⚠️ **E il 18 non si ricostruisce, va detto invece di aggiustarlo a
      posteriori.** Provate le combinazioni ovvie: i verdetti `SCADUTA` sono
      **13**; aggiungendo le righe «⏱️ A METÀ — *era* CONFERMATA, colmata a
      metà» (3, tutte in Scudo) si arriva a **16**. Nessun criterio che abbia
      provato dà 18. Il numero veniva da un conto a mano del 07/08 e non è
      ricostruibile dai documenti: **si sostituisce con quello misurato e si
      dichiara che non torna**, invece di inventargli una definizione che lo
      giustifichi.
      ✅ E **lo zero di Scudo non c'era mai stato**: quel documento è
      confrontabile con gli altri cinque, scrive solo il verdetto senza
      grassetto. Cade con lui anche la nota qui sotto sull'«uniformare le sei
      tabelle» — resta vero che Scudo le **ordina** per sezione invece che per
      verdetto, ma i suoi verdetti si contano come gli altri.
      ⚠️ **E lo zero di Scudo va detto meglio di come l'avevo detto**: non «le
      scrive con altre parole» — la sua tabella è organizzata **per funzione**
      (`Redazione automatica DVR`, `Organigramma dinamico…`) invece che per
      verdetto in grassetto, e la parola «assente» compare **7 volte nella
      prosa**. Cioè quel documento non è confrontabile con gli altri cinque
      finché le sei tabelle non parlano la stessa lingua.

      Cioè in cinque giorni **tredici mancanze si sono chiuse** e la riga se n'è
      accorta: è il numero che la regola «chi chiude un'unità aggiorna la riga
      del documento che gliel'aveva proposta» esiste per far muovere, e si sta
      muovendo nel verso giusto.
      ⚠️ **E lo zero di Scudo non vuol dire che Scudo non abbia mancanze**: quel
      documento le scrive con altre parole («gli export sono quattro, non tre»,
      «resta assente il ponte»), quindi questo conto misura una **forma di
      scrittura**, non la verità. Un conto che dipende da come è scritta una
      riga va letto sapendolo — e sistemarlo vuol dire uniformare le sei
      tabelle, non stringere la ricerca.
      ✅ **CENSIMENTO CHIUSO IL 09/08: tutte e 47 rilanciate una per una, ZERO
      verdetti cambiati, DODICI prove che non tornavano più.** Per app: terra 4
      (3 prove scadute), flotta 5 (3), scudo 6 (**0**), conti 8 (4), campo 11
      (1), sentinella 13 (1).
      ⛔ Il risultato che conta non è il 47: è che **le verifiche erano fatte
      bene e a marcire è solo il modo in cui sono scritte** — e marcisce
      **perché il repository cresce**. Le quattro cause, adesso in `CLAUDE.md`:
      un termine corto dentro parole comuni (`miglia` in `famiglia`), una
      parola polisemica (`firma` di una **funzione**), il nostro gergo che
      entra nel conto («questo cantiere» detto del **nostro** lavoro), e
      un'unità che è un pezzo di un'altra (`m/s` dentro `mm/s`).
      ✅ **E lo zero di Scudo, che questa riga chiamava «non confrontabile», non
      c'era mai stato**: il documento scrive `CONFERMATA` senza grassetto, ecco
      tutto. Ne ha **sei**, e sono anche le uniche sei prove che riproducono
      **tutte** — perché ogni sua riga porta il **comando** con le alternative
      e l'uscita attesa invece di un conteggio. Cade quindi il «uniformare le
      sei tabelle»: quello che va uniformato è la **forma della prova**, non la
      tabella, ed è scritto in `CLAUDE.md`.

### C — Ricerca continua, nei tempi morti

- [x] ✅ **C1. Verificate contro il codice** (07/08) le tre proposte della
      ricerca sulle verifiche periodiche delle attrezzature (D.Lgs 81/08 art. 71
      e Allegato VII, D.M. 11/04/2011). **Una su tre era giusta com'era scritta**,
      e le altre due andavano dette in un altro modo — che è il punto per cui
      questa verifica esiste:
      1. **il verificatore non è tracciato → VERO.**
         `grep -ci verificator` e `grep -ci organismo` su `apps/scudo/scudo-data.js`
         e `apps/scudo/index.html`: **0 e 0 in tutti e quattro**. Una
         `scadenze/{id}` porta `{lavoratoreId, tipo, descrizione, dataScadenza,
         stato}` e basta: **chi** ha eseguito la verifica (ASL/ARPA o organismo
         abilitato) non ha un campo. È la seconda cosa che un ispettore chiede
         dopo «quando».
      2. **il verbale non allegato → DA RISCRIVERE.** Gli allegati **esistono**
         (`documenti/{id}` ha `allegatoNome` e `allegatoData`, `grep -ci allegat`
         dà 17 e 32), ma vivono sui **documenti**, non sulle **scadenze**:
         il verbale si può archiviare e **niente lo lega alla scadenza che
         chiude**. La mancanza vera è il *legame*, non l'allegato.
      3. **l'esito come testo libero → FALSO, ed è peggio: non c'è affatto.**
         `esito` compare 80 e 225 volte, ma su **azioni** e **ispezioni**: nello
         schema di una `scadenze/{id}` non c'è nessun campo esito. Quindi non è
         un campo da irrigidire, è un campo da **aggiungere** — e con l'esito
         va deciso che cosa vuol dire «verifica con prescrizioni», che è lo
         stato in cui una cava si trova davvero.
      ⛔ Due «non c'è» su tre riscritti: è la stessa proporzione misurata il
      01/08, e la ragione per cui niente entra in roadmap sulla parola di chi
      propone.
- [x] ✅ **C1-bis. I tre campi della verifica periodica** (`7395e87`):
      `ENTI_VERIFICA` (INAIL, ASL, ARPA, soggetto abilitato — quattro istituti
      giuridici, ognuno con la sua fonte), `ESITI_VERIFICA` con «idonea con
      prescrizioni» **dichiarato dedotto dalla prassi** e la data entro cui
      chiuderle, e il legame col verbale.
      ⛔ **E il legame NON è `origineTipo`/`origineId` come avevo detto io**: quella
      forma è polimorfa perché l'altro capo sono sei collezioni, qui è una sola —
      `origineTipo` sarebbe una costante e direbbe il verso sbagliato. È
      `verbaleId`, coi **tre stati** di `idoneitaOperatore` (`assente` ≠ `rotto`).
      ⚠️ E gli **scatti** hanno trovato due difetti che nessuna prova vedeva: una
      pastiglia verde «REGOLARE» attaccata a una rossa «PRESCRIZIONI SCADUTE»
      (nessuno legge due pastiglie come due domande: vince la tranquilla) e un
      emoji dove l'elenco dice «icone disegnate».
      Prove **1844 → 1853**, copertura **688/688**.
- [x] ✅ **Le due code della verifica periodica — chiuse tutt'e due, e la riga
      era rimasta aperta per giorni sopra un lavoro già fatto** (verificato
      l'09/08 col comando, non a memoria). ① La prova della modale non vive più
      in scratchpad: è `tests/browser/scudo-verifica-periodica.mjs` (17
      asserzioni), portata dentro da `f81d127` — il cui messaggio dice proprio
      «riscritta perché la prima era rimasta nello scratchpad» — ed è
      **registrata** in `tutti.mjs` alle righe 375-376, con la sua controprova.
      ② Il contrasto non è più «un tema su tre»: `contrasto.mjs` è registrato
      con `--tema=chiaro` e `--tema=sole` (righe 90-91) più quattro controprove,
      e le sei palette chiare sono state chiuse una per una (`73d1ae3` per
      Scudo).
      ⏱️ **Quinta riga in due giorni che proponeva un lavoro già chiuso.** Le
      altre quattro: la geometria dei gradienti in `CLAUDE.md`, la scala
      `--nav-scala`, il commento di `stampe-fs` su Campo, e la mia riga su Scudo
      di stanotte. La cura è la direttiva 7 — **chi chiude un'unità aggiorna la
      riga che gliel'aveva proposta** — e qui non è stata applicata perché il
      lavoro è arrivato da un cantiere che quella riga non l'aveva letta.
- [ ] **C2. Ricerca a rotazione**, una app per giro, col vincolo che ha fatto la
      differenza: **incollare il comando e la sua uscita** per ogni «non c'è».
      Misurato su tre tornate: chi va a cercare **il meccanismo** nel modulo
      rende 3 proposte su 3; chi cerca **la nostra parola** rende 1 su 5.

### E — Rimandati dalla settimana dell'estetica (aperti, non decaduti)

- [ ] **E0.** Consolidamento in `shared/` — proseguito parecchio stanotte (data
      italiana, lettura CSV, allegati, conto dei giorni, unità di misura), resta
      il censimento di ciò che è ancora scritto due volte.
      ⏱️ **PRIMO PEZZO DEL CENSIMENTO, MISURATO L'09/08 — e il risultato è più
      grosso di quanto la riga lasciasse pensare.** `shared/dw-app-shell.css`
      definisce **18** classi (`top`, `sec`, `page`, `item`, `name`, `meta`,
      `badge`, `avatar`, `note`, `info`, `sub`, `arr`, `active`, `accent`,
      `ok`, `warn`, `dw`, `dw-home`) ed è dichiarato in `CLAUDE.md` come «il
      veicolo tecnico della STRUTTURA». Ma **lo carica solo 2 pagine su 8**:

      | pagina | carica `dw-app-shell.css` | classi condivise usate | ridefinite NELLA pagina |
      |---|---|---|---|
      | conti | **sì** | 18/18 | — |
      | sentinella | **sì** | 18/18 | — |
      | flotta | no | 18/18 | **16/18** |
      | scudo | no | 18/18 | **12/18** |
      | terra | no | 18/18 | 7/18 |
      | campo | no | 17/18 | 7/18 |
      | core | no | 11/18 | 6/18 |
      | genesi | no | 8/18 | — |

      Cioè le sei verticali **parlano la stessa lingua** (17-18 classi su 18) ma
      sei pagine su otto se la **riscrivono in casa**: l'allineamento non è
      tenuto dal foglio condiviso, è tenuto dalla **convenzione** — e da adesso
      da `famiglia-strutture.mjs`, che è l'unica cosa che se ne accorgerebbe.
      Delle 18, **una sola** (`dw`) è definita anche in `deepwork-style.css`,
      quindi le altre 17 non arrivano da lì.
      ⛔ **NON è un cantiere da aprire di slancio, ed è la ragione per cui non
      l'ho aperto**: far caricare il foglio a sei pagine tocca sei file e può
      cambiare l'aspetto di tutto, e la direttiva sull'estetica è del fondatore.
      Quello che serviva era il **numero**, e adesso c'è. Si rifà con
      `scratchpad/sing/vocab.mjs` (o si riscrive in dieci righe: quali classi
      definisce il foglio, chi lo carica, chi le ridefinisce).
      ⚠️ E il core è il caso a parte, già misurato dall'altro verso: non ha né
      `.top` né `.sec` (usa `.sec-title`), quindi con le sei condivide **11**
      classi su 18 e il resto lo chiama in un altro modo.
      ⏱️ **SECONDO PEZZO: le pagine che ridefiniscono divergono davvero dal
      foglio?** Misurato, e il conto va letto con la sua ampiezza: su **16
      proprietà confrontabili** (poche, perché il confronto vede solo i
      selettori semplici `.x{…}` e le pagine usano quasi sempre selettori
      composti) escono **13 divergenze**. Ma **5 stanno dentro `@media print`**
      e vengono confrontate con la regola di **schermo**: due mondi che non si
      applicano mai insieme, cioè **falsi allarmi per costruzione**. È la
      trappola già pagata su `run-stile` — un controllo statico sui valori CSS
      che non sa in che contesto vive la regola.
      ⛔ **Le 8 che restano non sono difetti: sono un SEGNALE, e punta al foglio
      condiviso.** Sono tre sole decisioni, e ognuna è presa **in tre app**:
      `.arr` a 15px invece di 18 (Flotta, Scudo, Terra), `.arr` in `--muted2`
      invece di `--muted` (Flotta, Terra), `.item{cursor:pointer}` invece di
      `default` (Campo, Flotta, Terra). Quando **tre app su sei** scavalcano la
      stessa dichiarazione **nella stessa direzione**, il valore sbagliato è
      quello condiviso — è la forma esatta del caso `.nav button` del tema del
      sole, dove tre app che ridicevano la stessa scala hanno rivelato che il
      difetto stava in `shared/`.
      ⛔ **⏱️ RIMISURATO IL 09/08, E DELLE TRE «DECISIONI» NE RESTA UNA: DUE SU
      TRE ERANO RIGHE MORTE.** Il ragionamento qui sopra è giusto in generale ed
      è stato applicato ai soggetti sbagliati — la terza (`cursor`) era già
      caduta come falso allarme del righello, e adesso cade anche la prima.
      · **`font-size:15px` — INERTE in tre app su quattro.** Prima cosa: gli
        scavalcamenti non sono tre ma **quattro** (c'è anche Sentinella), il che
        sembrava rafforzare il segnale. Poi il carattere: `.arr` conteneva il
        chevron `›`, e il commento in `shared/dw-app-ui.css` dichiarava
        «**nelle sei app, 52 volte**». Oggi il `›` dentro un `class="arr"`
        sopravvive in **Scudo soltanto, 14 volte** — le altre cinque app sono
        passate a un'icona SVG interpolata. Comando:
        `grep -oE 'class="arr[^"]*"[^>]*>\s*›' apps/*/index.html | wc -l` → **14**.
        Le icone le dimensiona `--arr-ico`, che **ogni app dichiara per sé**
        (campo 16, conti 15, flotta 15, scudo 15, sentinella 17, terra 17),
        quindi in Flotta, Sentinella e Terra quel `font-size` non tocca niente:
        sono **residui** di quando `.arr` era un carattere, non un accordo.
        E l'unica che un carattere ce l'ha ancora — Scudo — se lo riscrive a
        15px, cioè la riga condivisa oggi governa **zero caratteri**.
      · **`color:var(--muted2)` — VIVA, e questa sì è una decisione.** `.arr svg`
        dipinge con `stroke:currentColor`, quindi il `color` di `.arr` è ciò che
        colora le icone: campo, conti, scudo e sentinella lo prendono dal foglio
        condiviso, **flotta e terra** lo scavalcano. Due app su sei: sotto la
        soglia con cui `.nav button` è stato cambiato, e resta una scelta di
        palette per app, non un difetto del condiviso.
      ⛔ **DECISIONE, con la misura invece che con l'impressione: NON si cambia
      il valore condiviso.** Toccarlo avrebbe modificato sei pagine sulla forza
      di **tre dichiarazioni che non fanno niente**. È la stessa uscita del
      `.nav button`: «con un solo soggetto che morde, sei file di rischio non se
      li merita — e questo è il conto, non un'impressione».
      ⚠️ La lezione generale, che vale per ogni conteggio letto come consenso:
      **prima di leggere N scavalcamenti come un accordo, si guarda se quelle
      dichiarazioni fanno ancora qualcosa.** Un residuo e una decisione si
      scrivono identici.
      ⚠️ **Misura, non regola** (e scritto qui perché nessuno la rifaccia alla
      cieca): con un denominatore di 16 proprietà e 5 falsi allarmi su 13, un
      controllo automatico su questo fronte oggi **non regge**. Servirebbe prima
      un confronto che conosca il **contesto** della regola (`@media`, selettore
      composto) — e quello è un cantiere a sé.
      ⛔ **E LA PRIMA DELLE TRE È STATA INSEGUITA, MISURATA, E SI È RIVELATA UN
      FALSO ALLARME MIO — quarta volta stanotte, e vale scriverla.** Sembrava
      che `.item{cursor:default}` del foglio condiviso fosse un'affordance
      sbagliata: aprendo Conti e Sentinella — le due che caricano il foglio —
      contavo **74 e 26 righe cliccabili con la manina spenta**. Sotto c'era il
      mio righello: contavo cliccabile una riga che **contiene** un bottone,
      mentre `promesse-tocco.mjs` scrive nella sua intestazione che *«un
      aggancio DENTRO la riga non conta: lì il bersaglio è il bottone»*.
      Rimisurato con la sua regola: **Conti 9 righe agganciate davvero, 0 senza
      manina; Sentinella 0 e 0.** Il `default` è **deliberato** (nasce da quel
      banco il 01/08, contro le righe di mockup che promettevano un tocco e non
      facevano niente), e le tre app che lo scavalcano hanno righe costruite da
      JavaScript che la manina se la mettono in riga.
      ⚠️ La lezione, che è sempre la stessa: **quando una mia misura contraddice
      un banco che esiste, il sospettato è il righello, non il banco** — e la
      risposta stava scritta nell'intestazione del banco, che era da leggere
      PRIMA di misurare.
- [ ] **E7.** Genesi — allineamento delle parti 2D/HUD al core (la scena 3D
      resta come sta: è un'altra cosa).
      ⏱️ *27/11: fatti due pezzi sul Progetto 2D — la colonna (i comandi in
      fondo andavano da bordo a bordo) e i bersagli di tocco (49 comandi su
      71 sotto i 44 px) — vedi le due voci chiuse «Genesi — gli ultimi comandi
      del Progetto 2D…» e «Genesi — i comandi del Progetto 2D alti quanto un
      dito». ⏱️ *27/11, più tardi: misurate e chiuse con le stesse due
      domande anche la Home, le sette finestre, la scheda del foro, la
      tabella dei fori, la scena 3D e il suo pannello dei parametri (voci
      chiuse «la Home alta quanto un dito» e «il dito nelle finestre…»).
      Resta fuori la modellazione del fronte nella scena 3D, che sul
      telefono non c'è. E7 resta aperta per ciò che NON è una
      misura di bordo o di dito: l'aspetto delle parti 2D accanto al core.*
- [ ] **E8.** Verifica finale: le sette pagine affiancate devono sembrare la
      stessa famiglia.
      ✅ **La METÀ misurabile è chiusa l'09/08 ed è dentro il giro**:
      `tests/browser/famiglia-strutture.mjs` (20 asserzioni, **6 superfici su
      6**, 0 dichiarate non misurate) pinza ciò che
      `docs/E8_LE_PAGINE_AFFIANCATE.md` aveva trovato **identico** — barra alta,
      altezza e tipografia del titolo di sezione — col riferimento preso dalla
      prima superficie invece che scritto a mano, e con la controprova.
      ⛔ Prima viveva **nello scratchpad**: il documento, alla riga «come si
      rifà», mandava a `scratchpad/<tuo>/famiglia.mjs`. Una difesa nello
      scratchpad alla sessione dopo non esiste — è lo stesso difetto della prova
      della verifica periodica di Scudo, e adesso la riga del documento è
      corretta (direttiva 7).
      ⚠️ **Resta aperta la metà che i numeri non sanno fare**: il foglio a
      contatto va **guardato**. I numeri dicono se una barra è alta uguale, non
      se la pagina *sembra* della stessa famiglia — e il banco non finge di
      saperlo.
- [ ] **G7–G9.** Genesi: ottimizzatore di volata, report professionale,
      rifiniture di scena.
      ⏱️ **14/09 — scomposizione di G7, prima di scrivere codice** (la stessa
      disciplina di B0-septies: farlo a metà è la trappola, si scompone
      prima). Ricerca di fianco raccolta in
      `docs/RICERCA_CONTINUA_GENESI.md` (sezione 14/09): i concorrenti
      (BlastLogic, JKSimBlast, SHOTPlus, RIOBLAST) ottimizzano con
      algoritmi (GA, PSO, simulated annealing, front di Pareto) su tre
      dimensioni contrastanti — costo, frammentazione, vibrazione — e
      **nessuno** dei due lo fa in un modulo dati puro: la sequenza di
      sparo (che decide MIC e quindi PPV) viveva in `computeSeq2D`, nella
      PAGINA, non in `genesi-data.js` (verificato: 0 righe nel modulo,
      15 nella pagina in tre punti diversi — vedi la correzione del 14/09
      nella ricerca stessa, che la prima volta aveva sbagliato il conto).
      ✅ **14/09, STESSO GIORNO, LA BARRIERA È CADUTA — il cantiere B3
      (`innescoSuMaglia`/G39, `reliefSuMaglia`/G40, `energiaSuMaglia`/G41,
      `sequenzaSuMaglia`/G42) l'ha estratta tutta.** Non era un rifacimento
      da bucket "11+": era un falso positivo del censimento statico
      (`genesi-estraibili.mjs` confondeva parole interne con `const`
      omonimi dichiarati altrove nel file), letto a mano ogni volta — la
      dipendenza vera di tutt'e quattro le funzioni era solo `D2`. Le
      quattro funzioni pure vivono ora in `genesi-data.js`, verificate
      byte per byte contro la vecchia forma inline, con iniezione del
      difetto storico su ciascuna. `computeSeq2D` (il wrapper di pagina)
      orchestra ancora le altre tre dopo il calcolo — è una decisione
      dichiarata (l'ordine delle chiamate resta di pagina), non un residuo
      del vecchio blocco.
      ⛔ **Perché "varia il burden e guarda la PPV" non era un trasloco
      piccolo, e adesso lo È**: un'iterazione su B/S vera deve ricalcolare
      non solo frammentazione e costo (`caricaDaX50Target`,
      `consumoSpecifico`, `volumeForo` — già pure) ma anche la MIC, che
      dipende da come i fori vengono raggruppati e sequenziati — logica
      che ora ESISTE fuori dalla pagina (`sequenzaSuMaglia` +
      `innescoSuMaglia`). Costruire un ottimizzatore "vero"
      (multi-obiettivo, con la PPV) può riusare queste funzioni pure
      direttamente, senza costruire un modello approssimato della MIC
      dentro l'ottimizzatore stesso — che sarebbe stato una **terza copia**
      della stessa domanda (la prima regola di questo file: "una copia
      nasce quasi sempre da una firma troppo stretta").
      **La prima fetta onestamente piccola, quindi**: una curva
      **burden → carica necessaria per la STESSA frammentazione target**
      (fisso S/B, diametro, roccia, esplosivo — le stesse variabili che
      `caricaDaX50Target` già accetta), senza toccare vibrazione o
      sequenza. Dà all'utente la prima metà della domanda del mondo
      ("che cosa costa cambiare il burden?") con funzioni che esistono
      già, zero rischio sulla sicurezza (nessuna soglia toccata), e
      lascia dichiarato — non nascosto — che la seconda metà (PPV, MIC,
      vero multi-obiettivo) aspetta l'estrazione della sequenza.
      **Non fatto in questo blocco**: implementarlo va oltre il tempo
      rimasto in questo ciclo con margine per la verifica come si deve
      (test con iniezione del difetto, verifica su schermo). Lasciato
      come prossimo passo atomico scomposto, non come lavoro immaginato.
      ✅ **14/09, STESSO GIORNO — LA SECONDA FETTA È FATTA**: dopo che il
      cantiere B3 ha reso pure `sequenzaSuMaglia`/`innescoSuMaglia`/
      `generaMaglia` (G39-G43), `vibrazionePerBurden` (G44) chiude la
      seconda metà dichiarata sopra. Per ogni burden candidato genera una
      maglia di prova (stessa forma di oggi: file, fori per fila,
      sfalsamento), la sequenzia con le impostazioni correnti, e stima
      MIC/PPV con le STESSE funzioni pure della Scheda volata
      (`micFinestra`, `ppvDaSd`, `esitoPpv`, gli stessi parametri di sito
      da `ppvSite()`) — non una terza copia della formula. Collegato al
      bottone "Confronta burden", che ora mostra due colonne in più (MIC,
      PPV stimata) colorate col verdetto di soglia, verificato nel browser
      vero con screenshot. Il multi-obiettivo vero (Pareto front, pesi
      soggettivi) resta fuori: qui c'è un vincolo singolo mostrato per
      riga, non un fronte — la domanda del mondo aperta in
      `docs/RICERCA_CONTINUA_GENESI.md` (2026-09-14) su quale costruire
      per primo resta aperta, ma ora con gli ingredienti pronti per
      entrambe le strade.
      ✅ **14/09 — G8, prima fetta piccola: la firma.** Confrontato il
      Report volata con la ricerca dell'13/09 su che cosa contiene
      davvero un rapporto di volata (`docs/RICERCA_CONTINUA_GENESI.md`):
      geometria, carica/sequenza, vibrazioni con verdetto, conformità
      normativa, flyrock/sgombero, economia — **tutti già presenti**, e
      Genesi copre più sezioni in un solo documento di quante ne copra
      ognuno dei due software commerciali citati (SHOTPlus, BlastLogic),
      che secondo la ricerca coprono "solo alcune" sezioni ciascuno. Il
      solo gap reale, confrontato coi moduli statali citati
      (Pennsylvania "Blaster's Report", AS 2187-2): **nessuna riga per
      nome e firma di chi risponde del tiro**. Aggiunta una sezione a
      fondo pagina, tre campi da riempire a penna dopo la stampa (nome,
      firma, data/ora dello sparo) — non un campo D2 nuovo: Genesi non
      tiene un'anagrafica di persone, e il "responsabile del tiro" è già
      un ruolo citato in prosa in dieci punti della pagina, mai un dato.
      Verificato nel browser vero con screenshot (report aperto in
      popup, nessun errore di pagina, sezione visibile e ben allineata).
      **Non è un cantiere chiuso**: G8 resta aperto per chi volesse un
      report più ricco (foto, dossier assicurativo) — quella parte
      richiede dati che Genesi oggi non raccoglie (foto pre/post-sparo),
      un cantiere diverso e più grande, non implicito in questa fetta.
- [x] ✅ **G45 — PRESO E COSTRUITO il 14/09, forma (a).** Genesi: un verdetto di SINTESI sopra
      la scheda validatori (14/09, da `docs/RICERCA_CONTINUA_GENESI.md`,
      sezione "Controlli automatici di validazione" — verificato nel
      codice, non sulla parola dell'agente: la ricerca proponeva anche un
      vincolo S/B "assente" che invece ESISTE GIÀ da tempo come prima riga
      della scheda, `sb=S/B` con fascia 1,0–1,4 — corretto nel documento).
      Il gap vero, verificato leggendo `renderScheda2D`: ogni indicatore
      della scheda (S/B, H/B, spalla/Ø, powder factor, confinamento
      colletto/SDOB, gittata flyrock, timing inter-foro/fila…) ha il suo
      badge colorato, ma NESSUNA riga li riassume in un giudizio unico —
      un progettista deve scorrere N righe per sapere se qualcosa è fuori
      fascia. I software commerciali citati (BlastLogic, SHOTPlus) hanno
      un QA/QC che sintetizza prima dell'esecuzione.
      ⛔ **PERCHÉ NON L'HO PRESO DA SOLO, ED È DIVERSO DA UN TRASLOCO
      QUALUNQUE**: aggregare i `cls` (`sv-ok`/`sv-warn`/`sv-bad`) già
      calcolati in un badge "N indicatori fuori fascia" è tecnicamente
      banale (nessuna formula nuova, solo un `reduce` su dati già pronti).
      Il rischio è nella PAROLA: la scheda validatori copre solo geometria
      ed esplosivo (progetto), NON il pannello KPI separato dove vivono
      MIC/PPV/airblast (le soglie di legge verso il recettore, calcolate
      da `computeKPI` altrove in pagina). Un badge che dicesse "🟢 pronto"
      o peggio "pronto a sparare" senza includere quelle tre soglie
      sarebbe un caso da manuale di "l'assenza di un dato non è un dato
      favorevole" — un sintetizzatore che promette più di quanto guarda è
      peggio di nessun sintetizzatore, perché invita a smettere di
      guardare le altre righe. È lo stesso principio delle due decisioni
      di sicurezza che questo ciclo non prende da solo (sezione 🔴 di
      `docs/DECISIONI_WEEKEND.md`): qui non è una soglia numerica, ma è
      comunque una frase che un cliente potrebbe leggere come garanzia
      di sicurezza. **Prima di costruirlo**: decidere se (a) la sintesi
      resta scoperta esplicitamente ("N indicatori di PROGETTO fuori
      fascia — non copre vibrazione/airblast, guarda il pannello KPI"),
      o (b) si aspetta di unire i due pannelli in un'unica scheda con un
      solo verdetto vero. La (a) è costruibile subito e onesta; la (b) è
      un cantiere di struttura, non di un pomeriggio.
      ✅ **14/09, presa la (a).** Un `<div>` fra l'intestazione della
      scheda e la barra shock/heave, colorato sv-ok/warn/bad in base a
      quanti dei 22 indicatori VALIDATI (esclusi i tre puramente
      descrittivi: Pressione det., Resistenza all'acqua a secco,
      Presplit non previsto — mai contati né come "a posto" né come
      "fuori fascia") sono `sv-warn`/`sv-bad`. Il non-calcolabile conta
      come "fuori fascia" di proposito: `verdettoValidatore` gli dà già
      `cls:'sv-warn'`, e un indicatore che non si può contare non è un
      indicatore a posto — lo stesso principio del fondatore applicato
      al conteggio, non solo al singolo badge. La frase di perimetro
      ("Non copre vibrazione, airblast né flyrock: guarda il pannello
      KPI qui sopra") è **sempre** presente, in verde come in rosso —
      il posto in cui un sintetizzatore che promette troppo si tradisce
      è proprio lo stato tranquillo, non quello allarmante.
      ⚠️ **Prima stesura scartata dopo il primo confronto affiancato**:
      un `display:flex` a tre colonne (emoji, conteggio in grassetto,
      frase di perimetro) spezzava il testo su tre righe strette a 430
      px invece di scorrere come un paragrafo — lo stesso difetto già
      raccolto in CLAUDE.md sulle etichette più larghe del loro spazio,
      qui nel verso opposto (un contenitore più STRETTO del suo testo).
      Tolto il flex, il testo scorre come le altre righe "why" della
      scheda. Verificato con screenshot a 430 px e a 1400 px, sul caso
      con difetti veri (3 gravi, 11 su 22 fuori fascia) — il caso "tutto
      verde" non è stato fotografato separatamente: la stessa espressione
      ternaria già passata sul ramo rosso decide anche gli altri due.
      `genesi-campi-assenti.mjs` (55/0) e `genesi-frasi-limite.mjs`
      (36/0), che esercitano `renderScheda2D` sui casi limite, restano
      verdi: nessun conteggio di riga è cambiato, solo un `<div>` in più
      prima di esse.
      ⛔ **E QUEL "CASO VERDE NON FOTOGRAFATO", COSTRUITO DUE ORE DOPO,
      HA TROVATO UN DIFETTO VERO NELLA FRASE DI PERIMETRO STESSA.**
      Costruendo davvero lo screenshot del caso verde (impostando `D2`
      prima di navigare al 2D, non mutandolo dopo) e leggendo l'elenco
      completo delle righe con `.sv-dot`/`.sv-lab`, sono uscite
      `PPV al recettore`, `MIC (carica/ritardo)` e `Airblast (sovrappr.)`
      **come righe `rows.push(...)` DENTRO `renderScheda2D`, nello
      STESSO array che il badge conta** — non in un "pannello KPI"
      separato. Cercato con `grep -c 'id="d2-scheda"'`: **1**, un
      contenitore solo; l'unico posto della pagina con la scritta "KPI"
      è l'intestazione della tabella di confronto A/B (`cmpRender`), un
      modale diverso aperto da un altro bottone — non "qui sopra".
      La frase di perimetro scritta nell'unità precedente ("non copre
      vibrazione, airblast né flyrock") era **falsa**, ripresa dalla
      ricerca del 14/09 e da questa stessa voce di roadmap senza
      riverificarla nel codice — esattamente l'errore che "niente entra
      sulla parola dell'agente" esiste per prendere, e che questa volta
      ha preso **me**, non un agente di ricerca. Tolta la frase: il
      badge copre già geometria, carica, esplosivo, vibrazione, airblast
      e flyrock, perché sono tutti badge della stessa scheda. Corretto
      anche il commento in `genesi.html` con la stessa misura.
      ⚠️ **La direzione dell'errore è l'opposto di quella temuta
      all'inizio**: il rischio scomposto con cautela era "il badge
      promette PIÙ di quanto guarda" (un falso 🟢 pronto); quello uscito
      era "il badge dichiara di guardare MENO di quanto guarda davvero"
      — comunque un numero (qui, un perimetro) scritto senza misurarlo,
      la stessa famiglia in una veste diversa. **La lezione**: una frase
      di perimetro copiata da un documento di ricerca vuole la stessa
      verifica nel codice di qualunque altro "non c'è" — non basta che
      la CAUTELA sia giusta, il FATTO dentro la cautela va misurato lo
      stesso.
- [ ] **G46 (candidato, non preso).** Genesi: un percorso per il dato di
      frammentazione MISURATO (foto/vagliatura), non solo digitato a mano
      (14/09, da `docs/RICERCA_CONTINUA_GENESI.md`, sezione "Come si
      misura davvero la frammentazione: fotografia e image analysis" —
      verificato nel codice: `riconciliazione.real.x50` esiste già ed è
      un numero digitato da `#ric-x50`, nessuna integrazione con software
      di image analysis, confermato con `grep` mirato — un primo
      tentativo di quel `grep` aveva dato "zero righe" per un pattern
      troppo largo (`.*` greedy), corretto nel documento prima di
      scriverlo qui).
      Il mondo usa tre suite (Split-Desktop, WipFrag, PowerSieve/FragScan/
      GoldSize) che condividono lo stesso principio — foto + calibrazione
      di scala + segmentazione — e lo stesso formato di uscita **P10/P50/
      P80/P100**, con un ciclo di calibrazione locale (K, m) ripetuto ogni
      5-10 volate nelle aziende mature.
      ⛔ **PERCHÉ NON L'HO PRESO DA SOLO**: la ricerca stessa lascia
      aperte tre domande di prodotto, non tecniche — (1) importare un CSV
      P10/P50/P80 da un software esterno, offrire upload foto + analisi
      cloud, o solo un campo dato più strutturato?; (2) dove vive il dato
      (`riconciliazione.real.foto`? una collezione a parte?); (3) quale
      accuratezza basta e quale software esterno scegliere. La (1) nella
      sua forma "upload foto + servizio cloud" tocca la regola SOLDI
      (nessuna spesa prima della commercializzazione) — un servizio di
      segmentation è quasi sempre a pagamento, e sceglierlo da solo
      sarebbe esattamente il tipo di decisione che questo file riserva al
      fondatore. La forma "importa un CSV P10/P50/P80" è a costo zero e
      coerente con gli import CSV che Genesi già ha altrove (`leggiCsv`),
      ma resta comunque la scelta di UN formato fra tre concorrenti senza
      che nessuno l'abbia chiesta: si costruisce quando si decide, non
      per anticipare la decisione.
- [x] **G47 — "GENESI SIMILE A UN CAD": IL FONDATORE HA RISPOSTO, 14/09,
      ORE 18:55Z circa — "Tutto".** Chiedendo quale dei quattro assi
      intendesse (precisione/snap, layer, strumenti di disegno,
      import/export CAD — la domanda del checkpoint `20260914-100055`),
      la risposta in conversazione è stata: tutti e quattro. Scomposto
      prima di scrivere codice, stessa disciplina di G7/G38:
      1. **G47a — coordinate esatte e vincoli di allineamento.** L'asse
         più maturo: `D2.snap`/`snapPasso`/`snapAGriglia` (G34, 13/09)
         già esistono. Manca un campo per scrivere la posizione esatta
         di un punto e un vincolo "allinea con l'ultimo punto"
         (orizzontale/verticale/parallelo). Rischio più basso: nessuna
         soglia di sicurezza, nessun formato esterno.
      2. **G47b — livelli di disegno veri.** Oggi non esistono: i due
         insiemi di interruttori già in pagina (Relief/Energia/Innesco/
         Isocrone nel 2D, i toggle della simulazione 3D) mostrano un
         CALCOLO o una vista, non un gruppo di disegno con colore/
         blocco/creazione proprio. Un vero layer CAD servirebbe a
         separare fori, profilo fronte, piede, quote — oggi tutti sullo
         stesso "livello" implicito.
      3. **G47c — strumenti di disegno liberi.** Oggi si piazza un punto
         alla volta (foro, fronte, piede): mancano linee/polilinee
         libere, forme, testo. L'infrastruttura di annulla/ripristina
         (`mdlUndo`/`mdlRedo`/`mdlPushUndo`, `MDL_UNDO_MAX=40`) esiste
         già e è riusabile: il pezzo che di solito costa di più in un
         editor vettoriale è già lì.
      4. **G47d — import CAD (DXF in lettura).** Oggi Genesi sa solo
         ESPORTARE (`dxfPianoFori`, G33, 13/09). Il rischio è reale e
         già segnalato dalla ricerca del 13/09
         (`docs/RICERCA_CONTINUA_GENESI.md`, "import CAD/DXF: come i
         software commerciali evitano l'errore di convenzione degli
         assi"): un file esterno può avere una convenzione di assi
         diversa da quella di Genesi, e un import che non la controlla
         calcolerebbe burden/distanze nella direzione sbagliata in
         silenzio — la stessa famiglia di rischio del rilievo boretrack
         (gate di sicurezza, sezione 6 di `docs/DECISIONI_WEEKEND.md`).
         Va fatto per ultimo, con una validazione esplicita della
         convenzione prima di fidarsi di un punto importato.
      **Ordine di lavoro**: a → b → c → d, dal più maturo/meno rischioso
      al più delicato. Ogni fetta con la sua verifica (screenshot,
      banco browser, giro completo) prima di passare alla successiva —
      nessuna fetta si dichiara fatta senza le tre.
      ✅ **14/09 — G47a FATTA** (`bc8544f6`): due campi editabili (x,
      spalla) nell'ispettore del foro selezionato, più un pulsante
      "allinea" che riusa `D2.selPrev`. Verificata con screenshot
      Playwright (click reali sui fori, non su funzioni interne non
      esposte) e un test genuino dell'allineamento (spalla spostata a
      un valore diverso prima di premere il pulsante, non due fori già
      uguali). Checkpoint `20260914-191659`.
      ⏱️ **14/09 — G47c si divide in due**, scoperto lavorando su G47a:
      l'editor 2D (`D2.holes`/`profilo`/`piede`) non ha nessun
      undo/redo, a differenza dell'editor di modellazione 3D
      (`mdlUndo`/`mdlRedo`, riga 2863-2905, scoped SOLO al 3D). **G47c-1
      — undo/redo per l'editor 2D** (prerequisito, stesso pattern
      riusato), poi **G47c-2 — la primitiva di disegno libero vera**
      (linea/polilinea, come già descritto qui sopra: mancano linee/
      polilinee/forme/testo, il punto singolo esiste già per
      foro/fronte/piede).
      ✅ **14/09 — G47c-1 FATTA**: pila annulla/ripristina per fori,
      fronte e piede (aggiunta/trascinamento/eliminazione, e le
      scritture di G47a), con la scelta di spingere alla PRIMA mossa
      vera di un trascinamento invece che subito e togliere dopo (come
      fa il 3D): un clic di sola selezione non genera mai un evento di
      movimento, quindi non sporca mai la cronologia — verificato su
      pagina fresca. Due pulsanti (↩/↪) e Ctrl+Z/Ctrl+Y, attivi solo
      sulla scheda 2D e mai insieme alla modellazione 3D (che ha già
      il suo Ctrl+Z). Banco browser committato
      (`genesi-d2-undo.mjs`, 8 prove + controprova) invece che uno
      scratchpad che sparirebbe alla sessione dopo.
      ✅ **14/09 — G47c-2 FATTA (e con lei tutta G47c)**: `D2.tratti`,
      la prima entità 2D senza semantica di prodotto (non è un foro, non
      modella la faccia — segna una faglia, una pista, un confine).
      Un clic aggiunge un punto al tratto in costruzione; "Fine tratto"
      lo chiude e il clic successivo ne apre uno NUOVO — il caso che
      conta, e che un banco superficiale (che guarda solo "il numero di
      punti sale") non prenderebbe. `d2Snap`/`d2ApplySnap` di G47c-1
      estesi dal primo giorno, non recuperati dopo: l'annulla/
      ripristina copre anche i tratti. Banco browser committato
      (`genesi-tratti.mjs`, 10 prove + controprova che rimette il
      difetto esatto — un clic dopo "Fine tratto" che allunga il
      tratto vecchio invece di aprirne uno nuovo).
      ✅ **14/09 — G47b FATTA**: `D2.strati`, i livelli VERI (nome
      apposta diverso da `D2.iso`/`rel`/`ene`/`inn`, che restano
      interruttori di un CALCOLO) — mostra/nascondi e blocca per
      ciascuna delle quattro entità disegnabili (fori, fronte, piede,
      tratti). Bloccare ferma il click e il trascinamento nel canvas
      E i comandi dell'ispettore su un foro già selezionato prima del
      blocco (un gap trovato scrivendo il banco: bloccare da fuori la
      tela non doveva lasciare una porta aperta da dentro l'ispettore).
      Nessuna estensione di `d2Snap`/`d2ApplySnap`: i livelli sono
      stato dell'interfaccia, non un dato disegnato — annullare non
      deve disfare uno show/hide. Banco browser committato
      (`genesi-strati.mjs`, 7 prove + controprova che rimette il
      difetto esatto — il blocco dei fori smette di fermare il clic
      sul canvas, e la prova lo vede contando i comandi `arc` che il
      disegnatore esegue davvero, non solo leggendo `D2.strati`).
      Con questa fetta restano solo G47d.
      ✅ **14/09 — G47d FATTA (e con lei TUTTA G47)**: `dxfInTratti`
      legge LINE e POLYLINE da un file DXF esterno e li porta dentro
      SOLO come `D2.tratti` — mai come fori, fronte o piede. È la
      scelta di sicurezza che chiude la ricerca del 13/09 sulla
      convenzione degli assi: nessun software del settore trovato
      valida esplicitamente la convenzione prima di fidarsi della
      geometria per un calcolo di burden/sicurezza, quindi qui il
      rischio non si valida — si toglie alla radice. Un tratto non
      entra in NESSUN calcolo (relief, energia, burden, flyrock);
      un orientamento sbagliato si VEDE (tratteggio distinto, avviso
      esplicito sulla convenzione degli assi) e si annulla con UN
      Ctrl+Z (l'intero import è un'unica operazione annullabile, non
      un tratto alla volta — verificato con la controprova). Round-trip
      testato contro il nostro stesso export (G33, `dxfPianoFori`).
      Banco browser committato (`genesi-dxf-import.mjs`, 8 prove +
      controprova) e test puro in `run-kpi.mjs`.
      **Le quattro fette di G47 sono tutte chiuse**: G47a (coordinate
      esatte e allineamento), G47c-1 (annulla/ripristina 2D), G47c-2
      (tratti liberi), G47b (livelli veri), G47d (import DXF come
      tratti). Il fondatore aveva risposto "tutto" — le quattro
      direzioni proposte nel checkpoint `20260914-100055` sono tutte
      state costruite, verificate e commesse.
- [ ] **Q1.** Proposte di `docs/RICERCA_DEEPWORKID_202607.md` (ruoli reali
      dentro l'organizzazione) — legata alla decisione **10b/10c**.
  ⏱️ **03/09, rimisurato dal meccanismo** (`docs/RICERCA_CONTINUA_DEEPWORKID.md`,
  metà sul mondo + delta contro `82d2156d`): i ruoli da software sono tre
  (`owner|admin|member`, scritti nel token dalle sole Cloud Functions) e **ogni
  membro vede tutte le app** — le regole non guardano né `appId` né
  abbonamento, misurato da `tests/sonda-permessi.mjs`. Le figure di legge
  (direttore responsabile, sorvegliante, RSPP, medico) esistono come **nomine
  in Scudo**, non come permessi; il core ha la prassi più ricca
  (`admin|ufficio|fochino|operatore`, `can()` a 20 azioni, perimetro per cava)
  e nessuna app la eredita. Prerequisito di qualunque «solo il proprio»: un
  autore sul record — `grep -c "user\.uid\|createdBy"` sulle sette pagine →
  **0**. Il delta non è nuovo (lo diceva `RICERCA_DEEPWORKID_202607.md` §1.3
  il 30/07): resta una **decisione di prodotto** del fondatore, poi un campo
  in `shared/`, poi le regole per app.

- [x] **I 20 KO del giro del 09/08, riverificati sul commit di adesso** — la
  ⏱️ **03/09, due giri di fila morti con la sessione**: quello delle 22:29Z del
  02/09 dopo 7 minuti (fine del turno), quello delle 00:50Z del 03/09 dopo
  56 minuti al **limite di crediti** (15 passate su 227: 7 sane, **0 KO**, 8
  controprove con 75 rossi voluti — letto con `leggi-giro.mjs`, che dichiara
  «non arrivato in fondo»). La lezione di CLAUDE.md regge alla lettera: un
  giro più lungo della sessione non finisce mai, e con tre cantieri paralleli
  sulla stessa macchina va a **quattro minuti a passata**. Si rilancia su uno
  stato fermo, presto nel ciclo, e si legge quello che ha fatto.
  ⏱️ **Terzo giro della giornata, stessa fine** (07:00Z, morto alle ~08:00 col
  limite di crediti a 11 sezioni; quarto alle 15:50Z, morto alle ~17:00 a 23
  sezioni: 12 passate sane, **0 KO**, 11 controprove). In tre giri parziali le
  passate sane sono 7 + 7 + 12, tutte a zero KO, sulle prime sezioni
  dell'elenco (pagine vive, interi, unità, modali, contrasto del core): la
  coda dell'elenco — dove stanno i banchi delle app toccate stanotte — non è
  MAI stata raggiunta. Cioè il giro intero come verifica «una volta per
  blocco» non esiste più in una giornata a tre interruzioni: la strada è
  `--solo=` per famiglia, una famiglia per ciclo, e il conto di che cosa
  resta fuori stampato ogni volta.
  ✅ **CHIUSA IL 04/09 COL PRIMO GIRO FILTRATO ARRIVATO IN FONDO.**
  `--solo=conti,terra,campo,genesi,core` (89 passate su 229, le altre 140
  dichiarate non misurate): **1h16, 83 banchi a posto, 6 da guardare** letti
  con `leggi-giro.mjs` — 74 passate sane, **4 KO veri tutti dello stesso
  banco** (le voci di tendina del core a 320/360/390/430: «0 finestre aperte»)
  e lo stesso inciampo su «barra in alto»: `window.__provaUtente is not a
  function`, cioè il banco non è entrato nell'app. Riverificato da solo,
  stesso esito; e il PRODOTTO è sano: il core aperto con il finto Firebase
  montato prima di `goto` parte pulito (zero `pageerror`, `nav` e `fabPrimary`
  definite), la rotta di `apriSuperficie` inietta la porticina (misurato:
  `rottaVista: true, iniettato: true, __provaUtente: function`), e il banco
  `core-esito-sparo` entra e passa 47/47 con la sua iniezione. Quello che si
  perde sta in `accediAlCore` (il `reload` con `waitUntil:'load'` e i dieci
  tentativi): sotto quel percorso la porticina non c'è più e il banco misura
  il guscio dell'accesso. ⏱️ **Cantiere da aprire sul banco, non sul core**:
  `tendine-nelle-finestre` e `barra-alto-indietro` sul core non misurano
  niente da (almeno) ieri, e lo DICHIARANO — che è la forma buona.
  ✅ **E IL CANTIERE SUL BANCO È CHIUSO LO STESSO GIORNO, CON UNA CAUSA CHE
  NESSUNA LETTURA AVREBBE TROVATO: IL SERVICE WORKER DEL CORE.** Misurato con
  una sonda datata: il reload di `accediAlCore` finisce in 72-98 ms, ma la
  rotta di Playwright su `index.html` viene colpita **una volta sola** — al
  reload la pagina la serve `sw.js` dalla sua cache (cache-first sull'app
  shell), cioè il core VERO, senza porticina e senza il finto Firestore che
  rifiuta; e sul guscio ogni `fill`/`click` aspettava 30 s → 31 s × 10
  tentativi = un quarto d'ora prima del `TypeError`. Cura: contesto del core
  con `serviceWorkers:'block'` (rotta colpita due volte, dentro in 6,7 s),
  guardia che DICHIARA il guscio invece di morire, timeout di 5 s sui
  tentativi. Dopo: `tendine-nelle-finestre --solo=core` **70 finestre aperte,
  57 voci misurate** (prima: 0), `barra-alto-indietro` 10 barre, 0 da
  guardare; controprova nei due versi (9/9). ⚠️ Vale per Genesi il giorno in
  cui un banco la ricaricherà: registra un SW anche lei.
  I 20 KO del 09/08 non esistono più come lista: le due famiglie (tendine
  tagliate, Sentinella/Campo) sono chiuse o «aspettano il fondatore» qui
  sopra; il runner non prende più `--solo=` per la porta (812c04c2).
  riverifica è cominciata e i primi due fronti hanno risposto in modo opposto,
  che è esattamente perché la sezione 0 esiste:
  ⏱️ **AGGIORNAMENTO DEL GIRO SUCCESSIVO (quello delle 06:56Z, letto alle
  12:0x): 14 KO veri, e sono DUE famiglie sole.** Il giro attesta `494863f` e
  il branch era già avanti di **60 commit, 18 sulle superfici misurate** —
  quindi ogni KO è stato riverificato prima di guardarlo:
  · **7 tendine tagliate** (Scudo 5 + Sentinella 2) → **ancora vere**, ed è la
    famiglia qui sotto: aspetta il fondatore;
  · **3 di Sentinella + 4 di Campo** → **già chiusi nel pomeriggio**, e sono i
    difetti che i cantieri paralleli hanno trovato e io ho corretto: il banco
    li stava misurando su un commit in cui esistevano ancora. Rimisurati sul
    committato con un server mio e il contrassegno riletto: `sentinella-disegni`
    **48/0**, `campo-numeri-tranquilli` **69/0**.
  ⛔ **Cioè zero cantieri nuovi da questo giro**, e non perché non ci fosse
  niente: perché quello che c'era era già stato preso da un'altra strada,
  quattro ore prima che il giro finisse di dirlo.
  · ✅ **Conti, i due KO sul CSV dei costi: GIÀ CHIUSI.** `conti-documenti-che-escono`
    sul commit di adesso dà **81 passati, 0 falliti, 12 punti d'uscita su 12
    aperti**. Erano veri a `7cddb59` e li ha chiusi il lavoro sulle voci senza
    importo. Senza la sottrazione dell'età si sarebbe aperto un cantiere su un
    difetto che non c'è più;
  · ⛔ **Scudo, le tendine tagliate: ANCORA VERE, 5 su 5.** `modali-dentro
    --solo=scudo` le ridà tutte (12 aperture di modale, 324 elementi, 120 voci
    di tendina, 1 superficie su 1). È la famiglia più numerosa del giro e
    nessuna unità del 08-09/08 l'ha toccata.
  ⛔ **La diagnosi, che è la parte che vale**: nella modale «Verifica
  periodica» le voci si compongono come `${d.titolo} · ${d.tipo}`, e i titoli
  della dimostrazione cominciano **tutti** con la stessa frase — «Verbale
  verifica periodica — ». Dentro *quel* menù a tendina quel prefisso porta
  **zero informazione** (il menù elenca solo verbali, e l'etichetta sopra dice
  già «Il verbale»): quello che distingue è la **coda** — «piattaforma
  elevabile», «autogru 30 t» — ed è proprio la coda che viene tagliata. 561 px
  di testo in 284 a 390 px, in 214 a 320.
  ⛔ **E LA STRADA CHE AVEVO SCRITTO QUI È STATA PROVATA E NON FUNZIONA — la
  lascio scritta col perché, perché sembra giusta.** L'idea era «togliere ciò
  che è identico fra tutte le voci», calcolando il prefisso comune. Scritta,
  provata in scratchpad su sei casi (tutti corretti), messa nella pagina… e il
  banco ha ridato **gli stessi 5 KO, identici**. Il motivo sta una riga più su
  nel codice: `docOrd` non sono i **verbali**, è `DOC` — **tutti** i documenti,
  soltanto ordinati coi verbali davanti. Il prefisso comune fra «DVR», «POS» e
  «Verbale verifica periodica — …» è **vuoto**, quindi la funzione faceva
  correttamente niente. Il prefisso lo condividono i due verbali **fra loro**,
  non con la lista. **Ripristinato**: un codice che misurabilmente non fa
  niente, dentro una modale di conformità, è peggio del KO aperto.
  ⛔ **La strada vera, e la ragione per cui è un'altra**: il banco misura la
  voce **selezionata a tendina CHIUSA**, e un `<select>` chiuso non manda a
  capo — con un titolo lungo taglierà **sempre**, qualunque cosa si tolga.
  Quindi non si combatte la piattaforma: la parte che distingue va messa dove
  si può leggere — **un suggerimento sotto il campo che mostra il titolo intero
  del documento scelto**, aggiornato al cambio. Così la tendina resta quello
  che è e l'informazione arriva lo stesso.
  ⚠️ E `#vf-ente` («Soggetto pubblico o privato abilitato», 254 px in 214) è un
  caso diverso e **non si tocca senza il fondatore**: è il termine dell'**art.
  71 c.11**, non una nostra etichetta.
  · ⛔ **Campo, i 3 del foglio di turno: ANCORA VERI, e nella direzione che
    pesa.** La passata normale dà **35 passati, 0 falliti** — è la variante
    `--live` a cadere (32/3), cioè quella che finge i **dati veri**: con i dati
    veri la consegna `.txt` **continua a dichiararsi fatta di dati d'esempio**
    (la riga sta al carattere 33, prima del primo dato). È il danno peggiore
    che questa famiglia di banchi esiste per impedire — l'opposto del caso di
    Scudo, dove il rischio era marchiare il fascicolo di un lavoratore vero.
    ⛔ **E QUESTA RIGA ERA FALSA — LA LASCIO CON LA SMENTITA, PERCHÉ L'ERRORE
    VALE PIÙ DELLA CORREZIONE.** Avevo scritto: *«non è un'iniezione scaduta:
    `iniezioni-fresche` dà 215/215 sul bersaglio, e il banco dichiara 6
    iniezioni come live»*. Erano **esattamente** un'iniezione scaduta.
    · il «215/215» era vero e **non voleva dire niente qui**: quel controllo
      leggeva solo le tabelle chiamate `const DIFETTI = [`, e questa si chiama
      `COME_LIVE` — cioè guardava dappertutto tranne dove stavo cercando;
    · il «6 iniezioni come live» era il numero **giusto per contarne 9**: tre
      voci per tre rotte servite, e una delle tre non agganciava mai. Il numero
      basso era il sintomo, e l'ho letto come una conferma.
    Il banco lo diceva anche in chiaro — «⛔ INIEZIONE MANCATA: 0 soggetti» e in
    fondo «l'iniezione «come live» non ha trovato il suo soggetto: **il giro non
    vale**» — dentro un registro da cinquemila righe, e io ho riverificato **due
    volte** questi tre KO credendoli prodotto.
    ✅ **Chiusi il 09/08 re-ancorando l'iniezione: `--live` dà 35/0, 9 iniezioni.**
    Il prodotto era giusto da sempre: sui dati veri la consegna `.txt` **non**
    si dichiara d'esempio, perché il file si chiama `consegna_turno.txt` senza
    marchio e l'avviso non c'è.
    ⚠️ **Da riverificare col flag giusto**: la prima passata che ho lanciato era
    quella di serie e diceva 0 falliti — la riga del giro si chiama «foglio di
    turno · **coi dati veri tace**», e in `tutti.mjs` è `['--live']`. Riverificare
    un KO con la passata sbagliata è il modo più facile di dichiararlo chiuso.
  ✅ **RIVERIFICA COMPLETA: 20 su 20 guardati sul commit di adesso.**
  All'atto della riverifica: **2 chiusi** (il CSV dei costi di Conti) e **18
  ancora veri**. Poi le unità della giornata, e il bilancio finale è questo:
  ⛔ **13 CHIUSI · 7 APERTI, E TUTTI E SETTE GLI APERTI ASPETTANO IL
  FONDATORE** (le tendine tagliate di Scudo 5 e Sentinella 2).
  ⚠️ **E il numero che cambia il modo di leggere il prossimo giro è un altro:
  SEI DEI VENTI NON ERANO DIFETTI DEL PRODOTTO.** Contati per causa, e i conti
  tornano a venti:
  · **7 difetti veri del prodotto, chiusi**: il CSV dei costi di Conti (2, già
    chiusi da altre unità prima della riverifica), le quattro frasi della
    nuvola di Genesi (raggruppamento perso), la manina di Campo su una testata
    di pannello;
  · **6 attese sbagliate o non arrivate del BANCO**: il plurale chiesto su «1
    rapportino»; la scena della disponibilità che non arrivava; la soglia delle
    fasce vuote invecchiata con la dimostrazione; e i **tre** del foglio di
    turno di Campo, dove un'iniezione scaduta faceva servire la dimostrazione
    alla passata «coi dati veri»;
  · **7 difetti veri ancora aperti**: le tendine, che non si chiudono
    accorciando il testo perché quello che sfora è **dato dell'utente**.
  ⛔ La regola pratica che ne segue, e vale per ogni giro futuro: **un KO non è
  un difetto finché non lo si è riprodotto con la SUA passata e con
  l'INIEZIONE VIVA.** Sono due condizioni diverse, e nessuna delle due si vede
  leggendo il registro.
  ⚠️ **E questo conto è già stato sbagliato una volta oggi**, nei checkpoint
  delle 07:18 e 08:15, che dicevano «11 chiusi · 9 aperti» e «undici su venti
  non erano difetti del prodotto». Contati riga per riga sono **13 e 7**, e i
  non-difetti sono **6**: avevo tenuto un totale a mente invece di rifare la
  somma dalla tabella. È lo stesso difetto che i controlli sui documenti
  esistono per prendere, fatto sul documento che li racconta.
  Il dettaglio dei venti, con lo stato di ciascuno:
  | fronte | quanti | nota |
  |---|---|---|
  | tendine di Scudo (`#vf-verbale`, `#vf-ente`) | 5 | 561 px in 284 · 499 in 284 · 254 in 214 |
  | foglio di turno di Campo (`--live`) | 3 | ✅ **chiusi il 09/08 — erano FANTASMA**: iniezione `COME_LIVE` scaduta, la passata «coi dati veri» serviva la dimostrazione. Il prodotto era giusto. `--live` 35/0 |
  | frasi della nuvola di Genesi | 4 | ritaglio e sottocampionamento |
  | stati «non misurato» di Campo | 2 | ✅ **chiusi tutt'e due, e nessuno dei due era il prodotto**: il primo era il banco che chiedeva il plurale su «1 rapportino»; il secondo era il banco che **non sapeva distinguere una scena non arrivata da un prodotto che mente**. `stati-non-misurati` **83/0** |
  | tendina di Sentinella (`#ppv-scelta`) | 2 | **290 px in 284**: sei px |
  | barre di peso di Conti | 1 | ✅ **chiuso il 09/08 — era il BANCO, invecchiato perché la dimostrazione è migliorata**: pretendeva **due** fasce vuote accanto ai 12 €, e da `069d70e` («assente non è corrotto») la demo ha una fattura **senza scadenza**, quindi di vuote ne resta una. Il prodotto disegnava giusto: 3 px per 12 €, 0 px per uno zero vero. `conti-barre-peso` **15/0** |
  | manina di Campo | 1 | ✅ **chiusa il 09/08**: `.pon-voce` è la testata di un pannello già aperto, non una voce che si apre → `cursor:default`. 519 voci su 14 superfici, da 1 a **0** |
  ⛔ **QUELLO CHE AVEVO SCRITTO QUI ERA FALSO, E LA SMENTITA È LA PARTE UTILE.**
  Avevo dichiarato i 2 stati di Campo «buchi di prodotto, provato col comando»:
  `grep -c "rapportini ancora senza data"` dava **0 e 0**, e ne avevo concluso
  che la frase non fosse mai stata scritta. **Il primo dei due non è un buco:
  la frase c'è, funziona, e il banco la stava chiedendo al PLURALE.**
  Il reso dice «(**1 rapportino** ancora senza data)» — uno solo, quindi
  `conta` scrive giusto al singolare — e la regex del banco pretendeva
  «rapportini». Difetto del **banco**, corretto lì (`/rapportin[io] …/`).
  ⚠️ E l'errore del mio `grep` è quello che vale: nel sorgente quelle parole
  **non sono adiacenti** — in mezzo c'è
  `${conta(sdRap, "rapportino", "rapportini")}` — e lo diventano solo nel
  **reso**. **Un `grep` su un testo interpolato risponde «non c'è» con la
  stessa faccia della verità**, ed è la stessa famiglia del censimento che
  cerca un nome solo. La misura giusta era aprire la pagina e leggere
  `#rap-cop`, che costa un minuto.
  ⚠️ Ed è il filo del singolare che torna dall'altra parte: il prodotto era
  **già** corretto, e a essere scritta al plurale era l'**attesa**.
  Sono due «numeri tranquilli» nel senso del fondatore: la riga della copertura
  dice «rapportini consegnati da 2/3 squadre» mentre uno **senza data** resta
  fuori dal conto **senza dirlo**; e la disponibilità stamperebbe una
  percentuale dove i due numeri **si contraddicono** (fermo oltre la durata
  dichiarata del turno) invece di dire «non calcolabile». Il secondo è l'unico
  caso del banco che **non può stare nella dimostrazione** — è un dato
  *corrotto*, non *assente* — e si raggiunge digitando.
  ⛔ **E ANCHE IL SECONDO NON È UN BUCO DI PRODOTTO — ma qui la correzione
  facile avrebbe prodotto un VERDE FALSO, ed è la ragione per cui non l'ho
  fatta.** Riprodotto il caso del banco passo per passo (apri `#nav-rap`,
  scrivi `0,5` in `#disp-ore`, tocca `#btn-disp`, leggi `#disp-stato`):
  · il prodotto dice **«DISPONIBILITÀ NON CALCOLATA»** e **non stampa nessuna
    percentuale** — cioè fa esattamente quello che il principio del fondatore
    chiede — mentre il banco cerca «non calcolab**ile**». **Una parola di
    scarto fra l'attesa e il prodotto**, come per il rapportino al plurale;
  · ma il motivo che la pagina scrive è **«non è registrata nessuna attività
    per questo turno»**, non la contraddizione fra fermo e durata: nella
    dimostrazione quel turno **non ha attività**, quindi lo scenario **non
    raggiunge il caso** che il banco esiste per provare.
  ⛔ Quindi correggere solo la parola lo farebbe passare **senza aver mai
  provato la contraddizione**: è la prova che non prova niente. Il lavoro vero
  è **lo scenario** — registrare prima un'attività con dei minuti di fermo, poi
  dichiarare un turno più corto — e allora la parola si aggiusta da sé perché
  si vedrà che cosa la pagina scrive **in quel** caso.
  ⚠️ Due KO su due, in questa famiglia, erano **attese del banco** e non
  difetti del prodotto. Vale la pena dirlo: il conto «17 veri» di stanotte è
  una stima **per eccesso**, e ogni riverifica lo sta abbassando.
  ⛔ **MA I 4 DI GENESI SONO PRODOTTO, e si vede solo leggendo il RESO** — la
  stessa lettura che avrebbe risparmiato le due diagnosi sbagliate qui sopra.
  Il banco chiede `41.230`, `88.000 punti caricati`, `120.000 punti caricati`;
  la pagina rende:
  · `41230 punti nel ritaglio · volume ≈ 1.234 m³`
  · `250000 punti disegnati su 3.000.000 caricati`
  · `88000 punti caricati` · `120000 punti caricati`
  Cioè **i numeri non sono formattati all'italiana**: `41230` invece di
  `41.230`. E si vede che la formattazione **c'è altrove nella stessa riga**
  («1.234 m³», «3.000.000 caricati»), quindi non è una scelta: è un punto
  saltato.
  ⚠️ Non è la sottigliezza del raggruppamento a quattro cifre fra Node e
  Chromium (`min2`, `docs/MIGLIAIA_NODE_CONTRO_CHROMIUM.md`): questi sono
  numeri a cinque, sei e sette cifre resi **nel browser** e non raggruppati
  affatto.
  ⛔ **CAUSA TROVATA, ED È LA TRAPPOLA CHE `CLAUDE.md` NOMINA — CON ME DENTRO.**
  Le frasi si compongono in `_puntiNuvola` con `_ricPlur`, che è `conta` di
  `shared/`, e **`conta` scrive `String(n)`: non raggruppa**. Misurato:
  `conta(41230,'punto','punti')` → `"41230 punti"`. Sulla stessa riga `tot`
  passa da `gnum(tot,0)` e infatti esce `3.000.000`: ecco perché uno è
  raggruppato e l'altro no.
  ⚠️ **E NELLA MIA UNITÀ SU GENESI DI STANOTTE HO FATTO LA STESSA
  SOSTITUZIONE**, in nove punti: `gnum(k.nf,0)+' fori'` →
  `_ricPlur(k.nf,'foro','fori')`. Ho corretto il singolare e **tolto il
  raggruppamento** senza accorgermene. È esattamente *«una funzione nuova che
  prende il posto di una vecchia si porta dietro il mestiere, non le difese»*.
  In pratica non si vede — fori di una volata e referti stanno sotto il
  migliaio — ma **il principio è rotto lo stesso**, e va rivisto insieme a
  questo.
  ✅ **CHIUSO IL PEZZO DI GENESI** (`9907c75`): `_puntiNuvola` compone
  `gnum(n,0) + ' ' + plurale(n, sing, plur)` — il conto lo formatta chi sa
  formattarlo, la parola la accorda chi sa accordarla — e `punti-nuvola` passa
  da **4 KO a 7 passate, 0 fallite**. `shared/` **non è stato toccato**.
  ⚠️ Effetto collaterale preso subito dal giro `node`: l'iniezione di
  `genesi-frasi-limite` citava la riga vecchia. Ri-ancorata, 215/215.
  ⛔ **RESTA IL RESTO, E LA SCOPERTA È CHE NON È SOLO MIO — misurato.** La
  griglia del disegno è limitata (`perRow` fra 3 e **30**), quindi i conti
  costruiti *nell'interfaccia* stanno sotto il migliaio e non si vedrebbero
  mai. Ma i conti che arrivano da un **file importato** non hanno tetto:
  · `holes.length` del **piano XML** — «Piano XML importato: 1234 fori»;
  · `r.campo.foriTot` del **consuntivo di Campo**.
  Il primo passava da `gnum` **prima del 06/08** e ha perso il raggruppamento
  quando è stato portato a `_ricPlur` per correggere il singolare: cioè la
  stessa trappola, **fatta da altri prima che da me**, sulla riga che legge un
  file di un cliente.
  ✅ **CHIUSO IL 09/08, E DALLA PARTE GIUSTA: NON I VENTI PUNTI, LA FUNZIONE.**
  Il passo che avevo scritto qui — «i nove punti miei + i due da import, con la
  forma già provata in `_puntiNuvola`» — era **la strada sbagliata**, e a dirlo
  è una regola che sta in `CLAUDE.md` da giorni: *una copia nasce quasi sempre
  da una firma troppo stretta*, e la cura è **aggiungere alla funzione**, non
  ricopiare il corpo. Contando i punti prima di toccarli sono venuti fuori
  **una ventina** di `_ricPlur`, non nove — e ognuno di quei venti sarebbe
  stato un posto da cui la divergenza può ricominciare.
  Il difetto era **uno solo, nella firma**: `conta` accordava la parola e
  scriveva il numero con `String(n)`, cioè faceva **metà** del mestiere. Adesso
  passa da `perLettura` — il formattatore che sta venti righe più in giù nello
  stesso file — e `conta(41230, "punto", "punti")` scrive «41.230 punti».
  ⛔ **Costo misurato, non temuto**: 139 punti di chiamata in sei app e il
  core, 23 riferimenti nelle suite, **giro `node` 34/0 senza toccare nessuna
  prova esistente**. Cioè nessuna prova asseriva un `conta` a quattro cifre —
  il che è anche il motivo per cui il difetto è vissuto tanto: la
  dimostrazione conta cose piccole.
  ⚠️ **`useGrouping` ESPLICITO**, come pretendeva la riga qui sotto: non si
  chiama `toLocaleString` a mano ma `perLettura`, che lo scrive. La prova nuova
  contiene apposta il caso a **quattro cifre** — `conta(6375, …)` → «6.375» —
  che è l'unico in cui Node e Chromium si scostano al valore di default.
  ⚠️ E **due decimali, non zero**: con `0` un `conta(2.5, …)` sarebbe stato
  arrotondato a «3» in silenzio. Con 2 l'intero resta intero e il decimale esce
  all'italiana («2,5», non il «2.5» col punto che scriveva `String`).
  ⛔ **E le due copie scritte ieri sono state TOLTE**, che è la parte che chiude
  davvero il cerchio: `nPunti` in `_puntiNuvola` e il `gnum + plurale` del
  piano XML erano nati perché la funzione condivisa non finiva il lavoro — ora
  che lo finisce, tornano `_ricPlur`. Una copia lasciata «tanto funziona» è la
  divergenza di domani.
  ⚠️ Le due iniezioni di `genesi-frasi-limite` si sono mosse per la **terza**
  volta in due giorni, stavolta all'indietro: ri-ancorate con la ragione,
  **296/296** e il banco 31/0 sano, 11/11 iniezioni, 16 prove cadute.
  ⚠️ E i tre documenti che dichiarano il conto delle prove *(allora tre; dal
  09/08 sono **quattro**, è entrata questa roadmap)* sono stati aggiornati
  **addendi compresi** (1922 → 1923, 2.370 → 2.371): il controllo guarda il
  totale e non la somma scritta accanto, ed è la quarta forma d'invecchiamento.
  ⛔ **APERTO IL PIÙ PICCOLO PER PRIMO — e ha risposto alla domanda di disegno,
  ma non come credevo: QUESTA FAMIGLIA NON SI CHIUDE ACCORCIANDO IL TESTO.**
  La tendina di Sentinella sfora di **6 px** a 390 (290 contro 284) e di 76 a
  320. Aprendo il codice, tre fatti che decidono:
  1. **l'autore lo sapeva già** — il commento sopra dice «etichette corte:
     dentro un `<select>` di una modale da 440 px una riga lunga viene
     tagliata, e un dato tagliato non si legge»: la voce **è già** la versione
     corta, `«5,6 mm/s · <punto>»`;
  2. **quello che sfora è DATO DELL'UTENTE** — il nome del punto di misura
     («Vibrazioni V2 — confine Nord»). Non è nostro e non ha lunghezza massima:
     un cliente col nome più lungo farà cadere il banco comunque;
  3. **il «suggerimento sotto» che avevo ipotizzato come strada giusta per
     Scudo ESISTE GIÀ QUI**: `#ppv-info`, che mostra il dettaglio del punto
     scelto. E il banco cade lo stesso.
  ⛔ Quindi la domanda non è di prodotto ma di **standard del banco**: così
  com'è posta — «la voce scelta si legge tutta a tendina chiusa» — è
  **inevitabilmente fallibile** da un nome abbastanza lungo, su qualunque app.
  Le due uscite oneste sono (a) accettare la voce tagliata **quando il dato
  intero è leggibile lì accanto** (che è il caso di Sentinella, e sarebbe da
  costruire per Scudo), oppure (b) cambiare il campo — non più un `<select>`
  nativo, ma un elenco che va a capo. **La (a) cambia uno standard e la (b) è
  un pezzo di interfaccia nuovo: nessuna delle due la prendo da sola.**
  ⚠️ È la stessa disciplina del `#vf-ente` di Scudo (termine di legge) e della
  scala `--nav-scala`: quando la strada tocca una decisione del fondatore, si
  porta la **misura** e le **due uscite**, non una correzione fatta di slancio.

## Vincoli

- Non pushare mai su `main`: si lavora sul branch di sessione, per `main` si
  passa da Pull Request.
- Nessuna spesa (domini, piani a pagamento) prima della commercializzazione.
- ⛔ I dati di riferimento del fondatore non compaiono **mai** in interfaccia,
  export o documenti.
- ⛔ Soglie di sicurezza (curve USBM/DIN), dati di default sensibili e
  mitigazione password: **non si toccano** senza conferma esplicita in chat.
- Commit piccoli e frequenti; un checkpoint **nuovo** per ogni unità completata,
  mai sovrascritto.

- [x] ✅ **Il rapporto stampato di Campo** (`6048442`): un fermo mai misurato e
  uno da 55 minuti erano **la stessa riga**. Misurato premendo il bottone.
- [x] ✅ **Il delta di Campo riverificato** (`adce399`): «contractor induction»
  da assente confermata a ⏱️ **scaduta in parte** — l'anagrafe appaltatori di
  Scudo era entrata **due ore e mezzo dopo** che la riga la dichiarava assente.
  Arretrato di Campo da 12 commit a **0**.
- [x] ✅ **Sentinella · il report per l'ente** (`1fef8c0`): «Conforme» su un anno
  **misurato per tre mesi**, e nessuna riga del foglio lo diceva.
- [x] ✅ **Flotta · il giro macchina** (`924721d`): il badge usciva verde o rosso
  **a seconda dell'ordine dell'elenco**, e tre centimetri più su la stessa
  schermata diceva già «1 con anomalie».
- [x] ✅ **Conti · i documenti stampati** (`4a389aa`): «**IVA 19%**», un'aliquota
  che in Italia non esiste, ricavata per divisione e finita in tre posti.
- [x] ✅ **Il banco del contrasto accusava quattro colori sani del core**
  (`85ab6cc`), e il checkpoint diceva di **scurire la palette del fondatore**.
  Tre trappole nuove, tutte nel verso che **accusa**.
- [x] ✅ **Conti · la cifra dello stato «grave»** (`3250e33`): 2,17:1, il numero
  meno leggibile della pagina era quello che compare quando c'è un problema.
- [x] ✅ **Terra · il file dei rilievi** (`f274e91`): la **stima** di un rilievo
  mai fatto usciva come volume misurato, e le date senza l'anno.
- [x] ✅ **Regola 24** (`fc10c5b`): un gradiente che dipinge cifre porta il suo
  conto accanto — e sta in una suite `node`, perché **il banco vede solo gli
  stati che la dimostrazione mette in scena**.
- [x] ✅ **Campo · il near-miss dal fronte** + **Scudo · i CSV** (`88bc73f`): la
  mancanza riverificata come la più importante di Campo. Un compositore solo, in
  `shared/`, con la prova d'identità che il record di Scudo non è cambiato.
- [x] ✅ **Conti · il tasso di mora scaduto da 34 giorni** (`898b454`), citato
  come vigente in una lettera che nomina la legge. Tre stati, e `null` non è «sì».
- [x] ✅ **La scheda sulle norme smentita** (`19098db`): tre affermazioni su tre
  false in una sezione sola. La riga DUVRI resta **ferma**, dichiarata.
- [x] ✅ **Cinque funzioni chiamate che non esistevano** (`1cd1c73`, `757f0b9`),
  e **quattro erano messaggi d'errore**: i messaggi che spiegano cosa non va
  lanciavano un ReferenceError invece di comparire. Da lì `nomi-liberi.mjs`.
- [x] ✅ **Il core** (`b35f647`): una striscia invisibile — il toast con
  `pointer-events:auto` — copriva **6 comandi su 137**, due dei quali di
  esportazione. E la versione giusta era già in `shared/`: qui **la copia era
  migliore dell'originale**.
- [x] ✅ **Regola 25** (`aae9fb9`): un elemento fisso e invisibile non deve
  mangiare i tocchi, verificato su 14 superfici.
- [x] ✅ **Flotta · i fogli stampati** (`998a60e`): «€ 12.750,00» chiede 169 px
  in 138 **solo sulla carta**, sul foglio che si dà a chi compra la macchina.
- [x] ✅ **Sentinella · i fogli stampati** (`b03e2df`): una lettura datata **30
  febbraio** contata solo dal documento per l'ente, che diceva «Non conforme»
  mentre lo schermo diceva zero superamenti.
- [x] ✅ **Genesi · il foglio che si porta in cava** (`56747db`): non diceva
  **SUPERA** dove lo schermo lo dice, non aveva l'airblast, e il confronto A/B
  regalava cinque celle verdi a una **calibrazione**.
- [x] ✅ **Il ponte Genesi → Sentinella** (`f9e71de`): una legge tarata su **tre
  referti** arrivava «calibrata». Nessuna delle due app sbagliava da sola: il
  fatto si perdeva **nel passaggio**.
- [x] ✅ **Scudo · i documenti che escono** (`1857d83`): **cinque cartelle su
  sette** uscivano dalla stampante dichiarandosi «complete», in grigio, con
  dentro una visita medica **scaduta** e un DPI da sostituire. `completa`
  risponde a «ci sono sezioni senza righe?» — è una domanda sola, e finché era
  l'unica una cartella piena di roba scaduta si dichiarava tranquilla. Più: lo
  **stato del documento** che sul fascicolo usciva come una cella bianca, il
  riepilogo per persona scritto a mano con **tre risposte su quattro** (sale in
  `shared/`, `statoPeggioreScadenze`), e il promemoria che su una riga «senza
  data» rispondeva con un motivo **falso**.
- [x] ✅ **La dimostrazione dichiarata sui fogli stampati** (`3be554d`), Conti e
  Terra: in modalità tour lo schermo lo dice **due volte** e la stampa nasconde
  tutt'e due. Un foglio di dimostrazione — il DDT che viaggia sul camion, il
  prospetto che si allega alla comunicazione annuale — si portava a un
  controllo senza niente che lo distinguesse da uno vero. In Terra la stampa lo
  nascondeva ancora meglio: i due fogli vivono in una **finestra nuova**, dove
  il `@media print` della pagina non arriva mai.
  ⚠️ Restano **Scudo e Campo** (cantieri aperti) e **i CSV di tutte e sei**.
- [x] ✅ **Terra riverificata** (`3e92bf2`): le quattro assenze reggono dopo
  sedici commit, e **l'arretrato dei documenti scende da 57 a 41**. ⚠️ Ma la
  riverifica stava per dire il contrario: il primo `grep` rispondeva 21/33/5
  occorrenze, e guardando **che cosa** aveva trovato erano «taglio» dentro
  *detta·glio·* e «floating» in un commento. **Un conto senza il suo campione
  non è una misura.**
- [x] ✅ **Genesi esce dalla pagina** (`6c8e902`): **171 → 166** funzioni fuori
  dalla portata delle prove. Il gruppo scelto è **il caso che resta lo stesso**
  — il posto dove un difetto non si vede, perché un generatore rotto
  restituisce comunque numeri fra 0 e 1. Spostate identiche carattere per
  carattere; scena 3D prima/dopo: **0 pixel diversi su 408.500**.
- [x] ✅ **Scudo · la gravità potenziale** (`50dfe1b`): «e se fosse andata
  male?», con **«non lo so» come pulsante** e non come cella vuota. Con 4
  valutazioni su 5 l'app **si rifiuta di fare la classifica** e lo dice.
  Copertura **656/656**. Tre difetti presi da tre controlli diversi, fra cui
  `badge info` che è una **collisione di nomi** nel CSS condiviso: la pastiglia
  ereditava `flex:1 1 120px` e prendeva 460 px.

- [x] ✅ **Il banco delle unità era cieco sulla tonnellata** (`65df01b`):
  `unita-maiuscole.mjs` diceva «nessuna unità in maiuscolo» mentre «LORDO (T)»
  era a schermo e **sul DDT stampato**. La `t` **nuda** non era in elenco (c'erano
  `t/m³` e `€/t`: è quella somiglianza che rende il buco invisibile). Le due
  misure fatte **prima** di cambiare, su una copia di `HEAD`: col difetto vero
  rimesso, elenco vecchio **0** violazioni e nuovo **2**; su 14 superfici sane
  **0** falsi allarmi. ⛔ E la sua controprova provava **una unità su 33**:
  adesso ne inietta una per ognuna e stampa **35/35**.
- [x] ✅ **Scudo · il testo che mente** (`4c323eb`): «1 segnalazione **SONO**
  meno di 5» anche nel CSV che esce dall'azienda — il sostantivo il singolare
  ce l'aveva, a mancarlo era il **verbo**. E dentro `cartellaLavoratore` una
  copia debole di `conta` che su `null` scriveva «**null** scadenze» sul
  fascicolo che si mostra a un ispettore: **quarta app in un giorno** a
  riscriversela in casa. ⚠️ Tre `const conta` locali **ombreggiavano** il nome
  importato: rinominate.
- [x] ✅ **Flotta, Campo e Sentinella con UN dato solo** (`912a8b3`): **24**
  frasi in Flotta, a partire dalla **prima che si legge aprendo l'app** («1
  mezzi operativi su 1»); in Sentinella «misure registrate in **1 giorno
  diversi**» sul foglio per l'**ARPA**; in Campo il verbo, perché «attività» è
  invariabile. I casi si costruiscono nei **dati serviti** (`rotte` in
  `apriSuperficie`), mai sul file. Banchi **112 → 116**. ⚠️ I due KO del banco
  di Flotta erano **due id inventati dal banco**, non pezzi mancanti di
  prodotto: sesta volta in un giorno che sbaglia il controllo.

- [x] ✅ **In Flotta «è ripartito» non faceva NIENTE da una settimana**
  (`942db1e`): `chiediDati()` chiamata **sei volte** e mai definita — il commit
  `486011d` del 31/07 aveva portato in `shared/dw-app-ui.js` **sette** delle
  otto funzioni della struttura del core, e la ottava la usava una app sola.
  Provato **premendo il bottone**: `chiediDati is not defined`, 0 modali. Dopo:
  1 modale, 0 errori.
  ⛔ La parte che vale più della correzione: `nomi-liberi.mjs` esiste apposta
  per questa famiglia e diceva verde. Il riconoscitore dei dichiarati prendeva
  **tutta la riga**, quindi legava ogni parola sulla stessa riga di un `const`
  — cieco sulla forma più frequente che il codice abbia. Stretto: **2** falsi
  allarmi nuovi in tutto, dichiarabili per nome, e **1 difetto vero**.
  ⚠️ E `UI_CONDIVISA` di `run-stile` aveva **6** nomi a mano contro i **10**
  che la struttura espone: adesso è derivato.
- [x] ✅ **La ricerca sul DDT verificata prima di entrare in roadmap**
  (`78fd448`): i due «non c'è» (*porto*, *aspetto esteriore*) sono **veri**, ma
  la giustificazione era inventata — «DPR 472/1996 art. 7 e 8» non esistono (è
  un **articolo unico**), e quei due elementi erano requisiti della **bolla di
  accompagnamento** che proprio quel decreto ha **abolito**. Le nostre quattro
  citazioni della norma in Conti sono invece **corrette**. Le due proposte
  restano buone come **prassi commerciale**, mai come obbligo di legge.

- [x] ✅ **Venti classi che nessun foglio definiva** (`eb05653`): censite le
  classi usate in un `class="…"` letterale su 12 pagine contro quelle davvero
  definite — **20 orfane su 1158**. In **Flotta** due difetti veri: quattro
  bottoni `mini` a **grandezza piena** (la riga era scritta identica in
  **cinque** app e mancava alla sesta) e due avvisi che **non erano rossi**
  (misurato: `rgb(242,228,237)`, cioè il colore del testo normale → dopo
  `rgb(240,94,92)`). In **Scudo** altre due, passate al cantiere che ha il file.
  ⛔ E la prima correzione **non mordeva**: messa nel foglio sbagliato, il
  browser rispondeva ancora 13px — non la specificità, l'**ordine di
  caricamento**. `getComputedStyle` l'ha detto in tre secondi.
- [x] ✅ **L'etichetta che dichiarava più copertura di quella che aveva**
  (`dc858f6`): «25 export, 4 app» quando ne preme **32** su **cinque**. Il conto
  è stato **tolto**, non aggiornato — un numero a mano dentro un controllo
  invecchia da solo. E l'elenco derivato della struttura condivisa adesso ha la
  prova che non può riaccorciarsi: con quello a mano restavano fuori `avvisa`
  (5 usi), `mostraTesto` (1) e `chiediDati` (6).

- [x] ✅ **Genesi · i file che escono** (`d07ca2f`): i nove bottoni che salvano
  un FILE non li aveva mai aperti nessuno. Aperti, **32 numeri** confrontati col
  loro valore a schermo: il file di scambio scriveva lo **scatter d'innesco**
  invece del ritardo (`42` → `42,332516881726825`) e il giro di andata e ritorno
  riportava una volata da **42 ms a 25**; la scheda archiviata col rapportino
  non diceva da dove viene la PPV (due file identici tranne una riga, 1,9 contro
  4,1, con la legge dichiarata **provvisoria** dallo schermo); l'airblast non
  c'era; e la riconciliazione, coi valori scritti **con la virgola** come si
  scrive in cava, faceva **sparire** tre misure dallo storico.
- [x] ✅ **Campo · i file che escono** (`3e03c7c`): 22 documenti aperti premendo
  il bottone, **347 celle** confrontate. Il grave: un rapporto **datato 07/08**
  con `2.510 t`, di cui **2.300 t** da un rapportino **senza data**, e zero
  dichiarazioni — mentre lo schermo lo dice **due volte**. ⚠️ Il numero non era
  sbagliato: mancava la dichiarazione, e la regola giusta era già nel modulo,
  usata dallo storico e non dai documenti. Più cinque frasi col numero 1.
  ✅ E dove Campo era già a posto, col conto accanto: `ore_lavorate` resta
  **vuota** (non `0`) quando manca un orario, provato su 5 persone in 5 stati.

- [x] ✅ **Il rosso che ho corretto non si vede nella dimostrazione**
  (`4e13874`): avevo misurato `b.bad` su un elemento **iniettato**. Cercandolo
  **vero** su tutte le sezioni di Flotta: **zero** `<b class="bad">` visibili —
  i due casi che li producono nei dati d'esempio non capitano mai. La regola è
  giusta, ma **nessun banco può vederla oggi**, e dirlo cambia quanto vale quel
  verde. ⚠️ Un pieno senza spesa fra i dati d'esempio renderebbe **visibile la
  funzione** e **misurabile la regola**: unità a sé, da fare ad albero fermo.
- [x] ✅ **CLAUDE.md · un file di scambio porta il nominale, non il campione**
  (`9bc3e66`): famiglia nuova, dal difetto di Genesi. Il segno da riconoscere è
  **un numero con quindici decimali dove lo schermo ne mostra zero**, e il modo
  di prenderlo è **rifare il giro** — il file da solo è coerente con sé stesso.
- [x] ✅ **I riferimenti della roadmap erano fermi al 03/08** (`6d6727e`):
  dicevano 2.092 prove e 84 banchi, sono **2.193** e **120**. Con lo storico
  conservato e la nota che quei tre numeri non si scrivono a mente.

- [x] ✅ **Scudo e Conti con un dato solo** (`4ecf023`): **30 frasi**, e in
  tutt'e trenta **il sostantivo era già giusto** — a mancarlo erano il verbo, il
  participio, l'aggettivo. Le due che escono: nel CSV L. 198/2025 «l'unico
  near-miss … **Sono** meno di 5», e nel promemoria mandato al lavoratore
  «SCADUTA dal 06/08 (**1 giorni fa**)». In Conti otto messaggi di export
  («**Esportate** 1 fattura») e `margineMese` che scriveva «mancano **i costi
  di** personale» con una voce sola.
  ⛔ E il setaccio classico «1 <plurale>» è **cieco** su questa famiglia,
  misurato: resta verde mentre 13 asserzioni cadono. Da lì un secondo setaccio
  che guarda la parola **prima** del numero.
  ⛔ E la mia proposta su `.acc` era **sbagliata**: il cantiere l'ha misurata —
  `.dw-accent` è battuta da `.note b:not(.badge)`, non cambiava un pixel, e su
  `--card2` fa 4,30:1, **sotto AA**. Tolta invece che sostituita.
- [x] ✅ **Sei bottoni di Genesi erano bottoni di sistema** (`6781700`): grigio
  `rgb(239,239,239)`, testo nero, raggio **0**, **Arial** — dentro un'app con la
  sua palette, e sono proprio **quelli che producono i documenti**. `btn-sec` non
  è mai esistita; la classe vera è `btn`, che usano già 35 bottoni suoi.

- [x] ✅ **Il banco delle modali guardava 11 finestre su 68 del core**
  (`e5b1405`): adesso ne apre **38**, con **176 aperture vere** (le 436 di prima
  erano gonfie). Tre cause misurate, e la prima vale per chiunque scriva un
  banco: il controllo «sono rimasto dove ero?» era `p.url()`, e in una app a
  **schermata sola** l'indirizzo non cambia mai — rispondeva sempre di sì.
  `SEZIONI_CORE` conteneva **17 schermate su 33**: ogni banco del browser
  guardava metà core. Dentro le finestre nuove: **cinque `<a>` alti 15 px** (fra
  cui numeri di telefono), la **data tagliata** dove distingue cinque rapportini,
  e la Dashboard che rendeva il documento largo **678 px su uno schermo da 390**.
- [x] ✅ **Terra e Sentinella con un dato solo** (`5b4c82e`): **9 frasi**, e una
  finisce nella «**Riferibilità delle misure**» del report per l'ARPA. ✅ Il
  report ARPA però è **pulito** (4.626 caratteri, 0 frasi) e con un punto senza
  soglia dice «Senza soglia», non «Conforme».
- [x] ✅ **Il registro infortuni usciva senza dirsi dimostrazione** (`38fdb23`):
  Scudo lo dichiarava sui fogli **stampati** e non sui **CSV**. E la controprova
  ha detto di essere **mezza cieca** invece di tacere.
- [x] ✅ **La mora si calcolava sullo stornato** (`c59eb83`): `apertoDi` passava
  le note di credito in **12 chiamate su 15**; le tre rimaste erano nella pagina,
  e una chiedeva interessi ex D.Lgs 231/2002 su un importo **già stornato**.
- [x] ✅ **Due elenchi di rilevatori invece di uno** (`38a03da`): «nessuna frase
  al plurale» voleva dire due cose diverse a seconda del banco — ed erano
  **tutt'e due verdi**.

- [x] ✅ **Un rosso che voleva dire verde** (`ba8ede8`): la controprova di
  `ripiego-messaggio` stampava **la stessa identica frase** della passata sana, e
  nel registro del giro completo le due righe stanno a centosessanta di distanza.
  Ci sono cascato: ho aperto un cantiere su **dieci difetti che non esistevano**.
  ⛔ Ma sotto ce n'era uno vero e più grave: la controprova si accontentava di
  `falliti > 0`, quindi avrebbe detto «SA fallire» anche col **banco rotto** e il
  rilevatore mai messo alla prova. Adesso guarda **quali** asserzioni cadono —
  zero sulla struttura, ogni caso morso — e su tre difetti rimessi dà tre
  diagnosi giuste. Stessa trappola cercata negli altri quattro banchi: uno solo
  ce l'aveva.
- [x] ✅ **`ords` con la esse non esiste** (`9c5e3c1`): tre filtri di Scudo con
  `display:block` e `gap: normal` invece di `flex` e `gap:8px`. Il refuso di una
  classe **non fa rumore** — nessun errore, nessuna prova rossa, niente da
  leggere. Trovato dal censimento delle classi orfane, misurato col browser.
- [x] ✅ **Il traboccamento all'indietro non era di un elemento: era di una
  parola** (`6a975bf`): l'unico KO del giro. A 320 px il corpo del core andava a
  **333 px** e nessun elemento sporgeva a destra, perché il colpevole **non è un
  elemento**: è il messaggio che `build3D` scrive senza rete, con dentro
  l'indirizzo intero del CDN — una parola sola di 60 caratteri, **345,6 px in
  uno spazio di 320**, che dentro un flex centrato esce **12,8 px per parte**.
  Il testo nudo dentro un flex è una **scatola anonima**: `querySelectorAll('*')`
  non la vede (173 nodi guardati, 0 sporgenti; col `TreeWalker` sui nodi di
  testo, 1 colpevole al primo colpo). ⚠️ E la scelta ovvia era sbagliata,
  provata prima di scriverla: `overflow-wrap:break-word` — la forma che il core
  usa già in `.toast` — lascia il corpo a 333/320, perché non riduce la
  larghezza **minima** e un elemento di flex ha `min-width:auto`.
- [x] ✅ **La prima domanda dava 14 orfane e sette erano ganci di JavaScript**
  (`ed8ec85`): il censimento buttato giù a mano per trovare `ords` è entrato
  nelle prove, ma **non com'era**. «Quale foglio la definisce?» segnalava
  `chk-item`, `uf-cava`, `cv-dest` — classi vivissime, cercate con
  `querySelectorAll`. La **seconda domanda** («ogni occorrenza sta dentro un
  `class="…"`?») porta 14 → **4**, tutte vere. ⚠️ E due dei falsi allarmi
  venivano dai **commenti**, per la terza volta in un giorno.
  Controprova su due versi: 12 refusi iniettati in memoria su 12 pagine, 12
  visti; e un gancio di JavaScript **non** segnalato.
- [x] ✅ **Il registro del giro dice quali passate sono controprove** (`5d298c1`):
  un rosso voluto letto come un guasto **due volte in due ore**, la seconda da chi
  aveva appena scritto la difesa per la prima. La cura non è un setaccio più
  furbo: `tutti.mjs` quel dato ce l'ha in mano (`eControprova`) e finiva solo nel
  riepilogo. **Un dato che il programma ha in mano non si indovina dal testo.**
- [x] ✅ **Non erano due difetti: era l'unico gradiente del core senza un
  inchiostro** (`73f9380`). Le uniche 2 violazioni AA su 4.568 testi e 14
  superfici, tutt'e due nel core: `--grad3` fallisce **alle estremità opposte con
  inchiostri opposti**, quindi ogni superficie dipinta con quel gradiente nasceva
  bocciata. Derivato da `--g-blast`, 452 testi / **0 sotto soglia**, e cinque
  bottoni che scrivevano il rosso a mano diventati **una classe**.
- [x] ✅ **Flotta: un pieno senza spesa metteva una macchina PRIMA in classifica
  a zero euro l'ora** (`4938125`). `spesaInFinestra = 0` → `€ 0,00/h` → prima in
  `pagellaMezzi`: il principio del fondatore nella sua forma più pura.
- [x] ✅ **Le 57 classi che il banco elencava e non giudicava** (`5d57cbc`).
  Composte sulle superfici che l'app **dichiara** (`--bg`, `--card`, `--card2`),
  caso peggiore + forbice: **57 su 57 giudicate, cinque difetti veri** —
  `var(--danger)` usato come **inchiostro** su una velatura rossa, che va
  benissimo da pieno ed è troppo scuro da inchiostro. Il core guadagna
  `--ink-dg`, gemello chiaro di `--ink-su-pieno`. ⚠️ E **quattro KO respinti**
  dopo verifica: sono contenitori d'icona (`<svg>` con `aria-hidden`), per cui
  la soglia è 3 e non 4,5 — dichiarati con la prova invece di spostare quattro
  colori sani. La resa l'avevo stimata in **1** difetto: erano cinque, perché il
  prototipo guardava solo le sei app e non il core.
- [x] ✅ **`vaiA` spendeva 17 secondi per sezione cliccando l'incliccabile**
  (`33b5251`). Apriva **ogni** accordion chiuso della pagina — sette su Flotta e
  Scudo, **tutti invisibili** — e Playwright bruciava 2,5 s per ognuno prima che
  un `.catch(() => {})` se li mangiasse. Scudo da **oltre 15 s a 0,59**, Flotta
  da 9–15 a 0,57, **senza perdere copertura** (614 testi identici, in 22 secondi
  invece di minuti). Non l'avevo causata io: sul commit di ieri gli stessi
  numeri alla decina di millisecondi.
- [x] ✅ **Un banco che si pianta fermava il giro in silenzio, per sempre**
  (`744af32`). Sette ore e trentasette di giro, quattro e trentotto delle quali
  su un banco appeso, aspettato da un `p.on('close')` senza limite. Il danno non
  è il tempo: **il registro si tronca a metà e sembra completo** — l'avevo letto
  tre volte senza vedere che era fermo. Ora un limite per passata uccide
  l'albero, **dichiara** che quella passata non è stata misurata e tira avanti,
  e il giro non può dirsi verde. Controprova nei due versi, 9 prove.
- [x] ✅ **Trentadue frasi che con «1» dicevano «1 righe»** (`a3086fa`,
  `7517c07`). I banchi del singolare guardano quello che la **dimostrazione**
  rende con n=1; il sorgente le ha tutte: «Letto: 1 righe» sull'import di un
  CSV, «negli ultimi 1 giorni» in nove punti di Flotta (`finestra =
  Math.max(1, …)`), «ogni 1 mesi» su un campo libero, «1 letture», «1 fori».
  E la sostituzione **non è meccanica**: con «1» cambiano articolo,
  preposizione e verbo. La regola automatica è stata **provata e scartata coi
  numeri** — 22 falsi su 38 con la finestra di caratteri, **5 su 28** con la
  guardia cercata sulla variabile giusta — e i cinque residui hanno un nome
  (una lista letterale, due termini di legge, «foto» che è invariabile).
- [x] ✅ **La guardia che vede una funzione provata e mai usata** (`1290225`,
  `60d55ce`). `copertura-funzioni` dice «703 su 703» ed è vero: a chiamarle
  sono le **prove**. Su 645 funzioni esportate, **sei** non le chiama il
  prodotto. Il righello ha sbagliato **quattro** volte prima di reggere (i
  commenti spogliati a mano, l'elenco delle pagine a mano, un'iniezione che
  non iniettava, il riepilogo non in fondo). ⚠️ E due delle sei le avevo
  etichettate «da collegare» **giudicando dal nome**: aprendo le pagine erano
  **superate** da forme migliori. «Mai chiamata» non vuol dire «manca».
- [x] ✅ **Il censimento del contrasto guardava una classe su sei** (`bdb7e05`).
  La riga più grossa del giro diceva «234 classi con un fondo proprio non sono
  mai comparse: **41** fatte comparire e misurate», e il banco intanto stampava
  «4700 testi, 0 sotto soglia». Tre difetti del righello, indipendenti:
  «copre?» deciso dal **testo** della dichiarazione invece che dal browser
  (`var(--card)` non lo soddisfaceva: 68 opache su 122 marcate «non
  coprente»); una **combinazione** di classi data per vista perché lo erano le
  sue parti; un campione che **nasce nascosto** e veniva contato fra i
  misurati. **41 → 182 su 239**, e sei difetti veri nel core — fra cui il toast
  d'errore e il badge «scaduta» a corpo 9 — più le **tre pastiglie d'esito** di
  Scudo che in luce diventavano dello stesso viola, perché una regola di
  `shared/` vince per specificità su quella dell'app.
- [x] ✅ **Il sollecito di pagamento di Conti usciva nudo negli appunti**
  (`3177317`). Trovato leggendo la riga «NON MISURATE: conti — copiano negli
  appunti ma non hanno una riga in COME», che il banco dichiarava da giorni in
  fondo a un riepilogo verde. I due testi che una persona incolla in un'email
  per chiedere soldi a un cliente non dichiaravano di essere una dimostrazione.
  La regola sale in `shared/` (era scritta **due volte con due comportamenti
  diversi** e a Conti mancava del tutto); il banco passa da un bottone per app
  a una **lista**: 7 → 19 prove, 1 → 3 uscite raggiunte.
- [x] ✅ **Le unità nude che il banco NON POTEVA vedere** (`d5692f6`). Il banco
  scarta gli elementi senza area — filtro **giusto**, e proprio per questo non si
  aggiusta: lo rende cieco su tutto ciò che compare **dopo**. Il riquadro
  Kuz-Ram del core è `display:none` finché non si calcola, e dentro c'era
  «X50 (cm)» → «X50 (CM)». Rifatta la stessa domanda **staticamente** sul
  sorgente: **7 difetti veri** su 925 elementi, sei nel core, e **uno solo** era
  quello che il banco vedeva. Regola 2 estesa alle pagine (310 → **314**), con
  denominatore (986 elementi, 102 classi, 15 superfici), tre eccezioni per nome
  e la controprova. Il righello ha sbagliato **tre volte** prima di reggere, e
  la terza — il commento CSS che entra nel selettore che lo segue — lo rendeva
  cieco proprio sull'unico caso già noto.
- [x] ✅ **Le unità in maiuscolo: il banco non guardava le maiuscole**
  (`c753ccc`). «Mc totali» renderizzato «MC TOTALI» e il banco diceva pulito. 15
  casi in più, **11 veri** (17 etichette del core, unità in coda fra parentesi
  come negli altri 44 punti) e **4 dichiarati** con la ragione.
- [x] ✅ **Quattro cantieri insieme** (`e34aff3`): **24 grafici su 38 fuori
  scala** in cinque app su sei (il documento diceva «uno su tre», misurato sulle
  sole schermate d'apertura); e in Scudo, Conti e Sentinella la domanda «chi
  decide i numeri di ciò che esce» ha risposto in **quattro versi** — il file più
  povero, **lo schermo più povero**, tutt'e due che tacciono, e **un'uscita che
  nessun banco guardava** (gli appunti, che vanno a una persona). Il difetto che
  pesa: nel sollecito una **nota di credito** usciva come acconto del cliente.
- [x] ✅ **Il banco del contrasto guardava un tema su tre** (`aca474d`). Le app ne
  hanno **tre** e il non misurato che pesa è `sole`, quello per chi legge il
  telefono **in cava, sotto il sole**. ⛔ E aperto quel tema il **righello** era
  rotto: `color-mix()` Chromium lo risolve in `color(srgb 0.16 …)` coi canali da
  **0 a 1**, e il banco li leggeva come 0-255 → **1,01:1** su testo nerissimo su
  bianco. **560 bocciature → 29**, e le 29 sono ancora da guardare. Sul tema
  scuro: 4.638 testi, **0 sotto soglia**.
- [x] ✅ **Tre cantieri interrotti a metà da un limite, portati a termine**
  (`a1bfee4`). `run-kpi` girava già 1841/1841: mancavano una funzione senza prova
  (`terra.numeroRegistrato`), un banco **non registrato né tracciato**
  (`genesi-piano-innesco.mjs`) e i conti dei documenti. Lanciando il banco è
  saltato fuori il suo ultimo KO, vero: il messaggio di conferma non nominava
  l'**innesco**, che è il campo che riaperto sbagliato porta lo scatter da 0,1 a
  8,0 ms in silenzio.
- [x] ✅ **Il righello dei colori adesso lo chiede al browser** (`6043235`). La
  prima correzione era una toppa: `oklab(…)` lo produce il **browser**
  interpolando, e nessun foglio lo scrive. Si dipinge un pixel su una tela e lo
  si rilegge — vale per ogni notazione, oggi e domani; e quando il colore non lo
  capisce nemmeno il browser, la risposta è `null`: **non misurabile non è
  bocciato e non è promosso**. Esito onesto: **54 vere su 3.694** nel tema
  `sole`, due verificate a mano alla cifra.
- [x] ✅ **Il runner del giro riusava il server di un altro giro** (`4643be7`).
  Costato un giro intero e **ventidue KO** che accusavano Scudo di non esistere.
  La regola del contrassegno col pid era scritta in CLAUDE.md dal 01/08 e la
  rispettavano i singoli banchi: **non la rispettava il file da cui dipendono
  tutti**. Controprova nei due versi, `impronta-giro` 10 → **15** prove.
- [x] ✅ **Sentinella nei temi chiari** (`24c4d89`): chiaro **10 → 0**, sole
  **10 → 0**, scuro 0 → 0, testi misurati identici. ⛔ E la scoperta che allarga
  tutto: **non è un difetto del sole, è un difetto di tutto ciò che non è buio**
  — rimisurato da me su tutte e sei le app, `--tema=chiaro` dà **54 sotto
  soglia**, lo stesso numero del sole. Causa unica: `--success/--warn/--danger`
  dichiarati **una volta sola, per il buio**. E servono **due livelli**, non uno,
  se no il numerone d'ambra diventa marrone: si vede solo affiancando gli scatti.
- [x] ✅ **`PALETTE_APP` Parte 6** (`26c0a7a`): le sei palette erano verificate a
  contrasto in **un tema su tre**. La regola che si aggiunge alle otto: *una
  palette non è finita finché non è verificata nei tre temi*.
- [x] ✅ **La forbice del righello** (`c9b0163` + `a3d71cc`): sopra un fondo a
  gradiente il banco accoppiava il pixel d'inchiostro più chiaro col pixel di
  fondo più scuro **anche agli angoli opposti** — 2,92 dichiarato contro **4,71**
  renderizzato — e lo faceva mentre **cinque cantieri sceglievano colori
  guardando quei numeri**. La geometria vera è un cantiere a sé; farla a metà
  sarebbe peggio. Adesso tiene il caso peggiore e **dichiara la forbice**: 4,05
  sui numeroni dentro un gradiente (dove il conto a mano lo smentiva), **zero**
  sui testi su fondo pieno (dove aveva ragione alla cifra).
- [x] ✅ **I due soli KO del giro pulito erano del banco, non del prodotto**
  (`96d96f2`). Schermo e PDF, stesso istante, stesso stato: `46 · 419 · 3466`,
  **coincidono**. Il banco pretendeva numeri esatti fino al 06/08, quando la
  dimostrazione ha guadagnato un quinto rapportino. E crollando ne nascondeva
  **altre undici** (19 prove invece di 30). Adesso i totali sono **derivati** e
  il banco dichiara invece di morire: 19 → **34** prove.
- [x] ✅ **Regola 27** (`1476d45`): **Genesi non ha la modalità sole** e nessuno
  lo diceva — l'ha detto un banco elencando quello che non poteva misurare. Le
  otto superfici senza i tre temi sono dichiarate con la ragione.
- [x] ✅ **Flotta nei temi chiari** (`b50c8b4`): chiaro **13 → 0**, sole **13 →
  0**, testi identici. ⛔ E su **una delle tredici il banco aveva torto** (il
  `.n` verde vale 3,01, non 2,93): l'ha smentito un righello che valuta i due
  gradienti **nello stesso punto fisico**, ed è la settima trappola che la
  forbice segnalava. ⚠️ Conferma indipendente: le tinte scelte sono a **ΔE 8,8 /
  3,2 / 4,6** da quelle che Sentinella aveva già scelto per la **carta**.
- [x] ✅ **Il report del core a periodo aperto si sovrascriveva da solo**: usciva
  `Report_tecnico__.pdf`. ⚠️ E scrivendo la correzione avevo chiamato un
  `oggiLocale()` che **non esiste** — la famiglia di `chiediDati`. Preso
  cercando in casa; verificato che `nomi-liberi` l'avrebbe preso (7/0 → 6/1).
- [x] ✅ **Conti nei temi chiari** (`099f375`): chiaro **10 → 0**, sole **10 →
  0**, buio invariato **ai pixel** (il fondo di rumore degli scatti è identico
  alla differenza prima/dopo). ⛔ E la **regola 24** di `run-stile` accusava
  Conti di **tre cose false**: teneva una mappa sola e un fondo solo, quindi
  misurava la palette di giorno contro la scheda del buio. La faccia che
  *assolve* era peggiore — bastava scrivere una fermata con `color-mix()` o
  dietro un `var()` perché quel gradiente sparisse dai giudicati **in silenzio**.
  Soggetti 17 → **20**, con la controprova di giorno. ⚠️ E `.meta.pesa` era
  tagliata **in verticale**, non in larghezza: il `display:-webkit-box` sta in
  `shared/`, e Chromium lo riporta `flow-root` col clamp ancora vivo.
- [x] ✅ **Terra nei temi chiari** (`f73efba`): chiaro **2 → 0**, sole **2 → 0**,
  testi identici, buio identico **al md5** degli scatti. ⛔ Ma il «2» non era un
  merito: dei **18** `color:var(--stato)` di Terra — il massimo delle sei app —
  il banco ne poteva vedere **uno**. Forzando gli stati mai mostrati dalla
  dimostrazione: **8 misure, 8 sotto soglia**, fino a **1,77:1**. ⚠️ E la
  forbice, letta sul «759k», **non ribalta** il verdetto: 0,08 di scarto, non
  1,8 — dipende da dove stanno le due fermate, e lo dice solo la geometria.
- [x] ✅ **La copertura di Terra, non la sua palette** (`4d611be`): quei cinque
  stati erano a **zero in tutto il documento**. Cambiato il **dato** e non la
  classe (`estrattoPregressoM3` 340.000 → 880.000, cumulato all'**81,8%**):
  `.vita.warn` 0 → 2, `.kpi.warn` 0 → 1, `.riga.att` 0 → 2, e i colori messi
  stamattina **alla cieca** sono adesso verificati sul vero (572 testi, 0 sotto
  soglia nei tre temi). ⛔ E il cantiere ha **smentito il mandato con la
  misura**: `.vita.danger` e `.riga.dng` non sono raggiungibili insieme a
  `warn`, una dimostrazione mostra l'uno o l'altro. Resta aperto: quei due, e i
  sei produttori di `.riga.att` fuori dalla scheda vita cava.
- [x] ✅ **Il prospetto annuale di Terra usciva dal foglio** (`4d611be`), ultimo
  KO aperto del giro: **435 px di documento in 390**, e non era un nodo di testo
  (129 camminati col `TreeWalker`, zero parole inspezzabili) — erano **tre
  tabelle**, perché `nowrap` su `.n` colpiva anche le **intestazioni**. Provate
  e scartate col numero: `anywhere` da solo (402), il margine più stretto (412).
- [x] ✅ **Campo nei temi chiari** (`98fe776`): chiaro **10 → 0**, sole 10 → 0.
  Uno dei dieci era un'accusa falsa (3,15 ai pixel contro 2,86 del banco), e
  cade **fra i quattro con la forbice**. ⚠️ Il giallo a quella chiarezza non
  può restare giallo: il gamut sRGB non ci arriva, ed è dichiarato. E i due
  bottoni gemelli non erano gemelli — «assente» **gridava più di** «presente»
  (4,66 contro 3,13), che è un difetto di significato.
- [x] ✅ **Scudo nei temi chiari** (`73d1ae3`): chiaro **9 → 0**, sole 9 → 0.
  **Sesta app su sei.** Due dei nove passavano già. La risposta per gli avatar
  era **già in casa**: `--app-support` che Scudo dichiara, 5,59:1 con più croma
  di prima. ⚠️ E il righello nuovo ha sbagliato tre volte prima di misurare,
  sempre con lo stesso segno — un rapporto di **1,02:1**, il fondo letto due
  volte.
- [x] ✅ **Il setaccio del campione scappato** (`0b7b46a`): la regola scritta in
  prosa in CLAUDE.md — «quindici decimali dove lo schermo ne mostra zero» — è
  adesso un controllo su **due** banchi, 143 + 2.097 numeri. Soglia **misurata**
  (113/12/18/**zero**), unica eccezione dichiarata per nome. ⛔ E la prima
  stesura era cieca proprio sul file per cui era nata: le guardie contro il
  raggruppamento delle migliaia rifiutavano **ogni numero seguito da virgola**,
  cioè tutto un JSON — `0 numeri guardati` con un **ok** accanto. L'ha preso il
  conto dei soggetti, non l'esito.
- [x] ✅ **I due temi chiari nel giro** (`d8a6f6d`): esecuzioni **129 → 132**,
  e sono entrate **solo adesso** che le sei app sono a zero — registrarle
  stamattina avrebbe messo il giro in rosso tutto il giorno, cioè lo avrebbe
  reso un rumore da ignorare. Tutt'e tre le passate provate a mano prima:
  chiaro 3.694/0, sole 3.696/0, controprova di giorno 6 su 6 bocciate.
- [x] ✅ **I nomi dei due livelli** (`d15fb80`): Conti li aveva chiamati
  `--danger-ink`, le altre cinque `--ink-dg`. Allineati (20 sostituzioni,
  contrasto identico). ⚠️ E la regola automatica per impedirlo è stata
  **pensata e scartata con la misura**: sarebbe stata **5 eccezioni su 13
  nomi**, e un allarme al 38% di eccezioni insegna a non guardarlo. La
  convenzione sta in `PALETTE_APP.md` PARTE 7, con la regola che le sei app
  hanno scoperto separatamente: *un colore che fa anche da pieno non si
  riscrive, gli si affianca un inchiostro*, e gli inchiostri sono **due
  livelli**.
- [x] ✅ **L'arretrato dei documenti conta anche quello che morde** (`f49a3dd`):
  **33 grezzi → 7 che mordono**, Flotta a **zero**. Le sei palette di stamattina
  avevano alzato il contatore di sei senza toccare una funzione o un bottone.
- [x] ✅ **La prima riga trovata dal conto nuovo** (`57b4107`):
  `CONCORRENTI_CAMPO.md` si contraddiceva **dentro lo stesso riquadro** —
  intestazione «completa dal 01/08», corpo «manca». Sotto, la causa: il commento
  di schema di `scudo-data.js:29` elencava le origini **senza `fermo`**, da sei
  giorni. ⛔ Commit di verifica **non** spostato: riverificata una riga, non il
  documento.
- [x] ✅ **Il tema morto del core** (`a93f8ee`): **137** selettori
  `body.outdoor-mode` tolti, −10.965 caratteri, e l'aspetto verificato con
  **50 scatti su 52 byte-identici** (i due fuori sono la quota di storage, che
  cambia col disco: sette md5 in sette giri, tre dei quali su HEAD). ⚠️ Le 13
  `body:not(.outdoor-mode)` **non** sono morte e restano: `:not()` conta come
  una classe, toglierlo abbassa la specificità.
- [x] ✅ **Le strisce di stato, WCAG 1.4.11** (`f6b42ee`): chiaro **72 → 0**,
  sole **57 → 0**, scuro invariato al bit. Terzo livello `--bar-*` dichiarato
  una volta in `shared/`. ⛔ Censimento **per effetto**: 122 dichiarazioni con
  un token di stato + **145 con un colore letterale**, invisibili al censimento
  per nome che ne contava 13. Banco nuovo `contrasto-non-testo.mjs`, banchi
  132 → **137**.
- [x] ✅ **Il banco della barra a quattro larghezze** (`27655b4`): il difetto
  riferito da uno scatto (etichette di Conti tagliate a 430) **non c'era** —
  164 voci, zero tagliate — e io l'avevo riportato in due checkpoint senza
  rimisurarlo. Allargando il banco è però uscito un difetto **vero**.
- [x] ✅ **Chi misura la larghezza dei fogli stampati, e chi no** *(chiuso
  l'09/08: **otto superfici su otto** hanno la misura dentro un banco, e la
  regola della carta sta in un posto solo — `larghezzaCarta`/`regolaPage` in
  `giro.mjs`. La riga resta per intero perché il suo valore è il METODO: un
  righello che misura un foglio da stampa contro la finestra del telefono
  produce **accuse false**, e la correzione «ovvia» era togliere una colonna al
  verbale che l'ispettore chiede per primo.)* — misurato il
  07/08 dopo che il prospetto di Terra è uscito dalla larghezza del foglio a
  390 px (435 in 390). Quel difetto l'ha trovato `stampe-fs.mjs`, che visita
  **quattro** superfici: Flotta, Sentinella, Conti, Terra. Più `campo-foglio-turno`
  per Campo. Restano **senza nessuna misura di larghezza** i fogli di **Genesi**
  (`genesi-foglio-in-cava.mjs` non guarda le dimensioni) e di **Scudo**
  (`scudo-documenti.mjs` idem).
  ✅ Genesi **misurata a mano oggi e sana**: `btn-report` catturato da
  `window.open` e reso a 390 e 320 px → documento 390 su 390 e 320 su 320,
  **dentro** in tutt'e due, nessun elemento che sporge. ⚠️ Con due limiti
  dichiarati: l'elenco dei bottoni è stato filtrato sul testo («stampa»,
  «foglio») e ne ha trovato **uno solo**, e la resa è senza `@media print`.
  ✅ **Scudo misurata l'09/08, ed è dentro il banco** (`scudo-documenti.mjs`):
  i due fogli stampabili — il verbale DPI e la cartella del lavoratore — hanno
  adesso la loro prova di larghezza, con l'iniezione che la fa cadere
  (27/27 difetti rimessi, controprova OK). Esito: **tutt'e due ci stanno**.
  ⛔ **E LA PRIMA STESURA ACCUSAVA UN FOGLIO SANO** — il righello, non il
  soggetto, per l'ennesima volta. Copiando la domanda di `stampe-fs` chiedevo
  `scrollWidth <= window.innerWidth` a **430, 390 e 320 px**, e il verbale
  cadeva a tutt'e tre con 626 px. Ma un foglio che vive dentro `@media print`
  **non si stampa sul telefono, si stampa sulla carta**, e la carta la pagina
  la dichiara: `@page{size:A4; margin:16mm 14mm}` → 210 − 28 = 182 mm =
  **688 px CSS**. I 626 px della tabella a otto colonne ci stanno con 62 px di
  margine. La correzione «ovvia» sarebbe stata **togliere una colonna al
  verbale che in ispezione viene chiesto per primo**: un righello che sbaglia
  manda a rovinare cose sane. Adesso la larghezza si **legge dalla regola
  `@page`** invece di essere scritta a mano, e se la regola non c'è il banco lo
  dichiara e ripiega su A4 invece di far finta di saperlo.
  ⛔ **E LA STESSA DOMANDA VA RIFATTA A `stampe-fs.mjs`, CON UN SOSPETTO
  PRECISO — misurato in parte l'09/08, e la parte che manca è dichiarata.**
  Quel banco misura i suoi fogli contro la **finestra** (390 px). I suoi
  soggetti vivono in un popup, quindi a schermo la domanda ha senso; ma quei
  fogli **si stampano**, e allora il denominatore giusto è la carta.
  Misurato: dichiarano una regola `@page` **Flotta, Sentinella e Conti**;
  **Terra e Campo no** (quindi per loro la carta è A4 coi margini del browser,
  ~718 px). E la direzione dell'errore è quella che fa male: **390 px è più
  STRETTO di 718**, quindi quel banco può produrre **accuse false**, non
  assoluzioni false — che è esattamente quello che è successo a me sul verbale
  di Scudo, dove 626 px «non ci stavano» in 390 e ci stanno benissimo in 688.
  ✅ **E IL SOSPETTO SI RISOLVE AL CONTRARIO DI COME L'AVEVO SCRITTO — vale la
  pena tenerlo, perché la correzione è il metodo.** Avevo scritto che il
  difetto del prospetto di Terra («435 px dentro 390») poteva essere
  un'accusa falsa. Ragionato fino in fondo, non lo è, e nemmeno può esserlo:
  **la domanda di `stampe-fs` è più STRETTA di quella della carta**, non
  diversa. Un foglio che ci sta in 390 px ci sta per forza anche in 718 —
  quindi quel banco **non può produrre assoluzioni false**, e le sue accuse
  chiedono al foglio più di quanto chieda la stampante. Chiedere di più è una
  scelta difendibile: un prospetto che si legge anche su un telefono è meglio,
  non peggio, e la correzione del 07/08 ha reso il foglio più robusto invece
  che inseguire un difetto immaginario.
  ⚠️ Quello che resta vero del sospetto è solo il **nome**: chiamare «larghezza
  del foglio» una misura contro la finestra è il modo in cui qualcuno un giorno
  copierà quella domanda dove il denominatore conta davvero — cioè su un foglio
  che vive in `@media print`, come i due di Scudo, dove 390 px accusano un
  documento che ci sta con 62 px di margine. La differenza sta nel **dove vive
  il foglio**: un popup si misura contro la finestra, un `@media print` contro
  la carta.
  ⛔ La cosa da fare non è quindi cambiare `stampe-fs`, ed è la ragione per cui
  non l'ho toccato: **è che la funzione che decide la carta stia in un posto
  solo**, così chi scrive il prossimo banco trova la domanda giusta già fatta.
  Fatto: `larghezzaCarta` e `regolaPage` sono in `giro.mjs`.
  ✅ **E Genesi è entrata l'09/08: adesso la misura sta DENTRO il banco**, non
  più in una prova a mano che alla sessione dopo non esiste.
  `genesi-foglio-in-cava.mjs` leggeva il documento come **testo** e non ne
  guardava mai le dimensioni; adesso il foglio viene **reso** in una pagina alla
  larghezza della carta e misurato, nodi di testo compresi (la scatola anonima
  che `querySelectorAll` non vede). Esito: **ci sta** — 718 px.
  ⚠️ **Il denominatore è dichiarato, e qui è più debole che in Scudo**: il
  documento di Genesi **non porta nessuna regola `@page`** — cercata, non c'è —
  quindi la carta non si può leggere dal foglio, e si ripiega su A4 coi margini
  del browser (190 mm = 718 px). Il ripiego lo **stampa il banco** a ogni
  passata invece di nasconderlo: se un giorno Genesi dichiarasse la sua carta,
  quella misura andrebbe letta da lì.
  Con questo, **tutte e otto** le superfici che stampano hanno una misura di
  larghezza dentro un banco.
- [x] ✅ **`fuori-schermo` fa la domanda A anche a 320 px — e il numero che
  mancava adesso c'è: ZERO allarmi nuovi.** Per settimane le due domande hanno
  guardato larghezze diverse (A a 390 e 360, B anche a 320), e il costo era già
  stato pagato: il **traboccamento del corpo del core a 320 px** — 333 px in
  320, l'indirizzo del CDN in una parola sola da 60 caratteri — l'ha trovato
  una misura **a mano**, non questo banco, che a 320 la domanda A non la
  faceva. La riga precedente diceva «il numero non c'è ancora, ed è dichiarato
  mancante invece che inventato» perché il server di prova non si era alzato.
  Misurato l'09/08 con `--larghezze=320` su tutte e quattordici le superfici,
  contro un server **mio** e verificato tale: **12 schermate pulite, 0 fuori
  dallo schermo**, 4.393 elementi guardati; i 10 segnalati sono **tutti** della
  domanda B e stanno già nell'arretrato dichiarato (2 del core — «Giuseppe F.»
  nel `.logo-sm` e il «3» della campanella — e 8 di Sentinella).
  ⛔ È la regola dell'ampiezza applicata nel verso giusto: **il costo della
  stretta si misura, non si teme.** Il timore era ragionevole e la misura l'ha
  smentito in una passata.
- [x] ✅ **Sentinella a 320 px** (`69078fa`): la barra ci sta — 328 in 302 →
  **302 in 302**, con la soglia misurata (ci sta fino a 345, esce da 344).
  ⛔ E **la mia diagnosi era falsa**: «rimpicciolire il carattere fa salire il
  minimo» aveva il numero giusto e la causa sbagliata — a 320 px il foglio
  condiviso applicava già font 8px, e la mia prova alzava la **spaziatura** da
  .8 a .9 (51 lettere × 0,1 = i 5 px comparsi). Anche il «minimo = sei volte la
  colonna più larga» era dedotto e falso: è la **somma** (327,80 chiesti alla
  griglia).
  ✅ E la seconda domanda ha trovato il difetto grosso: nel tema **sole**
  Sentinella era tagliata **a tutte le larghezze** (fino a **141 px** a 320, due
  voci intere sparite), perché `body.dw.outdoor-mode .nav button{font-size:11px}`
  batte per specificità ogni gradino del foglio condiviso. Scala outdoor
  calcolata sul caso peggiore di ogni intervallo e rimisurata a **undici**
  larghezze: 0 tagliate.
- [x] ✅ **Un file che esce con un nome FISSO si sovrascrive, e oggi e' costato
  quattro volte.** Censiti i nomi degli export sulle nove superfici (07/08):
  **45 fissi contro 14 costruiti**. ⛔ Ma una regola lessicale «ogni export deve
  avere un nome che distingue due salvataggi» sparerebbe **45 allarmi**, e la
  maggior parte sarebbero falsi: per un registro intero (`conti_listino.csv`,
  `flotta_ricambi.csv`) il nome fisso e' **giusto** — due salvataggi che si
  sovrascrivono sono quello che si vuole. Scartata come regola, come e' stata
  scartata quella sui nomi degli inchiostri: il discriminante non e' scrivibile
  in una regex.
  **La domanda che li separa, e va fatta a mano**: *il contenuto di questo file
  dipende da qualcosa che l'utente ha SELEZIONATO?* Se si', due scelte diverse
  escono con lo stesso nome e la seconda cancella la prima senza che il browser
  chieda niente. I quattro casi di oggi erano tutti cosi': il report del core a
  periodo aperto, due moduli vuoti di formato diverso, due turni della stessa
  cava nello stesso giorno, e le due uscite 3D (queste ultime **non corrette**,
  perche' irraggiungibili nella dimostrazione).
  ✅ **I due candidati sono CHIUSI, e lo erano già** (verificato il 09/08
  leggendo le due righe, non a memoria):
  · `apps/genesi/genesi.html:2709` →
    `'Volata_' + (out.volata.numero || 1) + '_' + out.volata.data + '.volata.json'`
    — due volate diverse escono con nomi diversi;
  · `apps/genesi/genesi.html:3455` → `'genesi_composito_' + _pezzo + '.csv'`,
    dove `_pezzo` è **nome dell'onda + numero di fori + ritardo**, col commento
    che lo dice: *«due confronti diversi non si sovrascrivono più»*.
  ⚠️ **Quinta riga in una notte che proponeva un lavoro già fatto** (le altre:
  la geometria dei gradienti, la scala `--nav-scala`, «Campo è il lavoro dopo»,
  e «Scudo resta da aprire» — quest'ultima scritta da me poche ore prima).
  Cinque in un giorno non è distrazione: è il **costo strutturale** di lavorare
  a cantieri paralleli, dove chi chiude non è chi aveva scritto la riga. La
  direttiva 7 è la sola cura, e va applicata **nello stesso commit** che chiude
  il lavoro, non «poi».
- [x] ✅ **Il banco della barra guarda tutti e tre i temi, e i tre difetti che
  questa riga elencava sono chiusi** — verificato l'09/08 **rilanciando le tre
  passate a mano**, non guardando il codice: lo strumento c'era già
  (`--tema=` in `barra-etichette.mjs`, registrato in `tutti.mjs` alle righe
  434-436), ma la riga elencava **difetti misurati**, e uno strumento che
  esiste non dice niente su di loro.
  | tema | etichette | fuori posto | tagliate DENTRO il bottone |
  |---|---|---|---|
  | scuro | 164 su 24 barre (14 superfici) | **0** | **0** |
  | sole | 164 su 24 barre | **0** | **0** |
  | chiaro | 164 su 24 barre | **0** | **0** |
  Quindi: **Flotta a 320 px nel sole** (dava 16 px) e **Terra a 320 px** (11 px)
  passano; e **Conti non risponde più «ok» senza provare niente** — la seconda
  domanda («la parola sta nel suo bottone?») è quella che una barra con
  `overflow:hidden` non poteva sentirsi fare, e adesso viene fatta e conta
  zero. Il denominatore è dichiarato: **8 superfici su 14 NON misurate** nei
  due temi chiari, perché non caricano `dw-tema.js` — un tema che non si
  accende non è un tema che passa.
  ⚠️ **E per misurarlo ho dovuto alzare un server mio.** Il banco legge la
  porta **per posizione** (`process.argv[2]`), quindi `--tema=sole` come primo
  argomento diventa la porta e si va su `http://127.0.0.1:NaN/`; e non alza
  nessun server, mentre la sua porta di casa (8823) era tenuta dal giro in
  corso, che serve **un commit più vecchio**. È la trappola silenziosa scritta
  in `CLAUDE.md`: un banco che trova la porta occupata e la riusa misura la
  copia di qualcun altro. Ho servito la mia cartella su 8990 e **verificato che
  fosse la mia** prima di credere a un numero.
- [x] ✅ **«Adempimenti» è la parola che governava il minimo di Sentinella —
  PRESA E FATTA il 15/09.** Rinominata a «Scadenze» (la parola che Scudo e
  Flotta usano già per la stessa cosa, e che la sezione stessa porta nel
  titolo — «Scadenze ambientali»). Misurato con Playwright, non stimato:
  i bersagli di tocco a 320px sono saliti da 41,4 a 45,61–46,86 px, tutti
  sopra i 44 richiesti. `barra-etichette.mjs --solo=sentinella`: 0 fuori
  posto, 0 tagliate a nessuna delle quattro larghezze.
- [x] ✅ **La parte 7 estesa col terzo livello** (`84de2d8`) e **la ricerca su
  Scudo** (`a01bbcc`, 127 righe, 34 con fonte, ~45 `[dedotto]` — da rimisurare
  prima di diventare unità).
- [x] ✅ **Le 54 dei temi chiari — chiuse tutte e sei** (`24c4d89` Sentinella,
  `b50c8b4` Flotta, `099f375` Conti, `f73efba` Terra, `98fe776` Campo,
  `73d1ae3` Scudo). Ognuna decisa con la sua ricerca cromatica sul **proprio**
  fondo peggiore, non con una formula unica: i fondi dei temi chiari sono velati
  dell'accento di ciascuna app e si scostano di ~0,3. `--tema=chiaro` e
  `--tema=sole` sono registrati in `tutti.mjs` da `d8a6f6d`, con la controprova
  di giorno.
  ⚠️ E il conto onesto: delle 32 accuse del banco **quattro erano false**, tutte
  fra i casi con la forbice larga — la geometria del gradiente è il cantiere che
  chiude quel dubbio.
- [x] ✅ **Le quattro classi morte tolte** (`f576131`): 1.154 → **1.150** classi,
  morte 4 → 0. La seconda metà della regola ha fatto il suo lavoro per la prima
  volta, pretendendo che sparissero anche le righe che le scusavano. ⚠️ Svuotato
  l'elenco, la suite stampava «0 passati, 0 falliti» — il verde di un file
  **inerte**: aggiunte due prove che dicono che ha guardato qualcosa.
- [x] ✅ **Il tema outdoor del core è codice morto** (`e331747`): **136**
  occorrenze di stile che non si vedono mai, e ci abbiamo ragionato sopra **in
  due** su un caso che non può succedere. Ora c'è un commento **e** una prova con
  quattro condizioni, fra cui — all'opposto — che `dw-tema.js` quella classe la
  metta davvero nelle app. La rimozione vera resta dichiarata e non fatta.
- [x] ✅ **Terza avvertenza su `run-kpi`** (`006088f`): una prova scritta in
  fondo non può essere `async`, perché l'`await` sta a metà file e il totale si
  stampa senza aspettarla. Non è «dopo il `process.exit`»: è **dopo l'await**.
- [x] ✅ **La Dashboard senza rete** (`4ee8f4e`): tre rettangoli vuoti che non
  dicevano perche' — il principio del fondatore applicato a un DISEGNO invece
  che a un numero. Chart.js viene da un CDN, quindi senza rete quello e' lo
  stato NORMALE, e in cava il segnale non c'e'. Era anche **la schermata che
  nessuna prova aveva mai aperto** (`nav('dashboard')` sollevava). Trovata da
  una riga «non ho guardato», letta invece che saltata.
- [x] ✅ **La guardia del PDF guardava una libreria su due** (`1678fa4`): otto
  copie identiche su `jspdf`, **zero** controlli sulle undici chiamate ad
  `autoTable`. E «una c'e' e l'altra no» e' uno stato che il service worker
  permette **apposta** (precacha ogni indirizzo col proprio `.catch()`).
  Misurato: nessun PDF e **nessun messaggio**.
- [x] ✅ **I decimali col punto nel core** (`3776a30`): 11 numeri a schermo su
  32 schermate, accanto a date italiane. Nasce `perLettura` in `shared/`, la
  gemella di `perCampo` — e la convenzione giusta era gia' scritta a mano nel
  PDF.
- [x] ✅ **Le tre copie del formattatore** (`9818d4a`, `ecf5024`): `numeroIt` di
  Campo e le DUE di Flotta diventano `perLettura`. La copia di Flotta era gia'
  divergente (`null` → «0»), ed era **gia' censita** in `sonda-vuoto.mjs`: la
  sua riga e' stata ritirata perche' la trappola non c'e' piu'.
- [x] ✅ **Il punto decimale nelle sei app: non c'e'** (`8d9ed88`, `556f2db`):
  0 su 41 sezioni, con la prova e il denominatore. La prima misura ne diceva
  **217**, tutti falsi — erano migliaia scritte bene, e il segno era che il
  conto era alto proprio dove la difesa e' piu' forte.
- [x] ✅ **I riquadri del rapportino che si sta scrivendo** (`76ecc35`): a
  rapportino vuoto i metri dicevano «0.0» in mezzo a media e mc che dicevano
  gia' «—» (terza volta per questa coppia); e con **un foro a 9 m** e la maglia
  vuota usciva «9.0 metri · 9.00 media · **0.0 mc**», perche' `parseMaglia("")`
  da' B=0 e S=0. Il guardiano copriva «nessuna profondita'» e non «nessuna
  maglia» — il caso per cui `misureRapportino` esiste, gia' risolto in
  `shared/` per il rapportino salvato. Ora il form fa giudicare il modulo.
  Banco 19 → **25** prove, controprova 5/5 difetti e 10 cadute. E la sonda che
  contava i decimali col punto (**4 a schermo su 21 schermate**, quindi niente
  cantiere sul separatore) e' quella che li ha fatti saltare fuori.
- [x] ✅ **L'elenco delle volate del core, quarta copia debole** (`f108ef0`):
  `misureVolataProgetto` è in `shared/` **ed è importata in `index.html`** —
  documento, scheda e riquadro la chiamavano, l'elenco no, e scriveva «0 mc»
  dove nessuno aveva misurato le profondità facendo sparire i chili quando
  erano zero. Ora `volRiga`, accanto a `volKg`/`volMc`, con la forma di
  `rappRiga`. **La misura ha deciso il lavoro**: riusare `volKg`/`volMc` era la
  cosa ovvia e non ci stanno (295px su 252 a 390, tagliati a ogni larghezza) —
  e per quella strada è saltato fuori un **quinto** sito, il riquadro «ultime
  volate» della dashboard, tagliato da prima. Limite dichiarato: a 320px una
  combinazione esce lo stesso (197 su 194) e il banco la stampa. Banchi
  **147 → 149**, controprova 7 KO.
- [x] ✅ **Terra · il divario di recupero che cambiava SEGNO** (`74aa564`): la
  ragione era già scritta nel commento di `divarioRecupero` — «un divario
  calcolato su tre lotti quando ce ne sono sei è più piccolo del vero» — ma per
  i **m²** soltanto. La riga accanto usa lo stesso `somma` con `(+x[campo] ||
  0)`: un lotto che il volume non lo dichiara valeva **zero m³**. E aperta la
  pagina non era «più piccolo»: tolto il volume di `lo5`, il Piano scriveva
  **-43.000 m³** dove il vero è **+97.000** — si legge «il recupero è avanti in
  volume», cioè il contrario. Stato **previsto** dal prodotto (`volumeM3: m3.ok
  ? m3.valore : null`), invisibile solo perché nella dimostrazione tutti e sei
  i lotti il volume ce l'hanno. Ora `senzaM3` con la sua riga d'avviso (resa
  **misurata** nel DOM, non dedotta), **6 asserzioni** nuove, controprova che
  cade. `run-kpi` **1886 → 1887**.
- [x] ✅ **Terra · il vuoto che usciva zero e RIENTRAVA come misura** (`8583a0b`):
  `csvRilievi` teneva la copia debole di `numeroDichiarato` — che sta in
  `shared/` e la usano già Conti e Sentinella — proprio nel posto che CLAUDE.md
  indica per primo, **dove l'app compone qualcosa che ESCE**. La stringa vuota
  convertita fa 0 e `Number.isFinite(0)` risponde true, quindi un volume in
  bianco usciva scritto `0`; e il danno è nel **ritorno**: `parseRilieviCsv` lo
  accetta, `rilievoUsabile` lo dichiara buono, e quello zero entra nei KPI, nel
  riepilogo annuale e nella **denuncia** come un volume misurato. La prova che
  difendeva quel punto c'era e guardava `null`: quinta causa dell'elenco, il
  caso difeso non c'era nella prova. Poi la promessa sopra — «Scaricati 8
  rilievi nel formato che questa pagina sa ri-caricare», e ne rientravano
  **7**: ora `rientroRilievi` lo dice con la ragione, **derivando** la risposta
  dalle due funzioni vere invece di riscriverla. ⛔ E quel messaggio **non si
  era mai visto**: `conta(...)` non era importata nella pagina, quindi il
  gestore moriva subito dopo il download — errore duro, presente su `HEAD`, su
  un bottone che un banco preme 41 volte. `nomi-liberi` non lo vede perché
  guarda il **file**, non lo **scope** (misurato: tolto l'import, resta verde).
  Banco CSV **219 → 225 ok**: la lettura degli errori arrivava **prima** dei
  clic, il giro scrivi/leggi diceva «> 0» senza denominatore, e
  `terra_rilievi.csv` non era nemmeno in elenco. Prove **1887 → 1889**,
  copertura **702 → 703**.
- [x] ✅ **`nomi-liberi` · la seconda domanda: il nome esiste, ma esiste QUI?**
  (`457fee6`). Il controllo raccoglieva i nomi legati in un insieme **unico per
  file**: bastava un omonimo qualunque, dichiarato ovunque, per spegnerlo su
  quel nome — guardava il FILE, non lo SCOPE. È così che il `conta` di Terra è
  passato. Ora c'è una **seconda domanda** accanto alla prima, che giudica per
  blocchi di graffe. ⚠️ Costo misurato **prima** di irrigidire, e ha diretto il
  lavoro: **2** falsi allarmi con una regex per le dichiarazioni (`const N=60,
  gx=(i)=>…` perde il secondo), **11** ancorando il blocco al dichiaratore
  (`const {jsPDF}=window.jspdf` scambia la graffa della destrutturazione per il
  blocco), **0** con l'ancora sulla parola `const` — e **1, quello giusto**, col
  difetto rimesso. Cioè nessuno dei tredici veniva dalla domanda: venivano tutti
  dal **righello**. `nomiLegati` ha guadagnato un argomento invece di una copia,
  e nel farlo è emerso che una sua regex ne teneva due in una (`nome: (` è una
  proprietà, `nome = (` combacia anche con un `const` qualunque): con quella
  unita la controprova restava **verde col difetto dentro**. Prove **7 → 10**.
- [x] ✅ **La seconda domanda anche sui MODULI** (`ba14cdc`). Nei moduli il
  difetto è **peggiore**: un nome libero non fa rumore all'import, esplode
  quando quella riga viene **eseguita** — magari in un ramo che le prove non
  toccano. ⚠️ Costo misurato **prima** di pretenderlo: **0 allarmi su 6.698
  chiamate e 18 moduli**. Controprova: `somma` è dichiarata dentro **tre**
  funzioni diverse di `terra-data.js`, cioè la forma esatta dell'omonimo che
  inganna la prima domanda; iniettata una sua chiamata in `anniConVolumi`, la
  prova pretende che la prima resti cieca, che la seconda la veda, e che sul
  modulo sano non accusi nessuna delle tre dichiarazioni vere. Prove
  **10 → 12**.
- [x] ✅ **Scudo · la data di consegna dei DPI che si leggeva «non serve»**
  (`c26971b`). Sul **verbale** — il foglio che il lavoratore **firma**, prova
  della consegna ex art. 77 D.Lgs 81/2008 — la colonna «Consegnato il»
  scriveva **«—»** per una data assente, vuota o **impossibile**; e su un
  foglio stampato «—» si legge «non serve». La colonna **accanto** era stata
  corretta il 03/08 per la stessa identica ragione: misurate affiancate sugli
  stessi dati, «Sostituire entro» diceva «non indicata» e «Consegnato il» «—».
  Ora `statoConsegnaDpi` porta la bandiera `leggibile` (nome preso dal
  vocabolario della **regola 20**, così il controllo la governa) e la leggono
  **tre** stampe: verbale, registro DPI, cartella del lavoratore. ⚠️
  Raggiungibilità **dichiarata**: il form pretende la data e un import dei DPI
  non c'è — latente, non impossibile. Misurato premendo il bottone e leggendo
  il foglio riga per riga (iniezione nella risposta HTTP): sei righe tengono la
  data, l'iniettata dice «non indicata». Prove **1889 → 1890**.
- [x] ✅ **Scudo entra nel banco dei fogli stampati** (`65037a2`, doc
  `docs/I_FOGLI_CHE_NESSUN_BANCO_PREME.md`). «Scudo resta fuori da questo
  banco» stava nell'intestazione di `stampe-fs.mjs` da **cinque giorni**, in
  una riga che racconta una storia invece di essere un elenco che si legge — e
  intanto ai suoi due fogli (verbale DPI, cartella del lavoratore) **nessuno
  faceva la domanda di quel banco**: dichiari di essere fatto di dati
  d'esempio, e dici che cosa comporta? È la stessa superficie su cui il 03/08 e
  l'08/08 sono usciti due difetti veri. Ora è dentro nei **due versi**:
  controprova che spegne la **decisione** (4 KO su Scudo, 26 sul giro, 0
  iniezioni mancate) e `--live` che pretende il foglio **pulito** sui dati veri
  (50/50). Banco **58 → 73** prove.
  ⛔ **E l'errore mio vale più dell'unità**: la prima stesura del documento
  diceva «rapporto di turno di Campo: nessun banco». **Falso** —
  `campo-foglio-turno.mjs` ha tre passate, e i fogli di Scudo erano premuti da
  altri tre banchi. Avevo cercato **dentro un file solo** e concluso «non c'è»
  per tutto il resto: la mossa che la direttiva 5 vieta agli agenti, fatta da
  me la stessa notte in cui l'ho applicata a due cantieri. Un `grep -rln` di
  tre secondi la smentiva. La correzione sta **in cima** al documento.
- [x] ✅ **Sentinella · i due trattini del report che va a un ente** (`db04ac5`).
  Giudicati **uno per uno** gli otto «—» del report ambientale, invece di
  contarli: **sei sono giusti** (colonna «Ora», che il prodotto dichiara
  facoltativa fin dall'import — assenza prevista, non mancanza) e **due erano
  difetti**. La cella **SD** smentiva il paragrafo sopra di sé, che dice a
  parole «senza di essi la distanza scalata non si calcola»: era l'unica cella
  della riga rimasta fuori da `cellaVolata`, ed è quella che dipende da tutte
  le altre. E i **superamenti** di un punto senza soglia: il commento del
  codice sapeva già che «0» sarebbe stata una cifra tranquilla, e aveva scelto
  come rimedio **un trattino** — la stessa cifra tranquilla in un altro
  vestito. Il banco adesso porta il **denominatore** («nessun trattino fuori
  dalla colonna Ora» + «6 nella colonna Ora»), così un terzo trattino dove
  serve una ragione si vedrebbe. Controprova: rimessi tutt'e due, 4 fuori
  posto e il banco cade.
- [x] ✅ **Scudo · «Modello: —» sul verbale firmato, e la chiave doppia**
  (`976e2a0`). Stessa domanda dei trattini portata sui due fogli appena entrati
  nel banco: il verbale ne aveva **cinque**, tutti nella colonna «Modello». Su
  un foglio che il lavoratore firma quel segno si legge «questo dispositivo non
  ha un modello», mentre nessuno l'ha registrato — e l'art. 77 chiede che il DPI
  sia **identificabile**. Ora «non registrato». ⚠️ La colonna «Taglia» tiene il
  trattino ed è **voluto** («unica» è una risposta vera): l'eccezione sta nel
  banco **per nome**, non in una regola larga.
  ⛔ **E la lezione vera**: le due iniezioni di Scudo erano **due voci con la
  stessa chiave** nello stesso oggetto — la seconda cancella la prima **senza un
  errore da leggere**. La controprova rispondeva «ok» proprio sulla riga dei
  trattini e stampava «0 iniezioni mancate», cioè tutti i segnali di una
  controprova sana; l'ha smascherata solo il fatto che la riga che doveva cadere
  non cadeva. È la **sesta causa** dell'elenco: lo strumento sotto. Banco
  **73 → 76**.
- [x] ✅ **La regola dei trattini scritta UNA volta, e la misura sugli altri
  fogli** (`ce62251`). Me n'ero accorto **dopo** averla copiata due volte, a
  un'ora di distanza: ora è `TRATTINI`, con l'elenco **dichiarato** delle
  colonne in cui il vuoto è una risposta vera («Ora» in Sentinella, «Taglia» in
  Scudo) e i **nomi** delle colonne colpevoli in uscita. ⚠️ La firma vuole **un
  argomento solo**: `pg.evaluate(fn, x)` ne passa uno, e a due parametri
  `ammesse` sarebbe arrivata `undefined` — la guardia avrebbe accusato proprio
  le colonne legittime. Sugli altri fogli gira come **misura**: Flotta 15
  («Quota»), Conti preventivo 2 («Sconto», **giusti**), DDT 0, fattura 2
  («Quantità», «Prezzo unitario», sulla riga a **importo unico**), Terra non
  misurata (finestra nuova). ⛔ **Nessuno corretto, di proposito**: un trattino
  si **giudica**, non si conta, e sono candidati dichiarati nel documento.
- [x] ✅ **Flotta · i 15 trattini «Quota» erano il principio applicato**
  (`d974936`). Guardati uno per uno, il verdetto si **ribalta**: quella colonna
  è spenta **di proposito** (`quota: false`) perché sommare percentuali non ha
  senso, e il commento porta la misura che l'ha fatta spegnere — «la giornata a
  0 mezzi operativi si dichiarava *quota 0,0%*», il numero più tranquillo
  proprio sul giorno in cui la cava era ferma. Accusarlo sarebbe stato mandare a
  rovinare una cosa sana. ⚠️ E il **righello era largo**: guardava `body` in
  `@media print`, cioè tutta la pagina e non il foglio — dichiarando «Quota»
  ammessa i quindici si dividono in **10 giusti** e **5 fuori tabella**, che
  finché il banco non sa localizzare **non si giudicano**.
  📊 **Bilancio della notte sui trattini**: 30 guardati — **9 difetti veri
  corretti**, **18 giusti**, **3 aperti e dichiarati**. Un trattino su tre era
  una faccia tranquilla; due su tre erano il prodotto che diceva la verità.
- [x] ✅ **Flotta · «dal — — ancora fermo» sul libretto** (`e27fe4a`).
  Localizzati i quattro trattini «fuori tabella» — il passo che il checkpoint
  prima diceva di fare **prima** di giudicare — e uno era un difetto vero: un
  fermo senza data d'inizio usciva sul foglio stampato come «Guasto meccanico ·
  **dal — — ancora fermo**», con un trattino al posto della data e la frase
  spezzata a metà, su un documento che si porta a chi compra la macchina. La
  causa era il segno che serviva: la frase composta **a mano in due punti**.
  Ora `quandoFermo`, scritta una volta e usata da tutt'e due. Gli altri tre
  trattini sono **giusti** (tessere «Consumo»/«Gasolio» e il conto dei giorni,
  che senza la data d'inizio non si può fare).
  ⛔ **E il controllo scritto stanotte ha preso il MIO errore**: `dataISOEsiste`
  usata senza importarla, `nomi-liberi` rosso al primo giro — la stessa famiglia
  di `chiediDati` e di `conta`, vista **prima del commit** invece che una
  settimana dopo. Il banco ora **localizza** i trattini fuori tabella e guarda
  `#page-sch`, il foglio vero, invece di `body`.
- [x] ✅ **Conti · la fattura a importo unico** (`4c1bb43`). Chiusi gli **ultimi
  due trattini non giudicati** dei cinque fogli: quantità e prezzo unitario di
  una fattura registrata a importo unico non mancano per sbaglio, **non ci sono
  per scelta**, e due trattini in mezzo a una tabella di numeri si leggono
  «niente da segnalare» — su un documento fiscale la differenza la nota chi
  legge. Ora «non dettagliata». ⚠️ E nella **stessa riga** l'aliquota il
  trattino lo **tiene**, per una decisione già scritta: un'aliquota che non c'è
  è la dichiarazione di un'operazione **non imponibile**, cioè una cosa vera.
  Tre celle vicine, due risposte diverse — la ragione per cui un trattino si
  **giudica** e non si conta.
  📊 **Bilancio chiuso sui quattro fogli raggiunti**: **11 difetti corretti**,
  **11 giusti**, 10 che non erano nel foglio, **0 aperti**. Resta fuori solo la
  denuncia di **Terra**, che apre una finestra nuova.
- [x] ✅ **Terra · l'ultimo foglio scoperto, e il censimento chiuso** (`36c7815`).
  Il riepilogo annuale vive in una **finestra a parte**, e per questo nessuna
  misura lo raggiungeva — «non misurato» non è «a posto». Misurato: **zero**
  trattini. Con questo **tutti** i fogli raggiungibili sono stati premuti,
  letti e giudicati: **10 difetti corretti, 11 trattini giusti, 0 aperti**.
  ⛔ E gli undici «giusti» sono la metà che vale di più: sono i posti in cui il
  prodotto **si rifiuta** di scrivere un numero comodo (la «Quota» spenta
  perché sommare percentuali non ha senso, l'ora facoltativa per disegno,
  l'aliquota assente che su una fattura dichiara un'operazione **non
  imponibile**). Accusarli sarebbe stato il danno peggiore della notte.
- [x] ✅ **I trattini diventano regola su Conti e Terra** (`1ab3654`). Dopo aver
  giudicato ogni trattino uno per uno, le misure diventano **regole** — ma solo
  dove il giudizio è chiuso, e con le colonne ammesse dichiarate **per nome**:
  Conti soglia **zero** fuori da «Sconto» (l'unica in cui il vuoto è uno stato
  vero), Terra soglia **zero** senza colonne ammesse. ⛔ **Flotta resta una
  misura**, e la ragione è scritta: dei quattro trattini rimasti tre sono
  legittimi ma stanno **fuori da qualunque tabella**, e un elenco che dovesse
  nominare testo di pagina invece di intestazioni sarebbe **fragile** — una
  regola fragile che sbaglia insegna a non guardarla. Banco **76 → 82**.
- [x] ✅ **La controprova della regola nuova di Conti** (`290f72b`). Una regola
  senza controprova è una riga che **non si sa se sappia fallire**: rimessi i
  due trattini della riga a importo unico, la regola cade e **nomina le colonne
  colpevoli**. ⚠️ L'iniezione sta in una chiave **nuova**, guardato prima di
  scriverla — `DIFETTI` non aveva Conti, e una chiave doppia cancella la prima
  senza far rumore: la lezione di mezz'ora prima ha funzionato al primo riuso.
  ⏱️ Terra resta **senza** controprova, e dichiarato: sui suoi fogli i trattini
  sono **zero**, quindi non c'è un difetto vero da rimettere — inventarne uno
  proverebbe il **rilevatore**, non il prodotto.
- [x] ✅ **Misurato il costo della TERZA domanda di `nomi-liberi`** (`219f2cf`).
  I nomi **riferiti** dentro un template (`${nome}`) sono la forma con cui
  queste pagine compongono ogni riga di interfaccia, e oggi non li guarda
  nessuno. Misurato **prima** di scrivere codice, come pretende la regola:
  **3.742 riferimenti su 12 pagine, 2 allarmi, tutt'e due FALSI** — `CSS` (già
  in `GLOBALI`) e `_fSW` di Genesi, che è il **terzo dichiaratore** di un
  `const` spezzato su due righe. Rumore atteso: **zero**, purché il controllo
  riusi `nomiDichiarati` e l'elenco vero. ⛔ **Terza volta in una notte che i
  falsi allarmi vengono dal RIGHELLO e non dalla domanda** — sta diventando il
  segno più affidabile che ci sia.
- [x] ✅ **`nomi-liberi` · la TERZA domanda: un nome riferito che non esiste**
  (`8136ab2`). `${nome}` dentro un template è il modo in cui queste pagine
  compongono **ogni riga di interfaccia**: un nome libero lì **uccide il
  disegno** come una chiamata inesistente uccide il tocco, e le prime due
  domande non lo vedono. ⚠️ Si cerca sul **testo** e non sul codice mascherato
  — i template vivono dentro le stringhe, e `mascheraCodice` spegnerebbe proprio
  ciò che si vuole leggere. Ampiezza già misurata: **3.771 usi su 10 pagine,
  zero liberi**. Controprova con la forma esatta che le altre non vedono:
  `RIPOSO_MINIMO_ORE`, importata da Campo e usata **solo** dentro due template —
  tolta dall'import la pagina morirebbe al primo disegno dell'appello, e la
  prova pretende **quattro** cose, fra cui che la **prima** domanda resti cieca.
  Prove **12 → 15**.
- [x] ✅ **La terza domanda anche sui MODULI** (`aabadeb`). Lì un nome libero
  dentro un template **non fa rumore all'import**: esplode quando quella riga
  viene **eseguita**, magari in un ramo che le prove non toccano. Misurato:
  **181 riferimenti su 18 moduli, zero liberi**. ⚠️ E la soglia del «ha davvero
  guardato» l'avevo scritta **a occhio** (200): la prova è caduta al primo giro
  sui 181 veri — una soglia si prende dalla **misura**, non dall'impressione, ed
  è la quarta volta stanotte che il righello sbaglia prima del soggetto.
  📊 **`nomi-liberi` chiude la notte a 7 → 16 prove**, tre domande ognuna col suo
  denominatore stampato e ognuna con una controprova che porta dentro un difetto
  **vero** (il `conta` di Terra, il `somma` di `terra-data`, il
  `RIPOSO_MINIMO_ORE` di Campo).
- [x] ✅ **Flotta · i trattini diventano regola, e l'eccezione che non si
  riusciva a nominare era un difetto**. Guardati uno per uno i quattro trattini
  rimasti sul libretto macchina: cinque sono **risposte vere** e stanno
  nell'elenco **per nome** («Quota», spenta di proposito perché sommare
  percentuali non ha senso; «Consumo», «Gasolio», «Ore motore», «Officina», le
  tessere dove il commento del codice dice già «non misurato non è zero» — e
  dove quel «—» ha **sostituito** un «€ 0,00» in verde). ⛔ Il sesto **non è
  finito in elenco**, ed è la parte che insegna: il conto dei giorni di un fermo
  senza data d'inizio scriveva «—» accanto a righe che dicono «11 giorni», cioè
  «nessun giorno». La sua etichetta è la frase intera della riga, quindi
  nominarlo sarebbe stato **fragile** — e la via giusta non era allargare la
  regola, era **dare la parola al prodotto**: adesso scrive «non calcolabili».
  **Un'eccezione che non si riesce a nominare è spesso il segno che non è
  un'eccezione.** ⚠️ E una prova esistente era agganciata **al segno** invece
  che alla cosa: pretendeva il trattino. Ora pretende la parola.
- [x] ✅ **Misurata la QUARTA forma di `nomi-liberi`, e l'aspettativa era
  sbagliata** (`dd15588`). Un nome riferito **nudo** (`const x = pippo`,
  `f(a, pippo)`, `return pippo`), fuori dai template e dalle chiamate. Me
  l'ero segnata come «rumore troppo alto, potrebbe dire di lasciar perdere»:
  **35 allarmi su 69.412 riferimenti**, tutti falsi per **tre ragioni diverse**
  — una decina di globali dichiarabili per nome; ⛔ **i COMMENTI** (`chiave ×3`
  nel core sono tre commenti in italiano: `mascheraCodice` maschera le
  **stringhe**, non i commenti, e questa forma **li incontra** — servono
  **tutt'e due** i tokenizzatori); e i **flag di una regex** (`/…/gu`).
  **Verdetto: si può fare.** Resta misura finché non è fatta — una guardia che
  accusa 35 volte a vuoto insegna a non guardarla. ⚠️ E prima ancora il
  righello: senza `\b` davanti al lookahead la regex combaciava con un
  **prefisso** del nome (3.354 allarmi tronchi di una lettera). **Quarto
  righello storto della notte.**
- [x] ✅ **`nomi-liberi` 35 → 9, e ogni scalino era il righello** (`4b87ed4`).
  ⛔ **La mia prima diagnosi era sbagliata e va letta per prima**: avevo scritto
  che i tre `chiave` del core erano **commenti**, e che serviva `senzaCommenti`.
  Falso — verificato mascherando il core e cercando il nome nel codice **vivo**:
  `chiave` sta in `for(const[campo,chiave]of…)`, cioè **`const[` senza spazio**,
  e il riconoscitore chiedeva `\s+`. `mascheraCodice` i commenti li toglie già:
  **il tokenizzatore era giusto, a sbagliare era il riconoscitore** — e quel
  riconoscitore sta sotto la **prima** e la **seconda** domanda. Poi undici
  globali e cinque parole chiave, entrati con la ragione. ⏱️ I **nove** che
  restano sono censiti uno per uno, e quattro vengono dal **dichiaratore su più
  righe** (`nomiDichiarati` si ferma al `\n`) — la stessa causa di `_fSW`. Per
  questo la quarta forma **resta misura**: oggi accuserebbe **codice sano**.
- [x] ✅ **Un a capo chiude la dichiarazione solo se la chiude davvero**
  (`199bf05`). `nomiDichiarati` si fermava al primo `\n`, quindi in
  `const a = …, b = …,` **a capo** `c = …` tutto ciò che stava sotto la prima
  riga risultava **libero**: quattro nomi sani accusati, più `_fSW`. ⛔ **E la
  verifica che conta qui è il SECONDO verso**, dichiarata nel checkpoint
  **prima** della modifica: allargando un riconoscitore il rischio non è il
  rumore, è renderlo **cieco**. Le tre controprove con dentro un difetto vero
  restano rosse quando devono, 16 prove su 16. Quarta forma **9 → 7**.
  📊 **Percorso completo 35 → 34 → 9 → 7, e ogni scalino era il righello**: il
  lookahead senza `\b`, `const[` senza spazio, gli elenchi incompleti, il
  dichiaratore multi-riga. Mai il prodotto.
- [x] ✅ **Una regex dopo una FRECCIA era letta come una divisione** (`31af9a3`).
  Terza volta che questa famiglia morde, e stavolta nel **tokenizzatore
  condiviso**, cioè sotto tutte e 29 le regole di `run-stile`. Dietro a `=>`
  l'ultimo carattere non bianco è un `>`, che non era fra quelli dopo i quali
  ci sta un'espressione: `c => /carburante/i.test(c)` veniva preso per una
  **divisione** e il corpo della regex restava codice. Misurato: **158 `=> /`**
  nel repository, **460 tratti e 18.420 caratteri** che tornano a essere quello
  che sono. ⚠️ **Il difetto era LATENTE e va detto com'è**: nessuna delle sette
  regex dopo una freccia contiene una virgoletta, quindi non aveva ancora
  nascosto niente — la prova sulla fase dava **10.304 dichiarazioni prima e
  10.304 dopo**, perché nessuna ancora cadeva dentro quei tratti. Basterà una
  regex ordinaria come `s => /['"]/.test(s)` perché l'apostrofo apra una
  stringa che corre fino in fondo al file. ⛔ **Il `+` è stato provato e
  SCARTATO con la misura**, perché nessuno lo rimetta alla cieca: porta **3
  tratti**, due dei quali erano artefatti del `>` mancante, e in cambio rompe
  `i++ / 2` mangiandosi il resto della riga.
- [x] ✅ **La quarta forma a ZERO, e da misura diventa REGOLA** (`nomi-liberi`
  16 → **19 prove**). ⛔ **Il percorso vale più del numero d'arrivo: 35 → 34 →
  9 → 7 → 6 → 0, e nessuno dei sei scalini era il prodotto.** Gli ultimi tre:
  la regex dopo la freccia (`carburante`, difetto del tokenizzatore, non di
  questo file); i **flag di una regex** presi per un nome — e non si
  riconoscono dalla forma, perché `i`, `g`, `s` sono anche nomi veri, ma dalla
  **posizione**, che la maschera sa dire alla lettera; e lo **IIFE che espone
  il globale col nome del suo parametro** (`global.dwGrafici = api`) invece che
  con la parola `window`.
  ⚠️ **E le due stesure sbagliate restano scritte nel file, perché qui il
  rischio è la CECITÀ**: quell'elenco alimenta tutte e quattro le domande.
  Elencando per nome le scritture del globale entravano `_larg` e `_t`, che
  sono `var self = this`; prendendo ogni `function(x){` per uno IIFE entravano
  `className` e `textContent`. Derivando invece lo IIFE **più esterno**:
  **2 nomi in più in tutto** su 327 già legati.
  ⚠️ **E una riga che avevo scritto era falsa, corretta prima di lasciarla**:
  «nei moduli ci pensa `import-esistenti`». No — quello verifica il verso
  **opposto** (che un nome importato esista dall'altra parte). ⏱️ **I moduli
  restano fuori dalla quarta domanda e nessun altro controllo li copre**:
  dichiarato nel riepilogo invece che taciuto.
- [x] ✅ **La quarta domanda anche nei MODULI** (`bad3fc4`), cioè il buco
  dichiarato un'ora prima. `nomi-liberi` **19 → 22 prove**, e la strada dai
  **67 allarmi allo ZERO** è stata tutta di **righello**, nessuno di prodotto:
  1. i **parametri dei metodi abbreviati** — `nomiLegati` legava il **nome**
     del metodo e non i suoi argomenti, perché un metodo non ha la parola
     `function` (11 nel solo SDK), e non si vedeva perché le prime tre domande
     un parametro non lo incontrano: non si chiama e non sta in un `${…}`;
  2. le **ri-esportazioni** — `export { A, B } from "…"` non dichiara e non
     usa, **inoltra** (6 in Campo);
  3. `globalThis` e `self` mancanti fra i globali, e `self` è il globale di un
     **service worker**, dove `window` non esiste (5 in `genesi-sw.js`);
  4. il **valore di default che tronca l'elenco dei parametri**: con `[^)]*`
     la cattura finiva sulla parentesi di `new Date()` e tutto quello che
     veniva dopo restava libero (`preavvisoGiorni` ×10, `semestre` ×4) — otto
     dei nove ultimi.
  ⚠️ **Il costo della stretta è misurato e dichiarato, non arrotondato**:
  entrano **24 nomi su 10.711** già legati, in 4 file. Diciannove sono
  parametri veri, tre sono cifre, `null` è già una parola chiave: resta **una
  sola cecità vera**, `getFullYear`, scritta accanto al codice.
  ⚠️ E due inciampi che valgono più della correzione: la suite **non finiva
  più** (due `\s*` separati da gruppi opzionali che mangiano spazi — con
  `[ \t]` torna lineare), e il **primo soggetto della controprova era
  sbagliato** (`SOGLIA_TURNI` in `terra-data.js` non è dichiarato, sta in una
  ri-esportazione): a fermarlo è stata la riga «l'iniezione non ha sostituito
  niente», che è lì apposta.
- [x] ✅ **Tolte 191 `git worktree` morte** (3 GB liberati). Non è
  manutenzione oziosa: una di quelle — `giro-copia-7002`, su un commit
  vecchio — era la cartella che un `python3 -m http.server` **sopravvissuto al
  riavvio del contenitore** stava ancora servendo sulla porta 8823 da **7 ore
  e 52 minuti**. Il giro nuovo si è fermato da sé («gli ho chiesto il mio
  contrassegno e mi ha risposto niente») invece di misurare la copia di
  qualcun altro: la difesa scritta in CLAUDE.md ha funzionato alla lettera.

- [x] ✅ **La QUINTA domanda: un nome importato e mai usato** (`ed444ea`),
  cioè il **verso opposto** delle prime quattro — non «questo nome esiste?» ma
  «questo nome, che esiste, serve a qualcuno?». **990 import su 21 file, 59
  inerti.** Non è un errore duro: un import inutile è **inerte**. Il danno è di
  lettura e **mente sul legame fra due file** — chi apre la pagina di Terra
  crede che usi `SOGLIA_TURNI`, chi tocca `terra-data.js` crede di avere un
  consumatore in più. Stessa famiglia dell'**eccezione che non serve più** di
  `sonda-vuoto`. ⚠️ **Il righello sbaglia nel verso giusto, ed è una scelta**:
  legge su **tutto** il testo e non sul codice mascherato, così se sbaglia dice
  «è usato» — il verso giusto per una domanda che propone di **cancellare
  righe**; la controprova prova tutt'e due i versi. ⚠️ **E il primo sospetto è
  stato verificato invece che creduto**: Flotta importa `statoScadenzaMezzo`
  senza usarlo e sembrava la **copia debole** di CLAUDE.md — non lo è, la
  pagina usa `scadenzeOrdinate`, che quello stato lo calcola dentro. Sono
  **pulizia, non un difetto**, e dirlo evita di mandare il cantiere dopo a
  cercare una cosa che non c'è. ⏱️ Resta **misura** finché le 59 righe non sono
  tolte: è lavoro sulle **pagine**, e va fatto col giro del browser fermo.

- [x] ✅ **I 34 punti di decisione dello strumento, e tre numeri veri nei
  documenti** (`2116de4`). Il buco della freccia l'avevo trovato **per caso**:
  vuol dire che gli altri, se ci sono, aspettano il **prossimo caso**. Adesso i
  punti in cui `mascheraCodice` deve decidere qualcosa sono interrogati uno per
  uno con la risposta giusta accanto — **34**. ⚠️ **Esito onesto: nessun buco
  nuovo, 34 su 34.** Il valore non è quello che ha trovato oggi, è che da
  domani nessuno dei 34 si può riaprire in silenzio; e **sa fallire** (33/34
  sul tokenizzatore di prima). Le due prove nuove hanno fatto invecchiare i
  documenti **nello stesso istante** (2.307 → 2.309) e `numeri-nei-documenti`
  ha fatto cadere il giro: ha funzionato come deve. Aggiornandoli, due cose che
  nessuno guardava: in `DEVELOPMENT.md` **gli addendi non tornavano** (1890 +
  297 + **63** + 32 + 9 + 8 = 2299, non 2307), e in `DECISIONI_WEEKEND.md`
  c'era «**19** banchi che aprono le pagine» dove sono **153** — vecchio di un
  **ordine di grandezza**, perché l'elenco `BROWSER` del controllo ne guardava
  **due su tre**, e il documento fuori elenco è proprio quello che si apre per
  **decidere**. ⛔ **Un numero è sorvegliato solo dove il controllo ARRIVA, e
  l'elenco di dove arriva va guardato quanto il numero.** ⚠️ E il conto dei
  banchi l'ho chiesto al file che lo sa: con una regex mia ne trovavo **143**,
  dieci in meno — il righello più debole era di nuovo il mio.

- [x] ✅ **Le due viste del tokenizzatore devono continuare a essere due**
  (`d8a47f4`). `CLAUDE.md` dice da tempo che i tokenizzatori sono **due e vanno
  scelti**; dal 31/07 leggono la **stessa** classificazione — la cosa giusta,
  ed è anche quella che rende possibile il guasto peggiore: se una delle due
  finisse per comportarsi come l'altra, **tutte** le regole sui TESTI
  diventerebbero cieche e continuerebbero a rispondere «nessuna violazione».
  **Nessuna prova lo sorvegliava.** La prova non guarda com'è scritto il codice
  — quello cambia — ma **che cosa sopravvive**: la stessa parola in tre posti
  (stringa, commento di riga, commento di blocco) dev'essere vista **0** volte
  dalla prima vista e **1** dalla seconda; se i due numeri diventano uguali, le
  viste si sono fuse. `run-stile` **299 → 300**, e i tre documenti seguono
  nello stesso commit (2.309 → **2.310**) perché la prova nuova li fa
  invecchiare nell'istante in cui esiste.

- [x] ✅ **`sw.js` rotto passava il giro intero — chiusi i moduli a sé stanti**
  (`c71ea57`). ⛔ **Misurato, non supposto**: rotto `sw.js` con un
  `const rotto = ;` su una copia staccata, il giro `node` ha risposto **23
  comandi, 0 caduti, uscita 0**. Un errore di sintassi **duro** nel **service
  worker del core** — che va in produzione a ogni merge e tiene la cache della
  PWA — passava la verifica «sulla copia di quello che si committa», e lo
  trovava solo la CI **dopo** il push. È la regola scritta nell'intestazione di
  quel file stesso, trovata violata un'altra volta. ⚠️ **«Lo nomina» non vuol
  dire «lo compila»**: il primo controllo era un `grep` dei nomi dentro le
  suite e diceva che `sw.js` era «nominato da `nomi-liberi`» — vero e
  irrilevante, lo legge come **testo**. I moduli dati erano davvero coperti
  perché `run-kpi` li **importa**. La differenza non si vede da un elenco di
  nomi: si vede **rompendo il file e guardando chi se ne accorge**. ⚠️ L'elenco
  è **derivato** (service worker, funzioni, moduli condivisi e dati per
  convenzione), non ricopiato da quello della CI. ⛔ **E la prima stesura della
  controprova scriveva sul modulo VERO**: avrebbe funzionato, ma sarebbe stata
  una trappola armata a ogni commit, perché il giro `node` si lancia **proprio**
  mentre il giro del browser cammina. Ora l'iniezione va in una cartella
  temporanea. Costo: **0,3 secondi**; 19 moduli compilati, controprova 14/14
  pagine e 19/19 moduli.

- [x] ✅ **Le regole di sicurezza si possono provare QUI, e il numero era 58
  invece di 68** (`a5dca00`). Il comando scritto in `CLAUDE.md` sbagliava due
  volte: dava `emulators:exec … "npm test"` (che qui **non parte**) e diceva
  «19 test», che è il conto dell'**SDK**. Misurato lanciandolo:
  `--only firestore` + `node run.mjs` → **68 prove, 0 fallite**, cioè la
  **barriera multi-tenant** — il muro fra aziende concorrenti — **verificabile
  prima del push, e nessuno lo faceva**; `--only firestore,auth` conferma SDK
  **19** e primo avvio **8**. ⛔ L'emulatore delle **funzioni** non parte:
  chiede la rete e la politica del contenitore la nega — quindi `npm test`
  intero fallisce **non per un difetto nostro**, e le 21 prove sulle funzioni
  restano solo in CI. Detto invece che lasciato credere che «l'emulatore non si
  possa usare». ⛔ E **58 → 68** in tre posti, totale emulatore **106 → 116**,
  con dichiarato **quale addendo non è stato rimisurato e perché**.
  ⛔ **E la quarta forma di invecchiamento colta sul fatto un'ora dopo averla
  scritta**: `DEVELOPMENT.md` diceva ancora «il numero da citare resta 2.251» e
  «il giro completo esegue 2.474» mentre il titolo sopra diceva già 2.310 — il
  controllo sorveglia il **totale**, non la prosa che lo spiega. Rimisurato:
  sei suite **2.310**, giro completo **2.694**, e **ogni** addendo della nota
  era vecchio (sintassi 15 → 34, import 134 → 140, nomi liberi 7 → 24).

- [x] ✅ **`giro-sicurezza`: un comando solo per la barriera fra aziende
  concorrenti** (`40640da`). La scoperta dell'unità prima era scritta in un
  checkpoint, cioè in un posto che si dimentica: ora è un comando che alza
  l'emulatore da sé e prova **95 casi** (68 regole di sicurezza, 19 SDK, 8
  primo avvio), tre giri su tre. ⛔ **Dichiara quello che non ha guardato,
  sopra il riepilogo e non in fondo**: `run-fns.mjs` (21) vuole l'emulatore
  delle funzioni, che qui non parte. ⛔ **E se `firebase` o `java` non
  rispondono si ferma dicendolo (uscita 2)** invece di stampare «0 caduti», che
  sarebbe il verde più falso che ci sia. Controprova nei due versi: una suite
  **inesistente** → «non ha girato», una suite che **gira e fallisce** → ✗ col
  conto vero, tutt'e due 0 su 1 e uscita 1. ⚠️ Il conto si legge dalla **riga
  di riepilogo della suite**, non dall'uscita del processo: un processo può
  uscire 0 anche senza aver provato niente.
  ⏱️ **AGGIORNATA IL 13/08 — e la riga «non ho guardato» che dichiarava era
  FALSA.** «`run-fns.mjs` (21) vuole l'emulatore delle funzioni, che qui non
  parte» non era vero: l'emulatore parte, e le 21 cadevano con
  `functions/not-found` perché `apps/deepwork-id/functions/node_modules` era
  **vuota**. Un `npm ci` e sono **21 passati, 0 falliti**. Il giro adesso ne
  prova **quattro su quattro, 123 prove** (75 · 19 · 8 · 21; ⏱️ 139 dal 05/09 notte, regole a 91) e l'elenco `FUORI`
  è **vuoto** — tenuto come riga, non cancellato, così il conto si vede.
  ⛔ Due cose imparate scrivendolo, tutt'e due della famiglia «lo strumento, non
  il mondo»: in un contenitore fresco `firebase` **non è sul PATH** (adesso si
  ripiega su `npx --yes firebase-tools@13`, e lo **dichiara** quando lo fa); e
  senza le dipendenze il giro **si ferma dicendo quale `npm ci` lanciare**
  invece di stampare ventuno rossi che sembrano difetti del prodotto —
  controprovato togliendo la cartella: **uscita 2, niente provato**, e col
  ripristino 123 di nuovo.

- [x] ✅ **Sentinella è il primo documento ad arrivare a ZERO di arretrato**
  (`ca99a55`). **Riverificato, non ridatato**: zero occorrenze su 34 termini nel
  diff dei 12 commit (622 righe aggiunte), e la riga a metà sulla
  certificazione rimisurata sui file interi (`61672`, `matricola`, `serial`… →
  0 ciascuno). L'unico commit che morde ha aggiunto quattro funzioni, nessuna
  delle quali costruisce una cosa dichiarata assente. **Arretrato 12 → 0**,
  totale delle sei app **71 → 59**, «mordono» 16 → 15. ⚠️ **E la prima
  riverifica l'ho sbagliata io**: senza confini di parola `LoRa` combacia con
  «co·lora·to», `API` con «C·API·TO», e tutte e 50 le `m/s` sono `mm/s` —
  l'unità della PPV. Cinque falsi allarmi su cinque, **il righello**. Scritto
  anche nel documento, perché una riverifica fatta male manda a lavorare su
  mancanze immaginarie.

- [x] ✅ **Terra è il secondo documento a zero — arretrato 71 → 46 in due
  unità** (`2d292ad`). Terra aveva il caso più insidioso: 13 commit e **cinque
  che mordono**, il numero più alto delle sei. Quei cinque hanno costruito sei
  funzioni e un bottone «Scarica rilievi (CSV)», e **nessuna** è una delle
  quattro cose dichiarate assenti. **Zero occorrenze su 11 termini in 815 righe
  aggiunte**; sui file interi restano quattro parole, tutte estranee (`fill` è
  l'attributo SVG, `taglio` è la classe CSS `dwg-taglio`, `riempimento` un
  commento sulla barra, `floating` la frase «floating-point number»).
  📊 **Arretrato 71 → 59 → 46, «mordono» 16 → 10, documenti a zero 0 → 2 su 6.**
  ⚠️ E la lezione dei **confini di parola** pagata su Sentinella è servita
  subito: senza, `pit` e `cut` sarebbero entrati in decine di parole.

- [x] ✅ **Flotta è il terzo documento a zero — arretrato 71 → 38 in tre unità**
  (`c292bd9`). Era la più economica delle quattro rimaste, e **il perché è
  un'informazione**: **zero commit che mordono** su otto — in quell'intervallo
  Flotta ha cambiato **come** dice le cose, non **quali** cose sa fare. Sul
  diff due sole occorrenze, tutt'e due `fattura` e tutt'e due **prosa** (un
  commento e la nota di un rifornimento della dimostrazione): nessun **legame**
  fra fattura e ordine di lavoro. Sui file interi `km` → **0**, che è la prova
  diretta della riga sui piani a chilometri; `budget` → 1, ed è un commento.
  📊 **Arretrato 71 → 59 → 46 → 38; tre documenti su sei a zero.**

- [x] ✅ **L'arretrato dei sei documenti di ricerca va a ZERO** (`237c02b`),
  chiudendo Campo, Conti e Scudo. `documenti-invecchiati.mjs` dichiarava **71
  commit** «per essere visto scendere»: adesso dice **0, di cui 0 che
  mordono**, per tutti e sei — la prima volta da quando il conto esiste.
  📊 **71 → 59 → 46 → 38 → 29 → 15 → 0**; «mordono» 16 → 0; documenti a zero
  0 → **6 su 6**. ⚠️ Due righe di Conti si sono mosse **intorno** senza
  spostarsi, e sta scritto (la pesa: «si digitano» adesso è stretto, una pesata
  può entrare da un file; l'SDI: il codice destinatario viaggia anche nel CSV,
  ma `FatturaPA` e `p7m` restano a zero). ⛔ **E una prova è invecchiata per la
  SECONDA volta sulla stessa riga** di Scudo («gli export CSV sono quattro» →
  cinque): il verdetto regge, ma quel conto scade a ogni export nuovo, cioè
  **è il numero sbagliato da scrivere** — la riga vive del `grep` su
  `xlsx|excel|jspdf`, che dà zero anche oggi.

- [x] ✅ **Anche la SOMMA SCRITTA deve fare il totale** (`2d905ff`). Il
  controllo sugli addendi c'era, ma leggeva **una notazione sola**: quella a
  parole di `STATO_PRODOTTO.md`. La forma **aritmetica** di `DEVELOPMENT.md`
  («1890 + 300 + 71 + 32 + 9 + 8») non la guardava nessuno — e ci stava dentro
  un difetto vero: «1890 + 297 + **63** + 32 + 9 + 8» fa **2299**, non i 2307
  dichiarati due parole prima. ⚠️ **L'ho trovato a occhio, cioè per fortuna e
  non per controllo.** Stessa lezione dell'elenco `BROWSER` che guardava due
  documenti su tre, in un'altra veste: qui il controllo non arrivava per una
  differenza di **notazione**. La controprova rimette il difetto vero (71 → 63)
  e pretende **almeno cinque addendi**, perché una catena letta a metà
  tornerebbe «a posto» sommando due numeri. 24 → 26 prove.

- [x] ✅ **L'elenco dei MODULI di `run-stile` non era confrontato con niente**
  (`577b5cf`). `SUPERFICI` ha la sua guardia dal 03/08; `MODULI` no, ed è
  scritto a mano **nello stesso file, dieci righe più in là**. Al primo colpo:
  **tre moduli condivisi fuori da ogni regola** — `deepwork-id-client/index.js`
  (l'SDK da cui passa ogni accesso ai dati), `dw-tema.js` (il motore dei temi,
  proprio dove le regole del colore avrebbero più da dire) e `dw-fluido.js`.
  Aggiunti: 300 → 309 prove e **nessuna cade**. ⚠️ **Il risultato onesto è che
  lì dentro non si nascondeva un difetto** — il punto è che per trovarlo
  bisognava **avere l'idea di guardare**, e la guardia toglie quel bisogno.
  Controprova: tolto `dw-tema.js`, il controllo cade e lo **nomina**.
  ⚠️ Terza volta stanotte per la stessa lezione (`BROWSER` due documenti su
  tre, la somma scritta, questo elenco): **un elenco scritto a mano si accorcia
  da solo**. E i numeri sono stati **rimisurati**: 2.320 e 2.589 — il mio conto
  a mano dava 2.588, il +1 era `import esistenti` che conta per file.

- [x] ✅ **Dichiarata l'altra metà del perimetro della copertura** (`23dcd43`).
  Il censimento diceva già che Genesi resta fuori; **cinque moduli condivisi**
  no — quindi «703 su 703, tutte al 100%», il numero che finisce nei documenti
  del fondatore, si leggeva **più largo di quello che è**. La ragione è tecnica
  (legge gli `export` ESM, e quei cinque espongono globali o sono una classe) e
  **non sono scoperti**: adesso è scritto **dove** sono provati.
  ⚠️ **Una ragione tecnica non dichiarata è indistinguibile da una
  dimenticanza** — ed è per questo che un'ora prima tre moduli erano fuori da
  ogni regola di `run-stile` senza che nessuno lo sapesse. ⚠️ E due risultati
  **negativi** scritti come i positivi: `genesi-formato.js` era già nel
  censimento (sembrava il candidato più probabile), e `run-kpi` e
  `import-esistenti` il disco lo leggono già.

- [x] ✅ **`classi-orfane`: l'elenco delle pagine si deriva dal disco — ne
  perdeva quattro** (`f77a45a`). `run-stile` ha la sua guardia dal 03/08 e quel
  giorno trovò quattro pagine dimenticate, «**due che l'utente apre davvero**».
  Qui la guardia non c'era e mancavano **le stesse due**
  (`non-autorizzato.html` e il portone di Genesi): la correzione era stata
  fatta in un file e non nell'altro — **la copia debole applicata a un elenco**.
  12 → **14 pagine**, 1.152 → **1.184 classi**, **zero morte**; la controprova
  scala (14 iniezioni su 14). ⚠️ E per la quarta volta stanotte **il righello
  sono stato io**: un `grep` che pretendeva un prefisso di cartella mi ha
  nascosto che il **core** era già nella lista.
  📊 Filo delle tre unità sugli elenchi a mano: `BROWSER` perdeva 1 documento su
  3, `MODULI` 3 moduli condivisi, `PAGINE` 2 pagine vere.

- [x] ✅ **`leggi-giro`: il lettore che separa il rosso VOLUTO da quello VERO**
  (`087ef5b`). In un registro da cinquemila righe le due specie di rosso si
  scrivono uguali, e il 07/08 questo è costato **due volte in due ore**. La
  cura era già metà fatta — `tutti.mjs` dichiara nell'intestazione quali
  passate sono controprove — ma **mancava chi lo leggesse**. Questo legge la
  **dichiarazione**, non le parole, e mette **prima** le righe «non ho
  guardato». Provato sul registro vero: **42 passate, 369 KO voluti tenuti
  fuori, 4 KO veri, 49 righe cieche**; e dichiara il registro **tronco** quando
  manca la riga d'uscita. Controprova sulle due trappole vere (la
  sotto-intestazione a sei uguali, il KO dentro una controprova).

- [x] ✅ **I soggetti del modo erano TRE, e il commento diceva DUE**
  (`b646f9e`). Primo KO del giro raccolto, e più interessante di come sembrava.
  `--live` fa credere a Campo di essere in produzione e iniettava il modo in
  **due** posti; dal 06/08 sono **tre** (c'è anche il **nome del file**). Il
  commento del banco diceva testualmente «I SOGGETTI SONO DUE» proprio mentre
  ne mancava uno. Effetto **doppio e in direzioni opposte**: nella passata
  normale accusava il prodotto per il marchio che il prodotto mette di
  proposito; nella passata `--live` **non poteva accorgersi** se il nome
  smettesse di obbedire al modo — «i fogli escono puliti» detto avendo guardato
  **due vestiti su tre**. Corretti tutt'e due, e l'asserzione è **più giusta,
  non più permissiva** (uguaglianza esatta nei due versi, non un suffisso).
  35/35 in entrambe le passate, iniezioni «come live» **6 → 9**. ⚠️ Il prodotto
  non è stato toccato: mancava chi lo verificasse.

- [x] ✅ **La riga accusava il prodotto per una CORREZIONE del prodotto**
  (`3a2fc27`). Secondo KO del giro: l'asserzione portava dentro `/56/` e
  `/su 12/`, e la frase è cambiata **di proposito** con `f108ef0` («"0 mc" dove
  nessuno aveva misurato») — cioè il banco ostacolava una correzione fatta in
  nome del **principio del fondatore**. ⚠️ E il `56` era **peggio**: un numero
  atteso scritto a mano. **Quattro righe più in basso lo stesso file fa già la
  cosa giusta** («i due numeri si prendono dai due posti e si confrontano»): la
  riga sbagliata stava **sopra** quella giusta. Adesso prova il **significato**
  — quanti fori, e la riserva dichiarata con «almeno». Provato che distingue su
  cinque casi, e **accetta anche la frase vecchia** (non ho pinnato la nuova al
  posto di quella vecchia). 67 passate, 0 cadute; prodotto non toccato.

- [x] ✅ **«Responsabile da assegnare» detto a una lettura fallita** (`48450a2`).
  Difetto **vero nel prodotto**, ed è il filo della settimana nella sua forma
  più pura: un'etichetta tranquilla dove non è stato misurato niente.
  In Sentinella il responsabile di un'azione correttiva si ricava cercando il
  suo id nell'elenco dei lavoratori che arriva **da Scudo**, e il ponte diceva
  `read("lavoratori").catch(() => [])`: una lettura fallita — rete, permessi,
  l'altra app non raggiungibile — diventava **«non c'è nessuno»**. Misurati i
  tre stati affiancati, due erano **indistinguibili**:
  · Scudo letto e il responsabile c'è → «responsabile Mario Rossi»
  · Scudo letto e davvero non c'è nessuno → «responsabile da assegnare»
  · **Scudo NON letto** → «responsabile da assegnare» ⛔ **falso**: quell'azione
    un responsabile ce l'ha, e chi legge la riga può riassegnarla a un altro.
  Adesso il ponte dichiara la bandiera `leggibile` e `descriviResponsabile` la
  **legge** (regola 20: una non-misurabilità che non legge nessuno non protegge
  niente): la frase diventa «responsabile assegnato, il **nome** non si legge da
  Scudo» — e si stampa in **neretto**, perché è un non-so, non un fatto. Quarto
  stato che prima non esisteva: id presente ed elenco leggibile ma persona non
  trovata → «non più in anagrafica», che non è «da assegnare» perché qualcuno
  era stato scelto. E la modale non toglie più il campo in silenzio: dice
  perché non si può assegnare da qui.
  Prove: run-kpi **1908 → 1910**, controprova che morde (rimesso il vecchio
  comportamento: «atteso false, ottenuto true»), file ripristinato da una copia
  `cp`. Scatti **guardati** sui due stati, con la schermata visibile dichiarata
  (`page-dash`): lo stato B in dimostrazione **non si raggiunge premendo i
  bottoni** — non si sceglie un nome da un elenco che non si legge — quindi il
  record lo costruisce la pagina e la sonda gli aggiunge l'id, che è esattamente
  ciò che in produzione lascia un'azione aperta quando Scudo era leggibile e
  adesso non lo è. Limite dichiarato: in dimostrazione Scudo non si interroga
  affatto, quindi la frase che si vede sempre è quella del **non leggibile**.

- [x] ✅ **In Scudo «da assegnare» copriva anche chi non è più in anagrafica**
  (`079ebe3`). Nata da una riga di ricerca che era **falsa** — diceva che
  un'azione senza responsabile «appare in lista senza che nessuno sappia che è
  un buco», e invece Scudo scriveva già «responsabile da assegnare» in due
  punti. Aprendola per verificarla è saltato fuori il difetto vero, che è
  **l'opposto**: non l'azione *senza* responsabile, ma quella **con** un
  responsabile che dall'anagrafica è stato tolto. Percorso ordinario, misurato
  premendo i bottoni: si rimuove un lavoratore, le sue azioni restano con l'id
  dentro, e da quel momento dicono «da assegnare» — cioè *nessuno se ne
  occupa*, di un'azione che un responsabile ce l'ha.
  **Quattro copie della stessa domanda**, nessuna delle quali conosceva quello
  stato: le urgenze del Quadro, l'elenco delle azioni, le due righe delle
  ispezioni (dove il responsabile **spariva** dalla frase invece di dichiararsi),
  lo scadenzario — e la **quinta nel CSV**, che è il foglio che va all'ispettore.
  La decisione adesso è una sola e sta in `shared/dw-ponti.js`
  (`statoResponsabile`, cinque stati); la **frase** resta di ogni app, perché
  Sentinella nomina Scudo — lo legge da fuori — e Scudo no.
  ⛔ E la **causa** è dichiarata prima: la finestra che chiede conferma della
  rimozione elencava le scadenze e taceva sulle azioni e ispezioni di cui quella
  persona è responsabile. Adesso le conta e dice che restano senza responsabile
  in anagrafica — è l'ultimo momento in cui si possono riassegnare.
  Verifiche: `run-kpi` **1910 → 1912**, controprova che morde in **tre** prove;
  scatto **guardato** con le due frasi diverse **nella stessa schermata** («da
  assegnare» su a3, «non più in anagrafica» su a1 e a4), e il **CSV scaricato e
  aperto** che dice le stesse parole dello schermo. ⚠️ Un difetto è stato
  trovato **nel mio stesso testo** dallo scatto e non dalla rilettura: «1
  ispezione non ancora **chiuse**».

- [x] ✅ **L'arretrato dei sei documenti torna a ZERO — 11 commit e 2 ⛔ in
  un'unità sola** (`57b6ca3`). È la direttiva 7 che funziona come deve: i due
  ⛔ erano lì **per due modifiche mie di poche ore prima**, e chi chiude un'unità
  aggiorna il documento che quell'unità tocca — se no il conto sale da solo e
  chi lo legge non sa più se guarda un ritardo o rumore di fondo.
  Riverificato **per davvero**, non incollando una data (la suite la
  rifiuterebbe, ma la suite guarda le date e non le righe — la lettura è mia):
  · **Scudo** `924c442`→`079ebe3`: 1 commit, morde, **una** funzione nuova
    (`etichettaResponsabile`). I sei verdetti «confermato assente» reggono, con
    le ricerche rifatte — zero `xlsx`, `excel`, `jspdf`, `notific`,
    `versionamento`, `offline` sui file di oggi **e** sulle 93 righe aggiunte.
    E il conto degli export, la riga già scaduta **due volte**, resta **cinque**
    — ricontato aprendo i nomi dei file, non a memoria: quest'unità ha cambiato
    *che cosa c'è dentro* una colonna, non *quanti file escono*.
  · **Sentinella** `db04ac5`→`079ebe3`: 9 commit, uno morde, **una** funzione
    (`descriviResponsabile`). Nessuna delle tredici confermate la riguarda, e
    non a occhio: quelle parlano di **condizioni della misura**, di **come esce
    il documento** e di **quanto ci si mette ad accorgersene**. Una funzione che
    sceglie una frase non costruisce niente di tutto ciò.
  · **Terra** `8583a0b`→`57c78cf`: 4 commit, **nessuno morde**, +18 righe — un
    inchiostro alzato per il contrasto, un `m³` avvolto nella sua `<span>`, il
    passaggio ad `applicaPercorsi`. Zero funzioni nuove, zero verdetti mossi:
    era **rumore**, e valeva la pena scriverlo perché smettesse di sembrare
    ritardo.
  Misura: **arretrato 11 → 0 commit, 2 ⛔ → 0**, tutti e sei ✓.

- [x] ✅ **Un giro lungo non diceva quanto era vecchio, e stavo per riaprire
  cinque difetti chiusi** (`237fd67`). Successo **di persona**, ed è il modo
  in cui questa riga vale più della correzione. Il giro del browser lanciato
  stamattina — cinque ore e mezza — dichiarava **cinque contrasti sotto soglia**
  fra core e Flotta: `.login-msg` 4,10 · `.sync-badge.offline` 3,75 ·
  `.btn-danger` 3,89 · `.photo-del` 4,01 · `.chk-cr` 3,90. Tutti **veri**, e
  tutti **già chiusi** da `5d57cbc` — **trentotto minuti dopo** il commit che
  quel giro attesta, cioè quasi cinque ore prima che io leggessi il registro.
  Ero a un passo dall'aprire un cantiere su difetti che non esistono.
  ⛔ Il dato c'era già e non veniva sottratto: `tutti.mjs` scrive nella prima
  riga il commit su cui gira. Adesso `leggi-giro.mjs` apre con una **sezione 0**
  — prima ancora delle righe «non ho guardato» — che dice di quanti commit il
  branch è andato avanti **e quanti di quelli toccano le superfici misurate**
  (core, app, `shared/`). Su questo registro stampa: *«attesta `c3888fe`, il
  branch è avanti di 55 commit, di cui **20** toccano le superfici misurate»*.
  Un pomeriggio di soli documenti non fa più sembrare vecchio un giro fresco.
  Controprova nei **tre** versi che contano — vecchio, fresco (`HEAD` → 0 e 0),
  e **non lo so** quando il commit non è nella storia, invece di uno zero
  tranquillizzante. Provata contro il difetto rimesso: fallisce con «*un commit
  che non esiste dovrebbe dare «non lo so», non un numero*».
  ⚠️ E la controprova è stata **registrata in `npm test`**: una guardia che non
  gira è la stessa cosa di una guardia che non c'è, e questo file è pieno di
  quella lezione.

- [x] ✅ **La dichiarazione di controprova era un'etichetta su una riga, e non
  bastava** (`23712e6`). Trovato **leggendo il registro con lo strumento appena
  scritto**, che è il modo in cui doveva andare. Il runner dichiara «qui sotto
  il rosso è quello VOLUTO» subito dopo la **propria** intestazione — ma molti
  banchi stampano una **propria** intestazione a otto uguali, e da lì in giù la
  dichiarazione non copre più niente: i KO voluti tornano a leggersi come
  difetti veri. Successo davvero: `struttura di Genesi · controprova`
  dichiarava, poi il banco apriva «Genesi: la struttura è quella del core? ·
  controprova» e i suoi **quattordici** KO voluti finivano fra quelli veri.
  È la **terza** volta che questa famiglia morde, e la cura del 07/08 valeva
  solo per i banchi che non si intestano da sé.
  Adesso `tutti.mjs` **chiude** la dichiarazione e il lettore la legge come un
  **intervallo**. L'ereditarietà finisce alla chiusura — ereditare per sempre
  dipingerebbe di «voluto» tutto il resto del giro, che è il difetto opposto e
  peggiore: provato nei due versi.
- [x] ✅ **E l'asserzione sull'età era vera in casa e falsa in CI** (`23712e6`).
  La CI è caduta sul commit precedente, e **aveva ragione**: pretendevo che
  `HEAD~5` desse esattamente **5**, e in CI ha dato **1407**. Causa: GitHub non
  prova il branch, prova il **merge** del branch col ramo di destinazione, e da
  un commit di fusione `HEAD~5..HEAD` raccoglie anche tutto il secondo genitore.
  **Riprodotto in casa** su un commit di fusione vero (`5a4c5b6`): **126**
  invece di 5 — cioè la causa è misurata, non dedotta. Adesso si prova una
  proprietà vera dappertutto e non tautologica: il conto **cresce** andando
  indietro, e non è mai zero per un commit che non è HEAD; e il caso «storia
  corta o clone superficiale» si **dichiara** invece di sparire.
  ⚠️ È la regola «verde in casa, rosso in CI» in una veste nuova: le altre due
  volte erano gli **scrittori** diversi (un trigger assente in casa) e
  l'**ordine** di due eventi; questa è la **forma della storia di git**. La
  domanda da farsi resta la stessa: *sotto un ambiente diverso, che forma ha
  lo stato su cui sto scrivendo un'asserzione?*

- [x] ✅ **Tre iniezioni di controprova erano SCADUTE: puntavano a codice che
  non esiste più** (`6b9d419`). Famiglia nuova, e il denominatore è misurato:
  **174 iniezioni in 20 banchi, 3 che non trovavano più il loro pezzo → 0**.
  Una controprova con l'iniezione scaduta non fa rumore: il file resta **sano**,
  il banco «non distingue», e la riga che lo dice — «*1 non hanno trovato il
  loro pezzo: la controprova vale meno di quello che sembra*» — sta in fondo a
  un registro di cinquemila righe. È la **terza delle cinque cause** di «non
  distingue», quella in cui non si tocca né la prova né il codice.
  E la causa di tutte e tre è la stessa, ed è **buona**: il prodotto è
  migliorato e l'iniezione è rimasta indietro.
  · `genesi-numeri-tranquilli`: cercava `const _prov = (_st.fonte==='sito' && …)`
    scritto a mano nella schermata; il 03/08 quella decisione è passata a
    `provenienzaPpv` perché il **foglio stampabile** non ce l'aveva. Ora 7/7
    iniezioni, **18** prove cadute, uscita 0 (prima 6/7 e uscita 1).
  · `core-documenti-che-escono`: cercava la `m` **nuda**, e le unità sono state
    avvolte in `<span class="u">` dal cantiere delle unità sotto le maiuscole.
    Ora 15/15, **29** cadute, uscita 0; passata sana **67/0**.
  · `genesi-foglio-in-cava`: cercava la riga della base PPV scritta per esteso,
    diventata la funzione `_ppvBaseHtml` perché la usano in due. Ora 6/6,
    **12** cadute, uscita 0; passata sana **35/35**.
  ⚠️ **E il primo righello sbagliava**, con il segno di sempre — un difetto
  identico in tre righe dello stesso banco: leggeva ogni tabella come
  `[cerca, sostituisci]` e `scudo-disegni` usa `[file, cerca, sostituisci]`,
  quindi il **nome del file** finiva nel posto della stringa. Sei allarmi
  diventano **tre veri** appena il righello impara la seconda forma.
  ⚠️ E un secondo censimento — «quali banchi non guardano il modo controprova
  nella riga di uscita» — è stato **provato e scartato**: dava 54 su 66, ma
  molti invertono il verdetto **prima**, dentro `dice()`, e la riga d'uscita non
  deve nominarlo. Misurava la forma, non la sostanza. La lista vera la dà il
  giro, che sta girando.
  ⚠️ Il crollo di `genesi-foglio-in-cava` visto durante la verifica era **della
  mia sonda**: tre banchi di fila sulla **stessa porta**, e il server di prima
  non l'aveva ancora liberata. Da solo: 35/35.

- [x] ✅ **Un'iniezione scaduta adesso la prende una suite, in tre secondi
  invece che in sei ore** (`e26ff87`). Le tre di prima le ha trovate il giro
  del browser — cioè un registro da cinquemila righe letto a mano. Adesso c'è
  `apps/deepwork-id/tests/iniezioni-fresche.mjs`, che **non apre un browser e
  non alza un server**: guarda le stringhe e i file, e gira in `npm test`, cioè
  **prima** del commit. Misura dichiarata: **174 iniezioni sul bersaglio su
  174**, 20 banchi letti, su 32 file di prodotto — e l'elenco dei file è
  **derivato dal disco**, così un'app nuova entra da sola.
  Il banco la cui tabella non si legge da fermi (`scudo-documenti`, la costruisce
  da variabili) è **dichiarato con la ragione**, e l'elenco è **sorvegliato**:
  se diventasse leggibile, o se ne comparisse un altro, il controllo cade — è
  la disciplina di `sonda-vuoto`, un'eccezione che non serve più è un'eccezione
  che nasconde. Controprova: una stringa inventata non deve essere trovata (se
  no il confronto è rotto), e col difetto rimesso il controllo **nomina** il
  banco colpevole.
- [x] ✅ **E QUELL'ECCEZIONE ERA ESATTAMENTE IL POSTO DOVE IL DIFETTO VIVEVA.**
  L'unico banco tenuto fuori — `scudo-documenti`, «la tabella si costruisce da
  variabili» — è stato aperto l'08/08 e dentro c'erano **sei iniezioni scadute
  su ventisei**. Il banco stampava «✔ CONTROPROVA OK», perché le venti rimaste
  bastavano a farlo cadere: il rosso c'era, sembrava tutto a posto, e nessuno
  aveva letto la riga «20/26 difetti rimessi». È la forma peggiore — un
  controllo che passa avendo guardato meno di quello che crede — e la ragione
  è la solita e **buona**: il codice si è mosso perché è migliorato (quattro
  export saliti nel modulo accanto alle funzioni che decidono le stesse cose a
  schermo, un `LAV.find(…)` a mano diventato `etichettaResponsabile`, e le
  parentesi dei parametri delle funzioni freccia).
  Ri-ancorate tutte e sei: **26/26 rimesse, 41 prove cadute** (erano 20/26 e 34).
  E l'eccezione è **tolta, non dichiarata meglio**: le variabili che la tabella
  usa sono costanti di stringa del banco stesso, quindi si leggono e si passano
  all'`eval` come preambolo. Adesso **212 iniezioni su 212, 23 banchi, ZERO
  eccezioni** (erano 174 in 20 con una).
  ⚠️ **E il righello ha rifatto l'errore che sta già scritto qui sopra**, in
  senso contrario: leggeva il terzo elemento come `[file, cerca, sostituisci]`
  (la forma di `scudo-disegni`) mentre `scudo-documenti` scrive
  `[cerca, sostituisci, file]` — sei falsi allarmi, tutti nello stesso banco,
  che è il segno con cui si riconosce di guardare il righello. Adesso non
  indovina la posizione: **chiede ai dati** qual è il percorso di prodotto vero,
  e le due convenzioni si leggono uguali.
  ⚠️ E l'unità è nata da un errore mio, che vale più della correzione: cercando
  i punti d'uscita di Scudo avevo grepato `__usciti` in quel banco, trovato
  **zero**, e concluso «Scudo non ha nessun banco che apra un CSV». Il gancio si
  chiama `__scaricati` e vive 380 righe più in giù. Avevo già scritto **trecento
  righe** di banco nuovo con quella frase falsa nell'intestazione, e l'ho
  buttato: quattro dei cinque punti d'uscita erano già aperti. **Un censimento
  che cerca UN nome risponde «non c'è» con la stessa faccia con cui direbbe la
  verità.**

- [x] ✅ **E QUELLA FRASE, SCRITTA IN FONDO ALLA RIGA QUI SOPRA, DESCRIVEVA IL
  CONTROLLO CHE LA RIGA QUI SOPRA AVEVA APPENA COSTRUITO** *(09/08)*.
  `iniezioni-fresche` cercava `const DIFETTI = [` — **un nome, dentro una
  regex**. Fuori restavano `DIFETTO`, `DIFETTI_MODULO`, `DIFETTI_PAGINA`,
  `DIFETTI_FLOTTA`, `DIFETTI_MOTORE`, `DIFETTO_MODULO`, `INIEZIONI`,
  `COME_LIVE` e ogni tabella scritta come **oggetto** (`DIFETTI = {` per rotta).
  Il conto: **215 iniezioni dichiarate, 296 esistenti** — una su quattro non era
  guardata da nessuno, e il file stampava «zero scadute».
  ⚠️ E si nascondeva meglio di un'eccezione: un elenco dichiarato l'avrei
  riletto (è la disciplina di `sonda-vuoto`, ed è scritta due righe più su), un
  nome dentro una regex **non si presenta come una scelta**.
  **Le tre scadute che c'erano sotto**, tutte per la ragione buona di sempre —
  il codice si è mosso perché è migliorato:
  · `campo-foglio-turno · COME_LIVE`, l'avviso passato a
    `avvisoTestoDimostrazione`: costava **TRE KO fantasma** nel giro del 08/08.
    La passata `--live` serviva la pagina in modo *dimostrazione* e accusava la
    consegna `.txt` di «non dichiarare i dati di esempio» — che li dichiarava,
    perché di esempio lo era davvero. Li avevo riverificati **due volte**
    credendoli prodotto. Adesso `--live` dà **35/0** (era 32/3) e 9 iniezioni.
  · `scudo-frasi-da-uno · DIFETTI_PAGINA`, la frase dell'export cresciuta di un
    ramo in mezzo («di cui N senza nessuna scadenza registrata»). Adesso la
    controprova rimette **17 su 17** e fa cadere 19 prove su 44.
  · `scudo-verifica-periodica · INIEZIONI`, che ha cambiato **file**: il CSV del
    personale è salito nel modulo dati (`csvPersonaleScadenze`). Quel banco la
    saltava in **silenzio totale**, senza nemmeno un conto, e la sua controprova
    diceva «✔ OK» con **2 difetti su 3** rimessi. Adesso 3 su 3, e cadono 7
    prove invece di 5 (il banco serve le iniezioni anche al modulo).
  ⚠️ **La strada senza nomi è stata provata e SCARTATA con la misura**, perché
  nessuno la rifaccia alla cieca: giudicare una tabella dalla **forma** («è una
  lista di coppie di stringhe») dà **9 allarmi di cui 7 falsi** — `COMBINAZIONI`
  di `note-stato` sono classi CSS, `PAROLE` e `PLURALI` sono parole, `GIRI` e
  `LISTE` sono selettori. Quindi il criterio resta il nome, ma **il
  denominatore si dichiara**: le 6 tabelle di coppie fuori dal vocabolario si
  contano e si stampano, così una quarta convenzione compare come un numero
  invece che come silenzio.
  ⚠️ E c'era una **terza convenzione di posizione**, `[nome, cerca, sostituisci]`
  di `salvataggio-offline`, dove nessun elemento è un percorso e il primo è una
  frase in italiano: due falsi allarmi. Quello che tutte e tre hanno in comune è
  che l'iniezione è una coppia **adiacente** — con tre elementi si guarda il
  **penultimo**. E due forme in più: `[cerca, sost, 1]` (le occorrenze attese) e
  la forma a oggetto `{file, da, a}`, che è la più onesta di tutte perché la
  stringa da cercare ha un **nome** e non va indovinata affatto.
  Costo dell'allargamento, misurato **prima** di farlo come pretende la regola:
  **81 iniezioni entrate, 3 scadute vere, ZERO falsi allarmi.**
  Esito: **296 su 296, 44 tabelle in 35 banchi, 0 illeggibili** (erano 215 in
  23). Il fondo dell'asserzione sul denominatore è salito da 100 a **250**: su
  un valore che sale, una soglia bassa è cieca proprio nel verso che rassicura.
  Controprova rifatta rimettendo l'ancora vecchia di `COME_LIVE`: il controllo
  **nomina banco e tabella** e cade.
  ✅ **E LA SECONDA DOMANDA, aggiunta lo stesso giorno: l'ancora è viva — ma è
  viva NEL FILE CHE IL BANCO SERVE?** La prima cerca in qualunque file di
  prodotto, e questo lascia un buco della forma **esatta** che stamattina è
  costata una controprova muta: la riga di `scudo-verifica-periodica` era
  **salita nel modulo dati**, e cercata a tappeto si sarebbe trovata lì e
  dichiarata «viva» mentre il banco non la trovava dove sostituisce.
  Si può chiedere solo dove il bersaglio è **dichiarato** — il percorso nella
  tupla, il campo `file` della forma a oggetto, o la **chiave** dell'oggetto
  per rotta: sono **38 su 296**, quindi è una guardia **parziale** e il numero
  si stampa invece di lasciar credere che valga per tutte.
  ⚠️ Costo misurato prima di scriverla: **zero allarmi nuovi** su 38. Non trova
  niente oggi; chiude una forma che oggi non c'è.
  ⚠️ Provata sul caso storico vero (rimettendo `file: PAGINA` su un'ancora che
  ormai vive nel modulo): la prima domanda dice **✓ viva**, la seconda **✗ non
  lì** e nomina file e riga. È il modo in cui si riconosce che le due domande
  non sono la stessa.
  ⛔ **E una terza strada è stata provata e SCARTATA con la misura**, perché
  nessuno la rifaccia: censire i banchi che **applicano** un'iniezione senza
  dichiarare se l'hanno trovata. Il righello a `grep` dava «2 muti, 36 senza un
  `.replace` riconoscibile» — cioè misurava i **nomi delle variabili**, non il
  comportamento, e 36 identici sono il segno di sempre che si guarda il
  righello. Ma soprattutto la domanda è **già risolta un piano più su**:
  `iniezioni-fresche` gira in `npm test` e controlla **tutte** le ancore contro
  il sorgente vero, quindi un'ancora non può più morire in silenzio per più di
  un commit — che un singolo banco lo dichiari o no. *(Quante siano lo dice il
  comando, non questa riga: `node apps/deepwork-id/tests/iniezioni-fresche.mjs`.
  Erano 296 quando l'ho scritta stamattina, ed è salito nel pomeriggio con i
  banchi nuovi: un numero qui dentro sarebbe già vecchio, e un comando no.)*

- [x] ✅ **La stessa famiglia senza iniezioni: un banco che porta dentro un
  conto della DIMOSTRAZIONE** *(09/08)*. `conti-barre-peso` dava 14 ok e 1 KO,
  e il KO era la **precondizione**: `zeri.length >= 2`, «accanto ci sono fasce
  a zero da confrontare». Quando il banco è nato, «Scaduto oltre 90 gg» e
  «Senza scadenza» erano tutt'e due vuote; poi il commit `069d70e` — *«assente
  non è corrotto: la dimostrazione può mostrare il caso»* — ha messo nella demo
  una fattura **senza data di scadenza**, che è esattamente il caso per cui la
  difesa era stata costruita. Da allora le fasce vuote sono **una**.
  Il prodotto era giusto e lo dicevano già tutte le altre asserzioni: 12 € →
  **3 px**, zero vero → **0 px**, 17 coppie nei pixel del loro rapporto, 0
  collisioni.
  ⛔ **E la correzione NON è «allargare per far passare»** — che qui era a
  portata di mano ed è la trappola scritta nel checkpoint delle 04:54. Il conto
  che serviva davvero è *«lo zero è disegnato zero in modo SISTEMATICO, non per
  caso su una riga sola»*, e non stava lì: sta nella sezione 2, che guarda tutte
  e quattro le liste. Lì il fondo è stato **alzato** da `> 0` a `>= 2` (le righe
  a zero sono **8** e non dipendono da una singola fascia). Nella sezione 1
  resta la domanda diretta, che di vuote ne vuole **una**, e il conto delle
  fasce adesso **si stampa** («1 vuote su 6: Scaduto oltre 90 gg») invece di
  essere una soglia che un dato nuovo fa cadere.
  ⚠️ Verificato che non si perde niente: nella controprova la coppia cade lo
  stesso con una vuota sola — «12 € → 0 px, € 0 → 0 px». Banco **15/0** sano,
  **5 KO** con il difetto rimesso.
  ⛔ La regola che ne esce, ed è gemella di quella delle iniezioni scadute: **un
  banco che porta dentro un numero della dimostrazione invecchia quando la
  dimostrazione migliora, e accusa il prodotto per una cosa che ha fatto il
  prodotto.** Vale per le soglie quanto per le ancore. Si derivano, o si
  stampano accanto al verdetto.

- [x] ✅ **E IL TERZO DELLA GIORNATA È IL PIÙ INSIDIOSO: UN BANCO CHE NON SA
  DISTINGUERE UNA SCENA NON ARRIVATA DA UN PRODOTTO CHE MENTE** *(09/08)*.
  L'ultimo KO di Campo — «disponibilità che non torna» — è caduto **una volta
  su cinque**, con «non compare in `#disp-stato`», e nelle altre quattro è
  passato. Sul commit di adesso, senza toccare niente.
  Ho misurato invece di dedurre: il caso isolato dà **10 su 10**, il banco
  intero **3 su 3**, e nel giro storto la pagina non aveva ancora caricato le
  attività della dimostrazione — quindi lo stato era «non è registrata nessuna
  attività per questo turno» invece della contraddizione. Il prodotto è giusto
  in tutt'e due i rami (`"oltre"` scrive «non calcolabile» col motivo,
  `"non-calcolabile"` scrive «Disponibilità non calcolata» con quello che
  manca): l'ho letto nel reso, non nel sorgente.
  ⛔ **Il segno che l'ha tradito è un numero che nessuno guarda: 82 prove
  invece di 83.** Un caso che cade ne dichiara **una** invece di due — è la
  regola «un banco che crolla dichiara meno prove», qui in versione mite. Senza
  quel confronto avrei aperto un cantiere sul prodotto per la terza volta oggi.
  ⚠️ E questo è il difetto peggiore di tutti e tre, perché è **intermittente**:
  un'accusa falsa che si presenta di rado è indistinguibile da un difetto vero
  quando si presenta, e il giro del browser gira una volta ogni molte ore.
  **La cura**: il caso dichiara una **precondizione** (`pronta`), cioè la cosa
  che deve essere sullo schermo perché la scena abbia senso — qui «N min di
  fermo», il numero che la contraddizione deve superare. Il banco l'aspetta
  fino a 6 s; se non arriva **non accusa**: scrive `⚠️ NON MISURATO`, elenca il
  caso fra le righe «non ho guardato» **prima** dei KO col testo che ha trovato
  davvero, e **esce 1** — un soggetto non misurato non è un soggetto a posto.
  ⚠️ Provata nei due versi (`cp` + ripristino + `diff -q`): con una `pronta`
  che non arriva mai il banco dichiara il caso e **USCITA=1**, con quella vera
  fa **83/0**. La controprova generale continua a cadere come deve.
  ⛔ È la regola di casa applicata a una **scena** invece che a un'iniezione:
  *un'iniezione si verifica dove il programma la legge, non dove l'hai
  scritta.* Qui il programma legge i minuti di fermo del turno, e la scena si
  verifica leggendo che ci siano.
- [x] ✅ **`scudo_azioni_copia.csv` era l'ultimo punto d'uscita che nessun banco
  apriva — adesso Scudo è 5 su 5.** La copia di sicurezza non è il prospetto: il
  prospetto porta lo stato CALCOLATO e la frase dell'origine (che rientrando
  verrebbero ricalcolate sbagliate), la copia i campi CRUDI e il collegamento
  evento → azione, che è quello che un organo di vigilanza cerca. Quattro prove
  nuove (esce, non è lo stesso file del prospetto, non porta il semaforo, non
  perde azioni per strada) e la loro iniezione: la copia che perde un'azione **in
  silenzio**. Banco **80 → 86**, 0 KO.
  ⚠️ **La generalizzazione della regola delle frasi è stata provata e SCARTATA
  di nuovo, e stavolta la decisione era già scritta.** Il banco nuovo accusava
  «Esportati 7 lavoratori e 26 scadenze, di cui 2 senza nessuna scadenza» contro
  28 righe (= 26 + 2), e stavo per allargare `giro.mjs` a una **somma parziale
  qualunque**. Quella strada era già stata misurata e respinta, con la ragione
  scritta accanto all'eccezione: con `[6,3,1]` anche 9 è una somma parziale, e
  l'iniezione di Flotta smetterebbe di essere vista. **Una regola indebolita per
  far passare un caso vale meno di un caso dichiarato** — e una decisione presa
  con la misura va cercata prima di rifarla.
- [x] ✅ **E l'ULTIMA superficie della terza gamba era il core, con un CSV solo
  e la frase che contava un'altra cosa.** Il core ha **un** export di file
  (`deepwork_fori_fronte_*.csv`): il file lo scrive `foriDalModello`, che
  **filtra** (`m && m.position`), e il messaggio contava
  `_recon.markers.length`. Un segno senza posizione entrava nel numero
  annunciato e non nel file — la forma esatta di questa famiglia. Corretto
  **contando una volta sola**: l'array si calcola, e la sua lunghezza va sia
  nel file sia nella frase.
  ⚠️ **Onestà sulla gravità**: oggi i segni li crea un punto solo, che scrive
  sempre `position`, quindi la divergenza è **latente** — vive per un modello
  ricaricato, un record vecchio, una scrittura parziale. Resta corretta perché
  il difetto gemello in Flotta era latente allo stesso modo.
  ⚠️ **E quell'export non lo apre nessun banco per una ragione MISURATA, non
  per svista**: `_recon` è una variabile del modulo (`let _recon=null`), quindi
  non si inietta da fuori, e senza rete il 3D non parte affatto. A sorvegliarlo
  è la **regola 31** di `run-stile`, che è statica: la riga della frase non può
  contenere `markers.length`. Controprova nei due versi, e provata a fallire
  rimettendo il difetto nel core (poi ripristinato **da copia**, non con
  `git checkout`).
  ⚠️ Il righello ha sbagliato una volta, col segno di sempre: l'ancora era una
  regex che provava a scavalcare le parentesi (`[^)]*` si ferma alla prima `)`
  di `plurale(...)`), quindi non trovava la frase **né nel core né nella sua
  controprova** — cioè la regola accusava sé stessa. Adesso l'ancora è la riga.
- [x] ✅ **I «60 import inerti» NON diventano una regola, e adesso la decisione è
  scritta coi numeri.** `nomi-liberi` misurava la quinta forma (importati e mai
  usati) e in **due punti** diceva «MISURA, **non ancora** regola» — cioè un
  invito, e in questa casa un invito lasciato in giro viene raccolto. La riga
  prometteva pure la strada: «diventa regola quando le righe inerti sono state
  tolte dalle pagine».
  Guardati **uno per uno** l'08/08, la conclusione è l'opposta: **un import
  inerte non è un difetto, è quasi sempre il segno che una decisione è salita
  dove doveva.**
  · `campo: csvCell` — Campo non compone più nessuna cella a mano: i suoi
    quattro file li costruiscono `csvAppello`, `csvStorico`, `csvAttivita` e
    `csvSquadre` **nel modulo**. L'import è il residuo di un refactor giusto;
  · `sentinella: CSV_VOLATE_INTESTAZIONE` / `CSV_RICETTORI_INTESTAZIONE` — le
    usa il modulo dentro `csvRegistroVolate` e `csvRicettori`: la pagina
    **delega invece di ricopiare**;
  · `flotta: AVVISO_DECIMALE` / `AVVISO_MIGLIAIA` — Flotta li **mostra già**,
    attraverso `messaggioNumero`, che se li porta dentro.
  Toglierli vorrebbe dire toccare **dieci pagine per zero difetti misurati**:
  è la stessa contabilità con cui è stata scartata la scala `--nav-scala`.
  ⚠️ **E la versione stretta è stata provata e scartata anche lei, col conto**:
  «la pagina importa una costante di testo E scrive lo stesso testo a mano?» dà
  **2 allarmi, tutti e due falsi** — le due righe di Flotta che scrivono
  l'avviso sulle migliaia **con l'esempio del proprio campo** («6000, non
  6.000» invece del generico «1250, non 1.250»). Non è una copia debole: è una
  **specializzazione**, ed è migliore della costante.
  La misura **resta**, perché serve: un numero che salta di colpo dice che
  qualcuno ha spostato del codice, ed è il momento di guardare.
- [x] ✅ **E l'ultimo KO di Conti era il banco che pinnava il testo di ieri**
  (`e26ff87`). `conti-frasi` chiedeva «**Esportati** 1 prodotto (CSV)» e la
  pagina scrive «**Esportato** 1 prodotto», che in italiano è la forma giusta:
  il 07/08 `plurale(...)` ha imparato anche il **participio**. Cioè il banco
  contava come difetto una **correzione**. Corretto rendendo l'asserzione **più
  giusta, non più permissiva** — si pretende il participio singolare **e** che
  il plurale non compaia, invece di allargare a `Esportat[oi]`.

- [x] ✅ **Flotta: il CSV che va al commercialista scriveva una data che non
  esiste, e lo schermo diceva «—»** (`a21f50a`). Trovato applicando la domanda
  di `CLAUDE.md` — *dove questa app compone qualcosa che ESCE, chi decide i suoi
  numeri?* — e la risposta era **no**: la pagina decideva «ha una data» dalla
  **forma** (`/^\d{4}-\d{2}-\d{2}$/`) in **otto punti**, mentre il suo stesso
  modulo usa `dataISOEsiste` **undici** volte. La regola sta in `shared/` da mesi.
  Misurato iniettando una voce di costo datata **2026-02-30** nella risposta
  HTTP (mai sul file: la dimostrazione non può contenerla, `run-demo` vieta di
  proposito una data corrotta), e servendo come controprova **la versione vera
  di `HEAD`**, non una mia ricostruzione:
  | | prima (`HEAD`) | adesso |
  |---|---|---|
  | schermo | «—» | «senza data» |
  | **CSV** | `2026-02-30` | cella **vuota** |
  | messaggio | «di cui **1** senza data» | «di cui **2**» |
  ⛔ Cioè lo **schermo era già onesto** — lo salvava `dataIt`, che una data
  impossibile la rifiuta — e a mentire era **il file**, che è esattamente il
  posto dove nessuna prova guarda. E il conto in fondo al messaggio contava
  quella voce fra quelle **con** la data.
  Gli otto punti erano la stessa decisione otto volte: quali costi di
  carburante entrano nel mese, come si scrive la data a schermo, se si programma
  la manutenzione successiva, il precompilato e la guardia della modifica, i
  giorni di distanza (dove `Date.parse` faceva **scorrere** il 30/02 al 2 marzo,
  cioè dava un numero **sbagliato** invece che sconosciuto), la cella del CSV e
  il conto dei «senza data».
  ⚠️ **E la prima controprova era disonesta senza volerlo**: rimetteva la regola
  della forma in **due** punti su otto, e faceva sembrare che lo schermo dicesse
  già «senza data». Una ricostruzione a metà non è lo stato di prima — è un
  terzo stato che non è mai esistito. Con `git show HEAD:` il confronto è quello
  vero.

- [x] ✅ **La stessa domanda alle altre cinque app: venti punti in sei, adesso
  zero — e una regola che li tiene fuori** (`4a5175a`). Dopo Flotta (8) sono
  stati letti **uno per uno** gli altri dodici: Scudo **4**, Genesi **3**,
  Sentinella **2**, Terra **2**, Campo **1**. Tutti la stessa decisione, e i
  posti dicono perché conta: sei sono **guardie sull'ingresso** («Serve una data
  valida», «Serve la data prevista della volata») — cioè quelle che decidono se
  una data impossibile **entra in archivio** — e uno data il **file che
  Sentinella importa** da Genesi.
  ⛔ E il caso più eloquente: il **modulo** di Genesi questa regola l'aveva
  imparata il **03/08**, e il commento in cima a `genesi-data.js` lo racconta
  per esteso — mentre la **pagina** teneva ancora la copia più debole in tre
  punti. La forma peggiore del difetto non è l'invenzione, è la copia più
  debole di una regola che sta già in casa.
  **Regola 30** di `run-stile`, con la controprova nei due versi (la vede
  rimessa in una pagina vera; non accusa un commento). ⚠️ Il costo della stretta
  è stato misurato **prima** di scriverla: dopo la correzione le occorrenze sono
  **zero su otto superfici**, quindi la regola nasce senza nessun falso allarme
  da dichiarare. Stile **314 → 316**.

- [x] ✅ **Settantuno copie di giri morti, 1,3 GB — e chi muore non può pulire**
  (`4a5175a`). Trovata **fermando** un giro: `git worktree list` ne elencava
  **71**. In fondo a `tutti.mjs` c'è scritto che la copia si toglie «SEMPRE,
  anche se il giro è caduto», e quella riga vale per un giro che **arriva** in
  fondo: un `SIGKILL` — o una sessione che finisce — non esegue nessun `finally`.
  ⛔ E su questa macchina il disco è un'**allocazione fissa**: quando finisce, le
  **scritture** falliscono mentre `df` mostra spazio libero. Cioè il costo non è
  ordine, è un giro che un giorno muore per un motivo che non c'entra niente.
  L'unico momento in cui qualcuno può pulire è **l'avvio del giro successivo**,
  e adesso è lì. Si toglie solo ciò che ha il nome del giro (`giro-copia-<pid>`)
  **e il cui pid non è più vivo**: una copia di un giro che sta girando adesso
  non si tocca, se no sarebbe la stessa famiglia del server riusato — un giro
  che sabota l'altro. Controprova nei due versi: con una copia finta dal pid
  morto e una dal pid vivo, ne toglie **una** e lascia l'altra.
  ⚠️ **E la regola violata era di casa**: «il giro completo si lancia una volta
  per blocco, alla fine, mai mentre si lavora». Lanciandolo a metà ho fatto
  durare ogni giro `node` **venti minuti invece di due**, e l'ho fermato per
  questo — trovando le 71 copie solo perché mi sono fermato a guardare.

- [x] ✅ **E il server del giro morto teneva la porta, servendo una cartella
  cancellata** (`85978b2`). Seconda metà, misurata **subito dopo**: tolte le 71
  copie, il giro nuovo si è **rifiutato di partire** — «non riesco ad alzare un
  server statico sulla porta 8823». Il colpevole era il `python3 -m http.server`
  del giro ucciso, ancora vivo, con `cwd = /home/user/giro-copia-16814
  **(deleted)**`: l'orfano che `CLAUDE.md` descrive da giorni, quello che
  risponde con **404 su tutto**.
  ⚠️ E il rifiuto di partire è la guardia che **funziona**: meglio fermarsi che
  misurare la copia di un altro. Ma nessuno toglieva l'orfano, quindi il giro
  restava impossibile da lanciare finché non ci si metteva a mano.
  Adesso lo toglie il giro successivo, con un criterio che non può sbagliare
  bersaglio: **solo la nostra porta**, e solo se la cartella servita **non
  esiste più**. Un giro vivo ha una cwd che esiste e non viene toccato.
  Controprova in `tests/browser/server-orfani.mjs`, **collegata a `npm test`**:
  alza due server, cancella la cartella di uno, e pretende che ne tolga **uno**
  e lasci **l'altro** — se uccidesse il sano sarebbe peggio del difetto.
  ⚠️ **E le due sonde in shell che l'hanno preceduta erano sbagliate tutt'e
  due**, con lo stesso segno di sempre: un `cd` dentro una catena messa in
  background non vale per il processo che parte, e `pgrep` conta **sé stesso**.
  Riscritta in node, dove i pid li dà chi li genera. È la regola di casa — *non
  calcolare a mano ciò che il programma sa già dire* — pagata due volte in dieci
  minuti.

- [x] ✅ **Campo: la stessa domanda, e la risposta è «niente da correggere»**
  (misura, nessun commit sul prodotto). Applicata la domanda di `CLAUDE.md` —
  *dove questa app compone qualcosa che ESCE, chi decide i suoi numeri?* — ai
  **cinque** file che Campo esporta: `campo_appello`, `campo_storico`,
  `campo_attivita`, `campo_squadre`, `campo_consuntivo_carico`. Tutti e cinque
  chiamano il **modulo** (`csvAppello`, `csvStorico`, `csvAttivita`,
  `csvSquadre`, `pianoConsuntivoCsv`), e accanto all'appello c'è il commento che
  racconta quando non era così: *«finché lo componeva questa riga, la colonna
  `ore_lavorate` usciva nuda anche quando `orariPresenza` aveva già dichiarato
  di non fidarsi degli orari»*.
  ⚠️ **Scritto perché un risultato negativo misurato vale più di un censimento
  non fatto**: senza questa riga, il prossimo che legge la regola in `CLAUDE.md`
  rifà lo stesso giro su Campo per scoprire la stessa cosa. Il denominatore è
  cinque su cinque.

## Riferimenti

- Ultimo checkpoint **per data vera** — ⛔ **questa riga non lo NOMINA più: lo
  fa dire al comando.**

      node apps/deepwork-id/tests/date-checkpoint.mjs

  stampa in fondo *«Da quale checkpoint riparte davvero un ciclo»*, col file
  giusto **e** con quello che si aprirebbe seguendo il nome, e di quanto sono
  distanti.
  ⛔ *Perché è cambiata: qui c'era scritto un nome di file, aggiornato a mano.
  Un puntatore così è sbagliato **quasi sempre**, perché cambia a ogni unità e
  chi chiude l'unità pensa al lavoro, non al puntatore. Misurato: la riga
  diceva `20260808-025303_…` mentre il più recente era di **oggi**, e la nota
  accanto raccontava che la stessa riga era già rimasta indietro **una volta**,
  ferma al 01/08 — cioè «lo aggiorno a mano» era già stato provato e aveva già
  fallito. **Un comando si rilancia; un nome si può solo credere.***
  ⚠️ *Non* il più alto in ordine alfabetico: in `vault/checkpoints/` ci sono
  ancora file **datati avanti** rispetto al giorno in cui sono entrati in git
  (640 precedenti alla regola, contati da `date-checkpoint.mjs`). Chi va per
  nome apre il file sbagliato credendo che sia il più fresco.
- Le decisioni: `docs/DECISIONI_WEEKEND.md` — pagina d'ingresso in cima.
- Stato misurato al **15/09** (lanciando le suite, non a memoria — dopo aver
  aggiunto a `run-kpi` la prova che «saldata» e «parziale» non sono mai vere
  insieme in `statoFattura` di Conti, 2989→2990, a `claims-convergenza` il
  limite a tre scritture ravvicinate, 19→22, e a `kpiFrom` di Scudo un `oggi`
  fisso, 2990→2991, e alla conformità di Terra il fronte conteso fra due
  lotti, 2991→2992, e a `tagliandiInScadenza` di Flotta lo stesso criterio
  di `urgenzaManutenzione`, 2992→2993, e a `fogliaVolata` di Sentinella la
  lettura trovata per valore, 2993→2994, e a `applicaIncassi` di Conti le
  note di credito, 2994→2995, e a `cancellazioneLasciaBuco` la numerazione
  DDT senza salti dichiarata ma non imposta, 2995→2996, e a `vitaCava` di
  Terra il margine fra esaurimento e scadenza, 2996→2997, e a
  `abilitazioneLavoratore` di Scudo la sospensione temporanea, 2997→2998, e
  a `reclamiPerRicettore` di Sentinella l'aggregazione per punto, 2998→2999, e
  a `costoControStoria` di Flotta il costo medio per intervento contro la sua
  storia, 2999→3002, e a `varianzaMensilePiano` di Terra lo scarto del mese
  corrente dal piano annuo, 3002→3003, e a `prioritaOperative` di Flotta le
  voci "trend", 3003→3005, e a `avvisiChiusuraTurno` di Campo gli avvisi
  non bloccanti alla chiusura del turno, 3005→3006, e a `tendenzaRitmo` di
  Terra il ritmo corto contro il lungo, 3006→3007, e a `testoSollecito` di
  Conti l'escalation per livello, 3007→3008, e a `fattureOltre90` di Conti
  l'elenco per il commercialista, 3008→3010, e a `cartellaLavoratore` di
  Scudo gli infortuni della persona, 3010→3011, e a `visitaRientroNecessaria`/
  `cartellaLavoratore`/`riepilogoInfortuni` di Scudo la visita medica di
  rientro dopo un'assenza oltre 60 giorni, 3011→3014, e a
  `GRAVITA_INFORTUNIO`/`infortunioGrave`/`giornateConvenzionali` di Scudo il
  terzo e quarto gradino di gravità e i giorni convenzionali UNI 7249,
  3014→3019, e a `#inf-list` la lettura dell'etichetta di gravità dal
  vocabolario invece del campo grezzo, 3019→3020, e alla barra in basso di
  Sentinella il bottone «Scadenze» al posto di «Adempimenti», 3020→3021, e a
  `etaMezzo` di Flotta la messa in servizio prima e il possesso come ripiego,
  3021→3022, e alla pagella di Flotta il costo col possesso portato in riga,
  3022→3023, e a `avvisiChiusuraTurno` di Campo i fermi già documentati ma
  ancora aperti, 3023→3024, e a `testoPromemoriaAzione` di Scudo il
  promemoria per il responsabile di un'azione correttiva, 3024→3026, e a
  `lavoriNonConclusi` di Campo la causale e i minuti nella consegna,
  3026→3028, e a `attesaRecupero` di Terra il gemello di `attesaCollaudo`,
  3028→3031, e alla causale della nota nel registro vendite di Conti,
  3031→3032, e a `scartiInfortuniCsv`/`scartiMonitoraggiCsv` (Scudo/Sentinella,
  gli ultimi due lettori «muti» dal delta della riverifica su ASSENZA), 3032→3033,
  e a `sezionePeggiore` di Terra (prima fetta delle sezioni trasversali per
  fronte, dal sesto giro di ricerca), 3033→3034, e a `righeCsvNumerate`
  condivisa (dal delta della riverifica su PAROLE) migrata ai primi due
  lettori di Terra, 3034→3035, a un secondo lotto (Scudo, Sentinella: sei
  lettori in più), 3035→3036, a un terzo (Campo, Flotta: quattro lettori
  in più), 3036→3037, a un quarto (Conti: tre lettori standard in più —
  i 18 lettori standard sono ora tutti migrati), 3037→3038, e infine —
  dopo aver esteso la funzione per accettare anche un predicato oltre a
  una parola chiave — a `scartiLavoratoriCsv` di Scudo (restano cinque
  forme non standard), 3038→3039, e a `genesi.burdenPerForo` (il pannello
  «Burden per foro», dal secondo giro di ricerca su Genesi), 3039→3040. E in
  `run-stile.mjs`, dal delta su PAROLE: la regola 33 (mai «non rilevato»),
  328→330. E a `flotta.scartiTelemetriaCsv` — l'ultima forma non standard
  con intestazione per NOME di colonna, migrata a riga fisica con un
  predicato che chiede «sono la prima riga vista?» invece della parola
  chiave —, 3040→3041. E a `conti.concentrazionePortafoglio` (dal delta
  della ricerca continua, decimo giro) — la quota del cliente più esposto
  sul credito aperto, che riusa `esposizioneClienti` invece di ricalcolare
  il totale una seconda volta —, 3041→3043. E a `flotta.
  frequenzaFermiControStoria` (dal delta della ricerca continua, undicesimo
  giro) — terza sorella di `consumoControStoria`/`costoControStoria`, il
  ritmo dei fermi invece della loro entità, collegata a `prioritaOperative`
  come terza voce "trend" —, 3043→3049. E a `leggiCsv().nRighe` (dal delta
  della riverifica su PAROLE) — il numero di riga fisico anche quando un a
  capo dentro le virgolette sposta la riga logica dalla fisica — migrati con
  lei `scudo.scartiAzioniCsv` e `conti.scartiClientiCsv`: la migrazione dei
  21 lettori CSV è ora completa —, 3049→3051. E a `scudo.barriereRicorrenti`/
  `BARRIERE_MANCATE` (dal delta della ricerca continua, undicesimo giro —
  ICAM) — che cosa avrebbe dovuto fermare l'evento, non che cosa l'ha
  causato, sorella di `causeRicorrenti` —, 3051→3052. E a `conti.
  scontoCassaMaturato` (dal delta della ricerca continua, decimo giro) —
  un pagamento più basso dell'aperto che coincide con lo sconto cassa
  concordato non è più un acconto in `esitoMovimento` —, 3052→3054. E a
  `flotta.componentiDelMezzo`/`vitaComponenti` (dal delta della ricerca
  continua, undicesimo giro — prima fetta) — il punto di partenza sulle ore
  del mezzo per pneumatici, cingoli e denti benna, verificato nel browser
  dopo un primo collegamento alla pagina sbagliato —, 3054→3055). E a
  `conti.statoRecupero` (dal delta della ricerca continua, decimo giro) —
  lo storico dei solleciti DAVVERO inviati, "mai comunicato" dichiarato
  come stato a sé e non un livello zero, verificato nel browser (un ID
  scambiato per il numero della fattura non lo vedrebbe nessuna suite
  `node`) —, 3055→3058). E a `conti.statoPianoRientro` (dal delta della
  ricerca continua, decimo giro) — un piano di rientro a rate, le rate
  come cascata, tre esiti dichiarati (rispettato/in ritardo/decaduto),
  prima fetta a sola lettura, verificato nel browser —, 3058→3059). E a
  `scudo.notificheScadenzeNonLette` (dal delta della ricerca continua,
  dodicesimo giro — "notifiche automatiche", primo passo senza server) —
  un contatore di scadenze urgenti persistente finché la pagina Scadenze
  non si visita, "nuova" dedotta dal tempo e non salvata, verificato nel
  browser dopo aver trovato un difetto CSS reale (`.badge` batte
  `[hidden]` a parità di specificità) —, 3059→3060). E al preset
  `rischio-chimico`/tipo documento «Scheda dati di sicurezza (SDS)» di
  Scudo (dal delta della ricerca continua, dodicesimo giro) — il gemello
  mancante di `rumore-vibraz`, prima fetta nel ciclo di vita generico dei
  documenti —, 3060→3061). E al fascicolo macchina di Scudo (dal delta
  della ricerca continua, tema segnalato tre volte — luglio, 09/08,
  16/09 — mai colmato prima d'ora): entità `attrezzature/{id}` collegata
  alla verifica periodica tramite `attrezzaturaId`,
  `attrezzaturaDiScadenza` a distinguere «non ancora collegata» da
  «collegamento rotto», `descriviLegameAttrezzatura` a scriverne la
  frase — prima fetta: la verifica periodica esistente si arricchisce, un
  form di censimento dedicato resta il passo successivo — verificato
  anche nel browser (`scudo-verifica-periodica.mjs`, esteso: la tendina
  mostra il legame salvato e il salvataggio persiste alla riapertura)
  —, 3061→3065). E a `varianzaLottoAnno`/`volumePianificatoLottoAnno` di
  Terra (dal delta della ricerca continua sul sequenziamento multi-anno,
  verificato indipendentemente col codice vero prima di scrivere): il
  confronto pianificato-vs-reale PER LOTTO PER ANNO, che
  `varianzaMensilePiano` (aggregata su tutti i lotti) non può dare — campo
  opzionale `lotto.volumiAnnuali`, prima fetta su un solo lotto (`lo4`)
  della dimostrazione, verificato anche nel browser
  (`terra-piano-lotto-anno.mjs`) —, 3065→3068). E a `sequenzaLotto` di
  Terra (stesso giro di ricerca): `lotto.ordine` finalmente usato in un
  controllo — badge "fuori sequenza" (non bloccante) quando un lotto è
  aperto prima che il precedente raggiunga la soglia dichiarata
  (`dipendeDa: {lottoId, percentuale}`), stessa forma `{pertinente,
  frase}` di `attesaCollaudo`/`attesaRecupero`, verificato anche nel
  browser (`terra-sequenza-lotto.mjs`) —, 3068→3073). E a
  `superamentiUltimiGiorni` di Sentinella (dal delta della ricerca
  continua, nono giro, verificato indipendentemente prima di scrivere):
  l'escalation sui superamenti ripetuti — un pattern sullo stesso
  ricettore, sommato su tutti i suoi punti in una finestra mobile, con
  la soglia come parametro (nessuna fonte del mondo ne dà una
  universale). Il caso non è nella dimostrazione reale (zero
  superamenti aperti oggi); verificato iniettando un punto apposta nel
  browser (`sentinella-escalation-superamenti.mjs`) —, 3073→3080). E a
  `aperturaFuoriProgramma` di Terra (quinto dei sei delta dello stesso
  giro di ricerca su Terra, parente di `sequenzaLotto` ma sul
  CALENDARIO invece che sull'avanzamento di un altro lotto): il Lotto 4
  della dimostrazione, previsto per novembre 2023, aperto con 183
  giorni di ritardo — verificato anche nel browser
  (`terra-apertura-programma.mjs`) —, 3080→3084). E al report per
  banco×anno di Terra (ultimo delta del tredicesimo giro: `serieAnni`
  espone il valore anno per anno che `banchiDaSempre` calcolava già e
  buttava via, invece del solo totale «almeno» — verificato anche nel
  browser, `terra-banchi-serie-anni.mjs`, 3084→3085). E al ponte
  Campo→Sentinella (sovrapposizione 3g della mappa ecosistema, cercata il
  15/09): `meteoDelGiorno` (in `shared/dw-ponti.js`) traduce i turni meteo
  di un giorno in pioggia/vento forte per giudicare le misure di rumore
  fuori condizioni (DM 16/03/1998) — pioggia solo se tutti i turni del
  giorno sono d'accordo, vento forte mai un verdetto (solo un sospetto:
  Campo non sa dare un numero in m/s), un dato misurato in loco vince
  sempre su uno dedotto da Campo. Non testabile end-to-end nel browser
  demo (come `ponteScudo`/`AZI`): verificato con test puri più un
  controllo sul cablaggio nel sorgente della pagina, 3085→3088). E a Scudo
  `scadenzaDenunciaInail` (D.P.R. 1124/1965, art. 53, testo verificato via
  WebSearch): 2 giorni dal certificato medico per il caso ordinario, 24 ore
  dall'evento se mortale — il termine mortale dichiarato come MASSIMO, non
  preciso, perché Scudo registra solo il giorno dell'infortunio, non
  l'ora; una prognosi ancora aperta non è "non dovuta", è "non si sa
  ancora" (decisione 17 applicata a un obbligo legale). Verificato anche
  nel browser (`tests/browser/scudo-denuncia-inail.mjs`, 3088→3094), poi una
  revisione di qualità sulla stessa unità: `csvRegistroInfortuni` e
  `fogliaCartella` non portavano la nota della denuncia INAIL che lo schermo
  già mostrava — la settima colonna del CSV ora COMPONE più avvisi insieme
  invece di sceglierne uno solo, e `csvRegistroInfortuni` ha guadagnato un
  `oggi` iniettabile (3094→3096), poi un buco di cablaggio corretto in Campo:
  `rapportoGiornata` (il rapporto di fine turno stampato e firmato) non
  riceveva mai `volateSentinella` dalla pagina — il ponte P6 la leggeva già
  per il documento gemello `testoConsegnaTurno`, ma il controllo di
  cablaggio esistente guardava solo l'inizio della chiamata e non se n'era
  mai accorto (3096→3097), poi il vocabolario condiviso di P2 (ricerca
  ASSENZA) in `shared/dw-ponti.js` — sei costanti `STATO_CELLA_*`, un solo
  scrittore migrato come prima fetta (`csvRicambi` di Flotta), poi il
  secondo scrittore (`csvRilievi` di Terra, binario misurato/mai-misurato,
  ottava colonna, prima fetta), poi il terzo (`csvIncassi` di Conti,
  scelto invece di `csvPesate` perché più semplice), poi il quarto
  (`csvPesate` di Conti, primo terzo codice: `illeggibile` per un peso
  incompleto, diverso da `mai-misurato`), poi il quinto (`csvRicettori` di
  Sentinella, prima volta che la riga resta anche senza il valore
  misurato), poi il sesto (`csvListino` di Conti, `prezzo` per la riga
  persa di D1), poi il settimo (`csvTarature` di Sentinella, binario su
  `dataISOEsiste(scadenza)`), poi l'ottavo e una correzione (`csvClienti`
  di Conti — non aveva mai la collisione di nome attribuitagli per tre
  unità insieme a `csvGare`: verificato col `grep` separato, nessuna
  colonna `stato`; `fido` per la riga di D1; restano irraggiungibili solo
  `csvGare`/`csvSquadre`/`csvAzioni`), poi una passata di profondità su
  Terra (binario 2): `tolleranzaPct` wired solo a metà, non passava
  dall'import CSV a `db.aggiungi` (stessa famiglia del bug di
  `rapportoGiornata` di Campo), corretto normalizzando a `null`, poi una
  correzione in Conti (stesso censimento, terzo difetto vero nello stesso
  giorno): `csvClienti`/`parseClientiCsv` non portavano `listinoId`, un
  cliente col listino personalizzato tornava al base ricaricando la
  copia di sicurezza; quattordicesima colonna, scrittore e lettore
  insieme, poi una correzione in Sentinella (stesso censimento, quarto
  difetto vero nello stesso giorno): `db.aggiungi("adempimenti",...)`
  sull'import CSV non passava `periodoMesi`/`giorniConsegna` già letti
  dal parser — un adempimento re-importato perdeva il periodo e il
  report si rifiutava di partire, poi una correzione in Scudo (stesso
  censimento, quinto difetto vero nello stesso giorno, di forma diversa:
  il lettore non leggeva affatto le tre colonne, non una chiamata che le
  scartava): il registro infortuni esportato e ri-caricato perdeva la
  denuncia INAIL (3097→3109):
  **3.799 prove girano senza rete** *(ricontato il 28/11, +1 con le celle della tabella dei fori di Genesi sul telefono, +1 con la riga della volata salvata nella Home di Genesi (`rigaVolataSalvata`), +1 con gli strumenti del pannello 3D di Genesi, +1 con il riquadro e il pannello del 3D di Genesi, +1 con la frase della capienza di Genesi nel modulo (`capienzaFrase`), +1 con la precisione dell'innesco nel 3D di Genesi, +1 con la classe di brillabilità di Genesi (`classeBrillabilita`, `fattoreRocciaSenzaConto`), +1 con la simulazione di Genesi che non parte senza i tempi (`nonSimulaSenzaTempi`), +1 con le righe dei ritardi nella scheda di Genesi (`ritardiDellaScheda`, `scatterDellaVolata`), +1 con la sequenza di Genesi che non inventa i tempi (`ritardiDellaSequenza`), +1 con i lettori della mediana nel pannello del 3D di Genesi, +1 con la mediana di Genesi che resta quando manca solo la curva, +1 con la prova «a tappeto» sui campi illeggibili di Genesi, +1 con l'indice di uniformità di Genesi in un posto solo (`indiceUniformita`), +2 con i numeri della volata di Genesi saliti nel modulo (`kpiVolata`), +1 con la prova sugli import che la pagina di Genesi non usa, +1 con la stima della gittata di Genesi nel modulo, +1 con `micDaMostrare` di Genesi nel modulo, +1 con il foglio stampabile di Genesi nel modulo, +1 con il CSV della scheda volata di Genesi nel modulo; il 27/11, +1 con le righe del piano di carico di Genesi nel modulo; prima +1 con il CSV del confronto A/B di Genesi nel modulo; prima +1 con il CSV della legge di sito di Genesi nel modulo; prima +1 con il bottone «MIC» sulla tela di Genesi; prima +1 con il fondo arancio ai fori della MIC sulla pianta del foglio; prima +1 con le cariche nel tempo sul foglio di Genesi; prima +1 con la MIC di Genesi che dice chi la forma; prima +1 con il foglio di Genesi che porta la pianta e la tabella dei fori; prima +1 con la vista della pianta di Genesi; prima +1 con la disciplina dei tocchi sulla pianta di Genesi; prima +4 con la pianta di Genesi in px di schermo; prima +2 con la parola del campo e la frase sulla tela dove la pianta non è disegnabile; prima +1 con la guardia sui documenti senza pianta; prima +2 col lettore PLY contro file scritti da plyfile; prima +1 con la riga dello storico che dice i fori con valori loro; prima +1 col confronto A/B che dice i fori con valori loro; prima +1 col piede dei fori nel DXF; prima +1 con la gittata sul foro tipo dichiarata; prima +1 col rientro del file di scambio; prima +1 col report che elenca i fori con valori loro; prima +1 con l'inclinazione per foro; prima +1 con le spline di un DXF; prima +1 con le ellissi di un DXF; prima +1 coi blocchi inseriti di un DXF; prima +2 con le nuvole LAS/LAZ scritte da laspy; prima +1 col diametro per foro; prima +1 con la carica che non entra nel foro; prima +2 con la quinta fetta del foro per foro [il piano d'innesco XML]; prima +1 con la quarta fetta del foro per foro [la tabella dei fori]; prima +3 con la terza fetta del foro per foro [il comando dalla scheda del foro]; prima +11 con le prime due fette del foro per foro, col lettore DXF di Genesi e i lettori di sismografo e sonda; prima, il 19/09, dopo la correzione di `syncTrattoUI` (trovata da `genesi-snap-estremo.mjs`, G48 — Ruota/Scala tratti restavano visibili mentre si disegnava ancora un tratto, spingendo la tela sotto la barra di navigazione fissa: 40 px bastavano a far cadere il clic di chiusura del tratto sull'icona della barra); 3.727 dopo `deviazioneStatistiche` (G59, media e massima della deviazione RADIALE di perforazione — `Math.hypot(dx,dy)`, non dx/dy col segno: il segno dipende dalla convenzione di assi del rilievo boretrack, ancora non confermata — segnalata dalla ricerca del 19/09 come mancanza reale rispetto al QC statistico di JKSimBlast, verificata prima con un grep per nome); 3.725 dopo `trattiScalati` (G58, terza trasformazione — scala i tratti DALL'ORIGINE, non dal centroide, per correggere un rilievo DXF in un'unità diversa dai metri di Genesi); 3.718 dopo `trattiRuotati` (G57, seconda trasformazione CAD dopo il mirror di G50: ruota tutti i tratti attorno al loro centroide comune, per correggere l'orientamento di un rilievo DXF senza dover reimportare); 3.712 dopo la stessa causa di G56c ritrovata in `innescoSuMaglia` (G56d, un foro senza nessun raccordo che lo raggiunga spariva dalla rete di innesco come il primo della volata); 3.711 dopo `relief=null` che distingue il primo foro della zona da un vicino fuori dalla distanza di adiacenza (G56c, trovato con una verifica diretta sugli export CSV/DXF/XML dopo aver tolto un foro dalla maglia, non da un agente); 3.709 dopo l'annulla premuto a metà di un trascinamento (G56b, dal deep-pass QA in background sulle nove unità appena costruite); 3.708 dopo la guida di allineamento in Y sul trascinamento di un foro (G56, dal delta di una ricerca in background su snap magnetico/tracking dinamico); 3.707 dopo il misfire nel report stampato (G55, _repEsito); 3.706 dopo il limite dello stack di annulla (G54, già scritto il 14/09 e mai provato prima d'ora); 3.705 dopo il semaforo di sintesi letto prima di esportare (G53, fraseGraviExport); 3.704 dopo l'esito della detonazione di Genesi (G52, _riconRiassuntoCampo/csvRiconciliazione); 3.702 dopo l'input relativo/polare di Genesi (G51, coordinataRelativa); 3.695 dopo rifletti la selezione di Genesi (G50, foriRiflessi); 3.691 dopo la selezione multipla dei fori (G49, foriSenzaId); 3.688 dopo lo snap a oggetti di Genesi (G48, puntoSnapEstremo/estremiDisegno); 3.682 dopo il dodicesimo giro (Sentinella, allerteTaratura/badge); 3.676 dopo il sesto
  giro di deep-pass QA su Sentinella/Genesi/Conti — `run-kpi` 3172→3177 — e
  il settimo giro — 3177→3178, correzione del refuso di `terra-sequenza-lotto.mjs`
  più il test sulla sezione Personale presente di Campo — le altre otto invariate)*. La frase va
  letta stretta: è la somma delle **nove** suite che contano asserzioni (`run-kpi` 3180, `run-stile` 330,
  `run-helpers` 83, `run-pointcloud` 34, `claims-convergenza` 22, `run-manifest` 9,
  `run-demo` 8, `bootstrap-rivendicazioni` 7, `fogli-guardati` 3), non tutto ciò che gira nel
  giro `node` — che di comandi ne ha **41** e di asserzioni ne esegue di più:
  `node apps/deepwork-id/tests/giro-node.mjs | grep -oE '[0-9]+ passati' | awk '{s+=$1} END {print s}'`
  → **2691** al 09/08.
  ⚠️ *Fino all'08/08 questa riga contava **sei** suite e i tre documenti
  sorvegliati ne contavano sette: due convenzioni per lo stesso numero, che è
  il modo più facile di far sembrare sbagliato un conto giusto. Adesso è una
  sola.*
  Copertura **751/751** e nessuna funzione scoperta; **490 esecuzioni** che
  aprono le pagine in un browser vero, da **225** file di banco distinti (contati
  dalla tabella `BANCHI` di `tutti.mjs`, non a occhio dalla cartella, che di
  `.mjs` ne ha di più perché contiene anche gli aiuti — `giro.mjs`,
  `impronta.mjs`, il runner stesso). *(Ricontato il 19/09 dopo l'annulla
  premuto a metà di un trascinamento di Genesi — G56b,
  `genesi-drag-annulla.mjs`, trovato da un deep-pass QA in background — e
  prima di questo dopo la guida di allineamento sul trascinamento di un
  foro di Genesi — G56, `genesi-guida-allineamento.mjs` — e prima di questo
  dopo il quattordicesimo
  giro di deep-pass UX — nuovi banchi
  `dwg-tab-min-tocco.mjs` su un componente condiviso,
  `sentinella-ppv-modale-race.mjs` sull'eccezione del modale PPV, e
  `senza-rete-contrasto.mjs` sul bordo del banner offline; e dopo il
  quindicesimo — `deepworkid-tema-e-input.mjs` sul tema mai caricato e
  il bordo dei campi.)*
  *(Al 08/08 pomeriggio 2.326, 703/703 e 153; al 07/08 sera 2.307; al 07/08
  notte 2.193, 662/662 e 120; al 03/08 pomeriggio 2.092, 649/649 e 84; al 02/08
  1.838, 591/591 e 49.)*
  ⚠️ **Questi numeri non si scrivono a mente, e dal 09/08 tre di loro non si
  scrivono nemmeno a mano**: `numeri-nei-documenti.mjs` adesso sorveglia anche
  **questo file** — il totale delle prove, le esecuzioni del browser e i file
  di banco distinti. Tutto il resto di questa roadmap resta a mano: il
  controllo arriva su tre numeri, non su tutti, e chi la legge lo sappia.
  ⛔ *Perché è cambiato: la riga vecchia diceva onestamente «qui il controllo
  non arriva» — ed era nata la prima volta che questo file era invecchiato
  («120 banchi» quando ne erano 147). **Non ha impedito la seconda.** Al 09/08
  lo stesso numero era scritto qui dentro in **tre valori diversi** (2.366
  nella riga di stato, 2.370 in fondo, 2.371 in un racconto di mezzo) mentre le
  suite ne eseguivano **2.380**, e le esecuzioni del browser erano ferme a 157
  su 159. **Dichiarare un punto cieco non lo illumina**: chi incontra il numero
  non ha modo di sapere se la riga è di oggi o di tre giorni fa, e la
  dichiarazione sta duecento righe più in basso di lui.*

## 08/08 sera — «chi decide i numeri di ciò che ESCE?»

Filone della settimana (*i numeri che mentono con la faccia tranquilla*),
portato su tutte le app con la domanda di `CLAUDE.md`. **Otto difetti veri in
un pomeriggio, tutti della stessa famiglia**: il documento che esce dice una
cosa più tranquilla di quella che lo schermo mostra.

- [x] **core** — i fori del modello 3D avevano DUE numerazioni e si chiamavano
      tutt'e due «foro N» (4 righe su 4 indicavano un foro diverso nei due
      documenti). Decisione unica in `foriDalModello` + regola 31 di `run-stile`.
- [x] **Flotta 9/9** — «pianificata» su un ordine fermo ad aspettare un
      ricambio (a schermo ROSSO); «tutto a posto» su un giro con anomalie
      dichiarate; lo ZERO SOMMABILE sul costo mai scritto; due incertezze
      dichiarate dal modulo e mai lette dalla lista della spesa. Banco nuovo,
      nove documenti su nove aperti.
- [x] **Conti 3/12** — il residuo che ignorava le NOTE DI CREDITO nel file che
      va in banca **e** nella riga della lista (la schermata si smentiva da
      sola in tre punti); un prodotto senza prezzo che usciva **GRATIS** nel
      listino che si manda al cliente.
- [x] **Campo 6/6, Sentinella 5/5, Terra 3/3** — aperti e puliti: negativi
      **misurati**, col denominatore dichiarato.
- [x] **Igiene degli strumenti** — `porte-banchi.mjs`: nessun banco riusa la
      porta di un altro (48 con server, 36 col contrassegno, **0** che
      riusano). Ha corretto una mia diagnosi falsa scritta in due checkpoint.
- [x] **Genesi · la TERZA gamba della domanda** — la domanda di `CLAUDE.md`
      nomina «un CSV, un PDF, **una frase di riepilogo**», e la terza su Genesi
      non era mai stata chiesta. Misurata: dei sette file CSV che il banco apre,
      **sette uscivano in silenzio** — il posto per dirlo (`#toast`) c'era ed era
      **vuoto**, mentre Flotta, Conti, Scudo e Campo annunciano tutti quanto ne
      esce. Non un numero che mente: un numero che non c'è. Adesso i **sei**
      export CSV di Genesi dicono quanto ne è uscito, col conto preso dalle
      righe VERE del file. Banco **66 → 73 prove**, `7 muti → 7 confrontate`,
      0 falliti; iniezione nuova (un foro in più annunciato di quanti ne escono),
      6/6 rimesse, **23** prove cadute in controprova.
      ⚠️ Il conto NON è un ornamento: `sitoExport` **filtra** (`d>0 && w>0 &&
      ppv>0`), e oggi lo schermo filtra allo stesso modo — verificato leggendo
      `sitoRender`, che usa la stessa `P` — ma niente tiene in passo due filtri
      scritti in due punti. La frase è ciò che rende visibile la divergenza.
- [x] **E il righello si è accusato da solo, prima del prodotto.** Il primo
      conteggio diceva «non viste dal selettore: 7», cioè una cosa sul RIGHELLO,
      e stavo per allargare il selettore: `#toast` in Genesi c'è (riga 972). Le
      due cause del silenzio sono **opposte** — nessun posto dove dirlo (misura
      cieca) oppure posto vuoto (prodotto muto) — e contarle insieme fa passare
      la prima per la seconda. Separate (`postiDaFrase` in `giro.mjs`, che riusa
      il selettore invece di riscriverlo): **7 muti, 0 senza posto**.
- [x] ✅ **Scudo: 5 punti d'uscita su 5.** ⚠️ E questa riga è rimasta scritta
      «resta da aprire» **per ore dopo che il lavoro era chiuso**, in una
      giornata in cui ho corretto la stessa forma tre volte altrove (la
      geometria dei gradienti in `CLAUDE.md`, la scala `--nav-scala`, «Campo è
      il lavoro dopo» in `stampe-fs`). La quarta l'ho scritta **io**, poche ore
      prima, ed è la dimostrazione che la direttiva 7 — *chi chiude un'unità
      aggiorna la riga che gliel'aveva proposta* — non è un adempimento: è la
      sola cosa che impedisce a un cantiere già fatto di rinascere.
      Nel merito: quattro dei cinque erano **già aperti** da `scudo-documenti`
      (l'avevo dedotto assente grepando **un solo** nome, `__usciti`, mentre il
      gancio si chiama `__scaricati`), e il quinto —
      `scudo_azioni_copia.csv` — è entrato lì dentro con quattro prove e la sua
      iniezione.
- [x] ✅ **Domanda chiusa (09/08): una voce di costo senza importo spariva in
      silenzio — adesso lo dichiara.** `riepilogoCosti` la scartava alla
      **prima riga**, e da lì in poi non esisteva per nessuno: né nel totale,
      né in `conto`, né nell'elenco a schermo, né nel CSV.
      ⛔ **E la decisione non andava presa: era già presa, dieci righe più giù
      nella stessa funzione**, dove le voci senza **data** vengono contate e
      dichiarate invece che buttate — col commento che spiega perché. Una
      correzione fatta a metà del proprio file è la firma della copia debole,
      e qui i due casi erano nello stesso posto.
      ⚠️ **Quello che NON cambia, di proposito: che cosa si somma.** Sommare un
      importo che non si legge è impossibile, e se un negativo sia una
      correzione da contare è una domanda di prodotto **a sé**, che resta
      aperta. Qui cambia solo che l'omissione **si vede**: totali invariati
      (6200 prima e dopo).
      ⚠️ **E i tre motivi restano separati perché portano a gesti diversi**: una
      data si mette, un importo mai scritto si compila, uno zero o un negativo
      **l'ha scritto qualcuno** e va capito. Lo zero SCRITTO non si confonde col
      campo mai riempito — `numeroDichiarato`, la funzione che in questa casa
      distingue le due cose.
      ⛔ **E la frase più tranquilla della schermata poteva essere falsa**:
      «Nessuna voce lasciata fuori» guardava **solo** le voci senza data, cioè
      dichiarava «nessuna» avendo in mano uno dei tre motivi. Adesso li nomina
      tutti e tre.
      Verifiche: `run-kpi` **1921 → 1922**, 0 falliti (il caso nuovo mette alla
      prova tutti e quattro i modi in cui un importo non si legge — `null`,
      stringa vuota, «abc», e lo zero scritto); `run-stile` 318/0,
      `sonda-vuoto` 15/0 con **5 tranquilli trovati e 5 dichiarati**,
      sintassi delle pagine 34/0.
- [x] ✅ **La SECONDA gamba della domanda (il PDF / il foglio stampato) è
      coperta su tutte e otto le superfici — misurato, non dedotto.** Il
      censimento è stato fatto cercando **più nomi** (`emulateMedia`,
      `window.open`, `__stampa`, «stampat»), che è la correzione dell'errore
      costato trecento righe due ore prima. Esito: `stampe-fs` ne guarda sei,
      Campo ha `campo-foglio-turno`, il core ha `core-documenti-che-escono`.
      **Nessun buco.**
      ⛔ **Ma un'eccezione dichiarata era doppiamente scaduta**, e diceva il
      contrario del vero: «resta fuori **Campo** … vuole l'impianto che
      raccoglie il popup — non è dimenticanza, **è il lavoro dopo**».
      · l'impianto che raccoglie il popup **è in quel file**, costruito per
        Terra il giorno in cui Terra è entrata;
      · e il lavoro non è dopo: `campo-foglio-turno` apre la finestra, legge il
        foglio in `@media print`, scarica la consegna `.txt` e chiede **la
        domanda di `stampe-fs`** su tutt'e due (`⛔ il rapporto dichiara di
        essere fatto di dati di esempio`, e la gemella sulla consegna).
      ⚠️ **Terza volta in una notte che una riga propone un lavoro già chiuso**
      (le altre: la geometria dei gradienti in `CLAUDE.md`, la scala
      `--nav-scala`) — e il costo non è teorico, è il banco di Scudo scritto e
      buttato. Il documento `docs/I_FOGLI_CHE_NESSUN_BANCO_PREME.md` la
      correzione **l'aveva già fatta**: a restare indietro era il commento nel
      codice, cioè il posto dove uno la legge mentre lavora.
- [x] ✅ **E quel censimento è diventato un controllo, `fogli-guardati.mjs`, in
      `npm test`** — perché una difesa che resta nello scratchpad, alla sessione
      dopo non esiste. Domanda: *ogni superficie che sa stampare è premuta da
      almeno un banco?* Oggi **8 su 8**, con 79 banchi letti e l'elenco delle
      superfici **derivato** da `SUPERFICI` di `giro.mjs` (un terzo elenco a
      mano sarebbe quello che si accorcia da solo).
      ⛔ **E la prima stesura dichiarava Genesi SCOPERTA. Non lo era.**
      «Premere un foglio» è scritto in **quattro** modi — `emulateMedia`,
      l'evento `popup`, un gancio `__stampa`, e `window.open` **sostituita** in
      un `addInitScript` — e la quarta è quella che usano proprio Genesi e
      Campo. È lo stesso errore del censimento delle iniezioni (che conosceva
      una sola forma di tabella) e di quello che poche ore prima è costato
      trecento righe: **un censimento che conosce N convenzioni chiama
      «mancante» la N+1**. Per questo i quattro gesti sono **dichiarati e
      contati**, e una prova pretende che servano ancora tutti e quattro: quando
      il controllo accusa, la prima domanda è «è nata una quinta convenzione?».
      ⚠️ **E la controprova ha trovato un buco nel controllo stesso**: lo
      spoglio dei commenti stava dal **chiamante**, quindi un secondo chiamante
      col testo grezzo perdeva la difesa — e un gesto scritto dentro un
      commento contava come codice. È la guardia scollegata (regola 17) nel
      posto più beffardo: dentro il controllo scritto per non farsi ingannare.
      Adesso `senzaCommenti` sta **dentro `chiPreme`**, dove la decisione si
      prende. Senza quello spoglio il core risultava premuto da **25** banchi
      (ne sono 12) e Campo restava «coperto» anche cancellando il suo unico
      banco vero: 7 prove, 0 falliti, quattro controprove nei due versi.
      ⏱️ **E la suite nuova è entrata SUBITO nel numero che si cita al
      fondatore**, perché lasciarla fuori sarebbe stata la **quarta forma
      dell'invecchiamento** — un numero vero, sorvegliato, e più **stretto**
      della frase che lo presenta («2.367 prove girano senza rete e senza
      browser»). Il criterio era già scritto in `numeri-nei-documenti`, per la
      stessa ragione, il giorno che entrò `bootstrap-rivendicazioni`: **prove di
      comportamento, senza rete e senza browser**. Quella sera **2.370**, otto
      suite — *e quel «adesso» è invecchiato in un giorno: il valore vivo sta
      nella riga di stato dei Riferimenti, che dal 09/08 è sorvegliata. Un
      racconto datato resta vero; un racconto che dice «adesso» diventa falso
      da solo, ed è la terza forma dell'invecchiamento applicata a noi.*
      ⚠️ E il controllo sugli **addendi** ha fatto il suo mestiere: aggiornato
      il totale, ha visto che la scomposizione accanto sommava ancora 2.367 —
      «due numeri che si contraddicono nella stessa riga».

## 09/08 pomeriggio — le tendine tagliate, e i righelli che dichiarano meno di quello che credono

Blocco a tre cantieri paralleli (Scudo, Sentinella, Conti) lanciati dopo la
lettura del giro, più le unità mie sugli strumenti. **Rimisurato tutto io prima
di scriverlo qui**: niente entra sulla parola dell'agente.

- [x] **Sentinella, le 2 tendine tagliate: chiuse, e la strada tipografica
      SCARTATA COI NUMERI.** `modali-dentro --solo=sentinella` dà adesso
      **1 superficie pulita, 0 cose da guardare** (50 aperture, 594 elementi,
      8 voci di tendina, 140 comandi — denominatori **identici** al prima:
      il banco ha guardato la stessa roba, non di meno).
      ⛔ **I 6 px a 390 non si chiudevano col carattere**, ed è una misura non
      un'opinione: dentro `@media (hover:none),(pointer:coarse)` il foglio
      condiviso scrive `font-size:16px !important`. Col puntatore **fine**
      (come gira il banco) 15 px si ottengono e bastavano; col puntatore
      **grossolano** — il telefono in cava, cioè dove il prodotto vive — restano
      **16**. Rimpicciolire avrebbe chiuso *il righello e non il prodotto*.
      È la regola «si guarda CHI VINCE, non lo si deduce» nella veste peggiore:
      la correzione sembrava funzionare proprio dove nessuno la usa.
- [x] **Conti: un terzo di una consegna spariva da un totale verde.**
      `venditePerProdotto` contava il valore ma non **quello che saltava**, e la
      pagina la correzione ce l'aveva già in **due elenchi su tre** (registro
      Pesate e «Consegnato da fatturare»): la firma della copia debole.
      Rimisurato da me sulla dimostrazione: *Sabbia lavata 0/4 — 68,3 t per
      €605, di cui **24,3 t non valorizzabili**, più di un terzo*, prima
      dichiarati da nessuna parte.
      ⚠️ E la discriminazione che il cantiere ha tenuto invece di collassare:
      «Misto di cava», venduto a tonnellata **senza densità**, ha un valore
      perfettamente calcolabile e resta **non segnalato** — dedurre
      «non valorizzabile» da «senza densità» avrebbe messo un avviso su una
      riga sana. Verificato: `parziale false`.
- [x] **`barra-etichette`: il core entra nel banco dopo due giorni di diagnosi
      inventata**, e la controprova guadagna la scomposizione.
      Copertura **164 → 180 etichette su 28 barre, 14 superfici**; il core
      **16/0** a 430/390/360/320.
      ⛔ **E la scomposizione ha fruttato subito più del core**: la controprova
      completa passa (13 fuori posto) ma dichiara che **su tre superfici
      l'iniezione non morde — core, campo, flotta**. Campo e Flotta erano nel
      banco *da prima*: per loro quella controprova **non ha mai dimostrato
      niente**, e nessuno lo sapeva perché il verdetto era un totale unico.
      *Ogni addendo ha un lettore che lo conosce; il totale no.*
- [x] **`id · amministrazione`, la superficie «NON RAGGIUNTA» del banco delle
      modali: NON è un difetto, è una scelta — misurata, non dedotta.**
      Le sue due conferme («Rimuovere dall'organizzazione?», «Revocare
      l'invito?») non si aprono perché `guard()` in `admin.html` corto-circuita
      senza backend vivo: *«Anteprima: le azioni saranno attive quando il
      backend Firebase sarà configurato»*. Premuto davvero il bottone: `#modal`
      resta senza `show`, zero errori di pagina. La pagina è raggiungibile e
      piena (3 membri + 1 invito, bottoni visibili) — quindi il banco ha
      ragione a dire «non ho misurato niente», e ha torto a lasciarla fra i
      buchi da colmare: va **dichiarata con la sua ragione**, accanto alle
      cinque già dichiarate «senza modali per costruzione».
      ⚠️ Il mio righello ha sbagliato due volte prima di arrivarci: cercava
      `.modal`/`[role=dialog]` quando il contenitore è `#modal` con `.show`, e
      ha risposto «nessuna modale» su una pagina sana. Il sospettato più facile
      è il soggetto; era il righello.
- [x] **Scudo, le 4 tendine `#vf-verbale`: chiuse. Resta `#vf-ente`, che aspetta
      te.** `modali-dentro --solo=scudo` va da **5 KO a 1**, rimisurato da me;
      i denominatori reggono (12 aperture, 120 voci di tendina, 1 superficie su
      1) e le «voci tagliate ma non scelte» scendono da 13 a 10.
      La strada NON è stata quella del prefisso comune (scartata in roadmap):
      è per **singolo documento** — si toglie dal titolo l'apertura che ripete
      il tipo del documento stesso — quindi risponde uguale con due voci o con
      duecento, e il confronto passa da `normalizzaTesto`, che esisteva già.
      ⚠️ E ha trovato un difetto **latente che nessun banco diceva**: la voce
      vuota «— nessun verbale collegato —» è quella **selezionata di default**
      su una verifica appena aperta e a 320 px chiedeva 217,9 px in 196. Nella
      dimostrazione tutt'e due le verifiche il verbale ce l'hanno già, quindi
      quel caso non si presentava mai.

### Quello che questi tre cantieri lasciano aperto (dichiarato, non taciuto)

- ✅ **`accorciaVoceTendina` NON si sposta in `shared/` — deciso con la misura il
  09/08, riverificato il 14/08, e questa riga resta solo per non farlo rinascere
  una terza volta.** Scudo ha la stessa domanda e ha imboccato un'altra strada
  (`voceDocumentoInElenco`, per singolo documento): non è un duplicato, e il
  commento di Scudo dice **per iscritto** che lì il troncamento non si vuole.
  Chi la chiama, misurato sul codice senza commenti in 51 file di prodotto: **3
  occorrenze, tutte in Sentinella**. La regola del `shared/` scatta su «serve a
  due app», **non** su «potrebbe servire».
- ⚠️ **`#vf-esito` di Scudo**: «— nessun esito registrato —» chiede 201,9 px in
  196 a 320. Stesso difetto latente appena chiuso su `#vf-verbale`, su un campo
  diverso, mai finito in un KO. **Non toccato**, segnalato.
- ✅ **`contrasto.mjs` non apre le modali** — *era* un buco del banco (613 testi,
  0 sotto soglia, ma nessuno dentro una finestra): il contrasto delle note nuove
  era stato misurato **a mano in scratchpad** — 6,03:1 buio, 7,38:1 chiaro,
  10,39:1 sole — cioè fuori da qualunque prova che giri da sola.
  **CHIUSO il 09/08 con DUE passate, che stanno insieme e non una al posto
  dell'altra**, perché rispondono a due domande diverse:
  · `--modali` **raggiunge le finestre col gesto**: 90 finestre aperte su 186
    candidate, **4.686 testi**, 1 sotto soglia (il core, poi corretto). Copre il
    **corpo** che ogni app si costruisce con classi sue;
  · `--forzate` **fa comparire le finestre che il gesto non raggiunge**: 206
    aperture su 9 superfici, **124 testi distinti**, 0 sotto soglia. Copre le
    **parole della struttura condivisa** — titolo, corpo, bottoni del piede —
    che sono le stesse per tutte le conferme e che nessun gesto apre da solo.
  ⚠️ **Denominatore dichiarato, non nascosto**: su **cinque** superfici
  (`vetrina`, `id · non autorizzato`, `genesi · accesso`, `id · accesso`,
  `id · profilo`) la passata forzata misura **0 testi**, perché lì nessuna
  finestra si apre. Il banco le **nomina** e dice a lettere che «non vuol dire
  *a posto*: vuol dire che lì questa controprova non ha potuto dire niente» —
  invece di contarle fra le cieche, che le avrebbe fatte sparire in un numero.
  ✅ Controprova completa: **9 superfici avvelenate, 9 l'hanno bocciata**, e il
  testimone `color-mix` bocciato **0 volte su 9** (deve essere 0, se no il
  righello accuserebbe un colore sano).
  ⏱️ **E IL 09/08 A SERA, TRE LARGHEZZE INVECE DI UNA — con due scoperte che
  valgono più della copertura aggiunta.**
  ⛔ **La larghezza di prima era 430 px, e non stava scritta in nessun punto di
  `contrasto.mjs`**: è il valore predefinito di `apriSuperficie` in `giro.mjs`
  (`larghezza = 430`). Quattordici superfici, tre temi, quattro passate — **un
  telefono solo**, e un numero che **non si presentava come una decisione**.
  Adesso ne gira **tre** (`--larghezze=`, lo stesso nome che usa già
  `fuori-schermo.mjs`: battezzare la stessa idea in un secondo modo è la
  divergenza che si paga più cara).
  ⛔ **E SOTTO C'ERA UN DIFETTO VERO, PREESISTENTE, IN UNA CONTROPROVA CHE NON
  POTEVA PASSARE.** `--modali --controprova` contava fra le **cieche** le sei
  superfici che di finestre non ne hanno **nessuna**: la passata registrata
  stampava «CONTROPROVA INCOMPLETA» e usciva **1**. Riprodotto in un minuto a
  430 px senza larghezze (`--solo=vetrina` → «1 avvelenata, 0 l'hanno
  bocciata», uscita 1). Corretto con l'esenzione già scritta per `--forzate`,
  tenuta **stretta**: si scusa solo dove non si è aperta **nessuna** finestra —
  se una finestra si apre e il veleno non arriva, resta cieca e la controprova
  cade. È la stessa distinzione di tutta la giornata: «non ho potuto guardare»
  non è «ho guardato e va bene».
  ⚠️ **A 320 px la soglia si sposta davvero, e nessun banco poteva vederlo**: i
  testi che dentro le finestre prendono la soglia del «testo grande» (3:1) sono
  **20 a 430 px, 20 a 390, 15 a 320** — **cinque cambiano soglia a 4,5:1 senza
  cambiare colore**. Sono cinque numeri `.sv` a 20px nel **core**, e il
  meccanismo è verificato sul sorgente: `.sv{font-size:20px;font-weight:800}` e
  un `@media(max-width:360px)` che li porta a **18px** — 20px in grassetto sta
  **sopra** il confine dei 18,66, 18px sta **sotto**. Oggi reggono anche 4,5:1
  (**0 KO**), ma il margine si è stretto e va saputo.
  ✅ Esito delle tre larghezze: `--modali` 90 finestre su 186 a ciascuna,
  **952 testi**, **0 KO**; `--forzate` 206 aperture, **106 testi**, **0 KO**.
  Controprove: 27 superfici·larghezza avvelenate su `--forzate`, **27 bocciate**,
  testimone 0; 16 su 16 su `--modali`, testimone 0.
  ⚠️ E tre difese di righello aggiunte, di cui una che avrebbe fatto stampare
  «0 sotto soglia» **senza aver misurato niente**: la chiave dei doppioni non
  portava la larghezza, quindi 430 si mangiava 320.
- ⚠️ **`.avatar.warn` non è dipinta da nessuno** (l'unico stato che il foglio
  condiviso conosce è `.sup`), e resta viva in `ric-list` di Conti da prima di
  oggi. `classi-orfane` non la vede perché guarda il **nome** — `warn` è
  vivissima come `.badge.warn` — non la **combinazione**.

- [x] **B5 (com'era, e resta per la MISURA che l'ha aperta — non è lavoro da
      fare: la chiusura è la voce «LE RIGHE CHE L'IMPORT CANCELLA ADESSO SI
      VEDONO», più giù in questo file). I LETTORI CSV CHE CANCELLANO UNA RIGA IN
      SILENZIO — il rovescio esatto della passata di stanotte.** ⏱️ *Aperta il 13/08 dalla ricerca
      sull'assenza dichiarata (`docs/RICERCA_CONTINUA_ASSENZA.md`), con i numeri
      **rimisurati** prima di scriverli qui.*
      Stanotte abbiamo guardato i file che **escono** e trovato sedici difetti.
      Questa riga guarda i file che **entrano**: quando qualcuno importa un CSV e
      a una riga manca un numero, il lettore la **cancella**, e il `.filter` sta
      **dentro** il lettore — che restituisce solo i sopravvissuti. Quindi la
      pagina **non potrebbe dirlo nemmeno volendo**: chi importa 200 righe e ne
      vede 180 non ha modo di sapere quali venti mancano né perché.
      È il principio del fondatore all'ingresso: una riga cancellata in silenzio
      è la forma più tranquilla che l'assenza possa prendere.
      ⛔ **Il numero è di CANDIDATI, non di difetti**, e i due righelli non vanno
      d'accordo: la ricerca dice **13 su 23** («può scartare per un dato
      mancante», giudicato leggendo), il censimento statico rifatto da me dice
      **15 su 23** («scarta e non lo dichiara»). Due domande diverse, due numeri
      diversi — e nessuno dei due è il conto dei difetti: un `.filter` che toglie
      l'intestazione o l'ultima riga vuota è **giusto**. Sulle passate di questa
      forma il rapporto vero è stato meno di uno su dieci.
      ✅ **La forma esiste già in casa e non va reinventata**: `rientroRilievi`
      di Terra torna `{scritti, rientrano, persi:[{nome, ragione}]}`. È l'unica,
      e guarda il giro di andata e ritorno di ciò che scriviamo NOI, non
      l'ingresso di un file altrui — se ne prende la **forma**, non il corpo.
      ⚠️ E il contratto va allargato con la testa: se `parseXCsv` torna un array
      e domani un oggetto, si rompe ogni chiamante (è la famiglia del `NaN`
      silenzioso di `disegnaSpark`). La strada quasi sempre giusta è una funzione
      **accanto**, come `rientroRilievi` sta accanto a `parseRilieviCsv`.
      **Come si misura**: si costruisce un CSV con una riga a cui manca il
      numero, lo si passa al lettore e si **contano** le righe che tornano; e la
      pagina, dopo l'import, deve dire quante sono entrate, quante no e **perché**
      — se no è la guardia scollegata della regola 20.
      *In lavorazione dal 13/08 sui nove candidati di Campo, Conti, Flotta e
      Terra; i sei di Scudo e Sentinella restano da fare (quelle due app le
      stavano scrivendo altri cantieri).*

- [x] ✅ **LA CI ERA ROSSA SU UNA RIGA SOLA DA ORE, E ADESSO IL DIFETTO È
      DICHIARATO INVECE CHE ROSSO.** *13/08.* Il checkpoint `20260813-164000_…`
      fu scritto **predicendo** l'ora invece di leggerla da `date -u`: è entrato
      in git alle **16:37:45**, due minuti avanti. Il file è già stato riscritto
      col nome giusto, ma `date-checkpoint.mjs` legge **ogni percorso mai
      aggiunto** alla storia — di proposito, se no basterebbe un `git mv` per
      farlo tacere.
      ⛔ **Toglierlo davvero chiede un `--force-with-lease`, che è distruttivo e
      resta fermo al fondatore.** Quindi la scelta vera era fra due mali: una CI
      rossa su quella riga sola — che **insegna a non guardare il rosso**, ed è
      il difetto peggiore di tutti, già raccolto in `CLAUDE.md` — e
      un'**eccezione dichiarata per nome**. Scelta la seconda, con la difesa che
      questo repository usa già per le eccezioni: una seconda prova **cade il
      giorno in cui quel percorso smette di essere mal datato**, cioè il giorno
      in cui la storia viene riscritta. **L'eccezione non può sopravvivere alla
      sua causa.**
      ⚠️ E la controprova sta nei **due versi**, senza toccare nessun file (le
      funzioni prendono la mappa): con l'eccezione attiva un **altro**
      checkpoint mal datato cade lo stesso — l'eccezione non è un interruttore —
      e col percorso risanato l'elenco dei mal datati non lo contiene più.
      **Il giro `node` è adesso 34 comandi a posto, 0 caduti**, per la prima
      volta stanotte: **2.913** asserzioni.
      ⛔ **Il blocco NON è chiuso**: la storia va ancora riscritta, e finché non
      succede la voce `SCUSATI` resta lì a dirlo.

- [x] ✅ **B4-ter. DALL'ADEMPIMENTO IN SCADENZA AL REPORT DI ESATTAMENTE QUEL
      PERIODO** *(13/08, Sentinella).* **La forma del difetto è nuova e vale più
      dell'unità**: non un numero falso, ma **un documento vero che risponde a
      un'altra domanda**. Lo scadenzario sapeva QUANDO va consegnato un
      adempimento; il Report faceva **digitare** «dal» e «al»; fra le due cose
      non c'era niente — quindi il periodo lo indovinava chi premeva il bottone,
      e **due date scritte a mano non sono smentite da niente**: i numeri sono
      tutti veri, a essere sbagliata è la **domanda** a cui rispondono.
      Oggi dalla riga della scadenza si arriva al Report con l'intervallo già
      impostato e **dichiarato a schermo** — «Periodo dell'adempimento «X»: dal
      01/04/2026 al 30/09/2026 (183 giorni). Le date non sono state scelte a
      mano.» — e la frase **sparisce** appena si tocca una data, perché da lì in
      poi direbbe il falso.
      ⛔ **`PERIODICITA` non si poteva riusare, ed è la misura che lo dice**:
      quella conta i **giorni** con cui si MISURA un punto («trimestrale» = 90);
      un documento si conta in **mesi di calendario**, se no il trimestre che
      chiude il 30/09 comincia il **03/07** e il report per l'ente non guarda il
      1° e il 2 luglio. Lista nuova `PERIODI_ADEMPIMENTO`, in mesi.
      ⛔ **E il termine di consegna NON ha un ripiego.** Dedurre zero sposta
      **tutto** il periodo in avanti: misurato sulla relazione annuale «entro il
      30/04», il periodo vero è **01/01→31/12/2025** e con lo zero dedotto
      sarebbe stato **01/05/2025→30/04/2026** — un documento vero su un altro
      anno. Uno zero **scritto** è una risposta; uno zero **dedotto** è il
      difetto che questa unità esiste per togliere. Quando non si sa, il bottone
      **dice cosa manca e non naviga**: portare al Report con un trimestre
      plausibile già scritto sarebbe indistinguibile da quello giusto per chi
      legge il documento finito.
      ⛔ **NIENTE INVIO AUTOMATICO, e non è una mancanza da colmare**: siamo una
      PWA senza backend, quindi «invio automatico» scritto in un'interfaccia che
      non invia niente sarebbe un numero tranquillo. La riga di
      `docs/CONCORRENTI_SENTINELLA.md` resta **CONFERMATA ASSENTE** (sentinella
      13, totale 47 invariati); a cambiare è la sua **prova**, che diceva «lo
      scadenzario non produce il report» ed è falsa da oggi — la **terza forma
      d'invecchiamento**, prodotta dal nostro stesso lavoro nella stessa
      giornata.
      ⚠️ **Due difetti li ha trovati lo SCATTO, non il codice**: la coda «copre
      … → …» appesa a `.meta` finiva sotto il `-webkit-line-clamp:2` del foglio
      condiviso — testo morto **proprio sul dato che dice se il report partirà
      giusto** — e l'etichetta a due righe disallineava i campi. Il periodo ha
      adesso una riga sua (`.ade-per`), e il banco **misura** che non sia
      tagliata (`scrollHeight > clientHeight`): un banco che legge il DOM non se
      ne sarebbe accorto, `textContent` c'è anche quando non si vede.
      ⛔ **E la controprova del banco andava fatta UN'INIEZIONE PER VOLTA**: con
      tutte e cinque insieme due difetti **si mascherano a vicenda** (una riga
      già nascosta non può «non sparire») e la controprova dichiara riuscita una
      prova cieca — la **seconda** delle sei cause travestita da verde. Da qui
      `--difetto=N`: singolarmente cadono 4 · 1 · 1 · 3 · 7 controlli.
      Prove: **+16** in `run-kpi` (2124 → 2140, 0 falliti) e il banco
      `browser/sentinella-periodo-adempimento.mjs` (34 ok, 0 KO; controprova 13
      caduti su 34, 5 iniezioni su 5 a segno). Controprova `node`: **16
      iniezioni, 15 distinte, 1 cieca DICHIARATA** — `+periodoMesi` al posto di
      `numeroDichiarato` è difesa in profondità dal limite `>= 1`, e **resta
      nell'elenco con la ragione** invece di essere tolta per avere un conto più
      bello. Fondo di copertura di Sentinella **134 → 139** (conto vero
      139/139): a 134 la guardia stava cinque sotto e non poteva più scattare.

- [x] ✅ **B5. LE RIGHE CHE L'IMPORT CANCELLA ADESSO SI VEDONO, CON LA RAGIONE**
      *(13/08 — nove lettori di Campo, Conti, Flotta e Terra).* Rovescio esatto
      della passata sui file che **escono**: il `.filter` che scarta una riga sta
      **dentro** il lettore, che restituisce solo i sopravvissuti — quindi la
      pagina **non poteva dirlo nemmeno volendo**.
      ⛔ **E il denominatore non somiglia a quelli delle altre passate: nove su
      nove.** Non è un `.filter` scritto male, è **strutturale**, ed è per questo
      che il rapporto «meno di uno su dieci» qui non vale: la domanda era puntata
      su un difetto di forma, non su una svista.
      Misura (righe **scritte → entrate**): `conti.parseFattureCsv` **6→1** ·
      `terra.parseRilieviCsv` **6→1** · `conti.parseIncassiCsv` **5→1** ·
      `flotta.parseTelemetriaCsv` **5→1** · `conti.parseListinoCsv` **4→1** ·
      `conti.parsePesateCsv` 4→2 · `campo.parseSquadreCsv`,
      `flotta.parseMezziCsv`, `terra.parseFrontiCsv` 4→3.
      Il caso peggiore è **Conti fatture**: cinque righe su sei sparivano, e una
      riga persa è un credito che non entra nell'aging, nei solleciti né
      nell'esposizione del cliente — **il totale a schermo è più basso del vero e
      non c'è niente da leggere che lo dica**.
      ✅ **E quello che è SANO non deve dichiarare niente**, misurato e non
      dedotto: `.filter(Boolean)` sulle righe vuote (9/9) e il filtro
      sull'intestazione (9/9) sono giusti; e così la **riga di coda `;;;` che un
      foglio di calcolo salva da sé** — dopo il `trim` non è vuota e arriva fino
      ai filtri, ma contarla vorrebbe dire **accusare l'utente di un difetto del
      suo Excel**. Ha un contatore suo (`vuote`) e resta muta.
      **La forma**: nove funzioni `scarti<X>Csv` **accanto** ai lettori — non un
      ritorno allargato, che avrebbe rotto tutti i chiamanti (è il caso
      `disegnaSpark`) — con la forma di `rientroRilievi`:
      `{lette, entrano, persi:[{nome, ragione}], vuote}`. **Zero chiamanti
      toccati**, e il verdetto **non è riscritto**: si chiede al lettore riga per
      riga.
      ⛔ **Un difetto in più che il censimento non prometteva**: l'import del
      **listino** un conto ce l'aveva già, e sbagliava in due modi — ricontava le
      righe grezze con una **seconda copia** di `isIntestazione` e attribuiva a
      *tutte* le righe cadute la ragione «non avevano un prezzo leggibile»,
      **falsa** quando a mancare è il nome. *Un numero giusto con una ragione
      sbagliata costa più di nessuna ragione.*
      ⚠️ Completata la mappa di `esito` in Campo e Flotta: aveva **due voci su
      tre** e faceva ricadere l'avviso sul **neutro** — «non è successo niente»
      proprio dove la frase dice che delle righe non sono entrate (regola 18).
      ⚠️ **Le iniezioni hanno bocciato due righelli del cantiere stesso**, tutti
      e due nel verso che rassicura (il taglio del gestore cominciava *dopo* la
      riga iniettata; un conto per pagina non vedeva un gestore su due):
      corretti **restringendo**, non allentando.
      ⚠️ E questa unità ha **fatto scadere due iniezioni** di
      `terra-frasi-da-uno.mjs`, che citavano il codice fino al `+ ".");` finale:
      la controprova girava su un prodotto sano **senza che niente diventasse
      rosso**. Rimesse sul bersaglio, `iniezioni-fresche` torna **376/376**.
      Prove: `run-kpi` **2140 → 2182** (+42), banco nuovo
      `browser/import-righe-perse.mjs` (**57 prove**, controprova 8 iniezioni su
      8 → **48 cadute su 57**, soglia **derivata** `prove − CASI.length` e non
      scritta a mano).
      **Debito dichiarato con la misura**: il motore di `frasePersi` è scritto
      **quattro volte**, una per pagina, e va in `shared/dw-app-ui.js` (non fatto
      perché in `shared/` stavano scrivendo altri); e restano **quattro** lettori
      nelle stesse app con la forma mite del difetto — `campo.parsePianoCsv`,
      `conti.parseGareCsv`, `conti.parseClientiCsv`, `flotta.parseRicambiCsv`,
      tutti **3→2** sulla riga senza identità — più i **sei** di Scudo e
      Sentinella, lasciati stare perché ci stavano lavorando altri cantieri.
      ✅ `conti.parseMovimentiCsv` **3→3**: l'unico che già dichiarava gli
      scartati.

- [x] ✅ **B5-bis. I SEI LETTORI DI SCUDO E SENTINELLA — e le sei funzioni che un
      cantiere morto ha lasciato SENZA PROVA.** *Chiuso il 14/08.* Il cantiere è
      morto sul limite di sessione **dopo** aver scritto le funzioni e **prima**
      di provarle: `copertura-funzioni` le ha trovate come «**6 SENZA PROVA**»,
      che è esattamente il caso per cui quel censimento esiste. Le prove le ha
      scritte chi ha raccolto il lavoro, **misurando che cosa le funzioni fanno
      davvero** — non che cosa il cantiere diceva che facessero, perché non ha
      fatto in tempo a dirlo.
      Misura (righe **scritte → entrate**): `scudo.parseScadenzeCsv` **4 → 1**,
      `sentinella.parseAdempimentiCsv` **3 → 1**, `sentinella.parseVolateCsv`
      **3 → 1**, `scudo.parseLavoratoriCsv` e `sentinella.parseRicettoriCsv`
      2 → 1 sulla riga senza identità.
      ✅ **E la decisione sulla data italiana è stata presa bene**: `01/09/2026`
      — il formato che un foglio di calcolo italiano scrive **da solo** — viene
      **rifiutato dicendolo**, con la ragione che nomina il formato che serve
      («va scritta AAAA-MM-GG, non «01/09/2026»»). Un rifiuto **muto** non
      sarebbe stato nessuna delle due scelte possibili.
      ✅ **E le ragioni rispettano la convenzione delle quattro forme** senza che
      il cantiere l'avesse ancora ricevuta quando ha scritto: «non è stata
      scritta» ≠ «non esiste» ≠ «non si legge».
      ⛔ **UN DIFETTO DEL CONTROLLO, trovato dal suo stesso rosso**: il gestore
      dell'anagrafica di Scudo ha rinominato `saltate` in `gia` — **a ragione**,
      perché il vecchio messaggio metteva quattro cose diverse in un numero solo
      — e la **regola 12** di `run-stile` ha smesso di vederlo, perché
      riconosceva i gestori dal **nome del contatore** (`dup|saltat\w*`). Il
      segno non è stato un allarme: è stata la **controprova**, che togliendo la
      difesa dal file vero non produceva **nessuna violazione nuova**. *Una
      regola che smette di guardare un soggetto non lo dice: lo dice solo la sua
      controprova.* Adesso la domanda è **strutturale** — dentro un ramo guardato
      da `.some(`/`.has(`, c'è un contatore che si alza **e** un `continue`? —
      e il costo è stato misurato **prima**: riconosciuti **10 → 11** gestori,
      l'unico che entra è proprio quello rinominato, **nessuno esce**, zero falsi
      allarmi.
      ⚠️ E l'unità ha fatto **scadere un'iniezione** di `scudo-frasi-da-uno`, che
      citava la frase vecchia: rimessa sul bersaglio, `iniezioni-fresche` torna
      **378/378**.
      **Misure**: `run-kpi` 2223 → **2229** (+6, le sei prove mancanti);
      `run-stile` **321/0**; copertura app **751/751**; giro `node` **3.023**
      asserzioni, **34 comandi a posto, 0 caduti**.
      ⛔ **E QUI VA CORRETTA UNA COSA CHE AVEVO SCRITTO IO POCHE ORE PRIMA, ED
      ERA FALSA.** Avevo lasciato scritto: *«`scartiVolateCsv` nomina la riga
      persa con l'ORA quando a mancare è la data, quindi due righe diverse si
      chiamano tutt'e due «10:00»»*. **Non è vero, e il difetto era nella mia
      prova**: il CSV che le avevo passato aveva le colonne
      `data;ora;cava;…` mentre il lettore vuole `data;fronte;nFori;…`, quindi
      il campo che il messaggio usa per il nome pescava l'**ora**. Con un file
      vero il prodotto risponde bene: «**Fronte Sud** → la data non è stata
      scritta» e «**Fronte Est** → la data non esiste», e il ripiego
      `cod || fronte || "riga N"` c'era già.
      ⚠️ **È la terza volta in una notte che una fixture sbagliata accusa un
      prodotto sano** (le altre due su `parseScadenzeCsv` e `parseFattureCsv`, e
      tutt'e due erano colonne indovinate invece che lette). La regola di casa
      esiste già — *«prima di dire che c'è un difetto va letto COME il codice si
      aspetta i dati: una prova sbagliata che accusa il codice fa perdere più
      tempo di nessuna prova»* — e stanotte l'ho pagata tre volte. La difesa che
      costa dieci secondi: **si legge la riga di destrutturazione del lettore
      prima di scrivere il CSV**, non dopo che il numero non torna.
      ⛔ E la ragione per cui questa correzione è scritta invece che cancellata:
      una riga di roadmap che propone un lavoro **manda qualcuno a farlo**. Un
      difetto immaginario lasciato scritto costa un cantiere.
- [x] ✅ **B6 — CHIUSA il 14/08, e il candidato era un difetto: 26 contatori
      dicevano «0» dove non era stato misurato niente.** La finestra è **larga e
      osservabile**, e il perché è misurato: `window.go` arriva da
      `shared/dw-app-ui.js` in **45–176 ms** mentre il programma dell'app aspetta
      il proprio modulo dati — quindi in quella finestra la barra in basso
      **funziona** e si aprono tutte le sezioni.
      **Denominatore: 19 schermate su 19 fotografate dentro la finestra** (Campo
      5, Scudo 8, Sentinella 6), **42 numeri visibili** misurati (26 contatori +
      16 KPI).
      · **26 contatori a «0»** — `Squadre in turno 0`, `Chi c'è oggi 0`,
        `Lavoratori 0`, `Permessi di lavoro 0`, `Centraline e sensori 0`,
        `Registro volate 0`… — corretti a **«—»**, 30 in tutto.
      · **16 KPI non erano un difetto**: nascevano già «—». La forma giusta era
        **nella stessa pagina, due righe più su**.
      ⛔ **E il censimento per parola della voce era un falso positivo per
      intero**: l'`1` di Campo è un commento sulla foto, i `2` di Terra sono la
      data di caricamento *nel visore*. Le app hanno **zero** parole per «sto
      caricando» — la forma da riusare non era quella, era il «—» dei KPI.
      ✅ **Misura del dopo, stesso ritardo e stesse 19 schermate: 0 numeri
      tranquilli su 42.** E il **verso opposto** misurato apposta: dopo l'arrivo
      dei dati **nessun contatore resta «—»** (54 guardati) — scrivere «non lo
      so» dove la verità è un numero sarebbe peggio del difetto.
      **Il banco**: `browser/finestra-caricamento.mjs`, soggetti presi dal **DOM**
      e non da un elenco (un contatore nuovo scritto con «0» cade da solo), col
      contrassegno del pid riletto dal server. Sano **15/0**; controprova **30
      iniezioni su 30 sul bersaglio**, 3 KO voluti; registrato in `tutti.mjs`.
      ⚠️ Un difetto del righello, trovato e corretto: `pon-tot` esiste identico
      in Campo **e** Sentinella, e un insieme di sole stringhe contava 29 su 30 —
      il banco si accusava da solo di un'iniezione scaduta inesistente.
      ⏱️ **Candidato misurato e NON corretto** (è un'altra famiglia): dentro la
      finestra **i comandi delle sezioni sono morti ma sembrano vivi** — premuto
      «Aggiungi» in tutt'e tre le app non succede niente, nessun toast, nessun
      errore. È la famiglia di `chiediDati`, e vuole una decisione su *che cosa*
      deve dire la pagina.

- [x] **B6 (com'era, e resta per la MISURA che l'ha aperta — non è lavoro da
      fare). «NON ANCORA CARICATO» NON È «NON C'È» — la quarta faccia del tema
      della settimana, e per ora è un CANDIDATO, non un difetto.** ⏱️ *Aperta il
      13/08 a notte, dopo che le prime tre facce erano chiuse: i file che
      **escono** (16 difetti), i file che **entrano** (9 lettori su 9), e il
      documento vero che risponde a un'altra domanda.*
      La domanda: **fra l'apertura della pagina e l'arrivo dei dati, che cosa
      c'è scritto sullo schermo?** Se in quella finestra un KPI disegna «0» o un
      elenco dice «nessun rilievo», l'app sta dicendo una cosa **falsa e
      tranquilla** — ed è lo stesso principio del fondatore applicato al
      **tempo** invece che al dato: *l'assenza di un dato non è un dato
      favorevole*, e «non lo so ancora» non è «non c'è».
      ⚠️ **Il segnale, e va letto per quello che è.** Comando:
      `for a in campo conti flotta scudo sentinella terra; do grep -ciE
      "caricamento|sto caricando|non ancora caricat" apps/$a/index.html; done`
      → **campo 1 · terra 2 · conti 0 · flotta 0 · scudo 0 · sentinella 0**.
      Quattro app su sei non hanno **nessuna** parola per dire «sto caricando».
      ⛔ **Ma questo NON è il conto dei difetti**, ed è esattamente l'errore che
      questo file ha già pagato tre volte: un censimento per **parola** misura
      una forma di scrittura, non la verità. Un'app può non avere quella parola
      **perché non le serve** — se disegna solo dopo aver ricevuto i dati, la
      finestra non esiste e non c'è niente da dire.
      ⚠️ E leggere il codice non basta a chiudere la domanda: in Scudo lo stato
      nasce come `let LAV = [], SCA = [], …` e `refresh()` è chiamata più giù,
      ma **se paint e caricamento si incrocino lo dice solo l'orologio**, non
      l'ordine delle righe. Dedurlo da qui sarebbe la diagnosi pubblicata e
      falsa già pagata il 07/08.
      **Come si misura** (ed è l'unica cosa che chiude la voce): si apre la
      pagina con la sorgente dati **rallentata** — un ritardo iniettato nella
      risposta HTTP del modulo dati, mai sul file — e si **fotografa lo schermo
      prima** che i dati arrivino. Il KO è un **numero o una frase tranquilla**
      in quella finestra: «0 mezzi», «nessuna scadenza», un KPI a zero. Il
      denominatore da stampare è **quante schermate si sono riuscite a
      fotografare in quella finestra**: se la finestra è troppo stretta per
      essere vista, quello è il risultato e va scritto — non un verde.

- [x] ✅ **LA CONVENZIONE DELLE RAGIONI — misurata invece che decisa, ed è un
      risultato BUONO.** *13/08, a valle di B5.* Censite le ragioni dei `persi[]`
      delle nove funzioni `scarti<X>Csv`: **17 stringhe distinte**, e — **senza
      che nessuno le avesse coordinate** — convergono su **quattro forme sole**:
      · «X **non è stato scritto**» — il campo è vuoto, nessuno l'ha compilato;
      · «X **non si legge**» — c'è qualcosa, ma non è un numero o una data;
      · «la data **non esiste**» — forma giusta, giorno inesistente (`2026-13-45`);
      · «X **è negativo**» — valore fuori dominio;
      più «manca il cliente» / «manca il nome della squadra» per l'identità.
      Comando: `grep -rhoE '"(il |la |l.|manca|non )[^"]{6,60}(scritt|legge|
      misurat|esiste|negativ)[^"]*"' apps/*/[a-z]*-data.js | sort | uniq -c`.
      ⚠️ **E la prima domanda era quella sbagliata**: cercando `ragione: "…"` il
      censimento ha risposto **zero**, con la faccia con cui avrebbe detto la
      verità — le ragioni non sono scritte come letterali di quel campo, si
      compongono. È la regola già scritta, incontrata di persona.
      ✅ **La distinzione fra «non è stato scritto» e «non si legge» va tenuta**,
      e non è pignoleria: è la stessa che gli standard internazionali fanno fra
      *missing* e *invalid* (vedi `docs/RICERCA_CONTINUA_ASSENZA.md`), e per chi
      riceve il file cambia **che cosa deve andare a chiedere**.
      ⚠️ **Niente punto finale**: sedici su diciassette non ce l'hanno, perché la
      ragione si compone dentro una frase più lunga. La diciassettesima **non è
      una ragione di lettore** — è un `motivo` di Terra che chiude una frase sua,
      e lì il punto è giusto: guardata prima di «correggerla», che l'avrebbe
      rotta.
      ⛔ **Perché è stata scritta ADESSO e non domani**: nel momento in cui è
      stata misurata, **due cantieri stavano scrivendo dieci lettori nuovi
      insieme**. È esattamente il punto in cui una convenzione diverge — il
      difetto già pagato qui con la convenzione sui numeri, finita scritta
      quattro volte con tre comportamenti diversi. La convenzione è stata
      **mandata ai due cantieri mentre lavoravano**, col vincolo di dichiarare
      nella consegna ogni forma nuova che dovessero coniare.

- [x] ✅ **02/09 sera, rimisurato A MACCHINA FERMA come pretendeva la riga: tre
      passate di fila sullo stesso commit (`3ae2df59`), nessun altro Chromium in
      giro — 34 ok, 0 KO, 34 ok, 0 KO, 34 ok, 0 KO; più la quarta della famiglia
      di Sentinella nel pomeriggio, 34/0.** Le due passate storte del 13/08
      erano la SCENA sotto contesa (tre cantieri coi loro Chromium), non
      prodotto: nessun errore di pagina da leggere. Resta valida la nota qui
      sotto come metodo — il totale che scende è il segno — e l'unico residuo
      è un candidato piccolo: dare anche al controllo «la pagina non solleva
      errori» una precondizione dichiarata, come ce l'hanno i casi.
      *(testo originale)* **B7. `sentinella-periodo-adempimento` È INTERMITTENTE — e va rimisurato a
      MACCHINA FERMA prima che qualcuno ci apra un cantiere.** ⏱️ *13/08, notte,
      rilanciandolo sul committato: è nato oggi e non era mai girato fuori dal
      cantiere che l'ha scritto.*
      Tre passate di fila **sullo stesso commit**, senza che nulla cambiasse:

      | passata | esito |
      |---|---|
      | il cantiere che l'ha scritto | **34 ok, 0 KO** |
      | prima mia | 22 ok, **2 KO**, 2 non misurati |
      | seconda mia | 16 ok, **2 KO**, 4 non misurati |
      | terza mia | **tutto verde** |

      ⛔ **Il totale che scende è il segno**, non i KO: 34 → 26 → 22 asserzioni
      dichiarate. È «un banco che non raggiunge il suo soggetto dichiara meno
      prove», già scritto in `CLAUDE.md`, e qui il banco fa la cosa **giusta** —
      scrive `NON MISURATO`, elenca le righe che non sono arrivate a schermo e
      **non accusa**. Quella parte funziona.
      ⚠️ **Quello che resta da capire è il KO «la pagina non solleva errori»**:
      nelle due passate storte la pagina un errore lo solleva, nella terza no.
      **Non l'ho inseguito adesso, e la ragione è misurata**: mentre giravano,
      sulla macchina c'erano **tre cantieri** con i loro Chromium. Un'accusa
      raccolta sotto contesa è indistinguibile da una vera, ed è esattamente il
      caso che il 09/08 è costato **due riverifiche** perché incontrato da solo,
      senza le passate in cui era verde.
      ⛔ **Quindi non aprire un cantiere su questi due KO senza averli prima
      rivisti a macchina scarica.** Se a macchina ferma spariscono, il difetto è
      la **scena** (la precondizione va allargata anche al controllo degli
      errori di pagina, che oggi non ne ha una); se restano, è prodotto e allora
      c'è un errore vero da leggere nella console.
      **Come si misura**: nessun altro processo pesante in giro (`ps -eo
      pid=,args= | grep chrome`), tre passate di fila, e si guarda **il totale
      delle asserzioni dichiarate** prima dei KO.
      ⏱️ **E il 14/08 la stessa famiglia ha morso una SUITE `node`, non un
      banco** — che è la prova che non riguarda il browser ma la **macchina**.
      Il giro `node --tz` ha dichiarato caduto `funzioni-mai-usate.mjs` **solo
      in ora italiana**, e per un attimo sembrava un difetto che dipende
      dall'orologio (che sarebbe stato serio: l'ora italiana è quella del
      cliente). Rilanciata **da sola**, con lo stesso `TZ=Europe/Rome`:
      **4 passati, 0 falliti**, 699 funzioni guardate. Non era l'orologio: sulla
      macchina c'erano **un giro del browser e un cantiere**.
      ⛔ E il segno che lo distingue da un difetto vero è nel registro: il
      comando è caduto **senza stampare nessuna riga `✗`** — cioè non ha
      fallito un'asserzione, è **morto**. Un test che fallisce dice quale; uno
      che soccombe alla macchina non dice niente.
      **Quindi la regola pratica, per chi legge un rosso mentre gira altro**:
      prima di aprire un cantiere si rilancia **quel solo comando, da solo**. Se
      passa, il rosso parlava della macchina.

- [x] ✅ **IL DEBITO DI B5, CHIUSO TUTTO E DUE** *(14/08, raccogliendo un cantiere
      morto sul limite di sessione prima di consegnare: le sue misure non sono
      arrivate, quindi qui c'è solo ciò che ho **verificato io** sulla copia).*
      **A · `frasePersi` in un posto solo.** Era scritta **quattro volte**, una
      per pagina, in Campo, Conti, Flotta e Terra. Adesso sta in
      `shared/deepwork-id-client/dw-shell.js`, accanto a `conta` che già usa.
      ✅ **E la misura dice una cosa che vale la pena scrivere: le quattro copie
      erano ancora IDENTICHE carattere per carattere** (stesso md5, `diff` a
      coppie vuoto). Cioè **si è fatto in tempo**: non c'è nessuna divergenza da
      raccontare come era costata la convenzione sui numeri, finita scritta
      quattro volte con tre comportamenti diversi. Questa volta la regola di
      `shared/` è stata applicata **prima** che il costo maturasse.
      ⚠️ E la guardia non è scollegata: `run-stile` ha una **regola 32** che
      pretende che le quattro pagine **la usino davvero** invece di tenersene una
      copia. Non poteva essere gratis — `UI_CONDIVISA` è derivato dai `window.X =`
      di `dw-app-ui.js`, e questa funzione sta in `dw-shell.js`, che è un modulo
      ESM: il controllo è scritto a mano lì, con la ragione.
      **B · I quattro lettori ancora muti**, la forma mite dello stesso difetto:
      `campo.parsePianoCsv`, `conti.parseGareCsv`, `conti.parseClientiCsv`,
      `flotta.parseRicambiCsv` — tutti perdevano **la riga senza identità** e
      nessuno lo diceva. Adesso hanno la loro `scarti<X>Csv` **accanto**, con la
      forma di `rientroRilievi`, e la pagina lo dice.
      **Misure mie, sulla copia**: `run-kpi` 2193 → **2226**, 0 falliti;
      copertura app 741 → **751/751**; condivisi 173 → **174/174** (`dw-shell.js`
      47 → 48); giro `node` **3.017** asserzioni, **34 comandi a posto, 0
      caduti**; `run-stile` **verde** con la regola 32 dentro.
      ⚠️ **Quello che NON posso attestare**: la controprova del cantiere, che non
      ha fatto in tempo a mandarla. Le prove ci sono e passano; che **sappiano
      fallire** lo dirà chi rimette i difetti.

- [x] ✅ **IL CONTROLLO PER ADDENDO, messo DOVE I NUMERI NASCONO** *(14/08, e
      nato da un errore mio di un'ora prima).* Nei documenti avevo scritto
      «**2226 + 318** + 75 + …» dove il vero era «**2223 + 321** + …»: due
      addendi sbagliati **che si cancellavano**. Quindi la somma tornava, il
      totale era giusto, e **ogni controllo diceva ✓** — è alla lettera il caso
      «coerente ma falsa» che `numeri-nei-documenti.mjs` descrive nel proprio
      commento, e che **lì non si può prendere**: quel file non lancia le suite,
      e il conto statico delle prove non funziona perché si generano dentro i
      cicli (**2.122 statiche contro 2.229 vere**). Allargare la regex sarebbe
      la strada sbagliata, come è già scritto nel suo commento.
      Quindi il controllo sta in `giro-node.mjs`, che è **l'unico posto che le
      ha lanciate tutte** e ha il totale di ognuna: confronta **ogni addendo
      scritto nel documento con la suite che l'ha prodotto**, e lo nomina.
      ⚠️ **L'elenco delle otto suite NON è riscritto**: si legge da
      `numeri-nei-documenti.mjs`, che già ce l'ha e nello stesso ordine in cui i
      documenti scrivono la somma — **derivato, non gemello**. Se domani le
      suite diventano nove, il controllo lo sa da sé; e se l'elenco non si legge
      **lo dichiara** invece di tacere.
      ⛔ **E alla prima passata ha trovato un difetto in sé stesso**, che vale
      più della sua nascita: `fogli-guardati.mjs` compare **due volte** nel giro
      (due passate con flag diversi) e la prima stesura le **sommava** — 3 + 7 =
      **10** contro i 3 veri. È la «ripetizione contata come roba nuova» che
      questo stesso file racconta per il **4741** di `orologio-cliente`, rifatta
      da chi la stava citando. Adesso si tiene la **prima** passata.
      **Controprova**, ed è quella che conta: rimessi **due addendi che si
      compensano** (2226 + 324), la somma torna e il totale è giusto — il giro
      cade lo stesso e li nomina tutti e due, con la suite accanto. Ripristino
      da copia con `diff -q`, mai `git checkout`.

- [x] ✅ **B8. IL FILE SBAGLIATO NON ENTRA PIÙ IN SILENZIO — e la difesa non
      rompe il caso che doveva restare.** *Chiuso il 14/08.*
      Importando in Scudo, nell'anagrafica dei lavoratori, un CSV **di fatture**,
      entravano **due lavoratori chiamati «numero» e «2026/001»** e niente lo
      diceva. Adesso il file viene **riconosciuto** e l'app dice **di che file si
      tratta**: «l'elenco delle fatture di Conti».
      ⛔ **La difesa ovvia era già esclusa**, ed è la ragione per cui questa voce
      era stata scritta col limite dentro: i lettori tollerano **di proposito**
      un file **senza** intestazione, perché chi esporta da un gestionale e
      incolla solo i dati deve poter importare. Quindi non si pretende
      l'intestazione: si riconosce quella di un'**altra** tabella e ci si ferma.
      `CSV_TABELLE` in `shared/deepwork-id-client/dw-shell.js` ne censisce **42**.
      ✅ **I tre numeri, misurati da me e non presi sulla parola del cantiere**
      (`fileDiAltraTabella(testo, ammesse)`):
      · **42 intestazioni legittime provate → 0 rifiutate per sbaglio**. È il
        numero da cui dipendeva tutto: un falso allarme qui **blocca un import
        buono**, che è peggio del difetto;
      · un CSV di un'altra app → **riconosciuto**, con l'etichetta leggibile;
      · un file **senza intestazione** → **passa**, come prima.
      ⛔ **E il controllo per addendo, scritto un'ora prima, ha preso ME**: dopo
      questa unità `run-stile` è passata da 321 a **322**, io avevo aggiornato
      solo l'addendo di `run-kpi`, e la somma scritta faceva **2693 contro
      2694**. Il giro l'ha nominato — «l'addendo 2 (run-stile.mjs) dice 321, la
      suite ne ha eseguite 322» — invece di lasciarlo passare come ha fatto
      stanotte con la coppia che si compensava.
      ⚠️ **E una misura buttata, che vale come lezione**: la prima volta ho letto
      «42 su 42 rifiutate per sbaglio» e stavo per aprire un difetto. Era la mia
      prova: `CSV_TABELLE` è un **array**, e passavo l'indice dove la funzione
      vuole l'elenco degli id ammessi. **Quinta fixture sbagliata in una notte**,
      e la regola scritta in `CLAUDE.md` poche ore prima l'ha fermata prima che
      diventasse un'accusa.
      **Misure**: `run-kpi` 2229 → **2238**, `run-stile` **322/0**, condivisi
      174 → **179/179** (`dw-shell.js` 48 → 53), giro `node` **3.033**
      asserzioni, **34 comandi a posto, 0 caduti**.
- [x] ✅ **B9 — CHIUSA il 14/08: `ragioneData` vive in un posto solo, e il
      guardiano è passato da NOVE lettori a DICIANNOVE.**
      · La funzione sta in `shared/deepwork-id-client/dw-shell.js`; Scudo e
        Sentinella la ri-esportano, e la prova pretende l'**IDENTITÀ**
        (`scudo.X === sentinella.X === shell.X`), non il comportamento — due
        copie uguali oggi divergono domani senza che nessuno lo veda.
        Riverificato da me sulla copia: `true` per tutt'e due.
      ⛔ **LA FORMA DELL'ALIAS NON È INDIFFERENTE, ed è una misura.** Scritto
        `export { X } from "…"` l'alias è **invisibile** a `nomi-doppi.mjs`,
        che censisce i nomi con `^export function` e `^export const`. Con la
        forma giusta (`export const ragioneData = ragioneDataShell`) quel
        controllo passa da **38 nomi / 24 alias / 11 coppie** a **40 / 26 /
        13** — rimisurato da me: `40 nomi guardati · 26 alias, 5 divergenze
        dichiarate, 0 da sistemare`. Un alias che non si conta è un soggetto
        in meno guardato, e nessuno se ne accorge.
      ⛔ **E IL VALORE D'ESEMPIO CHE AVEVO SCRITTO IO IN QUESTA VOCE ERA
        SBAGLIATO — l'ha detto il soggetto, aperto prima di scrivere il caso.**
        Dicevo che `01/03/2026` e `2026-02-30` davano la stessa frase: vale per
        i lettori **solo-ISO**, non per `parseTaratureCsv`, che legge con
        `dataIso` e la forma italiana la **accetta** (misurato: entra e diventa
        `2026-03-01`). La coppia che davvero si fondeva è `2026-02-30` contro
        `non lo so`, e adesso dice «la data della taratura **non esiste**»
        contro «**non si legge**: va scritta AAAA-MM-GG oppure GG/MM/AAAA». Il
        vuoto è passato dal dialetto «manca la data della taratura» al canone
        «non è stata scritta».
      ⛔ **La firma ha guadagnato tre parametri** (`soggetto`, `formato`,
        `haForma`) invece di una seconda copia — la copia nasceva proprio da
        una firma troppo stretta, che è la regola già scritta in `CLAUDE.md`.
        Senza argomenti il comportamento è identico a quello delle due copie
        (verificato: «la data non è stata scritta» · «la data non esiste» · «la
        data non si legge: va scritta AAAA-MM-GG, non «boh»»). E `haForma` non
        ricopia le regex di `dataIso`: adesso sono una costante sola.
      · **Guardiano: 19 su 19**, con l'elenco **derivato dal disco** e il
        numeratore **raccolto** dalle tre tabelle di casi (9+4+6) mentre
        girano, non riscritto a mano. L'etichetta vecchia è stata corretta: «i
        NOVE censiti la mattina del 13/08» — **non** «tutti quelli delle
        quattro app», che sono 13.
      ⚠️ **Dichiarato dentro la prova**: «tabella propria» vuol dire un CSV con
        i suoi casi rotti, NON che ogni ragione sia provata. I sei di Scudo e
        Sentinella restano più magri dei tredici.
      ⛔ **E LA CONTROPROVA HA BOCCIATO UNO STRATO DELLA DIFESA**, che vale più
        del difetto: la prova «zero corpi propri» cade su una copia chiamata
        `ragioneData`, ma **non** su una chiamata `ragioneDataPrivata` — è la
        regola già scritta, «le copie deboli hanno sempre un nome diverso».
        L'hanno presa le prove sul **comportamento**, e il limite sta scritto
        accanto alla prova: nessuno legga «zero corpi doppi» come «nessuna
        copia».
      ⏱️ **E un «non c'è» FALSO trovato per strada**, in `apps/scudo/`: il
        commento sopra `ragioneData` dichiarava «in casa NON c'è nessun lettore
        di date all'italiana — provato col `grep`: zero righe». **Sono due**, e
        c'erano già: `dataIso` (Sentinella — la usa proprio l'import delle
        tarature) e `isoDaDataItaliana` (Conti). Il **verdetto regge**, ma è la
        «prova scaduta con verdetto giusto»: rende la riga non credibile, e chi
        la riverifica butta via anche il giudizio.
      **Controprova**: 5 iniezioni → **5 · 2 · 4 · 4 · 3** prove cadute, ognuna
      con l'`assert` sul testo cercato e il ripristino da copia + `diff -q`.
      **Misure, rifatte da me sulla copia di quello che si committa**: `run-kpi`
      2238 → **2248**, 0 falliti; copertura app 751 → **753/753**; condivisi 179
      → **180/180** (`dw-shell.js` 53 → **54/54**, e il fondo alzato con lui);
      `nomi-doppi` 40/0; giro `node` **34 comandi a posto**.

- [x] **B9 (com'era, e resta per la MISURA che l'ha aperta — non è lavoro da
      fare). `ragioneData` È SCRITTA DUE VOLTE, E IL GUARDIANO COPRE NOVE LETTORI
      SU DICIANNOVE.** ⏱️ *Aperta il 14/08 dalla ricerca sulle parole, coi due
      numeri **rimisurati da me** prima di scriverli qui.*
      · `grep -rn "^export function scarti[A-Za-z]*Csv" apps shared | wc -l` →
        **19**. Il guardiano in `run-kpi` ne copre **9**, e la sua etichetta dice
        «tutti e nove i lettori di Campo/Conti/Flotta/Terra» mentre quelle
        quattro app ne hanno **13**: è l'**etichetta più larga del suo numero**,
        e Scudo e Sentinella sono fuori del tutto.
      · `grep -rn "function ragioneData" apps shared` → **due**, identiche
        (`scudo-data.js` e `sentinella-data.js`); `grep -rn "ragioneData"
        shared/` → **niente**. La casa condivisa che il codice stesso dichiara
        **non è mai arrivata**, ed è la regola che questa casa paga più spesso.
      ⛔ **E la divergenza è già cominciata, che è la ragione per cui vale la
      pena farlo adesso**: `parseTaratureCsv` di Sentinella parla un dialetto
      suo — «manca la data della taratura» dove il canone è «non è stata
      scritta», e soprattutto «**non è una data**», che **fonde** «non si legge»
      e «la data non esiste». Sono **due rimedi diversi**: uno si corregge
      riscrivendo il formato, l'altro andando a chiedere il giorno vero. La
      forma giusta sta **nello stesso file, 750 righe più su**.
      **Come si misura**: (1) l'elenco dei lettori si **deriva dal disco**, non
      si scrive a mano, e togliendone uno la prova deve **cadere**; (2) sul
      medesimo valore Scudo e Sentinella devono dare la **stessa identica**
      stringa (`ok(a === b)`); (3) `01/03/2026` e `2026-02-30` devono dare **due
      frasi diverse** (`ok(a !== b)`), dove oggi ne danno una; (4) la funzione
      condivisa si prova per **identità** (`scudo.X === ponti.X`), non per
      comportamento — due copie uguali oggi divergono domani.
      ⚠️ **Non aperto subito perché tocca `shared/`**, dove sta scrivendo il
      cantiere di **B8**: si serializza, come vuole la direttiva.
      ✅ E la parte che **non** va toccata, misurata e scritta perché nessuno la
      «uniformi»: Campo dice «non è maggiore di zero» e Terra «è negativo», e
      **è giusto così** — un foro a zero è sbagliato, un volume a zero è lo
      **zero misurato**. Uniformarle romperebbe una distinzione vera.
- [x] ✅ **B10 — CHIUSA il 14/08: il giro si può lanciare A PEZZI, e un pezzo lo
      DICHIARA.** `--solo=<pezzo>[,<pezzo>]` e `--da=<n>` sul runner, derivati
      dall'elenco `BANCHI` che già esisteva. Misure: `--solo=scudo` sceglie
      **12 passate su 198**, e si porta dietro **5 controprove** dello stesso
      file — un banco scelto senza la sua controprova girerebbe senza la prova
      di saper fallire. Senza filtro restano **198 su 198**.
      ⛔ **La metà che è costata di più non è il filtro, è la DICHIARAZIONE.**
      Un giro parziale stampa le stesse identiche frasi di uno intero: stesse
      intestazioni, stesso «N banchi a posto». Adesso in cima **e** in fondo
      c'è `⚠️ GIRO PARZIALE: N passate su 198 (--solo=…). Le altre M NON sono
      state misurate — e un soggetto non misurato NON è un soggetto a posto.`
      E un nome sconosciuto **ferma il giro prima di alzare il server**
      (uscita 2), invece di uscire zero come faceva `contrasto-non-testo.mjs`.
      ⚠️ **E il righello della prova leggeva 192 passate su 198**: sei nomi
      contengono un apostrofo sfuggito (`che c\'è`, `all\'indietro`) e
      `'([^']+)'` si ferma lì. A prenderlo è stato il **denominatore** scritto
      come asserzione — *quante righe aprono una passata, quante ne ho lette?*
      — non la rilettura. Quarto apostrofo che inganna uno strumento in questa
      casa.
      Prove: `apps/deepwork-id/tests/browser/filtro-banchi.mjs`, **25**, con la
      metà pura sui banchi VERI e tre giri **finti** (niente browser) per il
      collegamento al runner, nei due versi.

- [x] **B10 (com'era, e resta per la MISURA che l'ha aperta — non è lavoro da
      fare). IL GIRO COMPLETO NON PUÒ FINIRE, E ADESSO C'È IL NUMERO.** ⏱️
      *Misurato il 14/08 sul giro lanciato alle 04:29.*
      Dieci passate in **41 minuti** = **4,1 min/passata**; in `tutti.mjs` ce ne
      sono **198**. Sono **13,5 ore**. Cioè il giro **non finisce dentro una
      sessione** — e non è un caso isolato: quello di ieri è stato spento a
      **3h52 con 60 passate**, e i suoi primi KO erano contrasti **chiusi cinque
      ore prima**.
      ⛔ **Il difetto non è che sia lento: è che è ALL-OR-NOTHING.** `tutti.mjs`
      accetta `--limite=`, `--radice-impronta=`, `--banchi-finti` — ma **nessun
      filtro** per lanciare solo le passate che coprono le superfici toccate.
      Prova: `grep -nE "argv|--solo" apps/deepwork-id/tests/browser/tutti.mjs`
      → quattro flag, **nessuno seleziona i banchi**. (I singoli banchi il
      `--solo=` ce l'hanno: manca al **runner**.)
      ⚠️ Conseguenza vera, e si è vista due notti di fila: **l'unica verifica
      completa che questo repository ha non arriva mai in fondo**, quindi o si
      legge un parziale, o si legge un registro che attesta un commit di ore
      prima. Le due letture sbagliate che ne nascono sono già scritte qui:
      **accuse che sembrano fresche** e **KO già chiusi**.
      **Che cosa serve**: un `--solo=<banco|app>` (e/o `--da=<n>`) sul runner,
      derivato dall'elenco `BANCHI` che già esiste — così un ciclo verifica in
      **minuti** le superfici che ha toccato, e il giro intero resta per quando
      c'è una notte da dedicargli.
      **Come si misura**: il conto delle passate lanciate deve **scendere** col
      filtro e restare **198** senza; e un nome sconosciuto deve **uscire
      diverso da zero** invece di lanciare tutto o niente — è lo stesso difetto
      già trovato e chiuso su `contrasto-non-testo.mjs`, dove `--solo=` con un
      nome sbagliato usciva **zero** dichiarando di non aver guardato niente.
      ⚠️ **Non fatto adesso**: `tutti.mjs` è in uso dal giro che sta girando, e
      un cantiere sta scrivendo nella stessa cartella.
- [x] ✅ **DIRETTIVA 7 — i tre delta più morsi riverificati: 61 righe, ZERO
      verdetti sbagliati.** *14/08.* L'arretrato di `documenti-invecchiati` era
      salito a **25 commit, 14 che mordono**: il prezzo di una notte produttiva.
      Riguardate **tutte** le righe di verdetto di Scudo (17), Campo (22) e
      Sentinella (22).
      ✅ **Verdetti cambiati: zero.** Le verifiche erano fatte bene. A marcire è
      la **forma della prova**, ed è la stessa misura del 09/08 (0 verdetti, 12
      prove) — con la causa dominante che **non è un errore di nessuno**: il
      repository cresce, e i due conti caduti davvero sono saliti **perché è
      stato fatto del lavoro buono** (i lettori che dichiarano le righe
      scartate).
      ⛔ **La forma che marcisce di più è il NUMERO DI RIGA**: 41 su 42 delle
      citazioni col nome accanto erano scadute (`indiciInfortunistici`
      dichiarato a 2508, sta a 4002). Nei sei documenti le citazioni `file:riga`
      scendono da **145 a 63** — misurato da me:
      `grep -ohE "[a-z-]+\.(js|html):[0-9]+" docs/CONCORRENTI_*.md | wc -l` → **63**.
      ⛔ **Tre righelli sbagliati trovati, e due li aveva scritti il cantiere
      stesso**: un `grep -c 'a|b'` **senza `-E`** già in casa (cercava la stringa
      letterale e rispondeva **0** — un «non c'è» prodotto dal righello, proprio
      sulla riga che serviva a dimostrare che una cosa **c'è**); un `grep -o`
      senza `-h` su due file, che conta **+1** per il nome del file; e le barre
      di `grep -E` **nude** dentro una cella di tabella, che spezzavano la riga
      in dieci colonne.
      ✅ **E li ha presi il RILANCIO, non la rilettura**: tutti gli **85 comandi**
      scritti nei tre documenti sono stati riesguiti da uno script — **85 su 85
      riproducono l'uscita dichiarata**. È la conferma pratica della regola già
      scritta: *un comando si rilancia, un numero si può solo credere.*
      ⚠️ **Due numeri ricaratterizzati invece che ricontati**, perché un conteggio
      scade e una caratterizzazione no: le occorrenze di `logo` in Campo (che
      crescono da sole con `riepilogoFermi`, `dialogo`, `meteorologo`) e il
      `m/s` di Sentinella, dove adesso la prova è l'**uguaglianza fra due
      conti** — ogni `m/s` è dentro un `mm/s` — che non invecchia.
      **Arretrato**: 25 commit / 14 che mordono → **18 / 5** (rimisurato da me
      dopo aver committato B8: il cantiere aveva letto 12, ed è cresciuto perché
      nel frattempo il ramo si è mosso; i «che mordono» combaciano).

## 14/08 mattina — il rosso che si presenta una volta su trenta

- [x] ✅ **B13 — CHIUSA il 14/08: due trigger sullo stesso utente, e quello
      rimasto indietro CANCELLAVA un'organizzazione dal token.** L'ha aperta la
      CI, cadendo su `run-sdk.mjs` («membro di DUE org cambia org attiva» →
      *Non sei membro di questa organizzazione*) su un commit che conteneva
      **solo un file di checkpoint**. In casa, con gli stessi tre emulatori
      (firestore+auth+functions), **19/0 per tre giri di fila**: tutti i segni
      di quello che si chiama «flaky» e si rilancia.
      **Il meccanismo**: `rebuildClaims` legge le membership e scrive i claims.
      Due scritture di membership ravvicinate sullo stesso utente svegliano
      **due** trigger; quello partito prima ha letto una fotografia in cui la
      seconda membership non c'era ancora, e se la sua scrittura atterra per
      **ultima** nel token resta **una org sola**. Su Firestore la membership
      dice `active`, il token dice di no, e non lo segnala niente — nessun
      errore, nessuna riga di registro — finché qualcuno non riscrive una
      membership.
      **La cura**: dopo aver scritto si **rilegge** (`convergiClaims` in
      `apps/deepwork-id/functions/claims.js`). Il trigger rimasto indietro, alla
      seconda occhiata, vede il mondo completo e rimette a posto ciò che aveva
      appena guastato. Regge perché l'ultimo trigger a partire legge **sempre**
      dopo l'ultima scrittura di membership: il solo modo di finire storti era
      che una lettura vecchia atterrasse dopo la sua, e adesso quella rilegge.
      **Il costo, misurato e dichiarato**: quando non è cambiato niente — il
      caso normale — le scritture sul token restano **una** e le letture
      diventano **due**; solo il trigger in ritardo paga due scritture e tre
      letture. Il tetto è dichiarato: dopo `giriMax` giri si esce con
      `convergiuto: false` e lo si scrive nel registro, invece di girare in
      eterno.
      ⛔ **E la difesa NON poteva essere una prova che aspetta la gara**:
      sarebbe stata verde quasi sempre **anche col difetto rimesso** — 1 su 30
      in CI, 0 su 3 in casa — cioè non avrebbe saputo fallire. L'ordine delle
      mosse è **scritto** con dei finti: «il rimasto indietro scrive per
      ultimo», sempre.
      Prove: `apps/deepwork-id/tests/claims-convergenza.mjs`, **19**, senza
      emulatore; con la forma vecchia rimessa ne cadono **8**. E sotto
      l'emulatore, con la correzione: funzioni **21/0**, SDK **19/0**, primo
      avvio **8/0**.

- [x] ✅ **B14 — CHIUSA il 14/08: nella finestra di caricamento un comando
      premuto non faceva NIENTE, e il silenzio è peggio di un numero falso.**
      B6 aveva curato i **contatori** («—» invece di «0»); restavano i
      **comandi**. La barra in basso funziona (arriva con `dw-app-ui.js`,
      `defer`), quindi si gira per tutte le sezioni — ma le azioni sono
      agganciate con `addEventListener` **dentro il modulo**, che parte solo
      quando `<app>-data.js` è arrivato.
      **Misura (prima schermata, tre app): 18 comandi su 21 premuti senza
      niente** — nessun toast, nessuna modale, nessun errore in console, il DOM
      identico byte per byte. «Segnala un near-miss» in Campo e in Scudo, e
      tutti i riquadri KPI. L'unico che rispondeva era il tasto del tema, che
      vive dentro `dw-app-ui.js`.
      ⚠️ **Non è la stessa famiglia del «0»**: là l'app diceva una cosa falsa e
      tranquilla, qui non dice niente — e su un telefono in cava il silenzio si
      legge «è rotta» oppure «ha funzionato».
      **La cura, in un posto solo**: una guardia in cattura in
      `shared/dw-app-ui.js` che, finché i dati non ci sono, ferma il comando e
      risponde col toast «I dati stanno ancora arrivando: un istante e riprova».
      ⛔ E **il punto in cui si disarma esisteva già**: il corpo di un modulo
      parte solo quando tutti i suoi import sono risolti, quindi la finestra
      finisce esattamente quando il modulo comincia — e la prima cosa che tutte
      e sei le app fanno lì è chiamare `dwUiAggancia`. **Zero righe nelle sei
      pagine.**
      **Provata nei due versi**, che qui è obbligatorio: se la guardia non si
      disarmasse, l'app resterebbe muta per sempre — un difetto peggiore di
      quello curato. `finestra-caricamento.mjs` ha una terza domanda (dentro la
      finestra ogni comando risponde: **55 premuti, 0 muti**) e una quarta
      (dopo i dati nessuno dice più «sto caricando»). **21 passati, 0 falliti.**
      Controprova: neutralizzata la guardia in `shared/`, cadono **le due
      domande su tutte e tre le app** (31 iniezioni su 31 a bersaglio).
      ⚠️ E il verdetto della controprova **non conta più i KO**: contava «uno per
      app», cioè un numero scritto a mano, invecchiato il giorno stesso in cui
      le domande sono diventate due. Adesso tiene, per ogni famiglia, l'insieme
      delle app cadute — una domanda nuova si dichiara lì invece di spostare un
      totale.

- [x] ✅ **B15 — CHIUSA il 14/08: la finestra di caricamento era misurata su
      TRE app su sei, e nelle altre tre il difetto c'era ancora.** Il banco era
      stato scritto sulle app che il difetto ce l'avevano; le altre non erano
      «a posto», erano **non misurate**. Aprendole: **Flotta 10 contatori nati
      «0», Conti 9** — cioè esattamente ciò che B6 aveva curato in Campo,
      Scudo e Sentinella. Corretti (nascono «—»), col commento che spiega la
      ragione dentro le due pagine.
      ⛔ **E la prima misura sulle tre app nuove era FALSA, per la fixture.**
      Il server del banco ritardava `(campo|scudo|sentinella)-data.js` — un
      elenco dentro una regex: aggiungendo tre app all'elenco `APPS` il
      ritardo **non le ha seguite**, i loro dati sono arrivati subito, e il
      banco ha accusato Flotta di **16 «numeri tranquilli»** che erano i
      valori VERI della dimostrazione e di comandi «muti» che invece
      navigavano. Adesso si ritarda il modulo dell'**app che si sta
      misurando**, e il nome lo dice il ciclo.
      **Due eccezioni dichiarate e sorvegliate**, trovate dalla domanda del
      verso opposto («dopo i dati nessun contatore resta —»): i due contatori
      della scheda di un **ordine di lavoro** in Flotta (esiste solo quando
      qualcuno ne apre uno) e il KPI «m³ estratti mese» di Terra, che resta
      «—» perché nella dimostrazione nessun rilievo cade nel mese in corso —
      `fmtM3(null)` risponde «—», ed è la risposta giusta. Per poterlo
      dichiarare quel KPI ha adesso un **id**: un elemento che un controllo
      deve nominare deve avere un nome.
      Misure: **22 schermate su 22** nelle tre app nuove, **21 passati, 0
      falliti**; 61 comandi premuti dentro la finestra, 0 muti.

- [x] **LA VETRINA NON RESTITUIVA NIENTE A CHI LA MUOVEVA** *(direttiva del
      fondatore 23/08, col sito di un ristorante di fascia alta come
      riferimento)*. La schermata di presentazione rispondeva in due punti
      soli — l'alone sulle schede e la salita all'entrata — e per il resto
      era immobile. Adesso quattro strati d'ambiente fissi (grana, barra di
      lettura, alone del puntatore, tinta della famiglia), l'apertura a
      tutto schermo, il titolo che sale parola per parola, il ventaglio che
      deriva sullo scorrimento e la risposta al tocco su tutto ciò che si
      preme. Misurato a 1280/430/390/320 px: **nessuno scorrimento
      laterale, nessun errore di pagina, 4 strati su 4, 7 zone di tinta**.
      ⛔ E la riga che è costata di più da capire: `overflow-x: hidden` su
      html/body rende il corpo un **contenitore di scorrimento**, e da lì
      `position: sticky` smette di funzionare in TUTTA la pagina **senza
      dare nessun errore**. `clip` taglia allo stesso modo — che era la
      ragione misurata per cui quella riga esiste — e non crea il
      contenitore.
- [x] **SENTINELLA — LE MISURE DI QUEL GIORNO ACCANTO AL RECLAMO (dalla
  ricerca a rotazione dell'11/09, delta dal meccanismo) — FATTA lo stesso
  giorno:** `misureDelGiornoPerReclamo(reclamo, monitoraggi, ricettore)` in
  `sentinella-data.js` (i punti della stessa grandezza — rumore, polveri,
  vibrazioni+airblast, acque; «altro» tutti — prima quelli del ricettore; il
  verdetto sul valore più alto del giorno lo dà `statoMisura`, la regola dei
  badge, non una copia; «nessuna lettura» non è un verdetto), e la riga
  `.rec-misure` sotto ogni reclamo in `renderReclami`, senza taglio come il
  periodo coperto degli adempimenti, colorata col verdetto del punto
  peggiore. ⚠️ E la dimostrazione dice una cosa che il campo «azione» scritto
  a mano non diceva: il reclamo `x1` (vibrazione del 17/07 a Casa Bianchi)
  cita «V1 1,8 mm/s sotto soglia» — la lettura del **12/07** — mentre quel
  giorno V1 non ha letture e **V2 al confine Nord ha letto 5,6 mm/s alle
  10:25, un superamento, cinque minuti prima della telefonata**. È esattamente
  il caso per cui la funzione esiste. `x2` (polvere del 20/07): nessuna
  lettura quel giorno su p1 e pv1, e la riga lo dice senza giudicare. ⛔ E il
  banco del contrasto ha bocciato la prima stesura della riga: `color:
  var(--danger)` sul bianco dei temi chiaro e sole fa **3,24:1** (quei temi
  re-inchiostrano `--ink-*`, non `--danger`); con `--ink-dg` / `--ink-wr` —
  «lo stato quando fa da inchiostro», 4,86:1 misurato — 468 testi, 0 sotto
  soglia in tutt'e tre i temi. Prove: run-kpi +1 (2858), copertura Sentinella
  171 → **173** (con la mappa `GRANDEZZA_RECLAMO`), 946/946; scatto guardato.
  *(Voce originale:)* Lo stato vuoto del
  registro promette «con accanto le misure di quel giorno» e nessuna funzione
  le mette (`grep -cE 'lettureDelGiorno|misureDelGiorno'` → 0 e 0); nella
  dimostrazione il reclamo `x1` porta la misura scritta A MANO nel campo
  «azione». Unità: `misureDelGiornoPerReclamo(reclamo, ricettore, monitoraggi)`
  pura — le letture di quel giorno sui punti che misurano la stessa grandezza
  del ricettore, col verdetto sulla soglia (`statoMisura`) e «nessuna lettura
  quel giorno» quando non c'è (l'assenza della misura non è un reclamo
  infondato); poi la riga di `renderReclami` la stampa. Prove in run-kpi,
  scatto della riga. Vedi `docs/RICERCA_CONTINUA_SENTINELLA.md`, ricerca
  dell'11/09.
- [x] **SENTINELLA — «APERTO DA N GIORNI» E LA DATA DI CHIUSURA DEL RECLAMO
  (candidato, dopo la voce sopra) — FATTA lo stesso giorno (11/09):**
  `apertoDaGiorni(reclamo, oggi)` (null se chiuso o senza una data da cui
  contare), `tempoRispostaReclamo(reclamo)` (solo se chiuso e con TUTT'E DUE
  le date; una chiusura prima del reclamo non è un tempo di risposta),
  `riepilogoReclami(reclami, oggi)` che dice il più vecchio aperto, quanti
  aperti non hanno una data, e la risposta media **solo sui chiusi con la
  data** dichiarando su quanti è fatta. La pagina scrive `chiusoIl` alla
  chiusura (e lo toglie riaprendo); il badge dice «Aperto da N gg» (o «Aperto
  oggi»), la riga chiusa dice «chiuso il … (dopo N giorni)», il riepilogo «il
  più vecchio da N giorni · risposta in N giorni in media (su M chiusi con la
  data)». Dimostrazione: `x1` chiuso il 18/07 (un giorno), `x2` aperto dal
  20/07. Prove: run-kpi +1 e una estesa, copertura Sentinella 173 → **175**;
  scatto guardato. *(Voce originale:)* Lo stato è `aperto|chiuso` senza date
  (`grep -cE 'dataRisposta|chiusoIl|apertoDa'` → 0): si sa che è aperto, non da
  quanto, né quanto ci si è messi. Piccolo: `apertoDaGiorni` sulla riga aperta,
  `chiusoIl` scritto dalla pagina alla chiusura, il riepilogo dice il più
  vecchio aperto.
- [x] **GENESI G29 — LA RAMPA DELLE QUOTE, IL VERDETTO DI UN VALIDATORE, IL
  PUNTO PIÙ VICINO SULLA TELA (11/09, B3 undicesima fetta):** tre estrazioni
  confrontate vecchio/nuovo sugli stessi 5.007 ingressi generati (0 diversi,
  salvo il caso voluto). `QUOTA_RAMPA`/`quotaColore(u, rampa)` entrate
  identiche, la rampa parametro con quella di casa come ripiego, il letterale
  tolto dalla pagina; `verdettoValidatore(x, lo, hi, wlo, whi)` — la regola
  con cui la scheda dei validatori colora un rapporto, chiusa dentro `badge`
  dove nessuna prova la poteva chiamare, ⛔ e con un buco della famiglia
  «l'assenza non è un dato favorevole»: con `x` NaN (0/0, `rit/S` con S=0)
  nessun confronto scattava e il rapporto usciva **verde** con la
  spiegazione del caso a posto — ora «non calcolabile», la pagina lo scrive,
  40 casi su 2.000 nel confronto; `puntoTela`/`indicePiuVicino` — la
  proiezione modello → tela e il tocco più vicino entro 18 px (raggio
  esclusivo, pari merito al primo), scritte due volte nella pagina: i legami
  `d2HitTest`/`d2HitTestPt` restano. ⚠️ Il righello della prova ha sbagliato
  prima della regola: toccava a 18 px dal primo punto e a 12 dal secondo.
  Prove: run-kpi +4 (2863), genesi-data 115 → **120**; il censimento di
  `genesi-estraibili` passa da 152 a **151** funzioni nella pagina (56 su 151
  estraibili, 49 a una o due variabili), aggiornato in DEVELOPMENT.
- [x] **RICERCA A ROTAZIONE, TERRA — LO SCAVO CONFRONTATO CON IL PROGETTO:
  CHE COSA CONTROLLA L'ENTE, CHE COSA VENDONO I SOFTWARE (11/09):** metà sul
  mondo con `WebSearch` (dieci fonti, tutte di seconda mano): in Italia la
  vigilanza sul progetto approvato è del Comune e la polizia mineraria fa i
  sopralluoghi e le sanzioni; il piano di coltivazione è per fasi/lotti con
  cronoprogramma per anno e sezioni 1:500; i software (Propeller) sovrappongono
  il disegno del pit all'ultimo rilievo per altezze dei banchi, angoli di
  faccia e avanzamento, e le guide legano la geometria alla stabilità. Delta
  dal MECCANISMO: quota di fondo, volume del lotto e lotto non ancora aperto
  **ci sono** in `conformitaProgetto` — e la riga «Pit progression» di
  `CONCORRENTI_TERRA` era **scaduta** (diceva che nessuna funzione confronta
  lo scavo col progetto): corretta con la prova; la **geometria dei banchi**
  manca (7 e 2 occorrenze, tutte testi) → voce aperta qui sotto; il
  **perimetro** è assente e chiede una decisione (geometrie, non numeri):
  dichiarato, non aperto.
- [x] **TERRA — LA GEOMETRIA DEI BANCHI CONTRO IL PROGETTO (dalla ricerca a
  rotazione dell'11/09) — FATTA lo stesso giorno:** `geometriaAmmessa(lotto,
  autorizzazione)` (altezza massima del banco e pendenza massima della
  scarpata, ognuna con la precedenza lotto → atto e «non nota» senza inventare
  nulla) e `conformitaGeometria(fronte, lotto, autorizzazione)` — il margine
  ammesso − misurato per ogni asse, il verdetto da `statoConformitaQuota`
  (UNA regola per i quattro assi, una mappa di badge `CQ`, regola 18
  soddisfatta senza una seconda mappa), il fronte giudicato dal peggiore dei
  suoi assi misurati, «non misurabile» con la ragione quando manca la misura
  o il massimo; quarto asse dentro `conformitaProgetto` (`geometria`: conti,
  peggiore con l'asse e il margine, tre ragioni distinte per «non
  confrontato»). Pagina: campi sull'atto (`aut-altezza`, `aut-pendenza`), sul
  lotto (solo se diversi) e sul fronte (misurati dal rilievo, con la guardia
  dei decimali e il salvataggio fermato su un valore illeggibile), la riga
  della geometria sotto ogni fronte nel confronto (badge «banco …» + altezza
  e pendenza «su» il massimo, «oltre di N», «al limite», «non misurata»), la
  riga nel cartellone del Piano. Dimostrazione: f1 dentro (massimo di settore
  16 m sul lotto Nord), f2 **oltre** (78° su 75, e alto esattamente 15 su 15),
  f3 senza misure. Prove: run-kpi +1 e una estesa, copertura Terra 89 →
  **91**; sonda a 320 px, scatti guardati. *(Voce originale:)* Sul lotto (o sull'atto) `altezzaBancoMaxM` e
  `pendenzaMaxGradi` dichiarati dall'utente dal progetto — niente valori
  nostri, sono materia regionale e di progetto —, sul fronte `altezzaBancoM`
  e `pendenzaGradi` dal rilievo, e un verdetto nella forma di
  `statoConformitaQuota` (dentro / al-limite / oltre / non-misurabile) con il
  conto dei non misurabili, dentro `conformitaProgetto` come quarto asse.
  Prove in run-kpi; la riga del fronte nella pagina; mappa dei badge
  coerente (regola 18). Prova che manca: `grep -ciE 'pendenza|scarpat|altezza
  (del )?banco' apps/terra/terra-data.js apps/terra/index.html` → 7 e 2,
  tutte in testi. Vedi `docs/RICERCA_CONTINUA_TERRA.md`, ricerca dell'11/09.
- [x] **RICERCA A ROTAZIONE, CAMPO — IL BRIEFING DI INIZIO TURNO E IL
  CONTROLLO DEL POSTO DI LAVORO: CHE COSA SI REGISTRA FUORI (11/09):** metà
  sul mondo con `WebSearch` (dieci fonti, tutte di seconda mano): il toolbox
  talk dura 5–15 minuti su un argomento del giorno e si registra con data,
  argomento e presenti (la «prova di diligenza»); in Italia è la forma
  quotidiana dell'informazione ai lavoratori e i modelli sono verbali con
  presenti e firme; il controllo del posto di lavoro prima del turno (MSHA
  56.18002) vuole il verbale entro fine turno e, per ogni condizione trovata,
  l'avviso ai lavoratori e la correzione avviata — e chi cade nelle ispezioni
  cade perché non sa provare la catena trovato → avvisato → corretto. Delta
  dal MECCANISMO: il controllo prima del turno **c'è** (`CHECKLIST_INIZIO`,
  `statoChecklist`, la frase unica, il lucchetto) e il turno dopo lo legge;
  il briefing è **una spunta** senza argomento né presenti; la voce «non a
  posto» **non apre niente** (le tre occorrenze di `bozzaAzione` nella pagina
  sono tutte del fermo macchina). Due voci aperte qui sotto, con la prova accanto.
- [x] **CAMPO — LA VOCE «NON A POSTO» DELLA CHECKLIST APRE UN'AZIONE IN SCUDO
  (dalla ricerca a rotazione dell'11/09) — FATTA lo stesso giorno:**
  `ORIGINE_CHECKLIST`, `bozzaAzioneChecklist(doc, indice, opts)` sullo stampo
  del fermo (origine dichiarata, identità = checklist + INDICE della voce in
  `origineVoce`, nota con turno, squadra, area e se la checklist era chiusa),
  `azioniDellaVoce` (la regola di `shared/`, tipo e voce fissati),
  `vociNonAPosto(doc, azioni)` con il semaforo per voce e «non lo so» quando
  Scudo non si legge; Scudo riconosce la seconda origine (`ORIGINI_CAMPO` =
  fermo + checklist) e la racconta con le sue parole («controllo di inizio
  turno», non «fermo di produzione»). Pagina: sotto ogni voce non a posto il
  badge della risposta («Nessuna azione» rosso) e il bottone «Apri l'azione in
  Scudo» — la modale dell'azione è UNA (`chiediAzione`, era scritta dentro il
  gestore del fermo), il doppione si controlla al tocco, la scadenza proposta
  è a 7 giorni; il rapporto di fine turno scrive accanto a ogni voce non a
  posto la risposta («senza azione», «1 azione da chiudere»…) SOLO se le
  azioni di Scudo sono state lette. Sonda a 320 px sulla dimostrazione: voce
  segnata, modale, conferma, «1 azione da chiudere · si gestisce da Scudo»,
  0 errori, scatti guardati. Prove: run-kpi +1 (con il ponte a due origini e
  il rapporto nei tre casi), copertura Campo 134 → **137**.
  *(Voce originale:)* Sullo stampo del fermo macchina:
  `bozzaAzioneChecklist(voce, data, turno, squadra, opts)` in `campo-data.js`
  con la stessa origine dichiarata (`origineTipo`, `origineId` = id della
  checklist + indice della voce, `origineVoce` = data, scadenza proposta), il
  bottone «apri l'azione» accanto alla voce non a posto nella checklist del
  turno, lo stato dell'azione letto con `azioniDiOrigine` di `shared/` come
  per i fermi, e il rapporto di fine turno che accanto alla voce dice se
  l'azione c'è. Prove in run-kpi (bozza, doppione sull'id, stato), scatto.
  Prova che manca: `grep -n 'bozzaAzione' apps/campo/index.html` → 3 righe,
  tutte `bozzaAzioneFermo` (l'import e le due chiamate). Vedi `docs/RICERCA_CONTINUA_CAMPO.md`, 11/09.
- [x] **CAMPO — IL BRIEFING DI INIZIO TURNO CON ARGOMENTO, CHI LO TIENE E CHI
  C'ERA (dalla ricerca a rotazione dell'11/09, dopo la voce sopra) — FATTA lo
  stesso giorno:** collezione `briefing/{id}` (data, turno, squadra,
  argomento, tenutoDa, note, ora), `briefingDi`, `presentiAlBriefing` — i
  presenti sono quelli dell'**appello** dello stesso turno e squadra, e chi
  nessuno ha spuntato si dice «da spuntare», non si conta né presente né
  assente —, `riassuntoBriefing` (chi lo ha tenuto dall'anagrafica, «non
  indicato» quando manca), `INDICE_BRIEFING` (la voce della checklist trovata
  per testo, non per numero). Pagina: sezione «Briefing di inizio turno» sotto
  la checklist, cartellone con argomento, chi, ora e presenti (giallo se c'è
  qualcuno da spuntare), modulo con la tendina delle persone della squadra,
  turno chiuso = lucchetto; registrando, la voce della checklist «Briefing …
  fatto» si spunta da sola SOLO se nessuno l'aveva toccata. Il rapporto di fine
  turno ha la sezione (undici fisse) e la consegna la riga. Dimostrazione: il
  briefing di oggi della squadra A (volata delle 12:30). Sonda a 320 px:
  cartellone A, modulo B, registrazione, spunta automatica, 0 errori, scatti
  guardati. Prove: run-kpi +1 (e le due del foglio aggiornate), copertura
  Campo 138 → **142**. *(Voce originale:)* Una
  collezione `briefing/{id}` per data, turno e squadra (`argomento`,
  `tenutoDa`, `note`, `ora`), i presenti presi dall'appello dello stesso
  turno (non una seconda lista), la voce della checklist «Briefing … fatto»
  che si spunta da sola quando il briefing è registrato, e il rapporto di
  fine turno che lo stampa con argomento e presenti. Prova che manca:
  `grep -ciE 'briefing' apps/campo/campo-data.js apps/campo/index.html` → 1
  e 0, la sola occorrenza è il testo della voce.
- [x] **GENESI G30 — LE SOGLIE DELL'ENERGIA SCRITTE UNA VOLTA, LO SCATTO DEI
  PROFILI, LE ALTEZZE DEI FORI DAL PIEDE (11/09, B3 dodicesima fetta):**
  `SOGLIE_PF` (75/90/115/140) le legge `pfCls` e ne discende
  `LEGENDA_ENERGIA`, identica carattere per carattere al letterale che la
  pagina teneva a mano nel disegno dell'energia (due copie degli stessi
  quattro numeri, una nel verdetto e una nel suo cartello); `scattoProfili`
  (copia profonda di cresta e piede per annulla/ripristina) con `mdlProfSnap`
  legame; `altezzeForiDaPiede(nFori, interasse, prof, piede, opts)` con
  `mdlSyncAltezze` legame che tiene i due «niente» della pagina (senza piede
  si azzera, senza fori non si tocca). ⛔ **E la stessa regola era scritta DUE
  volte nella pagina**: la sincronizzazione 2D→3D la ripeteva, senza piede
  riempiendo comunque il piano a profondità piena — la firma troppo stretta di
  CLAUDE.md: la copia è sparita con un argomento (`pianoSenzaPiede`), non con
  un rifacimento. Confronto vecchio/nuovo sugli stessi 6.001 ingressi: 0
  diversi (la prima stesura della legenda derivata sbagliava di un «%» — l'ha
  preso il confronto, non la rilettura). Prove: run-kpi +3 (2869),
  genesi-data 120 → **124**; il censimento di `genesi-estraibili`: 151
  funzioni, 55 estraibili (48 a una o due variabili, 24 da sei a dieci),
  aggiornato in DEVELOPMENT.
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — CONTI: CHE COSA CHIEDE IL
  COMMERCIALISTA A UNA CAVA (11/09, unità 85, solo documenti).** Mondo di
  seconda mano (8 fonti, `WebSearch`): il canone si tariffa **per tipo di
  materiale e metodo**, con dichiarazione al 30/04 e due rate (Piemonte); le
  rimanenze in bilancio al **minore fra costo e realizzo** (OIC 13); il fondo
  di smantellamento e ripristino (OIC 31); il conto economico per materiale;
  il registro carico/scarico è dei rifiuti. Delta dal MECCANISMO contro
  `c1808b17`: canone C'È con una tariffa sola (→ voce aperta), rimanenze C'È ma al
  listino (→ voce aperta), fondo ripristino e margine per prodotto MANCANO e
  chiedono una decisione (dichiarati), date del canone già possibili come
  scadenze, registro non applicabile. Vedi `docs/RICERCA_CONTINUA_CONTI.md`,
  ricerca dell'11/09 (secondo giro).
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — FLOTTA: CHE COSA CHIEDONO
  L'OFFICINA E L'ASSICURAZIONE (11/09, unità 88, solo documenti).** Mondo di
  seconda mano (10 fonti): tagliandi a ore motore (250/500/1000 h), RCA
  obbligatoria anche in area privata, revisione ogni 5 anni ma non ancora
  operativa, prima verifica INAIL entro 60 giorni dalla messa in servizio,
  la denuncia di sinistro. Delta dal MECCANISMO contro `9e56a538`: tagliandi C'È
  (niente da fare), verifica periodica C'È ma la PRIMA non si calcola (→
  voce aperta), assicurazione C'È (nota da completare, nella stessa voce),
  revisione C'È e lo stato dell'obbligo non si scrive, identità del mezzo e
  sinistro MANCANO e chiedono una decisione (dichiarati). Vedi
  `docs/RICERCA_CONTINUA_FLOTTA.md`, ricerca dell'11/09 (secondo giro).
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — SCUDO: CHE COSA CHIEDE L'ISPETTORE
  IN UNA VISITA IN CAVA (11/09, unità 90, solo documenti).** Mondo di seconda
  mano (10 fonti): le fasi della visita e l'elenco minimo dei documenti, il
  DSS come DVR del settore estrattivo, la licenza e il registro degli
  esplosivi, la «inspection readiness» dei gestionali. Delta dal MECCANISMO
  contro `ca1bb7f0`: DSS, cartella per persona, nomine e verbale di ispezione CI
  SONO; il **fascicolo per l'ispettore della cava intera** MANCA (→ voce
  aperta: composizione di funzioni che esistono); il registro degli esplosivi
  MANCA in tutte le app e chiede una decisione (dichiarato). Vedi
  `docs/RICERCA_CONTINUA_SCUDO.md`, ricerca dell'11/09 (secondo giro).
- [x] **SCUDO — IL FASCICOLO PER L'ISPETTORE (unità 91, 11/09).**
  `fascicoloIspezione(dati, oggi)` in `scudo-data.js`: otto sezioni
  nell'ordine della visita — DSS cava per cava (`cicloDss`), organigramma e
  nomine (`organigrammaSicurezza`, con il ruolo obbligatorio scoperto in
  grassetto e quello non obbligatorio no), formazione per tipo
  (`coperturaFormazione`), idoneità sanitarie (il giudizio del medico
  persona per persona, con «senza giudizio registrato» contato), DPI
  (`allarmiDpi`/`riepilogoDpi`), registro infortuni e near-miss dell'anno
  (`riepilogoInfortuni`, `riepilogoNearMiss`), appalti (`riepilogoAppalti`),
  ispezioni interne (`riepilogoIspezioni`) — tutto composizione, niente
  ricalcolato; due elenchi separati come nella cartella: `nonMisurati` (che
  cosa non risulta: un DSS non databile, un ruolo scoperto, chi non ha il
  giudizio) e `daSistemare` (registrato e non in regola), e la chiusura è un
  allarme se uno dei due non è vuoto; senza dati sette sezioni su otto
  dichiarano il vuoto e `inRegola` resta senza valore di conforto. Pagina: il
  bottone «Fascicolo per l'ispettore» nel Quadro, lo stesso disegnatore della
  cartella (`disegnaFoglioSezioni`), la frase d'esempio sua. Registrato in
  `documenti-dimostrazione` (140 documenti). Scatti guardati: il Quadro a 430
  px e il foglio intero. Prove: run-kpi +3 (2892), copertura Scudo 217/217; le
  due prove che contavano «tre fogli» rese più giuste (quattro, con la frase
  del fascicolo pretesa per nome).
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — TERRA: CHE COSA CONSEGNA IL
  TOPOGRAFO COL RILIEVO ANNUALE, E CHI FIRMA (11/09, unità 92, solo
  documenti).** Mondo di seconda mano (20 fonti): il capitolato del rilievo di
  un'area di cava, lo stato di avanzamento che chiede l'ente (sezioni 1:1000
  con stato originario/attuale/finale, volumi estratti e residui, dwg/dxf),
  la statistica annuale (produzione e addetti medi), il direttore
  responsabile del D.P.R. 128, la relazione tecnica del topografo (sistema di
  riferimento, GCP, RMSE), lo standard ASPRS 2024, il 2-5 % dei volumi da
  drone. Delta dal MECCANISMO contro `e5e2ea6a`: verbale, volumi
  estratti/residui e cadenza annuale CI SONO; la **tolleranza dichiarata dal
  rilevatore** MANCA (Terra usa quella tipica della classe e lo dichiara nel
  foglio → voce aperta piccola); le tre firme dicono **«direttore dei
  lavori»** dove Scudo e Sentinella dicono «direttore responsabile» (→ voce
  aperta di tre righe); geometrie e addetti medi dichiarati, chiedono una
  decisione. Vedi `docs/RICERCA_CONTINUA_TERRA.md`, ricerca dell'11/09
  (secondo giro).
- [x] ✅ 11/09 (unità 93) **TERRA — LA TOLLERANZA DICHIARATA DAL RILEVATORE** *(dalla ricerca
  dell'11/09, secondo giro, domanda 2)*. Oggi `classeAccuratezza` risponde con
  la tolleranza **tipica** della classe (2 % survey-grade, 8 % indicativo) e
  il verbale scrive che «va confermata con i punti di controllo del
  rilevatore» — ma il rilevatore non ha un posto dove scriverla. Un campo
  facoltativo nel rilievo (`tolleranzaPct`, in %), letto da
  `classeAccuratezza` (`fonte: "rilevatore"` quando è un numero > 0, se no
  `fonte: "classe"` com'è oggi), la banda calcolata su quello, e il verbale
  che scrive «dichiarata dal rilevatore» o «tipica del metodo» leggendo
  `fonte`. Come si misura: `classeAccuratezza({metodo:"RTK", gsd:"2",
  tolleranzaPct: 3.5}).tolleranzaPct === 3.5`, e il verbale sulla
  dimostrazione (r1, senza il campo) invariato.
- [x] ✅ 11/09 (unità 93) **TERRA — «DIRETTORE RESPONSABILE» NELLE TRE FIRME** *(dalla ricerca
  dell'11/09, secondo giro, domanda 3)*. Le tre righe `class='firma'` di
  `apps/terra/index.html` (verbale del rilievo, relazione di lotto,
  riepilogo annuale) scrivono «Il direttore dei lavori»: è la parola del
  cantiere edile. La figura della polizia mineraria è il **direttore
  responsabile**, e così lo chiamano già Scudo (`NOMINE_RUOLI`, firme del
  fascicolo) e Sentinella (relazione per l'ARPA). Come si misura: `grep -oiE
  'direttore (responsabile|dei lavori)' apps/terra/index.html | sort | uniq
  -c` → 3 «responsabile», 0 «dei lavori»; e una prova in `run-kpi` che
  pretende la stessa parola nelle tre app.
- [x] **TERRA — LA TOLLERANZA DEL RILEVATORE E IL NOME DI CHI FIRMA (unità 93,
  11/09).** Le due voci qui sopra, insieme. `classeAccuratezza(r)` legge il
  campo facoltativo `tolleranzaPct` del rilievo (anche «3,5» con la virgola):
  quando è un numero > 0 la tolleranza è quella, `fonte: "rilevatore"`, e
  `tolleranzaTipica` resta accanto; se no com'era (`fonte: "classe"`). La
  CLASSE non cambia: è il giudizio su metodo e GSD. Lo leggono la banda del
  volume (riga e verbale: «12.000 m³ ± 420»), la riga «Classe di accuratezza»
  («tolleranza dichiarata dal rilevatore ± 3,5% (tipica del metodo ± 2%)»),
  la frase «Come è stato ottenuto il numero» (che non dice più «va confermata
  con i punti di controllo» a chi li ha già portati), il titolo del badge in
  elenco, e `incertezzaScavo.delRilevatore` → `descriviIncertezza` («dichiarata
  dal rilevatore per uno, tipica del metodo per gli altri»). Nella pagina il
  campo `new-ril-toll` (`dec`, letto con `numCampo`, salvato come numero,
  svuotato dopo). Le tre firme dicono «direttore responsabile» e una prova
  pretende la stessa parola in Terra, Scudo e Sentinella. run-kpi +3 (2895).
  ⚠️ Dichiarato, non fatto: il campo NON entra nel CSV dei rilievi
  (`csvRilievi`/`parseRilieviCsv`, cinque colonne): un rilievo esportato e
  reimportato perde la tolleranza del rilevatore e torna a quella tipica.
  Costa una colonna e il pin di `CSV_TABELLE`; va fatto insieme al prossimo
  ritocco del CSV, non lasciato in silenzio.
  ✅ Fatto nell'unità 104.
  ⚠️ E il contatore NON si chiama «dichiarati»: in Terra «dichiarato» è il
  numero dei turni di Campo, quello che non deve entrare nel riepilogo per
  gli enti — e la prova P2 conta quella parola nel riepilogo intero. Con quel
  nome la prova è caduta al primo giro: stesso suono, altra cosa.
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — CAMPO: IL SORVEGLIANTE DI TURNO E
  LA VISITA DEI FRONTI (11/09, unità 94, solo documenti).** Mondo di seconda
  mano (14 fonti): il D.P.R. 128 (sorveglianti nominati per turno; fronti
  visitati prima di ogni turno e dopo volate, piogge forti e disgelo; ogni
  luogo di lavoro almeno una volta per turno), il registro MSHA 56.18002
  (nome di chi ha esaminato, data, luoghi, condizioni, data della correzione,
  un anno di conservazione), i gestionali che aprono l'ordine di lavoro sul
  posto e i moduli «dopo eventi meteo». Delta dal MECCANISMO contro
  `df41a83c`: il controllo prima del turno C'È (`CHECKLIST_INIZIO`, per turno
  e squadra, con ora e area) ma **senza chi** (0 `chiusaDa`, 0 «sorvegliante»
  in Campo, mentre Scudo ha il ruolo nominato); il dopo-volata C'È in
  Sentinella; il **ricontrollo dopo il maltempo** MANCA (il meteo del turno
  c'è, il ricontrollo no); il «tutti usciti» è dichiarato (obbligo del
  sotterraneo). Una voce aperta, in due pezzi piccoli. Vedi
  `docs/RICERCA_CONTINUA_CAMPO.md`, ricerca dell'11/09 (secondo giro).
- [x] ✅ 11/09 (unità 95) **CAMPO — CHI HA CONTROLLATO I FRONTI, E IL RICONTROLLO DOPO IL
  MALTEMPO** *(dalla ricerca dell'11/09, secondo giro, domande 1 e 3)*. (1)
  `chiusaDa` sulla lista di controllo del turno: il nome di chi l'ha chiusa,
  proposto dal **sorvegliante** nominato in Scudo (`NOMINE_RUOLI`, chiave
  `sorvegliante`, nomina attiva — ponte, non una seconda anagrafe), scritto
  a mano se Scudo non lo sa, stampato nel rapporto di fine turno e nella
  consegna accanto all'ora; senza nome la lista non è «a posto» (è il
  principio del fondatore: chi non si sa non si conta). (2) Una voce di
  ricontrollo — «Fronti e cigli ricontrollati dopo la pioggia forte o il
  disgelo» — che compare **solo** quando il meteo del turno è in
  `METEO_AVVERSO`, con ora e chi, e che se manca tiene il turno fuori dal
  verde come già fa il meteo. Come si misura: `statoChecklist` su un turno
  con meteo «Pioggia» e la voce di ricontrollo senza risposta non è verde;
  con meteo «Sereno» la voce non esiste e le nove di sempre bastano;
  `grep -ciE 'chiusaDa'` in modulo e pagina > 0, e il rapporto della
  dimostrazione porta il nome.
- [x] **CAMPO — CHI HA FATTO I CONTROLLI, E IL RICONTROLLO DEI FRONTI DOPO IL
  MALTEMPO (unità 95, 11/09).** `nominaAttiva` traslocata in
  `shared/dw-ponti.js` (Scudo la ri-esporta, prova d'identità) perché la legge
  anche Campo: `sorveglianteDiTurno(nomine, lavoratori, oggi)` → `{noto, nomi}`
  (`noto:false` se Scudo non si è letto: «non lo so» non è «nessuno»), col
  lettore `db.nomineScudo` e la nomina nella dimostrazione (Giulia Verdi). La
  lista di controllo porta `chiusaDa`: il campo «Controlli fatti da» si
  propone dal sorvegliante nominato (la frase sotto dice da dove viene, o che
  Scudo non è raggiungibile), senza nome la lista **non si chiude** — chiesto
  PRIMA della conferma sulle voci non a posto —, il cartellone, il rapporto di
  giornata e la consegna scrivono «chiusa alle 07:10 da Giulia Verdi» o
  «(senza nome)». `VOCE_RICONTROLLO` («Fronti e cigli ricontrollati dopo la
  pioggia forte o il disgelo»), `INDICE_RICONTROLLO` = 9, `meteoChiedeRicontrollo`
  (cielo Pioggia / Neve o gelo: la legge parla di piogge e disgelo, le piste no)
  e `vociChecklist(meteo)` che è LA lista fissa quando non serve (identità) e le
  dieci quando serve; `statoChecklist`, «tutto a posto», la chiusura, il
  rapporto e la consegna contano le voci del turno; `vociNonAPosto` e
  `bozzaAzioneChecklist` sanno aprire l'azione anche sul ricontrollo. Misurato
  a 430 px: 9 voci col sereno, 10 con la pastiglia «Pioggia» (la decima con
  «chiesta dal meteo di oggi (Pioggia)»), chiusura respinta senza nome, poi
  «chiusa alle 12:47 da Giulia Verdi · 1 voce non a posto», 0 errori.
  run-kpi 2895 → 2898; copertura campo 147/147, scudo 216/216, dw-ponti 88/88.
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — SENTINELLA: CHE COSA CHIEDE L'ENTE
  DOPO UN RECLAMO PER LE VIBRAZIONI, E CHE COSA PROTEGGE LA CAVA PRIMA (11/09,
  unità 96, solo documenti).** Mondo di seconda mano (27 fonti): l'esposto va
  al Comune, che chiede la misura all'ARPA, e «la normativa italiana non
  tratta la matrice vibrazioni» (i limiti sono norme tecniche di riferimento:
  UNI 9916, tre assi, dati comparabili nel tempo); come si gestisce un reclamo
  per una volata (rispetto, accertare di che cosa si lamenta, andare a casa,
  il sismografo triassiale); il **rilievo preventivo** dello stato delle case
  vicine (foto delle fessure esistenti: «elimina il 96 % delle richieste
  pretestuose»). Delta dal MECCANISMO contro `7578e26a`: la relazione per
  l'ente C'È (5 funzioni), le misure accanto al reclamo CI SONO (dal mattino),
  la soglia «di riferimento» C'È; lo **stato di fatto del ricettore** MANCA
  (0 e 0) e la **risposta scritta al reclamo** MANCA come documento (0 fogli)
  → una voce aperta; l'esposto resta dichiarato. Vedi
  `docs/RICERCA_CONTINUA_SENTINELLA.md`, ricerca dell'11/09 (secondo giro).
- [x] ✅ 11/09 (unità 97) **SENTINELLA — LO STATO DI FATTO DEL RICETTORE E LA RISPOSTA SCRITTA AL
  RECLAMO** *(dalla ricerca dell'11/09, secondo giro, domande 3 e 4)*. (1) Sul
  ricettore un sopralluogo preventivo — `statoDiFatto: { data, chi, note }`
  (che cosa si è visto: fessure e dove) — scritto nella scheda, richiamato
  accanto al reclamo di quel ricettore («stato di fatto del 12/03/2026: …»,
  o «nessun sopralluogo registrato: non si sa com'era prima») e nella
  relazione per l'ente; le foto restano una decisione (dove si tengono).
  (2) `rispostaReclamo(reclamo, monitoraggi, ricettore, volate, oggi)` che
  compone — senza ricalcolare — il reclamo, le misure di quel giorno
  (`misureDelGiornoPerReclamo`), la soglia col riferimento
  (`riferimentoSoglia`), la volata coincidente (`coincidenzaVolata`), lo stato
  di fatto, e chi risponde; foglio stampabile dalla scheda del reclamo con la
  frase di esempio e le firme («Il direttore responsabile»), registrato in
  `documenti-dimostrazione`. Come si misura: sulla dimostrazione la risposta
  del reclamo chiuso cita la misura di quel giorno decisa da
  `misureDelGiornoPerReclamo` (V2 «5,6 mm/s alle 10:25 — superamento», V1
  «nessuna lettura»; ⚠️ la prima stesura di questa voce scriveva «1,8 mm/s,
  sotto soglia» copiando il campo «azione» scritto a mano nella dimostrazione
  — è il numero della lettura di V1 del 12/07, non di quel giorno: la
  funzione dice di più della nota), quella di un reclamo senza misure dice
  che non ci sono misure di quel giorno (non «conforme»); un ricettore senza
  sopralluogo esce con «non si sa com'era prima».
- [x] **SENTINELLA — LO STATO DI FATTO DEL RICETTORE E LA RISPOSTA SCRITTA AL
  RECLAMO (unità 97, 11/09).** `descriviStatoDiFatto(ricettore)` → `{noto,
  data, chi, note, testo}` («stato di fatto del 12/03/2026 (chi): …», oppure
  «nessun sopralluogo registrato: non si sa com'era prima delle volate», e un
  30 febbraio non è un sopralluogo); il record `statoDiFatto: {data, chi,
  note}` sul ricettore, tre campi nel form (la data è obbligatoria se si
  scrive chi o note), la riga del ricettore e quella del reclamo lo mostrano
  (in tono d'avviso quando manca). `rispostaReclamo(reclamo, {monitoraggi,
  ricettori, volate}, oggi)`: cinque sezioni nell'ordine in cui si risponde
  (il reclamo; le misure di quel giorno con il riferimento di ogni soglia e
  l'avviso «riferimento tecnico, non limite di legge»; la volata di quel
  giorno con l'avviso di coincidenza; com'era il ricettore prima; che cosa
  abbiamo fatto), righe «manca» e `nonMisurati`, chiusura che dice del
  superamento o che «non c'è una misura da mostrare» (mai «conforme» senza
  misura), firme «Luogo e data / Il direttore responsabile». Nella pagina un
  foglio solo (`htmlFoglio`) per la scheda della volata e la risposta
  (firme dal modulo, chiusura stampata), bottone nella riga del reclamo,
  `documenti-dimostrazione` +2 (142). Misurato a 430 px: le righe dei
  reclami e dei ricettori con lo stato di fatto, la risposta di x1 con le
  sei intestazioni e la chiusura sul superamento di V2, 0 errori. run-kpi
  2898 → 2900; copertura sentinella 187/187.
  ⚠️ Dichiarato, non fatto: lo stato di fatto non entra ancora nel report di
  conformità per l'ente (`reportConformita`) né nel CSV dei ricettori
  (`csvRicettori`): la risposta al reclamo lo porta, il report no.
  ✅ Tutt'e due fatti nell'unità 103.
- [x] **SENTINELLA — IL SOPRALLUOGO NEL REPORT PER L'ENTE E NEL CSV DEI
  RICETTORI (unità 103, 11/09).** `reportConformita` porta per ogni punto
  collegato `statoDiFatto` (la frase di `descriviStatoDiFatto`, `null` senza
  ricettore) e la scheda del punto nel report la stampa («Com'era prima delle
  volate: …»); `csvRicettori` ha tre colonne in coda (`sopralluogoData`,
  `sopralluogoChi`, `sopralluogoNote`), `parseRicettoriCsv` le fa rientrare
  com'è scritto (una data che non esiste non si butta: la dichiara lo
  schermo), pin di `CSV_TABELLE` aggiornato, il pin sulla riga «Cascina al
  confine» reso più giusto (tre celle vuote, non «null»). run-kpi +1 (2905).
- [x] **TERRA — LA TOLLERANZA DEL RILEVATORE NEL CSV DEI RILIEVI (unità 104,
  11/09).** Settima colonna `tolleranzaPct` in coda (le righe a sei colonne
  restano com'erano), scritta col punto e vuota quando non c'è; il lettore
  la fa rientrare come numero solo se > 0 (anche «3,5»), e senza NON crea la
  chiave — così `classeAccuratezza` risponde «classe» come prima. Pin di
  `CSV_TABELLE`, intestazione, frase delle colonne nella pagina; prova di
  andata e ritorno con asserzione sul testo. Chiuso il «dichiarato, non
  fatto» dell'unità 93. run-kpi +1 (2906).
- [x] **RICERCA A ROTAZIONE, TERZO GIRO — CONTI: CHE COSA CHIEDE LA BANCA, E
  CHE COSA PRETENDE IL CODICE DELLA CRISI (11/09, unità 105, solo documenti).**
  Mondo di seconda mano (21 fonti): che cosa guarda la banca per un fido
  (bilancio, cash flow, scadenzario clienti e fornitori con le date previste,
  Centrale dei Rischi), il DSCR a sei mesi degli adeguati assetti (art. 2086),
  i gestionali di cava col controllo del credito alla pesa («un carico non
  pagato non esce»). Delta dal MECCANISMO contro `2766bf9b`: esposizione e
  fido, incassi attesi per mese, tempi di pagamento e solleciti CI SONO; la
  **pesata non legge il fido** (`oltreFido` vive solo nella lista clienti e nel
  report → voce aperta piccola); lo **scadenzario fornitori** MANCA (i costi
  non hanno scadenza né stato) e chiede una decisione sul perimetro di Conti
  (decisione 21); il DSCR dipende da quella. Vedi
  `docs/RICERCA_CONTINUA_CONTI.md`, ricerca dell'11/09 (terzo giro).
- [x] ✅ 11/09 (unità 106) **CONTI — LA PESATA AVVISA QUANDO IL CLIENTE È OLTRE FIDO** *(dalla
  ricerca dell'11/09, terzo giro, domanda 4)*. Il modulo sa chi è oltre fido
  (`esposizioneClienti(...).oltreFido`) e chi ha dello scaduto; il form della
  pesata (`pes-cli`) non lo legge. Da fare: scelto il cliente, la striscia
  della pesata (`pes-esito`) dice «Edilcave Srl è oltre fido: esposizione
  € X su fido € Y» (o «ha € Z scaduti») PRIMA di registrare — composizione,
  non calcolo; il carico non si ferma (è una scelta del titolare), si dice.
  Come si misura: sulla dimostrazione, scelto un cliente oltre fido (se non
  c'è, la dimostrazione ne guadagna uno), la striscia compare; con un cliente
  in regola non compare; prova in `run-kpi` sulla frase (funzione pura
  `avvisoFidoPesata(clienteId, esposizione)`), banco che sceglie il cliente.
- [x] **CONTI — LA PESATA DICE SE IL CLIENTE È OLTRE FIDO (unità 106,
  11/09).** `avvisoFidoPesata(clienteId, esposizione)` puro: `null` se non
  c'è niente da dire, livello `fido` («Edilcave Srl è oltre fido: € 12.300,00
  di fatture aperte su un fido di € 10.000,00, di cui … già scaduti. La
  consegna non si ferma da sola: decidi tu se caricare.») o `scaduto`; la
  riga `pes-fido` sotto il cliente nel form della pesata (tono d'allarme o
  d'avviso) si aggiorna al cambio del cliente e si ridice nella striscia al
  momento di registrare — non blocca. La dimostrazione ha adesso un cliente
  oltre fido (Edilcave, fido 10.000 con 12.300 di residuo dopo gli incassi).
  Misurato a 430 px: c1 in tono d'allarme, c2 (Stradesud) «ha € 9.750,00
  scaduti», nessun cliente → riga nascosta, 0 errori. run-kpi +1 (2907).
  ⚠️ Imparato scrivendo la prova: `euro` mette uno spazio che non si spezza
  fra il simbolo e la cifra, e su quattro cifre Node e Chromium raggruppano
  diversamente — la prova confronta a spazi normali e su cifre a cinque
  posizioni.
- [x] **RICERCA A ROTAZIONE, TERZO GIRO — FLOTTA: LEASING, VERIFICA PERIODICA E
  I NUMERI DELLA TELEMATICA (11/09, unità 107, solo documenti).** Mondo di
  seconda mano (21 fonti): gli obblighi di chi usa un mezzo in leasing e le
  tre strade alla scadenza (riscatto all'1–5 %, restituzione, rinnovo), la
  verifica periodica dell'art. 71 (prima verifica INAIL, scheda tecnica,
  escavatore col gancio annuale), i numeri della telematica (40–60 % al
  minimo, utilizzo sopra il 60–70 % → comprare, sotto → noleggiare). Delta dal
  MECCANISMO contro `ab12321f`: le verifiche CI SONO; il costo orario è solo
  esercizio (officina + carburante) e il **possesso** manca (0 su
  ammortamento/canone) → voce aperta; il **leasing** entra solo come voce di
  costo, non come contratto con la sua fine (→ stessa voce); l'utilizzo chiede
  un denominatore (dichiarato); il tempo al minimo non è misurabile senza
  telematica e si scrive così. Vedi `docs/RICERCA_CONTINUA_FLOTTA.md`,
  ricerca dell'11/09 (terzo giro).
- [x] **FLOTTA — IL COSTO DI POSSESSO NEL COSTO ORARIO, E LA FINE DEL LEASING**
  ✅ 11/09 (unità 108). *(dalla ricerca dell'11/09, terzo giro, domande 1 e 4)*. (1) Sul mezzo un
  campo facoltativo `costoPossessoAnnuo` (canone di leasing o quota annua di
  ammortamento, in €) con `possessoDal`; `costoOrarioMezzo` aggiunge
  `euroOraPossesso` = possesso annuo / ore all'anno **misurate** (dal ritmo di
  `ritmoOreMezzi` × 365, o dalle letture del contatore su un anno) e lo
  dichiara `null` con la ragione quando le ore non si sanno o il possesso non
  è registrato — mai uno zero; il libretto e il fascicolo del mezzo scrivono
  tre voci separate (possesso, officina, carburante) e il totale solo se le
  tre ci sono. (2) Preset di scadenza «Fine leasing / riscatto» (`mesi:
  null`, la data è quella del contratto; nota sulle tre strade e sulla
  perizia dell'usato, di seconda mano). Come si misura: sulla dimostrazione un
  mezzo con possesso registrato ha `euroOraPossesso` > 0 e il libretto scrive
  «possesso € X/h»; un mezzo senza lo dice («possesso non registrato») e il
  totale non lo somma; `presetScadenzaFlotta("fine-leasing")` esiste;
  screenshot del libretto a 430 px.
- [x] **FLOTTA — IL COSTO DI POSSESSO NEL COSTO ORARIO, E LA FINE DEL LEASING
  (11/09, unità 108).** Sul mezzo `costoPossessoAnnuo` e `possessoDal` (due
  campi nel form, numero > 0 facoltativo: uno zero non è un canone);
  `costoOrarioMezzo(interventi, rifornimenti, mezzi)` spalma il possesso sulle
  ore all'ANNO misurate nella stessa finestra del contatore (ore × 365 /
  giorni) e scrive `euroOraPossesso`, `oreAnno`, `perchePossesso` (non
  registrato / ore all'anno non si sanno / non in anagrafica) e
  `euroOraCompleto` SOLO quando possesso ed esercizio ci sono tutt'e due. La
  lista «Quanto costa un'ora di macchina» scrive «Col possesso: € X/h (… su N
  ore all'anno misurate)» o «Solo esercizio: …»; il libretto ha la riga
  «possesso». Preset «fine-leasing» (`mesi: null`, nota sulle tre strade e la
  perizia, di seconda mano). Dimostrazione: E1 a 42.000 €/anno dal
  15/01/2024 → «€ 56,93 /h su 1.363 ore all'anno misurate»; D1 e P1 «solo
  esercizio». Screenshot a 430 px guardati (lista e form, la seconda data è
  spiegata nel suggerimento del form). Prove: run-kpi +1 (2908); il preset
  `presetScadenzaMezzo("fine-leasing")` è quello del modulo (la voce diceva
  `presetScadenzaFlotta`, nome indovinato).
- [x] **RICERCA A ROTAZIONE, TERZO GIRO — SCUDO: LA PROVA DI EMERGENZA IN CAVA
  E IL DECRETO ANTINCENDIO CHE IN CAVA NON VALE (11/09, unità 109, solo
  documenti).** Mondo di seconda mano (otto ricerche): in cava il piano di
  emergenza sta nel DSS (D.Lgs 624/96 art. 10: esercitazioni, salvataggio,
  addestramento, punti di raduno; art. 25 uscite); il D.M. 2 settembre 2021
  NON si applica alle industrie estrattive (art. 62 del D.Lgs 81/08) e la
  cadenza quinquennale degli addetti vale per analogia; la prova annuale e il
  verbale (scenario, ora dell'allarme, tempi, partecipanti, criticità →
  azioni, firme). Delta dal MECCANISMO contro `caf157c3`: la prova è solo una
  SPUNTA nella checklist `dpi-emergenza`, senza data/scenario/tempi; nessun
  preset; il meccanismo c'è (ispezione ricorrente → azioni → fascicolo) →
  voce aperta; il D.M. 2/9/2021 citato in 4 punti come fonte diretta → nella
  stessa voce; l'appello vive in Campo. Vedi `docs/RICERCA_CONTINUA_SCUDO.md`,
  ricerca dell'11/09 (terzo giro).
- [x] **SCUDO — LA PROVA DI EMERGENZA COME MODELLO DI ISPEZIONE, E LE FONTI
  ANTINCENDIO DELLA CAVA** ✅ 11/09 (unità 110). *(dalla ricerca dell'11/09,
  terzo giro, domande 1-4)*. (1) Modello di ispezione `prova-emergenza` (ambito «Sito», `giorni:
  365`, riferimento D.Lgs 624/96 art. 10 — la cadenza la scrive il DSS) con
  le voci del verbale del mondo: allarme sentito in tutta la cava, mezzi
  fermati e volata sospesa, tutti al punto di raccolta nel tempo previsto,
  appello sulla lista del turno (Campo), chiamata al 118 simulata col punto
  d'incontro, squadra presente coi presidi, criticità scritte e assegnate.
  (2) Preset di scadenza `prova-emergenza` (categoria azienda, `mesi: 12`).
  (3) Le 4 citazioni del «D.M. 2 settembre 2021» riscritte col limite: il
  decreto esclude le industrie estrattive (art. 62 D.Lgs 81/08), la fonte è
  D.Lgs 81/08 artt. 43-46 + D.Lgs 624/96 art. 10, la cadenza quinquennale è
  adottata per analogia [seconda mano]. Come si misura: il modello compare
  fra i modelli d'ispezione e propone la successiva a un anno; il preset
  esiste con `mesi: 12`; `grep -c 'non si applica alle industrie estrattive'`
  ≥ 4 e nessuna citazione del D.M. 2/9/2021 senza il limite; screenshot a
  430 px dell'ispezione aperta sul modello.
- [x] **SCUDO — LA PROVA DI EMERGENZA COME MODELLO DI ISPEZIONE, E LE FONTI
  ANTINCENDIO DELLA CAVA (11/09, unità 110).** Modello `prova-emergenza` in
  `MODELLI_ISPEZIONE` (ambito «Sito», 365 giorni, riferimento D.Lgs 624/96
  art. 10) con le otto voci del verbale: scenario e ora dell'allarme nella
  nota, allarme sentito ovunque, mezzi fermati e volata sospesa, punto di
  raccolta nel tempo del DSS, appello sulla lista del turno (Campo),
  chiamata al 118 simulata col punto d'incontro, squadra e presidi,
  criticità → azioni correttive. Preset `prova-emergenza` (azienda, 12 mesi).
  Le 4 citazioni del D.M. 2 settembre 2021 riscritte con il limite sulla
  stessa riga («non si applica alle industrie estrattive», art. 62 del D.Lgs
  81/08; cadenza quinquennale per analogia, la vera è nel DSS), e la prova
  pretende che ogni riga che cita il decreto porti il limite. Nessuna
  collezione nuova: la prova usa il meccanismo delle ispezioni (esiti, azioni,
  data della successiva, verbale). Screenshot a 430 px guardati (il modello
  nella tendina con la sua nota, l'ispezione aperta con le 8 voci, 0 errori
  di pagina). Prove: run-kpi +1 (2909).
- [x] **RICERCA A ROTAZIONE, TERZO GIRO — TERRA: QUANDO LO SCAVO ESCE DAL
  PROGETTO SERVE UNA VARIANTE, E QUALE (11/09, unità 111, solo documenti).**
  Mondo di seconda mano (sette ricerche): la variante al piano di
  coltivazione è regionale; la linea fra sostanziale (nuova autorizzazione) e
  non sostanziale (procedura semplificata) la tira ogni regione — Toscana
  con una percentuale sui volumi autorizzati, Piemonte con una percentuale
  sull'estensione dei poli, Veneto e Lombardia con criteri della Giunta; la
  vigilanza confronta il rilievo annuale col progetto alla stessa scala.
  Delta dal MECCANISMO contro `727e8b47`: la parola «variante» c'è in 4
  punti (volume, quota) e manca su geometria e sequenza; la soglia
  sostanziale/non non c'è (0 e 0) e non può essere un numero nostro → voce
  aperta (campo dichiarato dall'utente, come la soglia di guardia); la
  difformità in % c'è (`proiezioneAnno`, `avanzamentoLotto`); la variante
  vive come pratica `in-esame` e i conti li aggiorna l'utente sull'atto
  (dichiarato). Vedi `docs/RICERCA_CONTINUA_TERRA.md`, ricerca dell'11/09
  (terzo giro).
- [x] **TERRA — LA SOGLIA DELLA VARIANTE SOSTANZIALE, DICHIARATA DALL'UTENTE**
  ✅ 11/09 (unità 112). *(dalla ricerca dell'11/09, terzo giro, domande 1 e 2)*. Sull'atto un
  campo facoltativo `difformitaSostanzialePct` (dal regolamento della
  propria regione; il suggerimento dice che dipende dalla regione, SENZA
  numeri di legge di seconda mano); una funzione pura
  `giudizioVariante(difformitaPct, sogliaPct)` → `{ noto, sostanziale:
  true|false|null, testo }` con `null` quando la soglia o la difformità non
  si sanno; nella scheda del Titolo, accanto ai verdetti «oltre» (volume
  dell'anno, lotto), la frase «sopra la soglia che hai dichiarato: la
  variante sarebbe sostanziale» / «sotto: non sostanziale, procedura
  semplificata — verifica col tuo regolamento»; e la parola «variante» anche
  sui verdetti «oltre» della geometria del banco e del lotto non aperto.
  Come si misura: con la soglia vuota la pagina non giudica (0 frasi); con
  soglia 5 e difformità 8 dice «sostanziale», con 3 dice «non sostanziale»;
  `grep -c 'sostanzial'` nel modulo ≥ 1 e nessun «4,5» nella pagina;
  screenshot a 430 px del Titolo.
- [x] **TERRA — LA SOGLIA DELLA VARIANTE SOSTANZIALE, DICHIARATA DALL'UTENTE
  (11/09, unità 112).** Sull'atto `difformitaSostanzialePct` (campo `aut-variante`,
  decimale, facoltativo, «dal tuo regolamento»; letto con `numCampo`, vuoto =
  non dichiarata); nel modulo `difformitaVolumetrica(conformita)` (il lotto più
  oltre il previsto, in punti sopra il 100; `nota: false` senza lotti oltre) e
  `giudizioVariante(difformitaPct, sogliaPct)` → `{ noto, sostanziale, testo,
  perche }` — sopra la soglia «sostanziale, cioè una nuova autorizzazione»,
  alla soglia o sotto «non sostanziale, procedura semplificata — verifica col
  tuo regolamento», senza soglia «non lo so» con la ragione (dipende dalla
  regione). La scheda «Fin dove si può scendere» scrive la riga SOLO quando
  c'è una difformità misurata (rossa se sostanziale, ambra se no o se la
  soglia manca), e riceve l'atto (`cardConformita(c, aut)`); la sequenza dei
  lotti e il banco fuori sagoma nominano la variante. Nessun numero di legge
  nella pagina (la prova lo pretende: il 4,5:1 del contrasto è un'altra cosa).
  Misurato nel browser iniettando nella risposta HTTP un lotto al 108,1 % e
  la soglia 5: «supera la soglia … sostanziale»; senza soglia: «non so dire
  quale delle due sarebbe. La scrivi nella scheda dell'atto»; 0 errori di
  pagina; screenshot a 430 px guardati (scheda con e senza soglia, form
  dell'atto). Prove: run-kpi +1 (2910).
  ⚠️ Imparato: la stessa riga di assemblaggio `${volume}${sequenza}…` stava in
  DUE rami della scheda (quota non misurabile / misurabile) e la prima
  sostituzione ha preso il ramo sbagliato: la sonda ha mostrato la riga del
  volume senza quella della variante, e solo il `grep` dei due punti l'ha
  detto. Un'iniezione si verifica dove il programma la legge.
- [x] **RICERCA A ROTAZIONE, TERZO GIRO — SENTINELLA: LA CATENA DI MISURA, FRA
  TARATURA IN LABORATORIO E CALIBRAZIONE IN CAMPO (11/09, unità 113, solo
  documenti).** Mondo di seconda mano (sei ricerche): taratura del laboratorio
  accreditato (LAT) con certificato e scadenza — biennale per il fonometro di
  classe 1 e tutta la sua catena (D.M. 16/03/1998), annuale o biennale per
  sismografi e misuratori di vibrazioni secondo il costruttore (UNI 9916, ISO
  8041) — e calibrazione in campo prima e dopo ogni ciclo di misura, che per
  il rumore decide se la misura vale (scarto massimo fissato dal decreto).
  Delta dal MECCANISMO contro `747de8a2`: la scadenza della taratura, il
  certificato nel report e la copertura per lettura CI SONO
  (`statoTaraturaStrumento`, `taratureDelReport`, `coperturaTaratura`,
  `contaCoperture`); la calibrazione in campo delle misure di rumore MANCA
  (`grep -ciE 'calibraz|calibrat'` → 4, tutti sulla legge di sito) e il
  meccanismo per dichiarare una lettura non valida esiste senza quella
  domanda → voce aperta; la periodicità per tipo SCARTATA (sarebbe un numero
  di seconda mano in un campo). Vedi `docs/RICERCA_CONTINUA_SENTINELLA.md`,
  ricerca dell'11/09 (terzo giro).
- [x] **SENTINELLA — LA CALIBRAZIONE IN CAMPO DELLE MISURE DI RUMORE, E LO
  SCARTO MASSIMO DICHIARATO DALL'UTENTE** ✅ 11/09 (unità 114). *(dalla
  ricerca dell'11/09, terzo giro, domanda 3)*. Sulla lettura di un punto di tipo rumore
  `calibrazione: { prima, dopo }` in dB (facoltativi, nel form della misura
  solo quando il punto è di rumore); sul punto `scartoCalibrazioneDb`
  dichiarato dall'utente (il suggerimento dice che lo fissa il decreto sulle
  tecniche di rilevamento, SENZA il numero); nel modulo
  `scartoCalibrazione(lettura)` → `{ noto, scartoDb }` e
  `validitaCalibrazione(lettura, punto)` → `{ stato: valida | non-valida |
  non-registrata | soglia-non-dichiarata, scartoDb, perche }` — mai «valida»
  senza i due numeri e la soglia; ragione di annullamento `calibrazione` in
  `RAGIONI_ANNULLAMENTO`; la scheda del punto mostra lo stato accanto alla
  lettura e il report conta le letture di rumore senza calibrazione
  registrata. Come si misura: con prima 94,0 e dopo 94,3 e scarto 0,5 →
  valida; con dopo 94,7 → non valida (0,7); senza soglia → «soglia non
  dichiarata»; senza i due valori → «non registrata»; `grep -c '0,5'` nella
  pagina non cresce; screenshot a 430 px del form e della scheda.
- [x] **SENTINELLA — LA CALIBRAZIONE IN CAMPO DELLE MISURE DI RUMORE, E LO
  SCARTO MASSIMO DICHIARATO DALL'UTENTE (11/09, unità 114).** Sul punto
  `scartoCalibrazioneDb` (campo `sen-scarto`, facoltativo, «scrivilo tu dal
  testo del decreto»); sulla lettura `calibrazione: { prima, dopo }` (due campi
  nel form della misura, facoltativi, un numero illeggibile ferma); nel modulo
  `scartoCalibrazione(l)` → `{ noto, scartoDb }`, `validitaCalibrazione(l, m)`
  → valida / non-valida / non-registrata (anche «a metà», dicendo quale valore
  manca) / soglia-non-dichiarata, con `breve` e `perche`; `contaCalibrazioni`
  per il report, **nel periodo** (stesso denominatore di «letture nel
  periodo»); ragione di annullamento `calibrazione` (sesta). La tabella delle
  letture del punto di rumore scrive lo stato su ogni riga non annullata; il
  report scrive «Calibrazione in campo: 1 valida, 1 fuori scarto, 2 senza
  calibrazione registrata su 4». Dimostrazione: r1 con lo scarto 0,5 dichiarato
  dal tecnico e due letture con la calibrazione (0,2 e 0,7). Nessun numero del
  decreto nella pagina (la prova lo pretende). Misurato nel browser: le quattro
  righe con i quattro stati, il form del punto ricarica «0,5», una misura
  registrata con 94 → 94,9 finisce nel report come «2 fuori scarto … su 5», 0
  errori di pagina; screenshot a 430 px guardati. Prove: run-kpi +1 (2911, più
  la prova delle ragioni aggiornata a sei); copertura 992/992.
- [x] **RICERCA A ROTAZIONE, TERZO GIRO — CAMPO: L'ESPLOSIVO IN CAVA, FRA IL
  REGISTRO, L'ORDINE DI SERVIZIO E IL DOPO-SPARO (11/09, unità 115, solo
  documenti).** Mondo di seconda mano (otto ricerche): il registro delle
  operazioni giornaliere dell'art. 55 TULPS (data, ditta, specie e quantità;
  vidimato dall'autorità di P.S.; cinquant'anni di conservazione) che tiene
  chi gestisce un deposito; la cava che consuma in unica soluzione non ha
  bisogno del deposito, quella in più riprese sì; l'ordine di servizio
  dell'art. 305 del D.P.R. 128/1959 (chi carica e spara, materiali, custodia,
  segnali, attesa prima del rientro — 60 minuti nei fac-simili, 30 per la
  mina mancata nel D.P.R. 302/1956 art. 37). Delta dal MECCANISMO contro
  `1654ea53`: la carica per foro c'è (Campo, dal piano di Genesi) e l'avanzo
  reso no (0 e 0); il registro dell'art. 55 è del deposito → decisione del
  fondatore, dichiarata; il dopo-volata di Sentinella ha `rientroAlle` ma non
  l'ora dello sparo né chi ha autorizzato (`grep -c 'oraSparo'` → 0 in tre
  moduli) → voce aperta; le licenze di chi spara le controlla l'appello
  (`idoneitaDiTurno`); la mina mancata è già un'azione per Scudo. Vedi
  `docs/RICERCA_CONTINUA_CAMPO.md`, ricerca dell'11/09 (terzo giro).
- [x] **SENTINELLA (+ PONTE PER CAMPO) — L'ORA DELLO SPARO E L'ATTESA PRIMA DEL
  RIENTRO, DICHIARATA DALL'ORDINE DI SERVIZIO** ✅ 11/09 (unità 116). *(dalla
  ricerca dell'11/09, terzo giro su Campo, domande 1 e 3)*. Sulla volata `oraSparo` (HH:MM) e
  `rientroAutorizzatoDa` nel form del dopo-volata, nel CSV delle volate e nel
  diario; l'attesa minima `attesaDopoSparoMin` dichiarata una volta per cava
  dal proprio ordine di servizio (il suggerimento dice che la fissa l'ordine
  di servizio, SENZA numeri); `attesaDopoSparo(volata, attesaMin)` → `{ stato:
  dopo-l-attesa | prima-dell-attesa | non-registrato | attesa-non-dichiarata,
  minuti, perche }` in `shared/dw-ponti.js` perché la legge anche Campo
  (`righeVolateDelGiorno` la scrive nella consegna del turno: «rientro alle
  11:40, 55 min dopo lo sparo, autorizzato da …»); `kgResi` facoltativo nel
  dopo-volata («non registrato» quando manca). Come si misura: sparo 10:45 e
  rientro 11:40 con attesa 60 → «prima dell'attesa (55 min)»; con attesa 30 →
  «dopo l'attesa»; senza `oraSparo` → «non registrato»; senza attesa → «attesa
  non dichiarata»; `grep -c '60 min'` nella pagina non cresce; screenshot a
  430 px del dopo-volata e della consegna di Campo.
- [x] **SENTINELLA (+ PONTE PER CAMPO) — L'ORA DELLO SPARO E L'ATTESA PRIMA DEL
  RIENTRO, DICHIARATA DALL'ORDINE DI SERVIZIO (11/09, unità 116).**
  `attesaDopoSparo(volata)` in `shared/dw-ponti.js` (ri-esportata da
  Sentinella, lo STESSO oggetto): con `oraSparo` e `rientroAlle` conta i
  minuti (anche oltre la mezzanotte), con `attesaDopoSparoMin` dichiarata
  giudica «dopo l'attesa» / «PRIMA dell'attesa» (con i minuti mancanti), senza
  attesa «attesa non dichiarata», senza un'ora «non registrato» con la ragione;
  `rientroAutorizzatoDa` e `kgResi` (l'esplosivo reso) sulla volata. Sentinella:
  quattro campi nel dopo-volata (l'attesa si precompila dall'ultima dichiarata,
  `attesaDichiarata`), validazione in `campiDopoVolata`, quattro colonne in coda
  al CSV (andata e ritorno provati), la riga del registro col verdetto (il
  rientro prima dell'attesa va per PRIMO e corto, perché la riga è tagliata a
  due righe — misurato), il foglio della volata con sparo / rientro e chi ha
  autorizzato / attesa / esplosivo reso, e l'azione per Scudo col testo. Campo:
  `righeVolateDelGiorno` scrive nella consegna «rientro alle 11:55, 45 min dopo
  lo sparo delle 11:10 — PRIMA dell'attesa dichiarata di 60 min» o «dopo-sparo:
  l'ora dello sparo non è registrata» (la copia demo delle volate porta gli
  stessi campi). Nessun numero di attesa nostro nella pagina. Dimostrazione:
  b1 70 min su 60 (rispettata), b2 45 su 60 (prima), b3 senza ora dello sparo.
  Screenshot a 430 px guardati (registro, dopo-volata); 0 errori di pagina.
  Prove: run-kpi +1 (2912), fondo `dw-ponti` 88 → 89, copertura 993/993.
  ⚠️ Otto prove pinnate sono cadute per le quattro colonne nuove (la tabella
  dei campi, la coda del CSV, l'oggetto di `dopoVolata`, le liste «che cosa
  manca» del foglio): corrette rendendole più giuste — la fixture del foglio
  «con tutto collegato» ora porta anche il dopo-sparo, e la prova pretende le
  tre righe nuove.
- [x] **RICERCA A ROTAZIONE, QUARTO GIRO — CONTI: QUANDO LO SDI RISPONDE —
  SCARTO, MANCATA CONSEGNA E IL TIPO DOCUMENTO DELLA DIFFERITA (11/09, unità
  117, solo documenti).** Mondo di seconda mano (cinque ricerche): ricevuta
  di consegna, notifica di scarto (fattura «come non emessa», si rimanda con
  lo stesso numero e data entro cinque giorni — circ. 13/E/2018 — o con
  numero nuovo), mancata consegna (fra privati la fattura è emessa e sta nel
  cassetto fiscale); dal 2021 la differita dell'art. 21 c. 4 usa TD24, non
  TD01. Delta dal MECCANISMO contro `48a69f3a`: `xmlFatturaPA` costruisce le
  `DatiDDT` dalle pesate e scrive `TD01` fisso (`grep -c TD24` → 0) →
  correzione; nessun campo per l'esito dello SdI (`grep -ciE
  'esitoSdi|statoSdi'` → 0) → voce aperta; l'avviso del cassetto fiscale c'è
  prima dell'invio, non dopo. Vedi `docs/RICERCA_CONTINUA_CONTI.md`, ricerca
  dell'11/09 (quarto giro).
- [x] **CONTI — IL TIPO DOCUMENTO DELLA DIFFERITA, E L'ESITO DELLO SDI SULLA
  FATTURA** ✅ 11/09 (unità 118). *(dalla ricerca dell'11/09, quarto giro,
  domande 1-4)*. (1)
  `xmlFatturaPA` scrive `TD24` quando la fattura cita almeno un DDT e `TD01`
  altrimenti, e lo dichiara negli `avvisi` (codice di seconda mano, scritto
  nel commento con la fonte). (2) Sulla fattura `sdi: { stato: da-inviare |
  inviata | consegnata | scartata | mancata-consegna, il, nota }` dichiarato
  dall'utente dalla ricevuta; `statoSdi(f, oggi)` → `{ stato, giorniDa,
  testo, perche }`: «scartata» = come non emessa, coi giorni dalla notifica e
  il promemoria della riemissione (stesso numero e data entro il termine
  della circolare 13/E/2018, marcato di seconda mano — un promemoria, non un
  calcolo che decide); «mancata consegna» = emessa, il cliente la trova nel
  cassetto fiscale; senza stato = «esito non registrato», mai «consegnata».
  (3) `testoSollecito` e `prioritaIncasso` non sollecitano una fattura
  scartata (non è emessa) e lo dicono; l'estratto conto scrive «non
  consegnata: nel cassetto fiscale» dove serve. Come si misura: sulla
  dimostrazione una fattura con tre DDT esce `TD24` e una senza `TD01`; una
  fattura `scartata` il 01/09 con oggi 11/09 dice «come non emessa, 10 giorni
  dalla notifica»; senza `sdi` → «esito non registrato»; il sollecito su una
  scartata restituisce la ragione invece del testo; `grep -c 'cinque giorni'`
  nella pagina ≤ 1 e con la fonte accanto; screenshot a 430 px.
- [x] **CONTI — IL TIPO DOCUMENTO DELLA DIFFERITA, E L'ESITO DELLO SDI SULLA
  FATTURA (11/09, unità 118).** `xmlFatturaPA` scrive `TD24` quando la fattura
  cita almeno un DDT e `TD01` altrimenti, lo dichiara negli `avvisi` e lo
  restituisce (`tipoDocumento`; codice di seconda mano, scritto nel commento
  con la fonte). Sulla fattura `sdi: { stato, il, nota }` dichiarato
  dall'utente dalla ricevuta (tendina e data nel form, ricaricati in
  modifica); `STATI_SDI`; `statoSdi(f, oggi)` → «esito non registrato» senza
  stato (mai «consegnata» per difetto), «da inviare» e «scartata» = come non
  emessa (coi giorni dalla notifica e il promemoria della riemissione con la
  fonte, circ. 13/E/2018, marcato di seconda mano — nel modulo, non nella
  pagina), «mancata consegna» = emessa, nel cassetto fiscale; `sollecitabile`
  ferma il sollecito su una non emessa e dice che fare; `prioritaIncasso`
  tiene la scartata in lista marcata `nonEmessa` e il quadro lo scrive;
  l'estratto conto dice al cliente la mancata consegna e la scartata; la riga
  dell'elenco porta l'esito (la scartata come badge rosso PRIMA del numero).
  Dimostrazione: f1 consegnata, f2 non consegnata, f4 scartata, f3 senza
  esito. Misurato nel browser a 430 px: il toast «non è emessa … prima si
  rimanda allo SdI, poi si sollecita» premendo il sollecito di f4, la tendina
  con i cinque stati, le righe con l'esito; 0 errori di pagina; screenshot
  guardati. Prove: run-kpi +1 (2913, più la prova del file che ora pretende
  tre avvisi); fondo Conti 200 → 205; copertura 996/996.
- [x] **`docs/MAPPA_ECOSISTEMA.md` RIMISURATO (12/09, unità 119, solo
  documenti).** Il documento apriva ogni ciclo automatico ripetendo «Genesi
  NON esce dal browser: zero orgCollection» e «sei ponti su 56» — ma §3a e §4
  del documento stesso avevano già le note ✅ che chiudevano quei due punti
  (02/09 e 05/09 notte), solo che §1 (la tabella di apertura) e la coda di §4
  non erano state allineate. Rimisurato con
  `grep -rnoE 'DeepworkID\.init\(\{[^}]*appId[^}]*\}\)'` (che a differenza
  del vecchio `grep "appId:"` prende anche la scorciatoia di oggetto
  `{ appId }`, introdotta consolidando le aperture ripetute di Campo e Scudo
  in una funzione sola) più la lettura a mano delle due fabbriche dinamiche
  (`apriApp` in Campo, `leggiAltra` in Scudo): **16 collegamenti su 56**, non
  più 6 — nessuna app isolata, Genesi ha una porta live su cinque
  `orgCollection` dal 02/09 ed è letta da tre app. Tabella di §1 riscritta con
  la nuova conta; §4 chiusa con una nota che ritira la sua conclusione («il
  ponte passa da un file... è questo da sciogliere per primo»), ormai
  contraddetta dalla nota ✅ che la precedeva nello stesso paragrafo. Nessun
  codice toccato: solo la misura e il documento che la riporta.
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — TRASVERSALE: L'USCITA DEI DATI
  (11/09, unità 98, solo documenti).** Mondo di seconda mano (23 fonti):
  l'art. 20 del GDPR (formato strutturato, di uso comune, leggibile da
  macchina; entro un mese; il CSV come formato comune), la «strategia
  d'uscita» di chi compra un gestionale (esportazioni complete, senza il
  fornitore, programmate; i dati cancellati pochi giorni dopo la fine
  dell'abbonamento), le guide italiane per le PMI che non ne parlano. Delta
  dal MECCANISMO contro `f33e5ab5`, censendo le collezioni di ogni app (le
  intestazioni dei moduli più i `db.<nome>()` delle pagine) contro le
  funzioni di uscita lette con i loro argomenti: **34 collezioni su 65 non
  hanno un'uscita delle righe** (Campo 9/12, Conti 4/13, Flotta 4/11, Scudo
  10/15, Sentinella 3/7, Terra 4/7; Genesi esce una volata alla volta);
  nessuna app ha un «esporta tutto» (0 in pagine e SDK) → voce aperta; i dati
  alla fine dell'abbonamento sono una DECISIONE del fondatore (dichiarata in
  `docs/DECISIONI_WEEKEND.md`). Vedi `docs/RICERCA_CONTINUA_DEEPWORKID.md`,
  ricerca dell'11/09 (secondo giro, trasversale).
- [x] ✅ 11/09 (unità 99) **TUTTE LE APP — «SCARICA TUTTO»: L'USCITA DI TUTTA L'APP IN UN FILE**
  *(dalla ricerca dell'11/09, secondo giro trasversale, domanda 2)*. Un file
  JSON per app con **tutte** le sue collezioni così come stanno
  nell'archivio (`{ app, organizzazione, quando, commit, collezioni: { nome:
  [righe] } }`), letto con lo stesso SDK che sigilla l'organizzazione
  (`orgCollection`), e un bottone «Scarica tutto» in ogni app. L'elenco delle
  collezioni si **dichiara** una volta per app (come `GENESI_COLLEZIONI`) e
  una prova pretende che copra ogni `db.<nome>()` che la pagina legge fra le
  collezioni proprie (non i ponti): un elenco che non si confronta col codice
  invecchia da solo. Il rientro (importare quel file) è una decisione a
  parte; il compositore è puro (`esportaTutto(elenco, letture, meta)`) e si
  prova in `run-kpi` sulla dimostrazione di ogni app. Come si misura: sulla
  dimostrazione di Campo il file porta 12 collezioni e le stesse righe di
  `DEMO`; l'elenco dichiarato di ogni app copre i suoi `db.<nome>()` (prova
  statica); il bottone scarica un `.json` con `app` e `quando` (banco).
- [x] **TUTTE LE APP — «SCARICA TUTTO» (unità 99, 11/09).** In
  `shared/deepwork-id-client/dw-shell.js`: `esportaTutto(elenco, letture,
  meta)` puro (`formato`, `app`, `organizzazione`, `quando`, `commit`,
  `elenco`, `collezioni` copiate riga per riga, `conteggi`, `mancanti`,
  `totale`, `completo` — una collezione non letta è dichiarata, non vuota),
  `nomeFileEsportaTutto` (`deepwork-<app>-<org|senza-org>-<AAAAMMGG-HHMM>.json`)
  e `montaScaricaTutto` (la sezione «Tutti i dati di questa app» in fondo al
  Quadro, il bottone, la striscia con righe e collezioni e le mancanti). Le
  sei app dichiarano `<APP>_COLLEZIONI` (65 in tutto) e una prova pretende
  che ogni collezione dichiarata sia letta dal modulo e che ogni lettura non
  dichiarata sia un ponte scritto con la ragione (Sentinella: azioni e
  lavoratori di Scudo); la pagina monta il bottone col suo elenco. Misurato a
  430 px su Campo e Sentinella: il file scaricato ha 12 e 7 collezioni, 47 e
  28 righe, nessuna mancante, 0 errori; banco `browser/scarica-tutto.mjs` nei
  due versi. run-kpi 2900 → 2902; copertura dw-shell 61/61.
  ⚠️ Dichiarato, non fatto: (1) `organizzazione` nel file è **null** anche in
  esercizio, perché l'api dell'app non espone l'organizzazione attiva (il
  nome del file dice «senza-org»): va esposta dall'SDK, un campo; (2) Genesi
  resta fuori (le sue collezioni escono una volata alla volta e la porta ha
  due modi); (3) il rientro del file è una decisione a parte.
  ✅ (1) fatta nell'unità 100.
- [x] **L'ORGANIZZAZIONE NEL FILE DI «SCARICA TUTTO» (unità 100, 11/09).**
  L'api di ogni app espone `orgId` (dall'SDK nel ramo live; `null` in
  dimostrazione, dichiarato — non una stringa finta che nel nome del file
  sembrerebbe un cliente); `montaScaricaTutto` già lo leggeva. Una prova
  statica pretende `orgId: id.orgId` una volta e `orgId: null` una volta in
  ogni modulo. run-kpi +1 (2903).
- [x] **RICERCA A ROTAZIONE, SECONDO GIRO — GENESI: GLI ESPLOSIVI IN CAVA
  (11/09, unità 101, solo documenti).** Mondo di seconda mano (25 fonti): le
  licenze del Prefetto (T.U.L.P.S. 46/47), il registro giornaliero del
  deposito (art. 55: elettronico, vidimato, esibito a ogni richiesta,
  conservato cinquant'anni), la licenza comunale triennale del fochino
  (D.P.R. 302/1956 art. 27, Commissione tecnica provinciale), l'ordine di
  servizio del direttore responsabile, il riepilogo giornaliero del deposito
  dell'ATF che quadra coi rapporti di sparo. Delta dal MECCANISMO contro
  `e1d6a6d1`: il registro del deposito resta la decisione già dichiarata
  (Scudo D6), con due vincoli nuovi (giornaliero e vidimato; cinquant'anni →
  scritto nella decisione 20); la periodicità di tre anni del fochino nel
  preset di Scudo MANCA (→ voce aperta piccola); l'ordine di servizio MANCA e
  chiede una decisione (dichiarato); i chili sparati per volata CI SONO. Vedi
  `docs/RICERCA_CONTINUA_GENESI.md`, ricerca dell'11/09 (secondo giro).
- [x] ✅ 11/09 (unità 102) **SCUDO — LA LICENZA DEL FOCHINO DURA TRE ANNI: IL PRESET LO PROPONE**
  *(dalla ricerca dell'11/09, secondo giro su Genesi, domanda 2)*. Il preset
  `fochino` in `SCADENZE_PRESET` ha `mesi: null` e dice «licenza rilasciata
  dal Prefetto: la scadenza è quella indicata sul titolo». Il mondo (di
  seconda mano: nove Comuni e la Prefettura) dice licenza **comunale** col
  nulla osta del Prefetto, **tre anni**, rinnovo almeno 30 giorni prima. Da
  fare: `mesi: 36` e il riferimento riscritto («D.P.R. 302/1956, art. 27 —
  licenza comunale con nulla osta del Prefetto, validità triennale [seconda
  mano]: la data vera è quella sul titolo»), come già per «Abilitazione
  attrezzature» (60). Come si misura: `presetScadenza("fochino").mesi === 36`
  e la prova che elenca i preset con `mesi: null` non lo conta più; il
  preavviso resta quello di tutte le scadenze.
- [x] **SCUDO — IL PRESET DEL FOCHINO A TRE ANNI (unità 102, 11/09).** `mesi:
  36`, riferimento «D.P.R. 302/1956, art. 27 — licenza comunale con nulla
  osta del Prefetto, validità triennale [seconda mano]: la data vera è quella
  indicata sul titolo», la ragione scritta accanto al preset, una prova.
  run-kpi +1 (2904).
- [x] **FLOTTA — LA PRIMA VERIFICA DALLA MESSA IN SERVIZIO (unità 89, 11/09).**
  Sul mezzo la data di messa in servizio (`messaInServizio`, facoltativa: nel
  modulo del parco, salvata in aggiunta e modifica, scritta nella riga e nel
  libretto); in `SCADENZE_MEZZO_PRESET` il preset `prima-verifica` a **60
  giorni** (`giorni` accanto a `mesi`, non ricorrente, con la norma e la nota
  che dicono chi la fa e da quando si conta); `primaVerificaDa` (in UTC, un
  30/02 risponde `null` invece di scorrere a marzo) e `scadenzaDaPreset` (a
  mesi per le ricorrenti con la stessa regola della chiusura, a giorni per la
  prima verifica, `null` per un preset senza passo — non «oggi»); nel modulo
  delle scadenze la data si propone dal mezzo scelto e, se il mezzo non la
  dichiara, il campo si svuota e la nota dice dove scriverla (una data proposta
  per un altro mezzo lasciata lì sarebbe la scadenza sbagliata di questo); la
  nota dell'assicurazione dice che vale anche per il mezzo che non esce mai
  dalla cava, senza numero di legge. Dimostrazione: la Perforatrice P2 in
  servizio dal 25/08 → proposta 24/10. Scatti guardati a 430 px. Prove: run-kpi
  +2 (2889), copertura Flotta 139/139.
- [x] **CONTI — LE RIMANENZE ANCHE AL COSTO, E IL MINORE FRA I DUE (OIC 13;
  unità 86, 11/09).** `rimanenzeBilancio(prospetto, costo)` in `conti-data.js`:
  per ogni cumulo il valore al costo (m³ × costo al m³ del periodo, da
  `costoPerMetroCubo`), il valore di bilancio come minore fra costo e listino
  con il `criterio` scritto, e tre «non lo so» distinti — costo non calcolabile
  (con la ragione di Terra o dei costi: uno zero €/m³ non è un costo di
  produzione), cumulo senza volume, cumulo fuori listino (senza realizzo il
  minore non si dice); il totale di bilancio solo sulle righe che hanno tutt'e
  due i valori, dichiarando su quante; `descriviRimanenzeBilancio` con la
  frase per il commercialista (art. 2426 c.c., OIC 13; la scelta resta sua);
  `csvRimanenze` con quattro colonne in coda (`costo_m3;valore_costo;
  valore_bilancio;criterio`, vuote senza costo). La pagina (Report): due
  colonne «al costo» e «bilancio» con il badge del criterio, la frase sotto la
  tabella, il costo dell'anno dell'inventario sui rilievi di Terra caricati
  una volta sola (prima che arrivino: listino e poi ridisegno, mai zero), CSV
  e toast. Scatto guardato a 430 px (dimostrazione: 8,62 €/m³, 2 cumuli a
  bilancio su 3, la sabbia senza volume fuori con la ragione). Prove: run-kpi
  +4 (2885), copertura Conti 200/200.
- [x] **CONTI — LA TARIFFA DEL CANONE PER PRODOTTO (unità 87, 11/09).** Sul
  listino il campo facoltativo `canoneAliquota` (nell'unità scelta per il
  canone, non in quella del prezzo; vuoto = `null`, non zero); `canonePeriodo`
  prende il listino come sesto argomento e ogni riga per prodotto DICHIARA la
  tariffa usata (`tariffa: "prodotto" | "generale" | null`, con `aliquota` e
  `noto` suoi); il totale del venduto è la somma delle righe e non si somma se
  un prodotto è senza tariffa (con i nomi nel `motivo`: un totale che salta un
  prodotto sarebbe più piccolo del vero); sullo scavato vale la generale e
  `conTariffaProdotto` lo dice. Pagina: la riga del canone scrive «tariffa del
  prodotto» / «tariffa generale» / «senza tariffa», il listino scrive «canone:
  tariffa propria», il modulo del prodotto ha il campo; la dimostrazione dà a
  Pietrisco 8/12 una tariffa propria. Scatti guardati a 430 px (canone con e
  senza la generale, il modulo del listino). Prove: run-kpi +2 (2887).
- [x] **GENESI G31 — LA CARICA DI UN FORO DALLA SUA GEOMETRIA E LE COSTANTI
  PPV DALLA LITOLOGIA (11/09, B3 tredicesima fetta):** `caricaLineare` (i kg
  per metro di colonna, che erano scritti due volte: in `deriveCharge` della
  pagina e in `confinamentoColletto` del modulo — adesso una), `caricaForoDaGeometria`
  (la carica AUTO con la guardia G17 dentro: `null` se manca uno dei quattro
  ingressi, densità compresa; la sottoperforazione assente vale zero; mai
  sotto 2 kg), `costantiPpvLitologia` (K e β dalla velocità delle onde P, 4500
  quando la roccia non la dichiara; nessuna soglia toccata). Confronto
  vecchio/nuovo: 6.000 casi per la carica e 12 per le costanti, 0 diversi. Le
  due prove che sorvegliavano la guardia G17 con una regex sul sorgente della
  pagina adesso chiamano la funzione. run-kpi +3 (2881), genesi-data 127/127.
- [x] **RICERCA A ROTAZIONE, GENESI — IL PIANO DI TIRO E IL DOPO-VOLATA:
  CHE COSA SI SCRIVE FUORI, PRIMA E DOPO LO SPARO (11/09):** metà sul mondo
  con `WebSearch` (dieci fonti, tutte di seconda mano): in Italia il piano di
  tiro è un ordine di servizio che il direttore firma e l'esplosivo è
  vincolato a quantità autorizzate (DPR 128/1959, citato dai risultati, non
  letto); nel Regno Unito la specifica di sparo è per singola volata e le
  mancate esplosioni si registrano; le procedure aziendali del dopo-volata
  prevedono tempi di rientro, l'ispezione del fochino su tutta l'area,
  mancate esplosioni con causa e azione, proiezioni oltre l'area. Delta dal
  MECCANISMO: la carta di prima **c'è** (sette file da Genesi, il consuntivo
  che torna da Campo), il quando e l'esito **ci sono** nel registro di
  Sentinella; il **dopo-volata manca** in tutt'e tre le app (0, 1, 1, 0
  occorrenze, tutte altro: l'esito conosce «regolare» e «con contestazione»,
  una mancata esplosione non è nessuno dei due) → voce aperta qui sotto; le
  quantità autorizzate sono assenti e chiedono una decisione (dove vive il
  limite): dichiarato, non aperto.
- [x] **SENTINELLA — IL DOPO-VOLATA NEL REGISTRO, MODULO E PAGINA (unità 82, 11/09).**
  In `sentinella-data.js`: `dopoVolata` (la lettura dei campi in un posto
  solo: le mancate sono un intero, lo zero è una dichiarazione, le proiezioni
  sono vero/falso, l'ora del rientro è un'ora), `statoDopoVolata` (l'UNICO
  verdetto: `non-applicabile` su una prevista, `non-registrato` su
  un'eseguita senza le due dichiarazioni — con `manca` che dice quali —,
  `regolare`, `anomalie` con l'elenco in parole), `campiDopoVolata` (dal
  modulo al record: una mancata senza «che cosa si è fatto» e una proiezione
  senza «dove» non si registrano), `riepilogoDopoVolata` (registrate / non
  registrate / con anomalie, mancate sommate solo su chi le dichiara, `null`
  se nessuno). La scheda della volata ha la sezione «Dopo la volata» (le
  assenze passano da `manca` e finiscono in «che cosa manca»); il CSV del
  registro porta sei colonne in coda, andata e ritorno con la prova sul
  testo; la dimostrazione: b1 e b5 regolari, b2 con una mancata esplosione
  gestita, b4 non registrata. Prove: run-kpi +8 (2877), copertura 183/183.
  La pagina: il bottone ✓ su ogni eseguita apre la modale del dopo-volata
  (sei campi, tendina sì/no, l'errore in cima perché sei campi non stanno in
  uno schermo — misurato: l'avviso in fondo cadeva a 854 px su 605 di corpo),
  il badge del verdetto nel nome della riga, il dopo-volata su una riga SUA
  (in coda ai numeri finiva dove il testo è tagliato), la riga sopra il
  registro conta «senza dopo-volata» e «con anomalie dopo lo sparo», la
  conferma invita a registrarlo. Scatti guardati a 430 px (registro, modale
  vuota, modale con errore, registro dopo). Resta il ponte verso Scudo.
- [x] **SENTINELLA ↔ SCUDO — UNA MANCATA ESPLOSIONE APRE UN'AZIONE (unità 83,
  11/09): chiusa la voce «il dopo-volata nel registro».** `ORIGINE_DOPO_VOLATA`
  e `bozzaAzioneDopoVolata` in Sentinella sullo stampo di `bozzaAzioneReclamo`
  (`null` su «regolare» — un'azione senza fatto — e su «non registrato» — il
  fatto non si sa, prima si registra); in Scudo `ORIGINI_AMBIENTE` a tre, la
  mappa `ETICHETTE_AMBIENTE` al posto del ternario (regola 18: un'origine nuova
  senza etichetta si leggeva «Superamento»), `origineAzione` che dice «dalle
  anomalie di un dopo-volata», `riepilogoAmbiente.dopoVolata`; l'identità delle
  parole fra le due app è una prova (`scudo.ORIGINI_AMBIENTE` contro le tre
  costanti di Sentinella). Nel Quadro di Sentinella «Cosa abbiamo fatto» elenca
  le volate con anomalie come i reclami, e «Apri azione correttiva» porta la
  bozza in Scudo; la registrazione con anomalie lo dice nel toast. Scatti
  guardati a 430 px: la sezione con la voce «Anomalie dopo lo sparo», la modale
  con l'origine e la proposta, la voce con l'azione aperta. Prove: run-kpi +1
  (2878), copertura Sentinella 185/185 e Scudo 216/216. La voce di ricerca
  (`docs/RICERCA_CONTINUA_GENESI.md`, domanda 3) è aggiornata: fatta.
- [ ] **LA TELA DELLA VETRINA È IN ATTESA DEL FONDATORE.** Cinque tavole
      pubblicate il 23/08 (apertura, telefono 390, ponti, nove schede,
      vocabolario dei pezzi). Due decisioni sono **sue** e il lavoro non va
      avanti senza:
      · **una fotografia di cava** per l'apertura — il riferimento ha una
        foto a tutto schermo scurita col titolo sopra, ed è la mossa che
        alza di più il risultato. Senza, l'apertura resta su fondo nero;
      · ~~il sì o il no a una sezione chiara~~ — **APPROVATA dal fondatore
        il 23/08 e fatta**: «Le app si parlano» è una fascia chiara a tutta
        larghezza fra due sezioni scure. I colori non sono inventati, sono la
        ricetta del tema chiaro di `shared/dw-app-ui.css` calcolata con
        l'ambra; per il testo si usa il gradino PROFONDO dell'accento, che sei
        app su nove dichiarano già da sé. Misurato: **0 testi sotto soglia su
        40**, a 1280/430/390/320 px.
      ⚠️ Misurato sul riferimento, perché non si creda che il movimento sia
      il suo punto di forza: è WordPress + Elementor Pro, e nel sorgente
      c'è **una sola classe di animazione** (`elementor-animation-grow`,
      11 occorrenze). Quello che lo fa sembrare vivo è la **composizione**,
      non il movimento — ed è esattamente la parte che possiamo battere.

- [x] **LA SEZIONE CHIARA, E IL RIGHELLO CHE L'HA ACCUSATA DUE VOLTE A TORTO**
      *(23/08)*. Fatta. Ma le due lezioni valgono più della sezione:
      ⛔ **una fascia dipinta da uno PSEUDO-ELEMENTO è invisibile a chi cerca
      il fondo risalendo gli antenati.** `getComputedStyle(a).backgroundColor`
      non la trova mai e finisce sul nero del corpo: **tre accuse di contrasto
      false**, fino a 1,08:1 su un titolo che dal vero fa 14:1 — e lo stesso
      errore lo avrebbe fatto `tests/browser/contrasto.mjs`. Una fascia a tutta
      larghezza si fa **coi margini negativi**, sull'elemento vero.
      ⚠️ E la seconda: Chromium restituisce i `color-mix()` come
      `color(srgb 0.96 0.93 0.88)`, **coi canali da 0 a 1 e non da 0 a 255**.
      Un lettore che li divide per 255 li rende quasi neri e accusa un
      contrasto di 1,00. La risposta era **già in casa**: il commento di
      `contrasto.mjs` la chiama «SETTIMA TRAPPOLA, E LA PIÙ COSTOSA DI TUTTE».
      Il banco del progetto lo sapeva; il righello scritto in cinque minuti no.
- [x] **LE IMMAGINI DI CAVA: CERCATE, GUARDATE, SCARTATE** *(23/08)*. Otto
      ricerche su Wikimedia Commons — l'unica fonte raggiungibile con licenza
      verificabile una per una (Pexels, Pixabay e Openverse rispondono 403):
      **147 file distinti, zero termini non guardati**, 53 dopo aver tolto
      mappe e disegni, **24 scaricate e guardate**. Nessuna regge come
      apertura: foto d'archivio, cartelli, incisioni, scatti a mezzogiorno con
      cielo bianco, e sette di Carrara (montagna bianca e cielo azzurro, che
      litigano con l'ambra). Due sono manifesti **contro** le cave.
      ⚠️ La ragione di fondo, da ricordare prima di rifare la stessa ricerca:
      **Commons è un archivio enciclopedico, non una banca di immagini
      commerciali.** Le sue foto di cava sono documentarie.
      ⚠️ E il righello ha mentito due volte prima di funzionare: la prima
      ricerca ha risposto **«0 candidati»** perché l'API rispondeva `429 — too
      many requests`, e il servizio delle miniature di Wikimedia dà **400** a
      questo indirizzo mentre gli originali scaricano benissimo. Uno zero che
      parla del comando, non del mondo.

## Vetrina di presentazione (direttive fondatore 23/08)
- [x] Immagini di cantiere come sfondo — 12 montate (ingresso, fascia, invito e
      una per ognuna delle nove app), autore e licenza verificati uno per uno,
      4 scartate perché la verifica non tornava.
- [x] Molto più dinamismo fra le finestre che spuntano dai lati — sei elementi
      per scena invece di due, con parallasse per piano.
- [x] Più finestre, più pop-up, più immagini dinamiche.
- [x] La vetrina entra nel repository (`apps/vetrina/`): prima viveva solo nello
      scratchpad. Pagina generata dal repository identica byte per byte a quella
      pubblicata.
- [ ] **DECISIONE DEL FONDATORE:** questa pagina sostituisce `apps/index.html`,
      cioè la vetrina che Netlify pubblica a ogni merge su main? Se sì, va
      deciso se lasciare le immagini `data:` dentro (7,8 MB in un file solo) o
      spezzarle in file veri accanto alla pagina — per Netlify è meglio la
      seconda.
- [ ] I dati di esempio del CORE e di DEEPWORK ID dicono ancora «cave»,
      «volate», `capocava@cava-alfa.it`, e si vedono nelle schermate della
      vetrina. Vanno cambiati **nella dimostrazione**, non nella vetrina.

## Scudo — dodicesimo/tredicesimo giro di ricerca continua (16/09)
- [x] **IL FASCICOLO MACCHINA** *(16/09, unità completata)*. Tema segnalato
      tre volte — luglio, 09/08, 16/09 — mai colmato prima d'ora: entità
      `attrezzature/{id}` (tipo/modello/matricola/costruttore/anno), limitata
      per confine dichiarato con Flotta alle attrezzature FISSE dell'Allegato
      VII (gru, piattaforme elevabili, carriponte…). Collegata alla verifica
      periodica con `attrezzaturaId`, tre stati (`attrezzaturaDiScadenza`:
      assente/trovato/rotto) e la frase per la nota viva
      (`descriviLegameAttrezzatura`). Prima fetta: si arricchisce la verifica
      già esistente, un form di censimento dedicato resta il passo
      successivo. Verificato anche nel browser
      (`tests/browser/scudo-verifica-periodica.mjs`, esteso e controprovato).
      Vedi checkpoint `20260916-070636_scudo-fascicolo-macchina.md`.

## Terra — tredicesimo giro di ricerca continua (16/09)
- [x] **IL PIANO PLURIENNALE, UN ANNO ALLA VOLTA** *(16/09, unità completata)*.
      Riverificato indipendentemente sul codice vero: `varianzaMensilePiano`
      è aggregata su TUTTI i lotti, non dice quale lotto sta slittando.
      Campo opzionale `lotto.volumiAnnuali`, `volumePianificatoLottoAnno` +
      `varianzaLottoAnno` (riusa `volumeMisuratoDiLotto`, non un sesto
      ponte). Prima fetta: un solo lotto della dimostrazione dichiara il
      piano. Verificato anche nel browser
      (`tests/browser/terra-piano-lotto-anno.mjs`, controprovato). Restano
      aperti cinque delta dello stesso giro di ricerca (validazione
      sequenza, allerta apertura fuori programma, report per banco×anno).
      Vedi checkpoint `20260916-074324_terra-piano-pluriennale.md`.
- [x] **LA SEQUENZA DEL PROGETTO** *(16/09, unità completata)*. Stesso giro
      di ricerca del piano pluriennale. `lotto.ordine` finalmente usato in
      un controllo (prima solo mostrato). Campo opzionale `dipendeDa:
      {lottoId, percentuale}`, `sequenzaLotto` (non bloccante, stessa
      forma `{pertinente, frase}` di `attesaCollaudo`/`attesaRecupero`).
      Due stati nella dimostrazione: Lotto 5 fuori sequenza, Lotto 6 la
      rispetta. Verificato anche nel browser
      (`tests/browser/terra-sequenza-lotto.mjs`, controprovato). Restano
      aperti tre delta dello stesso giro di ricerca. Vedi checkpoint
      `20260916-082030_terra-sequenza-lotto.md`.
- [x] **APERTURA FUORI PROGRAMMA** *(16/09, unità completata)*. Stesso giro
      di ricerca. `lotto.apertoIl` non era mai confrontato col mese
      pianificato: uno slittamento di mesi non emergeva da nessuna parte.
      Campo opzionale `aperturaPrevista` (`YYYY-MM`), `aperturaFuoriProgramma`
      con verso `anticipo|ritardo|in pari` in giorni, solo frase (niente
      badge: lo scarto è storico, non un blocco da segnalare con forza).
      Demo: Lotto 4, 183 giorni di ritardo — verificato dalla funzione,
      non a mano (un conto a mano dava 184, sbagliato per il bisestile
      2024). Verificato anche nel browser
      (`tests/browser/terra-apertura-programma.mjs`, controprovato). Resta
      aperto un solo delta dello stesso giro (report per banco×anno con
      stato progettuale storico). Vedi checkpoint
      `20260916-094443_terra-apertura-programma.md`.
- [x] **IL BANCO DA SEMPRE, ANNO PER ANNO** *(16/09, unità completata, IN
      PARTE e di proposito)*. Sesto e ultimo delta dello stesso giro. Il
      totale «almeno 62.700 m³ · misurato in 2 anni su 3» diceva CHE manca
      una misura, non DOVE: `banchiDaSempre` guadagna `serieAnni` (il
      valore anno per anno, già calcolato internamente e buttato via).
      Restano deliberatamente fuori `statoProgettuale`/`volumePianificato`
      per banco: non esiste un'entità "banco" col proprio ciclo di vita nel
      modello, e inventarla qui sarebbe la decisione architetturale che il
      delta chiedeva di prendere a parte. Verificato anche nel browser
      (`tests/browser/terra-banchi-serie-anni.mjs`, controprovato). **Con
      questa unità si chiudono tutti e sei i delta del tredicesimo giro di
      ricerca continua su Terra.** Vedi checkpoint
      `20260916-102046_terra-banchi-serie-anni.md`.

## Sentinella — nono giro di ricerca continua (16/09)
- [x] **L'ESCALATION SUI SUPERAMENTI RIPETUTI** *(16/09, unità completata)*.
      Riverificato indipendentemente sul codice vero: nessuna funzione
      esistente somma i superamenti di tutti i punti di un ricettore su
      una finestra mobile. `superamentiUltimiGiorni` (soglia come
      parametro, nessun numero cablato), `bozzaAzioneSuperamento`
      pattern-aware, badge nel ponte. Il caso non è nella dimostrazione
      reale (zero superamenti aperti); verificato iniettando un caso nel
      browser (`tests/browser/sentinella-escalation-superamenti.mjs`,
      controprovato). L'altra mancanza della stessa ricerca (identità
      propria dello strumento) è andata in `DECISIONI_WEEKEND.md`
      (decisione 28): la ricerca stessa la dichiara incerta. Vedi
      checkpoint `20260916-090430_sentinella-escalation.md`.

## Mappa ecosistema — sovrapposizione 3g (16/09)
- [x] **IL PONTE CAMPO→SENTINELLA PER IL METEO DEL TURNO** *(16/09, unità
      completata, in parte come dichiarato al censimento del 15/09)*.
      Campo registra il cielo per turno; Sentinella deve sapere se pioveva
      per giudicare una misura di rumore (DM 16/03/1998). `meteoDelGiorno`
      (`shared/dw-ponti.js`): pioggia solo se TUTTI i turni del giorno sono
      d'accordo, vento forte resta un sospetto qualitativo (mai un
      verdetto: Campo non dà un numero in m/s). `ponteCampo()` in
      `sentinella-data.js` (stessa forma di `ponteScudo`). Un dato
      misurato in loco vince sempre su uno dedotto da Campo; il confronto
      è per giorno, non per l'istante della misura. Wired su un solo
      punto (la riga della lettura); CSV ed export invariati di proposito.
      Non testabile end-to-end in demo (come `ponteScudo`/`AZI`):
      verificato con test puri e un controllo sul cablaggio nel sorgente
      della pagina. `docs/MAPPA_ECOSISTEMA.md` §6 aggiornata:
      sovrapposizioni non collegate 1→0. Vedi checkpoint
      `20260916-105753_sentinella-ponte-campo-meteo.md`.

## Assenza — riverifica del documento trasversale (16/09)
- [x] **D2 CHIUSA, NON C'ERA PIÙ LAVORO DA FARE** *(16/09)*. Il documento
      dichiarava "2 lettori CSV ancora muti su 8" (`scudo/infortuni`,
      `sentinella/monitoraggi`); un cantiere di ieri sera (commit
      `afa64c4a`) li aveva già chiusi senza aggiornare questo documento.
      Verificato con `grep` diretto, nota di chiusura scritta, nessun
      codice nuovo.
- [x] **P4 — LO ZERO DICHIARATO DI FLOTTA ESCE COME DICHIARATO** *(16/09,
      unità completata)*. `csvRicambi` guadagna la quinta colonna `stato`
      (`predefinito`/`misurato`), stessa fonte di verità dello "0" nudo
      già scritto (`numeroDichiarato`). Deliberatamente non tradotta in
      un round-trip con `parseRicambiCsv` (manca il campo nel modello
      dati, e introdurlo è la decisione che P2 vuole prendere in comune
      per undici CSV, non di sfuggita qui). Doc-cascade invariato: nessuna
      funzione nuova, nessun banco browser nuovo. Vedi checkpoint
      `20260916-111748_flotta-ricambi-stato-p4.md`.

## Scudo — ricerca continua, la denuncia INAIL (16/09)
- [x] **SCADENZA DELLA DENUNCIA INAIL DI UN INFORTUNIO** *(16/09, unità
      completata)*. D.P.R. 1124/1965, art. 53 — testo verificato via
      WebSearch (WebFetch bloccato, nessuna pagina primaria letta, ma
      corroborato da tre ricerche indipendenti). Due termini: 2 giorni
      dal certificato medico (ordinario, oltre 3 giorni di assenza), 24
      ore dall'evento (mortale) — quest'ultimo dichiarato come MASSIMO,
      non preciso, perché Scudo registra solo il giorno dell'infortunio,
      non l'ora. Applica la decisione 17 (l'assenza non è un dato
      favorevole) a un obbligo legale: una prognosi ancora aperta non è
      "non dovuta", è "non si sa ancora" — difetto trovato e corretto
      PRIMA di committare, con la controprova a dimostrarlo. Wired nel
      form di registrazione (tre campi nuovi) e nel registro degli
      eventi; nessun modo di scrivere queste date dopo la registrazione
      iniziale, limite dichiarato. Verificato anche nel browser
      (`tests/browser/scudo-denuncia-inail.mjs`, controprovato). Vedi
      checkpoint `20260916-120640_scudo-denuncia-inail.md`.

## Conti — riverifica del decimo giro di ricerca continua (16/09)
- [x] **TUTTE E QUATTRO LE MANCANZE ERANO GIÀ IMPLEMENTATE** *(16/09)*.
      Riverifica indipendente: `statoPianoRientro`, `concentrazionePortafoglio`,
      `scontoCassaMaturato`, `statoRecupero` esistevano già, ognuna prima
      che il documento di ricerca finisse di scrivere il proprio
      riepilogo. Nota di chiusura con i quattro commit scritta in
      `docs/RICERCA_CONTINUA_CONTI.md`, nessun codice nuovo.

## Sentinella — terzo giro di deep-pass, il ponte meteo con Campo (17/09)
- [x] **IL PONTE COL MOTIVO SPINTO SEMPRE COPRIVA LO SCHERMO, NON I
      DOCUMENTI CHE ESCONO** *(17/09, unità completata)*. `csvAmbiente`
      (export ARPA) e `contaFuoriCondizioni` (Quadro e schede) chiamavano
      `misuraFuoriCondizioni` senza il meteo del giorno preso dal ponte
      con Campo, mentre `schedaPunto` — che disegna lo stesso conto A
      SCHERMO — lo passava già: un giorno di pioggia/vento forte poteva
      dare un verdetto diverso a schermo e nel documento per l'ente.
      Corretto passando `IDX_METEO_GIORNO` anche nei due punti mancanti.
      Trovato anche un secondo difetto in `rispostaReclamo`: la lettera
      di chiusura scriveva "sotto la soglia" anche quando, per il giorno
      del reclamo, esistevano misure ma nessuna aveva una soglia con cui
      confrontarsi — aggiunta una terza risposta che dichiara
      l'impossibilità del confronto invece di sceglierne una comoda. Test
      nuovi in `run-kpi.mjs`, ancora invecchiata in
      `sentinella-numeri-tranquilli.mjs` trovata da `iniezioni-fresche.mjs`
      e corretta. Giro isolato: 41/41, KPI 3116/3116. Vedi checkpoint
      `20260917-222519_sentinella-ponte-meteo-e-reclamo.md`.
- [x] **Conti, terzo giro di deep-pass (agente a5fa955d5c679000d)** *(chiusa
      17/09)*: la "fattura differita dai DDT" mescolava DDT di clienti
      diversi nell'anteprima/totali finché nessun cliente era scelto nella
      tendina (`pesateDaFatturare` non filtra con `clienteId` vuoto — è il
      suo contratto generale, provato da un test suo; il difetto era nella
      pagina, che la chiamava senza guardia). Il blocco vero c'era solo
      all'emissione, ma l'anteprima prima di quel click mostrava un totale
      misto fra ragioni sociali. Corretto rendendo `difVisibili()` in
      `apps/conti/index.html` vuota finché `dif-cli` non è scelto, con
      controprova in `apps/deepwork-id/tests/browser/conti-differita-cliente.mjs`.
- [x] **Scudo, terzo giro di deep-pass (agente ac03391fa217e0877)** *(chiusa
      17/09)*: nel Quadro, una scadenza di "verifica periodica
      attrezzatura" (art. 71 c.11) compariva DUE VOLTE quando la sua data
      di prossima verifica entrava anche lei nella finestra scaduta/in-
      scadenza — una volta col badge specifico (`verificheDaSistemare`,
      es. "Non idonea"), una volta col ramo generico `urg`, che non
      escludeva le scadenze già rappresentate lì sopra ("Scaduta"/
      "Scadenza aziendale", meno informativo e discordante sullo stesso
      record). Corretto escludendo da `urg` gli id già in
      `verificheDaSistemare(...).daSistemare`, con controprova in
      `apps/deepwork-id/tests/browser/scudo-verifica-doppia.mjs`.
- [x] **Genesi, terzo giro di deep-pass (agente a200d8450deefcbef)** *(chiusa
      17/09, tre difetti)*:
      1. **`.hg-list` nella Home** tagliava a metà la terza riga di "Ponti
         con le altre app" (172px di riquadro contro 214px di contenuto
         reale, sempre esattamente tre righe fisse) senza nessuna
         affordance di scroll — sulla primissima schermata di un utente
         nuovo. Corretto con `#hgPonti{max-height:none;overflow:visible}`,
         lasciando invariato lo scroll interno di `#hgVolate`/`#hgNuvole`
         (quelle sì crescono senza limite con l'uso).
      2. **Il CSV "Esporta scheda volata" contava i fori sulla griglia di
         progetto** (`computeKPI`/`foriDiProgetto`), non sui fori
         disegnati sulla tela — mentre il suo stesso commento promette
         "stesse cifre della Scheda validatori" e il Report (corretto
         l'08/08) usa già `g.n`. Un foro aggiunto a mano (12→13) faceva
         uscire dallo schermo "13 fori/754 kg" e nel CSV archiviato col
         rapportino "Fori;12". Corretto rifacendo lo stesso conto del
         Report (`measureGeom2D`+`costoVolata`) anche nel bottone del CSV.
      3. **"Carica per un obiettivo di pezzatura" (`caricaDaX50Target`)
         poteva proporre una carica fisicamente impossibile da entrare nel
         foro** senza nessun avviso sul limite fisico (solo un avviso
         sulla vibrazione proiettata, che parla d'altro) — su un obiettivo
         x50=5cm del progetto demo, 880 kg/foro proposti contro 58 kg
         massimi contenibili (15,2×). Corretto aggiungendo un 5° parametro
         opzionale `capacitaForo` (da `caricaForoDaGeometria`) sia a
         `caricaDaX50Target` sia a `curvaBurdenCarica` (che chiama la
         stessa funzione riga per riga per "Confronta spalla"): quando
         omesso, `superaCapacitaForo` resta `null` — non verificato, non
         "va bene" — coerente con "l'assenza di un dato non è un dato
         favorevole". Wired nei due punti UI con un avviso distinto da
         quello sulla vibrazione.
      Tre nuovi banchi con controprova
      (`genesi-home-ponti-tagliati.mjs`, `genesi-csv-fori-disegnati.mjs`,
      `genesi-carica-fuori-foro.mjs`) più test puri in `run-kpi.mjs` per
      il punto 3, e due conteggi di census aggiornati (3→4 chiamate a
      `costoVolata`/`metriPerforati`, di proposito: il CSV ora rifà il
      conto invece di riusare la griglia).

## Terra — ricerca continua, il monitoraggio acque (17/09)
- [x] **MONITORAGGIO ACQUE — TIPO DI SCADENZA DEDICATO** *(17/09, unità
      completata, ottavo giro di ricerca mirata)*. Riverificato con grep
      indipendente prima di implementare (`quotaFondoM`/`fondoAutorizzato`/
      `conformitaQuota` esistono già in `apps/terra/terra-data.js`,
      `presetScadenzaTerra("acque")` dava `null`, `TIPI_SCADENZA_TERRA` aveva
      sette chiavi senza "falda"/"piezometr"/"acqu"): confermato. Terra ha
      già il confronto fondo-scavo-vs-progetto, ma manca del tutto il
      secondo termine del franco reale — il livello di falda misurato e il
      suo massimo storico, che il mondo (Piani Provinciali Cave, Veneto 2m/
      Lombardia 1m, tutto di seconda mano via WebSearch) chiede di
      confrontare col fondo raggiunto. Implementata la sola proposta a
      basso costo: una voce `{ chiave: "acque", ... }` in
      `TIPI_SCADENZA_TERRA`, additiva, con nota che dichiara la periodicità
      e la soglia come materia dell'atto (non un valore fisso). Test in
      `run-kpi.mjs`. **Resta aperta** la proposta a costo medio
      (`letturaFalda`/`francoFalda`, confronto dinamico fondo-vs-massimo-
      storico di falda): merita un'unità propria con la sua dimostrazione a
      più piezometri su più anni, non un'aggiunta di corsa. Vedi
      `docs/RICERCA_CONTINUA_TERRA.md`, sezione "17/09 — ottavo giro".

## Flotta — terzo giro di deep-pass, due difetti (17/09)
- [x] **CSV COL PUNTO INGLESE — LA METÀ MANCANTE, E `vitaComponenti` CIECA AL
      CONTATORE SOSTITUITO** *(17/09, unità completata, agente
      aff43964bd31baec6)*.
      1. La correzione di oggi mattina aveva sistemato SOLO la riga
         litri/consumo di `csvLibretto`; restavano col punto inglese
         `csvRegistroInterventi` (costo/ore_manodopera/costo_manodopera),
         l'helper `R()` di `csvLibretto` (usato da possesso/intervento/
         rifornimento/totale officina — un solo posto da correggere, non
         quattro), `csvRicambi`, `csvListaDellaSpesa` (consumo_al_giorno) e
         `csvCosti`. Corretti tutti con `mostra()`, come ogni altra cella
         numerica del file. Effetto collaterale onesto e voluto: i numeri
         grandi ora portano il punto delle migliaia italiano (3150→3.150),
         non solo la virgola decimale — due test aggiornati di conseguenza.
      2. `vitaComponenti` era l'unica funzione a ore di Flotta a non passare
         da `azzeramentiDelMezzo`/`contatoreDelTagliando`: un componente
         montato sul contatore VECCHIO, letto contro il mezzo dopo una
         sostituzione, usciva con una vita calcolata come se fosse lo
         stesso contatore (200h invece di anni) o con la spiegazione
         SBAGLIATA ("dato da controllare" invece di "contatore
         sostituito"). Corretto riusando `contatoreDelTagliando` (stessa
         domanda già fatta per i tagliandi: "scritto prima o dopo l'ultimo
         azzeramento?"), con un 4° parametro opzionale e retrocompatibile
         (`letture`).
      Due nuovi banchi con controprova
      (`flotta-componente-contatore-sostituito.mjs` nuovo, e l'ancora di
      `flotta-componenti-vita.mjs` aggiornata alla nuova firma), test puri
      in `run-kpi.mjs`.

## Terra — terzo giro di deep-pass, il crash e le due copie deboli (17/09)
- [x] **UN RILIEVO A CALENDARIO IMPOSSIBILE MANDAVA IN CRASH LA PAGINA
      RILIEVI, E FALSAVA LA RISERVA RESIDUA** *(17/09, unità completata,
      agente a82876ad086170520 — primi due dei tre difetti trovati)*.
      1. `shared/dw-ponti.js` aveva una copia debole locale, `dataISOBuona`
         (solo forma, `/^\d{4}-\d{2}-\d{2}$/`), usata in 4 punti invece della
         `dataISOEsiste` (calendario vero) già importata in cima al file. Un
         rilievo con `data:"2026-13-45"` passava il filtro, entrava in
         `ultimo`, e `avanzamentoDaUltimoRilievo` faceva
         `new Date(...).toISOString()` su una data invalida: non NaN, un
         `RangeError: Invalid time value` non gestito. La sezione "Quello
         che dichiarano i turni" restava bloccata per sempre sul segnaposto
         di caricamento. Corretto sostituendo tutti e 4 gli usi con
         `dataISOEsiste`.
      2. `proiezioneAnnua`/`kpiFrom` (Terra) affettavano i rilievi per
         anno/mese con `rilievoUsabile` invece di `rilievoUsabileConData`
         (la guardia che esiste apposta per chi affetta nel tempo — vedi il
         suo commento). Corretti entrambi.
      3. E la pagina Piano aveva una TERZA copia a mano dello stesso conto
         (`estrattoAnnoP`, per la riserva residua), con la stessa guardia
         debole — tolta: ora `proiezioneAnnua` si chiama una volta sola e
         la riserva legge il suo `estrattoAnno`.
      ⚠️ **`estrattoComplessivo` (usata da `vitaCava`), il terzo punto
      segnalato dall'agente, NON è stato toccato**: un test esistente
      dichiara esplicitamente intenzionale che il volume di un rilievo con
      data storta continui a consumare il titolo ("manca il QUANDO, non il
      quanto") — applicare la guardia più stretta lì avrebbe rotto una
      decisione già presa e testata. Resta una domanda di prodotto per
      `docs/DECISIONI_WEEKEND.md` se si vuole riaprirla, non un fix
      silenzioso.
      Tre nuovi banchi con controprova
      (`terra-rilievo-calendario-impossibile.mjs`,
      `terra-riserva-calendario-impossibile.mjs`), quattro nuovi test puri
      in `run-kpi.mjs`.
      **Resta aperto** il terzo difetto dell'agente: `frontiAmbigui`
      (`conformitaProgetto`) calcolato dal modulo ma mai letto dalla
      pagina — guardia scollegata, da collegare in un'unità successiva.
      Resta anche da verificare dal vivo la pista su `varianzaLottoAnno`.

## Terra — quarto difetto della famiglia calendario impossibile (18/09)
- [x] **`varianzaLottoAnno` SOMMAVA UN RILIEVO A CALENDARIO IMPOSSIBILE NEL
      CONFRONTO PIANIFICATO-VS-REALE** *(18/09, unità completata, verificato
      indipendentemente da un agente prima di correggere — agente
      ae6273e3db847b0c5)*. Quarta manifestazione della stessa famiglia già
      chiusa il 17/09 in `proiezioneAnnua`/`kpiFrom`: il pre-filtro sull'anno
      usava `.slice(0,4)` grezzo sulla data invece di `rilievoUsabileConData`,
      e `volumeMisuratoDiLotto` (chiamata subito dopo) non ha una seconda
      barriera — usa `rilievoUsabile`, che non valida il calendario. Un
      rilievo con `data:"2026-13-45"` passava "2026" al filtro e il suo
      volume finiva sommato per intero: misurato un caso concreto che
      ribaltava il verdetto da **"indietro del 19%" a "avanti del 1981%"**
      con un solo rilievo iniettato. Non coperto da nessun test che lo
      dichiari intenzionale (a differenza di `estrattoComplessivo`).
      Nuovo test puro in `run-kpi.mjs` con controprova (rimesso il difetto a
      mano, confermato che il test cade; ripristinato, confermato identico).

## Campo — terzo giro di deep-pass, near-miss e idoneità mancanti dai
      documenti (18/09)
- [x] **RAPPORTOGIORNATA E TESTOCONSEGNATURNO NON PORTAVANO NÉ I NEAR-MISS
      NÉ IL GIUDIZIO DI IDONEITÀ MEDICA** *(18/09, unità completata, agente
      adaf5869ccec0571f)*.
      1. `rapportoGiornata` (il rapporto di fine turno STAMPATO E FIRMATO)
         non leggeva mai i near-miss del turno, mentre `testoConsegnaTurno`
         (il documento gemello) li legge già dal 17/09. Aggiunta la sezione
         "Segnalazioni del turno", stessa composizione (`segnalazioniDelTurno`
         + `testoSegnalazioniTurno`, `senzaCoda` per non triplicare il
         near-miss senza turno).
      2. Il giudizio di idoneità medica (ponte P3 con Scudo) non arrivava in
         NESSUNO dei due documenti, mentre il Quadro schermo lo mostra già
         ("una persona in turno oggi NON è idonea"). Aggiunta una riga in
         `attenzione` per `rapportoGiornata` e una sezione "IDONEITÀ DEL
         TURNO" per `testoConsegnaTurno`, stessa regola del Quadro (il
         giudizio medico vince su tutto).
      Wiring in `apps/campo/index.html`: entrambe le chiamate ora passano
      `infortuniScudo`/`lavoratoriHSE`/`scadenzeHSE` (e `testoConsegnaTurno`
      guadagna anche `squadre`, che non passava). Verificato dal vivo con
      Playwright su entrambi i documenti (rapporto stampato in finestra
      nuova, consegna .txt scaricata) sulla dimostrazione (Luca Bianchi,
      non idoneo). Nuovi test puri in `run-kpi.mjs` con controprova (tre
      controprove separate: near-miss assenti, idoneità assente in
      rapportoGiornata, idoneità assente in testoConsegnaTurno — tutte
      confermate: il test cade col difetto rimesso, torna verde ripristinato).
      Esteso `campo-foglio-turno.mjs` (il banco browser che legge i
      documenti veri) con le stesse verifiche, e riancorata un'iniezione
      scaduta in `campo-numeri-tranquilli.mjs` che il fix aveva reso stale.

## Conti — quarto giro di deep-pass, registroVendite non quadrava (18/09)
- [x] **`registroVendite` MESCOLAVA LE RIGHE VECCHIE COI TOTALI CORRETTI A
      MANO** *(18/09, unità completata, agente af0b750375363ec94)*. A
      differenza delle sorelle `csvSituazioneFatture` (colonna
      `righe_non_tornano`) e `xmlFatturaPA` (blocca l'export), il registro
      IVA per il commercialista non controllava mai
      `riepilogoIvaFattura(f).quadra`: quando una fattura nata dai DDT
      veniva corretta con la matita (righe mai toccate, totali riscritti),
      il registro esportava imponibile/imposta calcolati dalle RIGHE
      VECCHIE con un totale_documento dai TOTALI NUOVI — un documento
      fiscale internamente contraddittorio, senza nessun avviso.
      Corretto: quando i totali sono stati registrati (`haTotali`) E non
      tornano più con le righe, si ripiega sulla stessa forma già usata
      per una fattura senza righe (una banda sola coi totali registrati,
      aliquota `null` se non nota) e si scrive un avviso in colonna
      `causale`. ⚠️ Prima versione del fix sbagliata e corretta subito: un
      controllo su `!rie.quadra` da solo accende falsi positivi su ogni
      fattura fatta di sole righe MAI corrette (`quadra` è naturalmente
      falso quando i totali registrati sono 0 per costruzione) — il
      controllo giusto è `haTotali && rie.daRighe && !rie.quadra`, preso
      dai due test preesistenti che sono andati in rosso alla prima
      stesura e hanno guidato la correzione.
      Nuovo test puro con controprova in `run-kpi.mjs`. Giro isolato: 41/41.

## Terra — sesto anno-fantasma, ultima copia della guardia calendario (18/09)
- [x] **`anniConVolumi` FACEVA ENTRARE UN ANNO DA UN RILIEVO A CALENDARIO
      IMPOSSIBILE** *(18/09, unità completata, agente aa6670b8016ce8fa9)*.
      Ultima copia rimasta della guardia debole già chiusa il 17-18/09 in
      `proiezioneAnnua`/`kpiFrom`/`varianzaLottoAnno`/Piano:
      `rilievoUsabile` non valida il calendario, quindi un
      `data:"2099-13-45"` superava comunque `/^\d{4}$/` e aggiungeva
      «2099» al selettore della Denuncia e alla finestra "Banchi da
      sempre" (misurato: la finestra passava da 3 a 76 anni). Corretto
      sostituendo con `rilievoUsabileConData`. Nuovo test puro con
      controprova in `run-kpi.mjs`.

## shared — leggiCsv, terzo e ultimo difetto del deep-pass su dw-shell.js (18/09)
- [x] **`leggiCsv` NON RISPETTAVA LA DISTINZIONE QUOTATO/NON-QUOTATO CHE
      `parseCsvLine` DICHIARA ESPLICITAMENTE** *(18/09, unità completata,
      dal deep-pass su `shared/deepwork-id-client/dw-shell.js`, agente
      a8b61df04b0af6417 — terzo difetto dello stesso report, dopo
      `_combacia` e l'ordine trim/guardia di `parseCsvLine`)*. `senzaGuardia`
      trimmava OGNI campo con la stessa riga, quotato o no, mentre
      `parseCsvLine` dichiara apposta che un campo fra virgolette conserva
      gli spazi di contorno (le virgolette servono proprio a quello): una
      causale bancaria «  SALDO  » scritta fra virgolette li perdeva
      comunque, solo in `leggiCsv`. Aggiunto un tracciamento del "quotato"
      per campo (`campoQ`/`rigaQ`, stessa forma di `quotato` in
      `parseCsvLine`) e `senzaGuardia(s, quotato)` trimma solo se non
      quotato, poi toglie l'apostrofo di guardia — stessa forma esatta
      delle due funzioni, non due regole scritte a somiglianza.
      Nuovo test dedicato in `run-kpi.mjs` con quattro casi: campo quotato
      con spazi (preservati), campo non quotato con spazi (ripulito come
      sempre), giro andata/ritorno della guardia anti-formula su un numero
      negativo, e un apostrofo vero dentro un campo quotato (spazi e
      apostrofo intatti). KPI: 3142 → **3143**.
      Giro completo su worktree isolata: 41/41. 9-suite sum: **3.637**
      (3143+330+83+32+9+8+7+3+22). `numeri-nei-documenti.mjs` verificato
      prima del commit.

## Campo — testoConsegnaTurno, il semaforo delle azioni correttive HSE (18/09)
- [x] **`testoConsegnaTurno` NOMINAVA LA VOCE NON A POSTO E BASTA, MENTRE IL
      DOCUMENTO GEMELLO GIÀ NE MOSTRA LO STATO** *(18/09, unità completata, dal
      deep-pass QA su Campo)*. `rapportoGiornata` (il rapporto stampato) già
      dice, accanto a ogni voce non a posto della checklist, se un'azione
      correttiva è aperta in Scudo — «(azione chiusa)», «(1 azione da
      chiudere)», «(senza azione)» — chiamando `vociNonAPosto(x.c, D.azioni)`.
      `testoConsegnaTurno` (il documento che il turno entrante legge per
      primo) scriveva solo `", NON A POSTO: " + s.problemi.join("; ")`, senza
      mai leggere le azioni — e il chiamante in `index.html` non passava
      nemmeno `azioni: AZI_HSE` (a differenza della chiamata gemella a
      `rapportoGiornata`, che lo passa). Corretto in entrambi i punti: la
      funzione ora usa `vociNonAPosto` con la stessa forma di
      `rapportoGiornata` quando `AZI_C` è un array, altrimenti il vecchio
      elenco nudo dei problemi (Scudo non leggibile: «non lo so», non
      «nessuna»).
- Nuovo test dedicato con controprova (verificato: la stessa fixture con la
  riga vecchia rimessa a mano fa cadere il test); nuovo test di cablaggio che
  legge il sorgente e pretende `azioni: AZI_HSE` in ENTRAMBE le chiamate.
  KPI: 3143 → **3145**. Giro completo su worktree isolata: 41/41. 9-suite
  sum: **3.639** (3145+330+83+32+9+8+7+3+22).
  `numeri-nei-documenti.mjs` verificato prima del commit.

## Genesi — la finestra del relief non persisteva su "Apri" (18/09)
- [x] **`D2.relLo`/`D2.relHi` NON ENTRAVANO IN `volSnapshot` E NON VENIVANO
      RIPRISTINATI SU "APRI"** *(18/09, unità completata, dal deep-pass QA su
      Genesi)*. Stessa identica famiglia già corretta tre volte oggi stesso
      nello stesso file (tratti, poi dir/costi, poi errColl/dev): la finestra
      del relief (ms/m, decide la classe sv-bad/sv-warn/sv-ok della riga
      "Relief per foro" nella Scheda Validatori — rischio blocchi, picchi di
      vibrazione, proiezioni) è un input vero del form, stessa card di
      errColl/dev, rimasto fuori dal censimento "34 campi" delle unità
      precedenti. Un progetto B aperto dopo un progetto A che aveva alzato la
      finestra ereditava la soglia di A, classificando male il rischio dei
      fori di B, senza nessun avviso. Corretto con lo stesso pattern esatto:
      `relLo`/`relHi` in `volSnapshot`, fallback esplicito ai default (5/15)
      su "Apri", sincronizzazione in `syncDesignInputs()`.
- Nuovo banco browser `genesi-relief-non-persiste-su-apri.mjs` (6 prove nei
  due versi, controprova: 2 KO col difetto rimesso, iniezione trovata 1/1).
  Banchi: 347 → **349** esecuzioni, 153 → **154** file distinti.
  Giro completo su worktree isolata: 41/41. 9-suite sum invariato (3.639,
  nessun nuovo test in run-kpi.mjs: relLo/relHi non hanno una funzione pura
  da coprire, sono stato del form). `numeri-nei-documenti.mjs` verificato
  prima del commit (banchi 347→349, file 153→154, e una terza occorrenza
  «21 sulle funzioni» in DECISIONI_WEEKEND.md rimasta indietro dall'unità
  Deepwork ID precedente, trovata solo ora e corretta a 24).

## Sentinella — dataIt, copia debole che leggeva la forma invece del calendario (18/09)
- [x] **`dataIt` LOCALE ERA UNA COPIA DEBOLE DELLA VERSIONE CONDIVISA**
      *(18/09, unità completata, dal deep-pass QA su Sentinella)*. La
      versione locale (`sentinella-data.js:431-435`) riconosceva una data
      con un semplice regex sulle cifre (`/^\d{4}-\d{2}-\d{2}$/`), senza
      validare che il calendario esista davvero: `dataIt("2026-02-30")`
      restituiva «30/02/2026» invece di «—». La versione condivisa
      (`shared/deepwork-id-client/dw-shell.js`) valida con `dataISOEsiste`
      ed è quella che lo schermo già usa (`index.html` la importa
      direttamente): due verità diverse sullo stesso archivio, con quella
      sbagliata proprio sui documenti che escono dall'app (referto della
      regressione, report di conformità, risposta al reclamo, scheda della
      volata). Un commento nel modulo (`quandoIt`, riga 2725-2727)
      dichiarava esplicitamente il comportamento CORRETTO che la funzione
      NON aveva — dimostrato falso eseguendo il codice, e ora vero grazie
      al fix. Corretto importando `dataIt` da `shared/` (la regola del
      `shared/`: un alias non è una seconda implementazione) e togliendo
      la funzione locale.
- Nuovo test dedicato con controprova (verificato: con la vecchia funzione
  rimessa il test cade, riproducendo esattamente «30/02/2026»). KPI:
  3145 → **3146**. Giro completo su worktree isolata: 41/41. 9-suite sum:
  **3.640** (3146+330+83+32+9+8+7+3+22). `numeri-nei-documenti.mjs`
  verificato prima del commit.

## Genesi — pointcloud.js:parseXYZ, un file misto disallineava i colori (18/09)
- [x] **`parseXYZ` DISALLINEAVA `col` DA `pos` SU UN FILE XYZ MISTO** *(18/09,
      unità completata, dal deep-pass QA su Genesi)*. A differenza del parser
      PLY (dove `hasCol` lo decide l'header, una volta sola per tutto il
      file), il formato XYZ/TXT non ha un header: un file che mescola righe
      con RGB e righe senza (tipico di un rilievo riassemblato da più
      passate del drone, con bordi o occlusioni) faceva crescere `col` solo
      sulle righe colorate — dal primo "buco" il colore del punto N finiva
      sul punto N-1, un disallineamento silenzioso senza errori né NaN
      visibili. `nuvola-poc.html` passa `pos`/`col` come due
      `BufferAttribute` di `count` diverso sulla stessa geometria: il fronte
      reso avrebbe colori scalati sui punti sbagliati. Corretto: `col` ha
      sempre una terna per punto; i punti senza colore proprio prendono un
      grigio neutro SOLO se il file nel complesso è colorato — un file senza
      nessun punto colorato resta `col:null` come prima (usa la scala per
      quota a valle).
- Due nuovi test in `run-pointcloud.mjs` (file misto: verificato che ogni
  punto abbia la sua terna, colori veri non scalati sul buco; file senza
  nessun colore: `col` resta `null`), con controprova (col difetto rimesso,
  `col.length` torna 6 invece di 9 sul caso misto). `run-pointcloud`: 32 →
  **34**. Giro completo su worktree isolata: 41/41. 9-suite sum: **3.642**
  (3146+330+83+34+9+8+7+3+22). `numeri-nei-documenti.mjs` verificato prima
  del commit.

## Terra — il ponte del volume dal visore accettava un'unità sbagliata (18/09)
- [x] **UN VOLUME IN UNITÀ ARBITRARIE PASSAVA PER METRI CUBI VERI** *(18/09,
      unità completata, dal deep-pass QA su Terra)*. Quando una nuvola di
      punti non è georeferenziata, il visore (`apps/genesi/nuvola-poc.html`)
      salva il volume come stringa con l'unità arbitraria attaccata
      («1234 u³», non metri cubi veri — lo dichiara lui stesso, "scala
      approssimata"). Terra puliva quella stringa con una regex
      (`[^0-9.,-]`) che toglie anche «u» e «³»: il risultato è un numero
      valido e diverso da zero, quindi il controllo `if (!vol)` — che
      secondo il SUO STESSO messaggio d'errore vuole intercettare proprio
      "la nuvola non è georeferenziata" — non scattava mai. Il numero in
      unità sbagliate finiva mostrato come metri cubi veri e propagato alla
      denuncia annuale, all'onere di escavazione, alla vita cava e al
      valore del materiale. Il dato per accorgersene (`calcolo.
      georeferenziato`) il visore lo scrive già.
      Estratta la logica in una nuova funzione pura `volumeDalVisore(ultimo)`
      in `terra-data.js` (accanto a `ultimoRitaglioNuvola`, di cui è la
      naturale prosecuzione), che guarda `calcolo.georeferenziato` PRIMA di
      accettare il volume — non dopo, come faceva la pagina.
- Nuovo test dedicato con controprova (verificato: col vecchio controllo
  solo-su-zero il test cade, esattamente il caso "3100 u³" passa come
  valido). KPI: 3146 → **3147**. Giro completo su worktree isolata: 41/41.
  9-suite sum: **3.643** (3147+330+83+34+9+8+7+3+22).
  `numeri-nei-documenti.mjs` verificato prima del commit.

## Flotta — tre copie deboli mai propagate dalla correzione originale (18/09)
- [x] **TRE DIFETTI, STESSA FAMIGLIA: UNA CORREZIONE FATTA IN UN PUNTO, MAI
      PROPAGATA AL SECONDO CONSUMATORE DELLO STESSO DATO** *(18/09, unità
      completata, dal deep-pass QA su Flotta)*.
      1. L'ordinamento del magazzino ricambi (`$ric-list`, la lista intera
         che si scorre per decidere cosa controllare) usava ancora la
         formula grezza `(giacenza-sogliaMin)-(giacenza-sogliaMin)` già
         dichiarata rotta e sostituita in `sottoScorta` (l'avviso in cima):
         uno scaffale VUOTO senza soglia (chiave 0) finiva ordinato DOPO un
         pezzo con qualche unità ma sotto una soglia scritta (chiave
         negativa). Nuova funzione pura `ordinaMagazzino(ricambi)` in
         `flotta-data.js`, che estende `RANGO_SCORTA` a tutti e quattro gli
         stati (esaurito, sotto-scorta, senza-soglia, a-posto) e la usa
         sull'intero magazzino, non solo sul sottoinsieme filtrato.
      2. `csvBudget` scriveva i numeri col punto inglese («12345.67»)
         invece della virgola italiana, a differenza dei quattro CSV
         gemelli (`csvCosti`/`csvRicambi`/`csvRegistroInterventi`/
         `csvListaDellaSpesa`) corretti il 17/09 per lo stesso identico
         difetto — nato lo stesso giorno di quelli, mai toccato dal giro.
         Ora usa `mostra(numeroDichiarato(x), 2)` come le sorelle.
      3. `propostaScorte` mostrava "soglia oggi 0" per un ricambio senza
         soglia mai impostata — la stessa bugia già corretta in
         `statoScorta` ("una soglia mai scritta non è una soglia a zero")
         ma non propagata a questo secondo calcolo. Ora usa
         `numeroDichiarato(r.sogliaMin)`; lo schermo distingue "non
         impostata" da un numero, e il badge dice "imposta a X" invece di
         "alza a X" quando non c'era nessuna soglia da alzare.
- Tre nuovi test dedicati con controprova (verificati indipendentemente: 1 e
  3 col vecchio codice rimesso a mano, 2 già dimostrato aggiornando
  l'assertion esistente al formato corretto). KPI: 3147 → **3149**. Giro
  completo su worktree isolata: 41/41. 9-suite sum: **3.645**
  (3149+330+83+34+9+8+7+3+22). `numeri-nei-documenti.mjs` verificato prima
  del commit.

## shared/dw-app-ui.js e il core — la modale non intrappolava il focus (18/09)
- [x] **`dwUiAggancia()` GESTIVA `Escape` MA NON `Tab`, E IL FONDO NON RICEVEVA
      `inert`** *(18/09, unità completata, dal deep-pass QA su
      shared/dw-app-ui.js)*, nonostante tutte le 8 pagine dichiarino
      `aria-modal="true"`. Con la tastiera, Tab dall'ultimo bottone della
      modale usciva sulla barra di navigazione DIETRO — che restava
      cliccabile e leggibile dagli screen reader — invece di richiudere il
      giro sul primo campo.
      Corretto in DUE posti perché sono due implementazioni indipendenti,
      non condivise: `intrappolaSfondo`/`dwUiAggancia` in
      `shared/dw-app-ui.js` (le 7 superfici che lo consumano — 6 app +
      `admin.html`) e `intrappolaSfondoModal` in `index.html` (il core, che
      NON consuma il file condiviso: è l'originale da cui le app copiano,
      non un suo cliente — quindi la correzione del file condiviso non
      arrivava all'ottava pagina). Entrambe: `document.body.children`
      diverso da `#modal` riceve `inert=true` all'apertura e `inert=false`
      alla chiusura (prima di restituire il fuoco a `modalPrec`); un
      ascoltatore `keydown` su `Tab` che, dentro la modale aperta, richiude
      il giro sul primo/ultimo elemento focusabile.
      Verificato dal vivo con Playwright su Conti (shared) e sul core
      (propria copia), con una modale a campo di testo + 2 bottoni per il
      conto esatto del giro di Tab (un `type="date"` ha segmenti interni
      che consumano Tab senza cambiare `document.activeElement`: lì si è
      verificato solo che 12 Tab di fila non facciano mai uscire il fuoco).
- Nuovo banco permanente `focus-trap-modale.mjs` (`apps/deepwork-id/tests/
  browser/`), registrato in `tutti.mjs`, con controprova che rimette le due
  guardie (shared e core) e fa cadere l'`inert`-check su entrambe le
  superfici. Verificato isolato (15/15, controprova: 2 KO voluti) e dentro
  un giro mirato sulle ultime righe di `tutti.mjs` (`--da=`), con
  `DW_RADICE` puntato alla worktree — lezione presa sul momento: senza quel
  env var il banco serve la cartella viva invece della copia in
  verifica, e accusa falsamente il fix del core di non esserci.
  KPI invariato a 3154 (nessun modulo dati toccato). 9-suite sum invariata a
  **3.650**. Banchi del browser: 355→**357** esecuzioni, propagato in
  DEVELOPMENT.md/STATO_PRODOTTO.md/DECISIONI_WEEKEND.md.

## Flotta — csvGiriMacchina, ore col punto inglese (18/09)
- [x] **SESTA RICORRENZA DELLA STESSA FAMIGLIA, MAI PROPAGATA A QUESTO
      EXPORT** *(18/09, unità completata, dal deep-pass QA su Flotta)*. La
      colonna `ore` del CSV dei giri macchina scriveva `c.ore || ""` — il
      numero grezzo, col punto inglese — invece di `mostra(c.ore, 1)` come
      i cinque export gemelli già corretti il 17-18/09
      (csvCosti/csvRicambi/csvRegistroInterventi/csvListaDellaSpesa/
      csvBudget/csvLibretto). Il campo "Ore contatore" accetta un
      decimale, e con ore intere (il caso della dimostrazione) il difetto
      non si vedeva.
- Nuovo test inline con controprova (col vecchio codice la riga esce
  "4100.5" invece di "4.100,5"). KPI invariato a 3154 (assert aggiunti
  dentro un test esistente). Giro completo: 41/41. Asserzioni eseguite
  dal giro: 4155→**4156**, propagato in DEVELOPMENT.md/STATO_PRODOTTO.md.

## Scudo — statoAppalto non segnalava una qualifica in scadenza (18/09)
- [x] **UN QUARTO ESITO CHE SPARIVA: NÉ PROBLEMA NÉ BUCO** *(18/09, unità
      completata, dal deep-pass QA su Scudo)*. `statoAppalto` escludeva
      esplicitamente `qualifica.esito === "in-scadenza"` sia da
      `problemi` sia da `ignoti`: un appalto la cui impresa ha un
      documento in scadenza usciva "A posto" verde muto, mentre "Imprese
      esterne", sullo stesso dato, dice correttamente "In scadenza".
      Aggiunto un quarto elenco `avvisi` e un quarto esito
      "in-scadenza", propagato a `riepilogoAppalti` e a tre punti di
      `index.html` (mappa badge, `dire`, messaggio dopo il salvataggio,
      colore aggregato del riepilogo).
- Nuovo test unitario con dati fabbricati + controprova, e nuovo banco
  browser permanente che riproduce il caso vero della demo
  ("Autotrasporti Valle srl", appalto "pa1"): 5/5, controprova 3/5 KO
  voluti. KPI: 3154→**3155**. Giro completo: 41/41. Asserzioni eseguite
  dal giro: 4156→**4158**. Banchi del browser: 357→**359** esecuzioni,
  158→**159** file distinti, propagato nei quattro documenti.

## Campo — il banner di "Chi c'è in squadra" ignorava chi non ha ancora
## nessun documento in Scudo (18/09)
- [x] **LA STESSA LACUNA DEL NONO STATO, DUE ORE DOPO L'OTTAVO** *(18/09,
      unità completata, dal deep-pass QA su Campo, secondo giro)*. Il
      guard del banner aggregato in `renderOperatori` e il suo ripiego
      finale ("Documenti in corso di validità per tutte le persone in
      elenco") controllavano scadute/inScadenza/nonIdonei/
      conPrescrizioni/senzaData ma non `hse.senzaScadenze` — una persona
      collegata a Scudo con ZERO documenti registrati. `CLASSE_HSE` aveva
      già la chiave giusta (`st-warn`) da una correzione precedente della
      stessa giornata: mancava solo il testo aggregato. Stessa famiglia,
      stessa causa, un consumatore in più dimenticato.
- Nuovo banco browser permanente che riproduce il caso vero della demo
  ("Anna Neri", d4, zero righe in scadenzeScudo — nessun operatore la
  referenziava prima di questa unità) filtrato su Squadra C per isolarlo
  dagli altri problemi delle squadre A/B: 4/4, controprova 1/4 KO voluto
  (isolato: il ramo `nonCollegati` prende precedenza sul ripiego finale,
  quindi la controprova morde sulla frase esplicita, non sul ripiego).
  Nessun modulo dati toccato (solo index.html): KPI invariato a 3155.
  Giro completo: 41/41. Asserzioni eseguite dal giro: 4158→**4159**.
  Banchi del browser: 359→**361** esecuzioni, 159→**160** file distinti,
  propagato nei quattro documenti.

## Flotta — la fascia colorata dei componenti a vita propria era fissa (18/09)
- [x] **LA CORREZIONE DEL BADGE NON AVEVA TOCCATO LA FASCIA** *(18/09, unità
      completata, dal deep-pass QA su Flotta)*. La correzione di oggi sulla
      mappa degli stati (regola 18) aveva sistemato solo il badge del
      componente (`clsVita[c.stato]`); il CONTENITORE della riga, in
      `#sch-comp`, restava fisso a `st-accent` indipendentemente da
      `c.stato` — mentre le due liste gemelle due righe più sopra nella
      stessa funzione (`#sch-sca`/`#sch-man`) usano già
      `striscia[cls] || "st-accent"`. Un componente scaduto (oltre il
      100% della vita attesa) aveva la stessa fascia di uno sano: solo un
      piccolo badge a destra cambiava, e va letto per intero per
      accorgersene — mentre la fascia è il modo in cui l'app "si legge
      anche senza leggere il testo".
- Nuovo banco browser permanente che riproduce il caso vero della demo
  ("Escavatore E1", pneumatico a 1.870 h) portando la soglia a 1.500 h
  (124,7%, "scaduto") e confrontandolo col componente sano (denti benna,
  12,3%): 5/5, controprova 2/5 KO voluti. Nessun modulo dati toccato:
  KPI invariato a 3155. Giro completo: 41/41. Asserzioni eseguite dal
  giro: 4159→**4159** (invariate: nessuna nuova asserzione contata dalle
  nove suite). Banchi del browser: 361→**363** esecuzioni, 160→**161**
  file distinti, propagato nei quattro documenti.
- **Trovato anche un difetto nel BANCO, non nel prodotto** (task di
  investigazione dedicato): il click su `#btn-odl-riscrivi` in
  `flotta-contatore.mjs` non era protetto — quando la sua STESSA
  controprova fa sparire quel bottone dal DOM (conseguenza corretta
  dell'iniezione), il `page.click` aspettava 30s e crashava l'intero
  processo Node prima del verdetto finale, perdendo in silenzio la
  seconda larghezza (390 px). Corretto dichiarando "NON MISURATO" e
  saltando il flusso dipendente quando il bottone non c'è, invece di
  tentare comunque il click. Verificato: normale 72/72 invariato,
  controprova ora arriva al verdetto su entrambe le larghezze senza
  crash (35 passati, 20 KO voluti, verdetto "CONTROPROVA OK" stampato).

## Conti — emessoIncassato non escludeva le fatture scartate dallo SdI (18/09)
- [x] **DECIMA RICORRENZA DELLA STESSA GUARDIA, MAI PROPAGATA A QUESTO
      CONFRONTO** *(18/09, unità completata, dal deep-pass QA su Conti)*.
      `emessoIncassato` sommava `importiFattura(f).totale` per ogni
      fattura emessa nel mese SENZA applicare `!statoSdi(f, oggi).
      nonEmessa` — la guardia già propagata a nove funzioni gemelle
      (agingIncassi/fattureOltre90/kpiFrom/incassoAtteso/testoSollecito/
      sollecitabile/esposizioneClienti/incassoPerMese/
      estrattoContoCliente/registroVendite). Una fattura scartata dallo
      SdI non è fiscalmente emessa, e questo confronto (Report, "Emesso
      contro incassato") esiste apposta per dare la fotografia più
      onesta del flusso di cassa — il caso vero della demo (f4, €
      5.900, "Calcestruzzi RG", scartata il 19/07) mostrava 14.000 €
      invece di 8.100 € per luglio.
- Nuovo test unitario con dati fabbricati + controprova, e nuovo banco
  browser permanente che riproduce il caso vero della demo sul Report:
  3/3 dal vivo, controprova 1/3 KO voluto. KPI: 3155→**3156**. Giro
  completo: 41/41. Asserzioni eseguite dal giro: 4160→**4162**. Banchi
  del browser: 363→**365** esecuzioni, 161→**162** file distinti,
  propagato nei quattro documenti.

## Chiusura del backlog QA aperto in sessione — quattordici unità (18/09)
- [x] **Genesi**: stemB/subB nel Validatore davano falso allarme rosso se
      stem/sub illeggibile; vista 3D raggi-X disegnava la carica fino al
      colletto se il borraggio era illeggibile (`abb9542f`).
- [x] **Genesi**: import `.volata.json` ignorava esplosivo/innesco
      (`387d18d8`); popup del foro e timeline mostravano il tempo
      jitterato (tDet) invece del nominale (tNom) (`aa027f62`).
- [x] **Terra**: `prospettoDenuncia` non annotava "Residuo" come valore
      MASSIMO quando manca il pregresso dichiarato (`220f7c9f`).
- [x] **Deepwork ID**: `admin.html` offriva azioni sull'owner a un admin
      — il server le rifiuta sempre, UI mendace non un buco di
      sicurezza (`d123446f`).
- [x] **shared/dw-shell.js**: `icsCalendario` generava allarmi VALARM
      nel passato per preavvisi già scaduti — i trigger relativi si
      calcolano sempre da DTSTART, mai da "adesso" (`699990eb`).
- [x] **Scudo**: `organigrammaSicurezza` ignorava lo stato "senza data"
      nel filtro delle formazioni in scadenza (`f64741f0`).
- [x] **Flotta**: giacenza/soglia ricambio con punto inglese invece
      della virgola italiana in `prioritaOperative`/`csvSituazione`
      (`a70be7bd`).
- [x] **Terra/Flotta/shared**: nessun bottone di scrittura si
      disabilitava durante il salvataggio (doppio tocco su rete lenta
      duplica). Promosso `occupato()` da Flotta a `shared/dw-app-ui.js`
      appena servito a una seconda app (`aca7b746`).
- [x] **Conti**: `registroVendite`/`csvRegistroVendite` non escludevano
      le fatture scartate dallo SdI, nonostante un commento nello
      stesso file lo dichiarasse già fatto (falso); e
      `csvSituazioneFatture` chiamava "insoluta" una scartata dallo SdI
      invece di dirlo per nome (`6c23a9cf`).
- [x] **Conti**: bottone "Emetti" senza `occupato()` — race sul numero
      fattura, un doppio tocco poteva scrivere due fatture con lo
      stesso numero (`574afee6`).
- [x] **Campo**: `coperturaRapportini` chiamava "mancante" una squadra
      che aveva consegnato (solo senza data leggibile) — il documento
      firmato si autosmentiva nella stessa sezione, tabella e nota in
      contraddizione (`a49ab735`).
- [x] **Campo**: **nessuno** dei quindici bottoni di scrittura aveva
      `occupato()` (zero occorrenze contro le decine delle altre tre
      app) — il più serio: la firma del turno (`e13c0969`).
- [x] **Scudo/Sentinella/Conti**: quattro bottoni residui trovati
      dall'audit sul pattern `occupato` — infortuni, scadenze, volate,
      e il più serio: "Registra DDT" in Conti, dove un doppio tocco
      calcolava lo stesso numero di documento di trasporto due volte
      (`c50d652d`).

  Ogni unità verificata dal vivo con banco browser dedicato (controprova
  che sa fallire) o test unitario con controprova dove il browser non
  serviva. Metodo comune ai fix `occupato()`: misurato che in
  dimostrazione `db.aggiungi` scrive sincronamente nello stesso array
  che i controlli "esiste già" leggono (per riferimento, non una
  copia), quindi un doppio click nativo non produce mai un vero
  doppione in demo — la domanda che regge, indipendente dal backend, è
  se il bottone si disabilita SUBITO al tocco, ed è quella che i banchi
  misurano. run-kpi.mjs: 3160→**3163**. sintassi-pagine.mjs 34/34.
  run-stile.mjs 330/330. suite-collegate.mjs 3/3. iniezioni-fresche.mjs:
  660 sul bersaglio su 660 (zero ancore di controprova scadute, due
  regressioni auto-inflitte nello stesso blocco catturate e corrette
  prima del push finale).

## Secondo giro di deep-pass QA — quattro agenti in parallelo (18/09, sera)

Quattro agenti QA dispatchati in parallelo (direttiva 26/07: più cantieri
aperti insieme) su Flotta, Genesi, Terra, Scudo — verifica approfondita
oltre il primo giro della mattina. Ogni difetto riverificato contro il
codice reale prima di correggerlo (niente entra sulla parola dell'agente):

- [x] **Flotta**: 5 difetti — `csvListaDellaSpesa` col punto inglese,
      bottoni +1/-1 magazzino ricambi senza guardia (lost update),
      `btn-mez` duplica mezzi (guardia su dato stantio), righe
      manodopera/ricambio dell'ordine di lavoro perse nel doppio tocco,
      cinque bottoni residui senza `occupato()` (`7710af2f`, `010ebb14`).
- [x] **Genesi**: Rigidità H/B e Timing inter-foro/fila del Validatore
      accusano un falso allarme rosso con dati illeggibili (`b34ee49f`).
- [x] **Terra**: schermata Denuncia non annotava "Residuo" come valore
      MASSIMO quando il pregresso non è dichiarato; bottone "Registra"
      del nuovo inventario cumuli senza `occupato()` (`af95b17a`,
      `670e3430`).
- [x] **Scudo**: **13 bottoni di scrittura su 15** senza `occupato()`
      (il più grave, verificato dal vivo: doppia consegna DPI identica,
      32→34 righe) più due modali (near-miss, analisi) che chiudevano
      DOPO la scrittura — la seconda era "sospetta, non confermata"
      dall'agente, verificata qui leggendo il codice prima di
      correggerla (`eed6b40a`, `241c0530`).

Ogni fix coperto da banco browser con controprova che sa fallire, o test
unitario dove bastava. run-kpi.mjs 3164/3164. sintassi-pagine.mjs 34/34.
run-stile.mjs 330/330. suite-collegate.mjs 3/3. iniezioni-fresche.mjs:
676 sul bersaglio su 676, zero scadute.

## Terzo giro di deep-pass QA + ricerca continua Campo (18/09, tarda sera)

- [x] **Campo (ricerca continua, ottavo giro)**: `statoObiettivo` diceva
      solo "quanto manca", mai "sei indietro rispetto al ritmo di ADESSO"
      (metodo Short Interval Control). Aggiunta la distinzione usando
      `inizioTurno`/`fineTurno` già esistenti, nessuna soglia inventata
      (`75e5ef29`).
- [x] **Sentinella**: 4 bottoni di scrittura pura senza controllo di
      doppione — reclami, adempimenti, punti di misura e ricettori
      (percorso aggiungi). Corretta anche la giustificazione errata del
      fix di stamattina su btn-vol (`eb51fc8c`).
- [x] **Deepwork ID**: select di cambio ruolo offriva "Owner" a un admin
      non-owner; btn-invite senza occupato(); profilo.html/
      non-autorizzato.html non caricano affatto shared/dw-app-ui.js —
      guard() ha imparato a disabilitare il bottone da sé (`4455d2d7`).
- [x] **Conti**: costi, preventivi, e la modale "Registra incasso" — il
      più grave per gravità economica, un doppio tocco quasi simultaneo
      duplicava un acconto (3.000€ → 6.000€ registrati). Difesa in
      profondità su clienti/prodotti (`128b2375`).

Ogni fix con banco browser e controprova (o verificato per lettura dove
il browser non aggiungeva certezza). run-kpi.mjs 3169/3169.
sintassi-pagine.mjs 34/34. run-stile.mjs 330/330. suite-collegate.mjs 3/3.
iniezioni-fresche.mjs: 688 sul bersaglio su 688, zero scadute.

## Terra — quarto asse di conformità (ricerca continua, 18/09)

- [x] **Terra**: `conformitaProgetto` copriva quota e geometria del
      fronte, non la distanza dal confine — un obbligo distinto negli
      atti autorizzativi. Aggiunte `confineAmmesso`/`conformitaConfine`
      con la stessa precedenza lotto→autorizzazione e lo stesso principio
      "l'assenza di un dato non è un dato favorevole"; `peggioreConf`
      esteso da 2 a 3 vie. Nuovi campi fronte/lotto/autorizzazione
      (`fro-confine`, `lot-distconf`, `aut-distconf`) (`75be795e`).
- [x] **Conti (ricerca continua)**: verificato e RESPINTO un finding sul
      tasso di mora (`TASSO_MORA_DEFAULT` presunto stantio per H2 2026 da
      fonti secondarie) — il codice ha già un meccanismo deliberato
      (`SEMESTRE_TASSO_MORA`, `statoTassoMora`, `frasiTassoMora`) che
      rifiuta di indovinare il tasso del semestre in corso e dichiara la
      propria obsolescenza da solo. Aggiornare la costante sulla parola
      di una ricerca avrebbe violato quel principio. Nessuna azione.

## Genesi — quarto giro di deep-pass QA (18/09)

- [x] **Genesi**: guardia `_geoOk(B)&&_geoOk(Dm)` sul badge "Spalla / Ø"
      del Validatore (stessa famiglia già chiusa oggi su S/B, H/B,
      Timing) — spalla illeggibile dava un falso "spalla piccola: riduci
      spalla o aumenta Ø" invece di "non calcolabile". `occupato()` su
      `riconSave` (salvataggio riconciliazione) e sul bottone "Duplica"
      di una volata (guardia sull'elemento, non su un id fisso: il
      bottone nasce per riga). `sentExport`/`btn-piano-csv` chiudevano
      una TOCTOU wrappandola in `occupato()` — verificati per lettura,
      senza banco dedicato per limite di tempo (`b4752908`).

Ogni fix con banco browser e controprova dove il tempo l'ha permesso.
run-kpi.mjs 3170/3170. sintassi-pagine.mjs 34/34. run-stile.mjs 330/330.
suite-collegate.mjs 3/3. iniezioni-fresche.mjs: 691 sul bersaglio su 691,
zero scadute.

## Campo — il ricontrollo dei fronti spariva col meteo corretto (18/09)

- [x] **Campo**: finding più grave del terzo giro QA, confermato dal vivo
      con riproduzione esatta. `vociChecklist(meteo)` decideva la forma
      della checklist guardando SOLO il meteo attuale: se il ricontrollo
      dei fronti (D.P.R. 128) era risposto "no" mentre pioveva e il meteo
      del turno veniva poi corretto a sereno, quella risposta smetteva di
      essere anche solo iterata da `statoChecklist` — sparita dal
      cartellone, dalla lista, dal rapporto di fine giornata e dalla
      consegna di turno, un "no" di sicurezza cancellato da solo. Nuova
      `vociChecklistSalvata(meteo, esiti)` — l'unione fra ciò che il
      meteo chiede oggi e ciò che ha già una risposta scritta — sostituita
      in tutti e cinque i punti di lettura; `vociNonAPosto` unificata
      sulla stessa funzione invece di una copia inline. Banco browser con
      controprova che riproduce lo scenario esatto (`624096b6`).

run-kpi.mjs 3171/3171. sintassi-pagine.mjs 34/34. run-stile.mjs 330/330.
suite-collegate.mjs 3/3. iniezioni-fresche.mjs: 692 sul bersaglio su 692,
zero scadute.

## Flotta — soglia di vita dei componenti (ricerca continua, tredicesimo giro, 18/09)

- [x] **Flotta**: `vitaComponenti` non giudicava mai un componente
      (pneumatico, cingolo, denti benna) scaduto o vicino a scadere,
      perché non esisteva una soglia di vita attesa da confrontare con le
      ore montate — badge sempre dello stesso colore da 200h a 8.000h.
      Aggiunta `vitaAttesaOre` opzionale per componente (non una costante
      di prodotto: la forbice nel mondo per il solo GET è 400-4.000+ h),
      tradotta in `pctVita`/`stato` (soglia 80%). I componenti scaduti o
      in attenzione entrano ora in `prioritaOperative` come categoria
      dedicata (`917c9b22`). Chiusa anche la riga di
      `docs/RICERCA_CONTINUA_FLOTTA.md` che proponeva ancora questo
      lavoro come "non tradotto in codice": era già scaduta, implementata
      la stessa giornata dopo essere stata scritta.

## Quinto giro di deep-pass QA — tre agenti in parallelo (18/09, notte)

Tre agenti QA dispatchati in parallelo (direttiva 26/07) su Scudo, Terra,
Flotta, ognuno con un mandato mirato su famiglie di difetti specifiche
(copia debole non propagata, documento composto diverso dallo schermo,
assenza trattata come dato favorevole). Ogni finding verificato riga per
riga contro il codice reale prima di correggere.

- [x] **Scudo**: un infortunio mortale o una permanente restavano "a
      prognosi aperta" per sempre — `prognosiAperta` guardava solo il
      campo grezzo `giorniAssenza`, mai vero per un decesso, ignorando
      che `giornateConvenzionali` dà già la risposta UNI 7249. Falso
      avviso "indice MINIMO" che non sarebbe mai sceso, zero giornate
      perse sul cartellone e nel fascicolo ispettore per il caso più
      grave possibile, "prognosi ancora aperta" nel CSV per un decesso
      (`65e293ca`).
- [x] **Terra**: il quarto asse di conformità (confine del titolo,
      aggiunto lo stesso giorno) non aveva un riepilogo aggregato — un
      fronte "oltre" restava silenzio totale sul cartellone, non "non
      misurato" (`64a211d2`).
- [x] **Flotta**: il contatore sostituito o azzerato aveva quattro
      regole diverse in quattro punti — "Registra ore" troppo rigido
      (nessuna via d'uscita onesta), "Modifica mezzo" troppo permissivo
      (scriveva qualunque discesa senza dichiararla, scollegando le
      letture storiche). Allineati entrambi alla regola vera di
      `validaRifornimento` (`401f1946`).

Unit test per Scudo e Terra (pure functions), banco browser con
controprova per Flotta. run-kpi.mjs 3172/3172. sintassi-pagine.mjs 34/34.
run-stile.mjs 330/330. suite-collegate.mjs 3/3. iniezioni-fresche.mjs:
694 sul bersaglio su 694, zero scadute.

## Sesto giro di deep-pass QA — tre agenti in parallelo (18/09, notte)

Altri tre agenti QA su Sentinella, Genesi (secondo giro, stessa famiglia
di guardie sui dati illeggibili) e Conti (secondo giro).

- [x] **Sentinella**: `superamentiAperti` scriveva `valore: +m.valore`
      invece del valore dichiarato usato da `statoMisura` per giudicare
      il superamento — un campo scritto per un'azione HSE poteva dire
      "misurato 0" su un superamento vero. `kpiFrom` giudicava sempre
      con la sola soglia del punto, mai `sogliaEfficace` (soglia del
      ricettore): aggiunto un terzo parametro facoltativo, retrocompatibile
      (`ca97290a`).
- [x] **Genesi**: `muckShape()` rileggeva `D2.B`/`D2.S` grezzi invece dei
      valori misurati (stessa famiglia già chiusa oggi su S/B, H/B,
      Timing, Spalla/Ø) — con l'interasse illeggibile il baricentro del
      cumulo usciva come un numero finito assurdo (2,5×10³³ m) invece di
      "—"; il pannello Decking divideva per zero silenziosamente
      (`ed36ea7d`).
- [x] **Conti**: la lista Fatture e il bottone "Segna come inviato" non
      passavano dalla guardia `statoSdi(f).nonEmessa`/`sollecitabile()`
      già propagata a undici funzioni pure lo stesso giorno — una
      fattura scartata dallo SdI restava rossa "scaduta" con mora e
      poteva ricevere un sollecito persistente su un documento che per
      il fisco non esiste. Corretto anche un arrotondamento prematuro in
      quattro grafici a barre, stessa famiglia della barra dei 12€,
      un piano più a monte (`bafe439d`).

Unit test per Sentinella, banco browser con controprova per Genesi,
prove sul sorgente per Conti. run-kpi.mjs 3177/3177. sintassi-pagine.mjs
34/34. run-stile.mjs 330/330. suite-collegate.mjs 3/3.
iniezioni-fresche.mjs 699/699 sul bersaglio, zero scadute.

## Il KO del giro lungo — Terra, sequenza del progetto (18-19/09)

Il giro di convergenza lanciato all'inizio della sessione (PID 688) ha
segnalato, dopo quasi quattro ore, un solo KO vero su
`terra-sequenza-lotto.mjs`. Riverificato da zero contro il codice
attuale (non contro il commit stantio attestato dal giro, 21+ commit
indietro sulle superfici misurate), come impone il giro stesso:

- [x] **Non era un difetto di prodotto.** `sequenzaLotto` calcola giusto
      (Lotto 4 al 34,8% misurato, sotto la soglia dell'80% del Lotto 5) e
      sceglie correttamente l'elisione italiana `l'80%`
      (`articoloNumero`, fascia 80-89). Il banco pretendeva testualmente
      "il 80%" — un refuso della regola di test scritta il 16/09, mentre
      il commento della stessa unità diceva già "l'80%" giusto. Corretta
      la regex del banco (`0e2a18a6`). 8/8 normale, controprova
      invariata (3 KO voluti, 1/1 iniezioni rimesse davvero).

Nessun difetto di prodotto residuo da questo giro. numeri-nei-documenti.mjs
43/43, 413 banchi, copertura 1049/1049 — nessuna propagazione necessaria.

## Settimo giro di deep-pass QA + ricerca continua Scudo (19/09, notte)

Quattro cantieri in parallelo: QA su Campo, Sentinella e Deepwork ID
(interrotto dal riavvio del contenitore prima di riportare), più ricerca
continua su Scudo.

- [x] **Campo**: `testoConsegnaTurno` — il documento gemello di
      `rapportoGiornata`, sincronizzato più volte oggi — non aveva MAI la
      sezione "Personale presente": nessuna chiamata ad
      `appelloTurno`/`riposoDiTurno`. Chi entrava in turno non sapeva chi
      non era ancora spuntato né chi aveva meno delle 11 ore di riposo
      dovute (D.Lgs 66/2003, art. 7). Riprodotto sulla dimostrazione
      (Paolo Gallo non spuntato, Mario Rossi sotto soglia); fattorizzata
      la costruzione comune fra i due documenti (`4464b311`).
- [x] **Sentinella**: "Accogli nel registro" su una prevista di Genesi —
      unico bottone di scrittura rimasto senza guardia (per-riga, senza
      id fisso). Misurato PRIMA di scrivere la prova che il doppio-click
      sincrono usato per gli altri quattro bottoni QUI non smaschera il
      difetto in demo (VOL referenzia lo stesso array che `db.aggiungi`
      muta — un'autodifesa accidentale della demo, assente contro un
      backend vero): la prova regge misurando che il bottone si
      disabilita in modo sincrono, prima di ogni `await` (`97544f39`).
- [x] **Ricerca su Scudo**: preavvisi scalati (candidato tecnico, in
      `docs/RICERCA_CONTINUA_SCUDO.md`) e due proposte che toccano una
      decisione di prodotto/sicurezza (blocco su formazione scaduta,
      avviso in tempo reale sulla perdita di idoneità durante un turno) —
      messe in `docs/DECISIONI_WEEKEND.md` come decisione 38, non
      implementate d'iniziativa (`4ff03001`, `47315759`).

run-kpi.mjs 3178/3178. sintassi-pagine.mjs 34/34. run-stile.mjs 330/330.
numeri-nei-documenti.mjs 43/43 (413 banchi, copertura 1051/1051).
sentinella-bottoni-occupato.mjs 13/13 normale, 5 KO sotto `--controprova`.
giro-node.mjs completo rilanciato fresco dopo tutte le modifiche: 3.676
prove, 4155 asserzioni — numeri propagati con lo strumento, non a memoria.

## Ottavo giro di deep-pass QA + ricerca continua Sentinella (19/09, notte)

Tre cantieri in parallelo: QA su Deepwork ID (ridispatchato dopo
un'interruzione), seconda QA su Terra, ricerca continua su Sentinella.

- [x] **Deepwork ID**: `profilo.html` offriva "Invita nell'organizzazione
      attiva" sempre attivo a qualunque membro, senza leggere `id.role()`
      — stessa correzione già fatta in `admin.html` il 18/09, qui mancava
      del tutto. Il server rifiuta sempre chi non è owner/admin: non una
      falla di sicurezza, ma una funzione promessa che avrebbe sempre
      fallito. Stesso pattern di `admin.html`, banco esteso (`8d063397`).
- [x] **Terra**: `csvRilievi`/`parseRilieviCsv` non portavano affatto
      `rilevatore` (chi ha eseguito il rilievo, per il verbale) — nessuna
      colonna per lui nel file, non solo una riga che non lo passava
      (come `tolleranzaPct` l'11/09). Aggiunta come nona colonna,
      compatibile all'indietro (`9dfe4277`).
- [x] **Ricerca su Sentinella**: la copertura/validità retroattiva della
      taratura è già solida; manca l'incertezza di misura del certificato
      e uno stato "incerto" sui valori borderline — non implementato,
      richiede prima il testo primario ISO/IEC 17025 (`4f1d7f3c`).

run-kpi.mjs 3180/3180. copertura-funzioni.mjs 1051/1051 (terra 106/106).
numeri-nei-documenti.mjs 43/43. id-stati.mjs 36/36 normale, 22 KO sotto
`--controprova`. Numeri propagati fresco: 3.676 prove.

## Nono giro di deep-pass QA + ricerca continua Campo/Deepwork ID (19/09, notte)

Tre cantieri in parallelo: seconda QA su Scudo, ricerca su Campo, ricerca
su Deepwork ID.

- [x] **Scudo**: `scadenzaDenunciaInail` (16/09) era letta solo per-evento
      (registro, dettaglio) — nessuna delle undici liste di urgenza del
      Quadro la consultava. Un mortale con la denuncia INAIL scaduta, con
      tutti gli altri registri a posto, mostrava il pannello VERDE
      "Nessuna urgenza" — l'obbligo di legge più grave dell'app.
      Aggiunta una lista di urgenza dedicata, banco con controprova
      (`acc2df56`).
- [x] **Ricerca su Campo**: manca l'accettazione ATTIVA della consegna di
      turno (timestamp di chi entra, non solo il nome scritto da chi
      consegna) — richiesta dalle best practice di shift handover
      minerario. Non implementato (`7373e3d6`).
- [x] **Ricerca su Deepwork ID**: nessun audit log sulle azioni sensibili
      di organizzazione (`updateMemberRole`/`removeMember` non
      registrano chi ha agito). Scelta di prodotto/sicurezza multi-tenant:
      decisione 39 (`ee1c8689`).

run-kpi.mjs 3180/3180. numeri-nei-documenti.mjs 43/43 (415 banchi, 187
file distinti). scudo-inail-quadro.mjs 4/4 normale, 1 KO sotto
`--controprova`.

## Decimo giro: riverifica ricerca Conti, QA Flotta ed esito Genesi (19/09)

- [x] **Riverifica su Conti** (`86591f7d`, solo docs): due "manca" su tre
      proposte della ricerca continua erano FALSE, verificato leggendo
      `statoSdi()`. Il testo esplicativo scarto/mancata-consegna era già
      scritto parola per parola; il conto alla rovescia dei 5 giorni è in
      gran parte già fatto e la parte mancante è una scelta già presa e
      motivata nel codice, non una lacuna. Confermata solo la proposta del
      campo `codiceErrore` standardizzato, come candidato non implementato.
- [x] **Flotta** (agente UX, seconda iterazione): nessun difetto trovato,
      con misure vere (contrasto WCAG reale, overflow a 320px, tap-target,
      alone dinamico). Report onesto di "a posto", nessuna unità aperta.
- [x] **Genesi** (`be0eaccd`): il report stampabile scriveva
      `gnum(D2.ritardoFila||0,1)` — un ritardo per fila illeggibile usciva
      come "42 / 0 ms" invece di "42 / — ms". Corretto, nuovo scenario in
      `genesi-numeri-tranquilli.mjs` con controprova (8/8 iniezioni, 19 KO).

run-kpi.mjs 3180/3180. numeri-nei-documenti.mjs 43/43 (415 banchi,
copertura 1051/1051, invariati). genesi-numeri-tranquilli.mjs 39/39
normale, 19 KO / 8 iniezioni sotto `--controprova`.

## Undicesimo giro: Genesi (DXF/3D), ricerca Terra, decisione 40 (19/09)

- [x] **Genesi** (`15881fd0`): `parseXYZ` spaccava un decimale italiano
      quando la riga aveva già spazi ("12,345 56,789 90,123" letto come
      sei numeri, non tre); `dxfInTratti` non riconosceva LWPOLYLINE
      (l'entità di default di AutoCAD/LibreCAD/QCAD), dando "nessun tratto
      leggibile" falso su un file con la geometria vera. Corretti entrambi,
      con controprova.
- [x] **Ricerca su Terra** (`b6f3b4df`): GCP (costruisce il modello) contro
      checkpoint indipendente (l'unico che misura l'accuratezza vera) — il
      concetto è già nominato in quattro punti di Terra ma non implementato.
      Proposta a costo Medio, non implementata.
- [x] **Decisione 40** (`4cc456bf`): la barra di navigazione in basso è
      sotto i 44px di larghezza su Conti (31px @320) e Scudo (37-43px),
      sotto i 60px del tema del sole su quasi tutte le app. Tocca
      `shared/`, richiede una scelta di design: messa in
      `docs/DECISIONI_WEEKEND.md`.

run-kpi.mjs 3180/3180. run-pointcloud.mjs 36/36. numeri-nei-documenti.mjs
43/43 (3678 prove, decisioni aperte 27).

## Dodicesimo giro: Deepwork ID, Genesi, Terra (19/09)

- [x] **Deepwork ID → decisione 37 aggiornata** (`6a017bb8`): `revoke
      RefreshTokens` è già costruito, ma la QA ha riprodotto sotto
      l'emulatore un admin rimosso che cancella ancora una fattura
      emessa con lo stesso token. Nuova strada (d) per il residuo,
      non implementata.
- [x] **Genesi** (`61da46dc`): `GDB.utente` non veniva mai scritto su una
      volata salvata — corretto. L'altra proposta (avviso export con
      indicatori gravi) è stata scritta, provata e scartata: costo
      reale Medio (rompe 24/91 prove esistenti), non Piccolo.
- [x] **Terra → shared/dw-app-ui.css** (`93cf308e`): `.chg` senza
      larghezza minima, stessa famiglia della decisione 40. Corretto
      (`min-width:var(--tap)`), verificato nessun overflow su tutte le
      app. Estesa `iniezioni-fresche.mjs` ai file `.css` (mancavano).

run-kpi.mjs 3180/3180. numeri-nei-documenti.mjs 43/43 (421 banchi,
copertura 1051/1051). iniezioni-fresche.mjs 709/709.

## Tredicesimo giro: Sentinella, ricerca Flotta, UX Conti (19/09)

- [x] **Sentinella** (`afd6d1af`): una lettura presa in un buco fra due
      certificati di taratura restava invisibile a schermo se il
      calendario di oggi era regolare — il file per l'ARPA lo diceva
      già. Corretto con un badge separato (`BADGE_LETTURE_SCOPERTE`),
      confermato sul caso vero della dimostrazione (V2).
- [x] **Ricerca su Flotta** (`19478bd6`): il punto di riordino non conta
      la domanda già nota dai tagliandi programmati, solo lo storico.
      Costo Medio, non implementata.
- [x] **Conti**: seconda iterazione UX, nessun difetto trovato.

Lanciato in background il giro completo del browser su una worktree di
`aade8904` (in corso).

run-kpi.mjs 3181/3181. numeri-nei-documenti.mjs 43/43 (423 banchi,
copertura 1052/1052).

## Quattordicesimo giro: Campo, ricerca Scudo, UX Sentinella (19/09)

- [x] **Campo** (`232e9b5a`): `csvAttivita` non portava mai
      squadra/operatore, già mostrati a schermo e nel rapporto
      stampato. Aggiunte due colonne, aggiornato il censimento derivato
      delle intestazioni (regola B8).
- [x] **Campo** (`5ad55b4a`): `rapportoGiornata`/`testoConsegnaTurno`
      duplicavano una checklist quando due record esistevano per lo
      stesso (turno, squadra) — lo schermo (`checklistDi`) ne mostra
      uno solo, i documenti li elencavano entrambi. Corretto con
      `checklistUltimePerTurno`, un posto solo per la stessa regola.
      Verificato anche nel browser (nuovo caso in
      `campo-foglio-turno.mjs`, con controprova).
- [x] **UX Sentinella** (agente `abcf767091511907a`, entrambi verificati
      indipendentemente prima di implementare): (`3d605053`) tap target
      sotto soglia su `.dwg-tab > summary` — componente CONDIVISO in
      `shared/dw-grafici.css`, 51,7×30px, corretto con `var(--tap)` come
      già `.chg`/`.nav`; e un'eccezione vera in produzione nel modale
      "Collega la PPV misurata" (`apps/sentinella/index.html`): un
      `requestAnimationFrame` differito sopravviveva alla chiusura del
      modale e, se il modale veniva riaperto su un'altra volata prima
      che scattasse, tentava `s.parentNode.appendChild` su un elemento
      ormai staccato dal DOM. Corretto aggiungendo `!s.isConnected`
      alla guardia. Riprodotto indipendentemente con lo stesso metodo
      dell'agente prima di correggere.
- [ ] Ricerca su Scudo (ciclo di vita delle azioni correttive) non
      ancora letta.

run-kpi.mjs 3183/3183. numeri-nei-documenti.mjs 43/43 (427 banchi,
copertura 1053/1053). iniezioni-fresche.mjs 714/714.
campo-foglio-turno.mjs 54/54 normale, 19 KO sotto --controprova.

## Quindicesimo giro: QA Terra, ricerca Genesi, UX Campo/Scudo/Deepwork ID (19/09)

- [x] **QA su Terra**: report pulito, nessun difetto reale nuovo dopo
      ~14 giri di deep-pass su quest'app in questa sessione. Un'unica
      osservazione di contesto (campi form mancanti per il
      sequenziamento pluriennale), già dichiarata come apertura
      deliberata nei checkpoint del 16/09, non un difetto nuovo.
- [x] **Ricerca su Genesi** (`16fe8adf`, solo docs): Swebrec/KCO e la
      sequenza anti-flyrock erano già implementati (confermato, non
      riproposto). Un buco vero: il consuntivo Campo→Genesi non
      distingue un foro sparato da un misfire — stessa colonna
      numerica per due esiti opposti per sicurezza. Filato come
      Decisione 41 (attraversa due app), non implementato direttamente.
- [x] **UX Campo** (`40169dec`): `.dw-senza-rete` (componente CONDIVISO)
      usava `var(--warn)` diretto invece di `var(--bar-wr)`, quindi non
      riceveva mai la calibrazione per i temi chiari — 1,69:1 nel chiaro,
      1,73:1 nel sole, proprio il tema per leggere in cantiere, sul
      banner che avvisa di essere senza rete.
- [x] **QA Scudo** (`8378bcb2`): `fascicoloIspezione` (il "Fascicolo per
      l'ispettore") non chiamava mai `riepilogoAzioni` — un'azione
      correttiva scaduta da mesi non compariva in nessuna riga del
      documento né faceva scattare l'allarme, mentre lo stesso array
      produce il KPI rosso in cima al Quadro. Confermato sulla
      dimostrazione: 3 azioni su 4 scadute, tutte tacitate.
- [x] **UX Deepwork ID** (`c4b45edf`): nessuna delle quattro pagine
      caricava `shared/dw-tema.js` (la preferenza di tema "vale per
      tutte le pagine dell'ecosistema", ma senza il caricamento non
      arrivava mai), e `admin.html`/`profilo.html` usavano
      `<div class="top">` invece di `<header class="top">` (che
      `dw-tema.js` cerca per montare il bottone) — corretto. `.dw-input`
      usava il bordo DECORATIVO (`--border`) invece di quello per i
      controlli (`--border-hi`, mai dichiarato da Deepwork ID): 1,19–
      1,56:1 su ogni campo, in ogni tema — corretto con un
      `--border-hi` proprio, più un secondo per light/outdoor-mode su
      admin.html (l'unica delle quattro che, caricando `dw-app-ui.css`,
      fa davvero cambiare colore ai temi chiari: le formule condivise
      derivano dall'accento pallido "sistema" di Deepwork ID e da sole
      scendevano comunque sotto soglia). Restano non implementati, per
      lo stesso motivo (identità visiva, non bug): il bottone primario
      ancora ambra del core (**Decisione 42**) e l'alone del mouse
      assente in `profilo.html` (presente in `admin.html` con lo stesso
      componente `.item`) — quest'ultimo rimandato perché aggiungere
      `dw-app-ui.js` a una pagina che oggi implementa a mano
      `occupato()`/toast rischia di duplicare quella logica, non è un
      cambio a costo zero.

run-kpi.mjs 3184/3184. numeri-nei-documenti.mjs 43/43 (431 banchi,
copertura 1053/1053, decisioni aperte 29). iniezioni-fresche.mjs
728/728.

Il vecchio giro completo del browser (base `aade8904`) è stato letto
per intero prima di fidarsi: 17 commit di distanza, 8 sulle superfici
misurate. Un solo segnale reale, 4 KO (2 distinti): una prova SCADUTA
in `scudo-versioni-documenti.mjs` (pretendeva `!tocca` su un documento
sostituito, mentre la decisione di tenere sempre la classe `tocca` è
nella storia da `5ad3c864`, 17/09 — corretta, `71acaee6`). Il vecchio
giro spento con `kill -TERM` sul PID e porta verificata libera; nuovo
giro rilanciato sul commit corrente, log `giro-completo-19-0552.log`.

## 🛑 DIRETTIVA DEL FONDATORE, in chat, 19/09 (le 06:xx UTC) — SOLO GENESI FINO A NUOVO ORDINE

*Non un checkpoint automatico: il fondatore ha scritto direttamente in
conversazione, dopo il quindicesimo giro. Sostituisce, per il tempo in
cui resta in vigore, la direttiva 26/07 sui ≥3 cantieri su app diverse
— quella regola vale ancora, ma applicata **dentro** Genesi (più
cantieri sulle sue superfici), non più a rotazione fra le sei app.*

- Concentrare TUTTI gli sforzi solo su **Genesi**. Nessun nuovo
  cantiere QA/UX/ricerca va aperto su un'altra app finché il fondatore
  non lo revoca in chat.
- I tre cantieri già in corso quando è arrivata la direttiva (QA
  Flotta, ricerca Conti — chiusa in `93ac74d6`, nessun difetto reale
  di prodotto — e UX Flotta) sono stati lasciati finire e processati:
  il lavoro era già speso, buttarlo via non serviva a nessuno.
  **Nessun altro lavoro su Flotta/Conti va iniziato da qui in avanti.**
- Prima azione: ricerca su concorrenza (blast-design software: Deswik,
  Maptek BlastLogic, Orica SHOTPlus, JKSimBlast, O-Pitblast, Datamine,
  Vulcan, Surpac…) e su che cosa serve per rendere Genesi un CAD vero
  (snap, layer, quotatura, trasformazioni precise, blocchi riusabili,
  selezione, undo/redo robusto) — non solo un calcolatore di volate con
  un disegno sopra. Dispatchati **due** agenti Haiku in parallelo (non
  quattro: numero verificato rileggendo i file di task, corretto da
  una stima scritta a mente), entrambi puntati su
  `docs/RICERCA_GENESI_CAD.md` (nuovo file, dedicato: non si mescola
  con `docs/RICERCA_CONTINUA_GENESI.md`, che resta il registro delle
  ricerche di dominio già avviate prima di questa direttiva) — uno sul
  censimento capacità CAD fondamentali, uno sui concorrenti diretti.
  ⛔ **E I DUE HANNO USATO `Write` (sovrascrittura intera) INVECE DI
  APPEND SULLO STESSO FILE NUOVO, in parallelo**: il secondo a
  scrivere ha cancellato il primo senza che nessuno dei due lo
  sapesse. Il censimento capacità è sopravvissuto (ultimo a scrivere),
  quello sui concorrenti no — recuperato leggendo la sua trascrizione
  grezza (conservata nella cronologia dell'agente) invece di
  rilanciare la ricerca da zero, e riattaccato in coda al file col
  verdetto di delta del censimento (più verificato) come riferimento.
  **Lezione per i prossimi dispatch su un file NUOVO condiviso da più
  agenti in parallelo**: o si dispatcha in sequenza (il secondo legge
  lo stato scritto dal primo), o ognuno scrive un file proprio che poi
  si unisce a mano — mai "append-only" come unica istruzione quando il
  file non esiste ancora e più agenti partono insieme.
- Quando arriveranno i risultati: verificare ogni finding contro il
  codice di Genesi PRIMA di scriverlo come delta reale (stessa
  disciplina di sempre — niente entra sulla parola dell'agente), poi
  tradurlo in unità di lavoro concrete o in decisioni per il fondatore
  se il costo/la scelta di prodotto lo richiede.

## Chiusura dei due cantieri Flotta pre-direttiva (19/09)

I due cantieri su Flotta dispatchati PRIMA della direttiva "solo Genesi"
sono arrivati e sono stati processati (nessun nuovo lavoro Flotta aperto
dopo la direttiva — solo quanto già pagato).

**QA deep-pass Flotta** (`a372e9a0632e13de9`) — 4 findings, tutti
verificati indipendentemente contro il codice prima di agire:
- Corretti (commit successivo): 4 comandi one-click senza guardia di
  rientranza (`data-sco-usa`, `data-odl-stato`, `data-odl-mano-del`,
  `data-odl-ric-del` in `apps/flotta/index.html`) — stessa famiglia già
  chiusa altrove in questa sessione (bottoni senza `occupato()`), qui in
  forma di Set/booleano perché sono comandi delegati senza un id DOM
  fisso; e `csvSituazione` che scriveva la chiave grezza dello stato
  mezzo (`operativo`/`fermo`/`verifica`) invece dell'etichetta
  (`ETICHETTA_STATO_MEZZO`, già usata identica a schermo) — stessa
  incoerenza già corretta altrove nella stessa colonna del foglio
  (`statoOrdine(n).breve`, `s.label`). Test aggiunto in `run-kpi.mjs`.
- [ ] **F1. `vitaComponenti` non distingue un componente sostituito da
  uno montato (Flotta)** — verificato riga per riga
  (`apps/flotta/flotta-data.js:3032` e `:3080`): due eventi di montaggio
  con lo stesso `tipo` sullo stesso mezzo, il vecchio resta "attivo" e
  la sua vita si ricalcola per sempre contro le ore ATTUALI del mezzo
  invece di fermarsi a quando è stato tolto. **Dormiente**: non esiste
  ancora nessun percorso di scrittura per `m.componenti` (né bottone né
  import CSV, verificato con `grep -c "componenti" apps/flotta/index.html`
  → 3 righe, tutte di sola lettura) — il modulo di registrazione da
  giro macchina, già dichiarato "prossimo passo" nel checkpoint
  `20260916-032617`, farà scattare questo difetto al primo uso reale.
  Da risolvere CONTESTUALMENTE a quel modulo, non prima e non a metà.
- Non azionati per costo/visibilità sotto soglia: bottoni magazzino
  etichettati sempre "pezzo" anche per ricambi a peso/volume (nessun
  ricambio del genere nella demo oggi, cosmetico).

**UX/estetica Flotta** (`ae2e145b7f346de61`) — zero difetti sopra soglia
su contrasto testo, bersagli di tocco, overflow di pagina (misurato, non
dedotto: `getComputedStyle`/`getBoundingClientRect` su centinaia di
elementi, 3 temi × più larghezze). Un finding reale è emerso ed è stato
**verificato e allargato** (non è solo di Flotta):
- [ ] **F2. La rampa sequenziale dei grafici (`--dwg-s1`) non raggiunge
  mai 3:1 nei temi chiaro/sole, in NESSUNA delle sei app** —
  `shared/dw-grafici.css` dichiara nel proprio commento (riga 74) che
  «le luminosità sono scelte perché ogni riempimento resti ≥3:1»: falso,
  verificato ricalcolando la luminanza WCAG a mano
  (`color-mix(in srgb, var(--app-accent) 55%, #ffffff)` contro
  `--card:#fff`) per tutte le sei app:
  scudo 1.93 · campo 2.00 · flotta 1.99 · conti 1.91 · sentinella 1.93 ·
  terra 1.85 — **nessuna sopra 2.00, la soglia dichiarata è 3:1**. Non è
  un difetto di Flotta (dove è stato notato per primo, sul grafico
  "Costo di officina per mezzo"): è la formula condivisa, sbagliata per
  costruzione per qualunque accent dell'ecosistema. Severità bassa
  (WCAG 1.4.11, non-testo: l'informazione resta leggibile — lunghezza
  barra + valore numerico stampato accanto — nessuno screenshot mostra
  un dato illeggibile), ma la dichiarazione nel commento va o corretta o
  onorata. **Non risolto in questa unità di proposito**: la correzione
  tocca una formula condivisa da sei app e tutti e cinque i gradini
  della rampa (non solo s1), e richiede la stessa disciplina già scritta
  in CLAUDE.md per `contrasto.mjs` — misurare, non aggiustare a metà —
  che qui vuol dire riverificare tutti e 5×6 = 30 combinazioni gradino×
  app dopo qualunque cambio di percentuale. Rimandato apposta invece di
  farlo a metà mentre la direttiva del fondatore chiede tutti gli sforzi
  su Genesi.

Verifica prima del commit dei due fix Flotta: `run-kpi.mjs` 3184/3184
(nuova asserzione aggiunta dentro un test esistente, non un nuovo test:
il totale dei blocchi `test()` resta lo stesso).

## QA deep-pass Genesi (19/09, secondo cantiere del pivot) — due findings, zero azionabili

L'agente QA dispatchato in parallelo alla ricerca (`a4ff260ea9f56f6a8`) ha
riportato due findings, entrambi verificati e **scartati** dopo controllo
indipendente — non per sfiducia di principio, ma perché in entrambi i casi
la risposta era già in casa:

1. *"Tre bottoni di export (riconExport, btn-piano-dxf, btn-innesco-xml)
   senza guardia `occupato()`"* — verificato aprendo il codice: sono tutti
   e tre generatori di download client-side (`data:` URI + `a.click()`),
   nessuna scrittura su Firestore. La guardia `occupato()` esiste per
   impedire **scritture duplicate** (il suo stesso commento in
   `shared/dw-app-ui.js` lo dice: "durante una scrittura"); un doppio
   click su un export produce due download identici, mai un dato
   duplicato o corrotto. Non è la stessa famiglia di difetto delle
   guardie mancanti già chiuse questa settimana su Flotta/altre app —
   quelle proteggevano scritture vere.
2. *"`numeroDaCampo` duplicata (non condivisa) in 5 app"* — verificato con
   `node apps/deepwork-id/tests/nomi-doppi.mjs`: il controllo dedicato a
   questa esatta famiglia di difetto (nomi doppi fra app) la conosce già e
   la dichiara **di proposito** — "UNA implementazione condivisa con un
   parametro diverso" (i decimali per mestiere: 2 per i soldi, 3 per i
   chili, 4 per la PPV) — "0 da sistemare". Confermato leggendo conti.js e
   terra.js: stessa struttura, stessa regex di pulizia, byte per byte.
   Non è la copia debole che CLAUDE.md descrive (comportamento diverso
   nascosto sotto un nome uguale): è la stessa regola scritta con lo
   stesso corpo, verificata dallo strumento apposta per prendere questo
   caso.

Nessuna azione: il QA ha fatto il suo lavoro onestamente (entrambi i
findings erano plausibili a prima vista), la verifica indipendente ha
solo concluso che non c'era niente da correggere.

## Ricerca implementazione CAD (secondo giro, sequenziale per evitare la collisione)

Un secondo agente Haiku (`acba0f79b5cf78b19`), dispatchato DOPO che il
primo aveva già finito di scrivere (non in parallelo — lezione della
collisione di stamattina), ha aggiunto a `docs/RICERCA_GENESI_CAD.md`
algoritmi minimi e stima di costo per le quattro lacune CAD confermate:
snap a oggetti (endpoint/midpoint/intersezione — di cui l'endpoint è
appena stato costruito, G48), selezione multipla (window/crossing via
AABB), trasformazioni (rotate/scale/mirror attorno a un pivot),
blocchi riusabili + input relativo/polare. Ordine consigliato: snap
(fatto) → selezione multipla → trasformazioni → blocchi/input polare.
**Non ancora verificato riga per riga contro il codice reale di Genesi**
(la stessa disciplina già applicata al primo censimento, che aveva
sbagliato su più punti): da fare prima di implementare qualunque pezzo.
