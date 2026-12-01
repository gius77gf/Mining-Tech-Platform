# Uso in campo: software per cava/miniera/cantiere su telefono e tablet all'aperto

Nota di metodo. Solo la metà sul mondo: il codice di casa non è stato aperto né giudicato.
Marcatura: **[letto]** = pagina aperta con WebFetch e letta; **[seconda mano]** = solo dal
riassunto di WebSearch o da una fonte che cita un'altra fonte; **[dedotto]** = deduzione mia,
non detta da nessuna fonte.
Strumenti: WebSearch + WebFetch (nessun curl). Rifiuti incontrati, tutti dei **siti** e non del
contenitore: `support.blastiq.com` → 403 su due pagine; `docs.zebra.com` → 406;
`m3.material.io` → pagina resa senza testo (app JavaScript).

## 1. Bersagli di tocco con i guanti: misure minime, modalità guanto, spaziatura

### Takeaway
Per l'uso **a mani nude** le fonti convergono su circa **10 mm** di lato minimo (NN/g, Parhi et
al.) e su circa **20 mm** come punto oltre il quale le prestazioni smettono di migliorare (Chen et
al. 2013, Duff et al. 2010). Per l'uso **con i guanti** l'unico numero normativo trovato è il
**MIL-STD-1472: 20 mm quadrati** (contro 15 mm a mani nude, con 3 mm di separazione), ma è di
seconda mano. I produttori di dispositivi robusti non danno misure di bottone: offrono una
**modalità guanto** che alza la sensibilità e avvertono che alcuni guanti non funzionano comunque.

### Cited Findings
- **[letto]** NN/g: gli elementi interattivi devono misurare almeno **1 cm × 1 cm (0,4 in)** di
  dimensione **fisica**, sulla base dello studio di Parhi, Karlson e Bederson; le misure vanno
  specificate in unità fisiche, non in pixel, perché la densità degli schermi varia. —
  [NN/g, Touch Targets on Touchscreens](https://www.nngroup.com/articles/touch-target-size/)
- **[letto]** NN/g: la spaziatura «spesso raccomandata» è di circa **2 mm**, ma l'articolo non la
  considera sufficiente: **la dimensione viene prima**, la spaziatura non compensa un bersaglio
  piccolo. Le azioni primarie vanno più grandi (l'esempio citato, Target, ha bottoni primari di
  circa **2 cm × 2 cm**). — [NN/g](https://www.nngroup.com/articles/touch-target-size/)
- **[letto]** NN/g: **in movimento** (camminando, guidando) servono bersagli più grandi e più
  margine d'errore; i controlli che chiedono manipolazione precisa sono difficili in movimento.
  L'articolo **non** tratta guanti né uso all'aperto. —
  [NN/g](https://www.nngroup.com/articles/touch-target-size/)
- **[letto]** Riassunto W3C delle ricerche sulla dimensione dei bersagli:
  - Duff et al. 2010: «i bottoni dovrebbero essere almeno **20 mm**»; a 10 mm il maggior numero di
    tocchi imprecisi, a 30 mm il minore (schermo resistivo da 15").
  - Chen et al. 2013 (38 persone con disabilità motorie, 15 senza): per chi non ha disabilità la
    prestazione «**si appiattisce a 20 mm**»; chi ha disabilità motorie continua a migliorare fino a
    30 mm. Bersagli 10–30 mm, spazi di 1 o 3 mm: **lo spazio non ha influito**.
  - Gao & Sun 2015: bottoni più grandi di **15,9 × 9,0 mm** danno prestazioni e soddisfazione
    migliori; la spaziatura conta solo per bottoni molto piccoli o molto grandi.
  - Jin et al. (citato da Caprani): spaziatura tra **3,17 e 12,7 mm** riduce gli errori negli anziani.
  - Misura di P. Lauke su ~14 dispositivi: un bersaglio di **45×45 px CSS** esce fisicamente fra
    **7 e 9,5 mm**; 30 mm sarebbero oltre 150 px.
  - La pagina **non** parla di guanti né di uso col pollice.
  — [W3C WAI, Summary of Research on Touch/Pointer Target Size](https://www.w3.org/WAI/GL/mobile-a11y-tf/wiki/Summary_of_Research_on_Touch/Pointer_Target_Size)
- **[seconda mano]** MIL-STD-1472 (citato in uno studio militare sulle zone di tocco, n=6): zona
  minima **15 mm** quadrata con **3 mm** di separazione a mani nude; **20 mm** quadrata con i guanti.
  Lo studio stesso ha un campione di sole 6 persone. —
  [Touch Zone Sizing for Mobile Devices in Military Applications](https://katalog.lib.cas.cz/KNAV/EdsRecord/edsair,edsair.doi...........9465c900e5780072de7a168d106fd14d)
- **[seconda mano]** Pollice a una mano (Microsoft Research, Parhi et al.): almeno **9,2 mm** per
  compiti a bersaglio singolo e **9,6 mm** per bersagli multipli. —
  [Target Size Study for One-Handed Thumb Use](https://www.microsoft.com/en-us/research/?p=155150)
- **[seconda mano]** CHI 2017 (accesso al touchscreen per persone con disabilità motorie): i
  risultati aggiornano le raccomandazioni a **almeno 18 mm**. —
  [CHI2017 TouchscreenAccess](https://faculty.washington.edu/leahkf/pubs/CHI2017-TouchscreenAccess.pdf)
- **[letto]** Samsung, Galaxy XCover Pro: la «sensibilità al tocco migliorata funziona con
  un'ampia varietà di guanti» (nominati: **nitrile, da giardinaggio/lavoro, pile**); si attiva in
  Impostazioni > Schermo > Sensibilità al tocco e va **spenta a mani nude**. Il telefono ha
  **tasti fisici programmabili** pensati per essere usati coi guanti. Nessuna indicazione sulla
  dimensione dei bottoni nelle app. —
  [Samsung Insights, How to use your Galaxy XCover Pro with gloves](https://insights.samsung.com/2020/06/22/how-to-use-your-galaxy-xcover-pro-with-gloves)
- **[seconda mano]** Samsung Galaxy Tab Active5 Pro: la sensibilità aumentata vale per **guanti di
  pelle di spessore ≤ 2 mm**, da prove interne di laboratorio; la sensibilità «può variare con il
  materiale del guanto». — [Bechtle, Galaxy Rugged Range](https://www.bechtle.com/gb/brand/samsung/galaxy-xcover7-protab-active5pro)
- **[letto]** Panasonic Toughbook (FZ-E1, Windows 10 Mobile): la **modalità guanto** «rende lo
  schermo più sensibile»; si sceglie lo **spessore del guanto** e un **offset delle coordinate**
  (in automatico secondo lo spessore). Avvertenze: «anche con la modalità guanto attiva, l'unità
  potrebbe non essere utilizzabile con certi tipi di guanti» e «spegnere la modalità guanto quando
  non si indossano guanti». —
  [Panasonic, Touch operation settings (FZ-E1)](https://dl-pc-support.connect.panasonic.com/itn/manual/fze1/e1mk1-rm-Win10Mbl-M-20170414/om01/id_om01_0126.htm)
- **[letto]** Panasonic, **modalità pioggia** («Rain sensing touch»): evita tocchi accidentali con
  lo schermo bagnato, riconosce il tocco **dalla pressione**; lo schermo passa a **un dito solo**
  («solo una pressione alla volta»); con pioggia «Heavy» il **tocco prolungato è limitato a 2
  secondi**; con lo schermo tutto bagnato può non rispondere. — [Panasonic FZ-E1](https://dl-pc-support.connect.panasonic.com/itn/manual/fze1/e1mk1-rm-Win10Mbl-M-20170414/om01/id_om01_0126.htm)
- **[seconda mano]** Zebra TC15 e WS50 documentano una «Touch Panel Mode» (pagina non leggibile:
  406). — [Zebra, Setting Touch Panel Mode](https://docs.zebra.com/us/en/mobile-computers/handheld/tc1-series/tc15-touch-computer-product-reference-guide/c-settings/c-display-settings/t-tc15-setting-touch-panel-mode.html);
  Dell documenta modalità di tocco analoghe per i Rugged. —
  [Dell, Rugged Laptop and Tablet Touch Modes](https://www.dell.com/support/kbdoc/de-ch/000175242/rugged?lang=en)

### Inferences
- **[dedotto]** Criterio misurabile per un'app da fronte di cava: bersagli primari **≥ 20 mm** di
  lato fisico (valore MIL con guanti e plateau di Chen/Duff), bersagli secondari **≥ 10 mm**, con
  spaziatura di qualche millimetro. Dato che 45 px CSS escono 7–9,5 mm (Lauke), **20 mm ≈ 95–130 px
  CSS** a seconda del dispositivo: la misura va verificata sul dispositivo reale col righello, non
  dedotta dai px.
- **[dedotto]** La modalità guanto è del **dispositivo**, non dell'app: un'app web non può
  attivarla. L'app può solo non contare su gesti fini e non dipendere dal multitouch.
- **[dedotto]** Con la modalità pioggia di Panasonic **il pizzico per lo zoom non esiste** (un dito
  solo) e il tocco prolungato è tagliato a 2 s: ogni funzione affidata a pinch o a long-press deve
  avere un'alternativa con un bottone.

### Gaps
- Nessuno studio controllato e ampio trovato che misuri l'errore di puntamento **con guanti da
  lavoro** su touchscreen capacitivo (il solo numero è il MIL-STD-1472 di seconda mano, n=6 nello
  studio che lo cita). Il testo del MIL-STD-1472 non è stato aperto.
- Le linee guida Apple (44 pt) e Material (48 dp) non sono state rilette in questa ricerca
  (m3.material.io non rende testo): i valori sono noti ma **non verificati qui**.
- Zebra: modalità esatte non lette (406).

## 2. Leggibilità al sole diretto: contrasto oltre WCAG, corpo del testo, tema chiaro o scuro

### Takeaway
Al sole il contrasto **effettivo** di uno schermo crolla per la luce riflessa: le misure trovate
danno rapporti fra **~1,75 e ~3,3:1** su telefoni reali, cioè **sotto** il 4,5:1 di WCAG anche per
un design che a schermo spento lo rispetta. Le fonti dicono che riflettanza e luminanza contano
quanto il contrasto progettato. Sul tema: la letteratura di laboratorio favorisce il **testo scuro
su fondo chiaro** (polarità positiva) in luce normale; nessuno studio letto misura la polarità
**sotto il sole vero**.

### Cited Findings
- **[seconda mano]** Un brevetto riporta che il contrasto di un display di telefono al sole scende
  **sotto 1,75**, descritto come grave «washout», peggio guardando verso il sole. —
  [USPTO 7853288, Sunlight illuminated and sunlight readable mobile phone](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7853288)
- **[seconda mano]** GSMArena, prova di leggibilità al sole simulata in studio: rapporti di
  contrasto da circa **1,96 a 3,30**; i commentatori dubitano che la luce simulata fosse abbastanza
  forte. — [GSMArena Labs, sunlight legibility test](https://www.gsmarena.com/gsmarena_labs_announces_sunlit_legibility_display_test-news-4105.php)
- **[seconda mano]** DisplayMate (riportato): la differenza di luminosità e **riflettanza** fra i
  modelli produce grandi differenze di leggibilità in luce forte; riferimento: sole diretto
  **120.000 lux**. — [Gizmodo AU (DisplayMate)](https://gizmodo.com.au/?p=517763)
- **[seconda mano]** SPIE 2015, display d'auto (N=18): luminanza ambiente alta e contrasto ridotto
  hanno un effetto negativo limitato sulla leggibilità, più netto sul display **opaco** che su
  quello lucido. — [unpaywall 10.1117/12.2078380](https://unpaywall.org/10.1117%2F12.2078380)
- **[seconda mano]** Studio 2026 (Graphics Interface) sulla differenziazione dei colori su mobile:
  con tre livelli di luminanza dell'ambiente, le soglie di differenza percepibile (JND) a L*=95
  crescono di circa il **60%** dal più buio al più luminoso; gli autori sostengono che le linee guida
  sul contrasto dovrebbero tenere conto dell'ambiente. —
  [GI 2026, paper 1075b](https://cs.uwaterloo.ca/~dvogel/gi2026/papers/1075b.pdf)
- **[letto]** Studio PMC 2017 (Dobres et al., Applied Ergonomics, lettura «a colpo d'occhio»):
  in luce **fioca** (~23 lux, monitor a 113 cd/m² per il bianco) la polarità **positiva** (nero su
  bianco) ha soglie medie di **85,3 ms contro 119,4 ms** della negativa, circa **38,6% più bassa**;
  i caratteri **umanisti** battono i grotteschi squadrati dell'8,8%; scendendo da **4 mm a 3 mm** di
  altezza delle maiuscole le soglie salgono del **26,4%** (umanista) e del **62,1%** (grottesco).
  Gli autori dicono che i risultati valgono per le condizioni fioche studiate e che l'effetto della
  luce ambiente «richiederà ulteriore ricerca». —
  [PMC5213401](https://pmc.ncbi.nlm.nih.gov/articles/PMC5213401)
- **[seconda mano]** Piepenbrock, Mayr & Buchner (2014, Ergonomics): pupilla più piccola e
  correzione di bozze migliore con la polarità positiva; raccomandata indipendentemente dall'età;
  la spiegazione è la luminanza (pupilla che si contrae → meno aberrazioni). —
  [PubMed 28166901](https://pubmed.ncbi.nlm.nih.gov/28166901/);
  [Düsseldorf, Derivate 31413](https://docserv.uni-duesseldorf.de/servlets/DerivateServlet/Derivate-31413)
- **[seconda mano]** In **bassa luce** il risultato si inverte: la polarità negativa ha dato
  prestazioni migliori in un compito di leggibilità notturno. —
  [UVic, night display](https://web.uvic.ca/~agrempel/night_display.pdf)

### Inferences
- **[dedotto]** Un 4,5:1 progettato **non** basta al sole: se lo schermo aggiunge riflessi fino a
  ridurre il contrasto a ~2–3:1, conviene puntare al **massimo contrasto possibile sul testo che
  conta** (≥ 7:1, il livello AAA, come margine), e non affidare informazioni a sfumature di colore,
  le cui soglie percepibili crescono del ~60% con l'ambiente luminoso.
- **[dedotto]** Per il turno di giorno all'aperto, la letteratura sostiene un **tema chiaro** ad
  alto contrasto (polarità positiva, pupilla contratta); il tema scuro resta preferibile in bassa
  luce (sotterraneo, alba, notte). Un'app per la cava ha quindi ragione di avere **due temi** e un
  commutatore rapido, non un tema unico.
- **[dedotto]** Corpo del testo: sotto i **4 mm di maiuscola** la leggibilità a colpo d'occhio
  peggiora forte (+26–62% di tempo a 3 mm): per letture rapide in piedi è un minimo sensato.

### Gaps
- Nessuno studio letto misura polarità chiara contro scura **al sole vero** (decine di migliaia di
  lux) su telefono: tutti i dati di polarità sono di laboratorio in luce fioca o normale.
- Nessuna soglia di contrasto «per esterni» codificata in una norma è stata trovata.

## 3. Web app offline-first: Service Worker, IndexedDB, Background Sync; come gestiscono offline e conflitti le app da campo

### Takeaway
La ricetta web è: **Cache API** per i file dell'app, **IndexedDB** per i dati, sincronizzazione
quando torna la rete. Due limiti duri: **Background Sync non è Baseline** (non funziona in alcuni
browser molto usati) e **Safari cancella i dati scrivibili dopo 7 giorni senza interazione** se
l'app non è installata in schermata Home. Le app da campo commerciali risolvono i conflitti in modo
semplice: Esri Field Maps tiene **l'ultima modifica sincronizzata** (salvo dati versionati, dove
riconcilia un amministratore); BlastIQ ha introdotto uno **stato «incoerente»** del foro quando più
dispositivi offline hanno scritto cose diverse.

### Cited Findings
- **[letto]** web.dev: **Cache Storage API** per le risorse necessarie a caricare l'app;
  **OPFS** per i file; **IndexedDB** per gli altri dati. —
  [web.dev, Storage for the web](https://web.dev/articles/storage-for-the-web)
- **[letto]** Quote: Chrome fino all'**80%** del disco per il browser e **60%** per origine;
  Firefox fino al **50%** dello spazio libero, **2 GB** per gruppo eTLD+1; Safari circa **1 GB**
  (poi chiede all'utente in passi di 200 MB, non documentato ufficialmente); le PWA installate su
  iOS hanno un contenitore separato e, raggiunta la quota, non c'è modo noto di chiederne di più. —
  [web.dev](https://web.dev/articles/storage-for-the-web)
- **[letto]** Sfratto: per default lo spazio è «best effort» e il browser può cancellarlo senza
  avvisare; lo spazio **persistente** (da richiedere) non viene cancellato quando manca spazio.
  Chromium e Firefox sfrattano per origine meno usata di recente. **Safari: IndexedDB, registrazioni
  del service worker e Cache API vengono cancellati dopo 7 giorni d'uso di Safari senza interazione
  con il sito**; la regola **non vale per le PWA aggiunte alla schermata Home**. —
  [web.dev](https://web.dev/articles/storage-for-the-web)
- **[letto]** MDN: Background Sync permette di rinviare la sincronizzazione al service worker, che
  viene svegliato quando la rete torna; funziona solo in **contesto sicuro (HTTPS)**; «questa
  funzione **non è Baseline** perché non funziona in alcuni dei browser più usati». La pagina non
  descrive un ripiego. —
  [MDN, Background Synchronization API](https://developer.mozilla.org/en-US/docs/Web/API/Background_Synchronization_API)
- **[letto]** Esri ArcGIS Field Maps: sincronizzazione **manuale** dal pannello Sync (con elenco
  delle modifiche in attesa) o **automatica**, attiva per default, «ogni **15 minuti** se il
  dispositivo ha connessione e l'app è a schermo»; opzione per sincronizzare solo in Wi-Fi.
  **Conflitti**: per i layer ospitati e i dati non versionati «**viene conservata l'ultima modifica
  sincronizzata**»; con dati **versionati** i conflitti li risolve l'amministratore riconciliando;
  Esri raccomanda i dati versionati se la modifica concorrente è un problema. Indicatori: il bottone
  Sync cambia icona quando ci sono modifiche non sincronizzate e la scheda della mappa mostra **il
  numero di modifiche locali**. Per ridurre i dati si può scegliere una dimensione foto più piccola. —
  [Esri, Sync (Field Maps)](https://doc.esri.com/en/arcgis-field-maps/latest/use-maps/sync.html)
- **[seconda mano]** Esri, dati versionati: rilevamento dei conflitti **per attributo** e
  risoluzione manuale prima di pubblicare nella versione principale. —
  [Esri, Offline maps and versioned data](https://asis-esri.fao.org/image/help/en/server/11.0/publish-services/windows/offline-maps-and-versioned-data.htm)
- **[seconda mano]** Sviluppatori sull'SDK .NET di Esri: nell'API di sincronizzazione offline non
  esiste un'impostazione predefinita «vince il server» o «vince il client». —
  [Esri Community](https://community.esri.com/t5/net-maps-sdk-questions/offline-sync-geodatabase-implement-server-wins/m-p/1613151)
- **[seconda mano]** Orica BlastIQ Mobile: dal dicembre 2024 sincronizza i **file della volata** sul
  dispositivo per l'accesso offline; i file sopra **20 MB** non si aprono sul dispositivo. —
  [BlastIQ Mobile – Blast Files](https://support.blastiq.com/hc/en-us/articles/39899139369753-BlastIQ-Mobile-Blast-Files) (403 alla lettura)
- **[seconda mano]** Orica BlastIQ Mobile, rilascio 2021: lavorato su scenari offline-online con
  volate grandi e **più dispositivi/MMU**; «con informazioni che arrivano da più vie e con più
  dispositivi che possono lavorare offline, è stato introdotto un **tag di stato del foro
  "incoerente"**». — [BlastIQ Mobile Release 2021](https://support.blastiq.com/hc/en-us/articles/35528629044121-BlastIQ-Mobile-Release-2021) (403 alla lettura)

### Inferences
- **[dedotto]** Per una PWA da cava: l'app va **installata in schermata Home** (altrimenti su iOS
  i dati rischiano lo sfratto dopo 7 giorni), si chiede lo spazio **persistente**, e la coda delle
  modifiche si svuota **anche senza Background Sync** (all'apertura dell'app e all'evento
  `online`), perché su Safari/Firefox Background Sync non c'è.
- **[dedotto]** Il modello BlastIQ è il più vicino al nostro dominio: invece di scegliere in
  silenzio un vincitore («ultima modifica vince», come Esri), **dichiara** il foro incoerente e lo
  lascia giudicare. Per un registro di caricamento esplosivo è la scelta più prudente: perdere in
  silenzio un dato di carica è peggio di mostrarne due.
- **[dedotto]** Due segnali minimi da copiare da Field Maps: **numero di modifiche locali in
  attesa** sempre visibile, e un modo esplicito di forzare la sincronizzazione.

### Gaps
- Fulcrum e le app Trimble/Topcon non sono state esaminate (budget di ricerca esaurito): non so
  come gestiscono i conflitti.
- BlastIQ: le pagine di supporto restituiscono 403, quindi tutto ciò che riguarda BlastIQ è di
  seconda mano; non è noto **come** si risolve lo stato «incoerente».
- Comportamento per browser di `navigator.storage.persist()` non letto.

## 4. Gesti e mappe/piani su telefono: pan/zoom, selezione di molti elementi, misura, annulla

### Takeaway
Materiale scarso trovato su convenzioni di mappa specifiche per il campo. I dati utili sono sulla
**presa**: il 49% delle persone osservate usa il telefono con **una mano** (Hoober, 1.333 persone),
e i dispositivi robusti in modalità pioggia **disattivano il multitouch** (niente pizzico).

### Cited Findings
- **[seconda mano]** Hoober (2013, UXmatters), osservazione di oltre 1.300 persone (1.333 nelle
  sue slide): **una mano 49%**, telefono in una mano e tocco con l'altra («cradled») **36%**, due
  mani **15%**; la presa cambia di continuo e l'uso a una mano è correlato con lo svolgere **altre
  attività** contemporaneamente. Un riassunto (Osmani) riporta 10% invece di 15% per le due mani:
  le fonti secondarie non concordano. —
  [UXmatters, How Do Users Really Hold Mobile Devices?](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php);
  [A List Apart](https://alistapart.com/1-2-phone-grips-jpg/);
  [Addy Osmani](https://addyosmani.com/blog/touch-friendly-design/)
- **[letto]** Panasonic, modalità pioggia: **un dito solo** riconosciuto alla volta, tocco
  prolungato limitato a 2 s con pioggia forte. —
  [Panasonic FZ-E1](https://dl-pc-support.connect.panasonic.com/itn/manual/fze1/e1mk1-rm-Win10Mbl-M-20170414/om01/id_om01_0126.htm)
- **[letto]** NN/g: in movimento i controlli che chiedono manipolazione precisa sono difficili; su
  schermi piccoli considerare gesti o voce invece di rimpicciolire i bersagli. —
  [NN/g](https://www.nngroup.com/articles/touch-target-size/)
- **[seconda mano]** BlastIQ Mobile 2019: navigazione **successivo/precedente** lungo il percorso
  di caricamento (cioè si va di foro in foro senza toccare la mappa). —
  [BlastIQ Mobile Release 2019](https://support.blastiq.com/hc/en-us/articles/35524333083289-BlastIQ-Mobile-Release-2019) (403 alla lettura)

### Inferences
- **[dedotto]** Su un piano di tiro con decine di fori, la selezione «tocca il foro sulla mappa»
  con i guanti è fragile; il modello BlastIQ (avanti/indietro lungo un ordine di caricamento) evita
  la precisione di tocco. Lo zoom deve avere **bottoni +/−** oltre al pizzico, perché il pizzico
  può non esistere (modalità pioggia, una mano occupata).
- **[dedotto]** I comandi frequenti vanno nella zona raggiungibile dal pollice (parte bassa dello
  schermo), dato che metà degli utenti usa una mano sola.

### Gaps
- Nessuna fonte letta su strumenti di **misura** sulla mappa, **selezione multipla** (lazo,
  selezione per riga) o **annulla** nelle app da campo. Non è stato possibile aprire la
  documentazione di Field Maps sugli strumenti di misura né quella di BlastLogic (rimanda a un PDF).

## 5. Che cosa offrono i programmi di tiro sul tablet: registro di caricamento, «come caricato» contro «progettato»

### Takeaway
Orica BlastIQ Mobile e Maptek BlastLogic Tablet registrano sul banco i dati **reali** fori per foro
(perforazione, misura in foro, riempimento, caricamento, scorte) accanto al **progetto**; BlastIQ
registra esplosivo e borraggio **per carica (deck)**, applica **regole di caricamento** sul posto e
aggiorna il disegno del foro. O-Pitblast (O-PitApp, Android) registra i dati reali del foro, ma le
fonti trovate non citano la carica.

### Cited Findings
- **[seconda mano]** BlastIQ: il modulo di caricamento registra **il volume di esplosivo e di
  borraggio caricato in ogni deck** del foro e può **correggere l'istruzione di carica sul posto**
  applicando **regole di caricamento**. —
  [Mining.com, Orica digital platform features](https://www.mining.com/web/latest-orica-digital-platform-features-help-boost-productivity-blasting-quality/)
- **[seconda mano]** BlastIQ Mobile: dove non c'è un sistema di consegna abilitato BlastIQ (camion
  MMU), il dispositivo mobile può **registrare il «come caricato»** durante la consegna. I progetti
  nascono in **SHOTPlus** e vengono caricati in cloud; avviato un progetto, sul banco si possono
  raccogliere dati anche senza un progetto di dettaglio. —
  [Global Mining Review 2019](https://www.globalminingreview.com/mining/11042019/new-digital-platform-features-from-orica-help-boost-productivity-and-blasting-quality/)
- **[seconda mano]** BlastIQ Mobile 2019: **pannello di carica a schermo intero**, navigazione
  successivo/precedente lungo i percorsi di caricamento, **diagrammi del foro che si aggiornano**
  quando si applica una regola; i fori risultano completi **dopo la carica sfusa** (prima serviva il
  borraggio). — [BlastIQ Mobile Release 2019](https://support.blastiq.com/hc/en-us/articles/35524333083289-BlastIQ-Mobile-Release-2019)
- **[seconda mano]** BlastIQ Underground, caso MMG Rosebery (2026): le squadre consultano i
  progetti digitalizzati in campo e registrano **stato del foro e dati di caricamento**; obiettivo
  dichiarato: ridurre il tempo del ciclo QA/QC. —
  [Orica case study, MMG Rosebery](https://www.orica.com/resource-hub/case-study/2026/reducing-qa-qc-cycle-time-with-blast-iq-underground-at-mmg-rosebery-mine)
- **[letto]** Maptek BlastLogic Tablet: si collega a BlastLogic Server per vedere le informazioni
  della volata e **inserire dati di perforazione, misura in foro (dipping), riempimento
  (backfilling), caricamento e scorte**. Il dettaglio (offline, selezione, progetto contro reale)
  sta in un PDF non letto. —
  [Maptek, BlastLogic Tablet](https://help.maptek.com/blastlogic/2026/topics/blastlogic-system-component-documentation/blastlogic-tablet.htm)
- **[seconda mano]** O-PitApp (O-Pitblast, Android): monitoraggio e registrazione delle operazioni
  di campo; dati **reali** del foro inseribili: lunghezza, inclinazione, posizione, azimut,
  diametro, **altezza di borraggio**, presenza d'acqua; visibili in tempo reale in O-Pitblast
  Analytics. Le fonti trovate non citano la registrazione della carica. —
  [Mining Technology, O-PitApp](https://www.mining-technology.com/products/o-pitapp/)

### Inferences
- **[dedotto]** Il denominatore comune è il **ciclo di misura sul foro**: progetto → perforato
  (reale) → misurato in foro (dip, acqua) → eventuale riempimento → caricato (per deck) → borrato,
  ognuno con lo **stato del foro**. Il «come caricato» vive **accanto** al progettato, non al suo
  posto: è ciò che permette il confronto QA/QC.
- **[dedotto]** Le regole di caricamento di BlastIQ dicono che la differenza fra progetto e reale
  (es. foro più corto o con acqua) **cambia l'istruzione sul posto**: un tool da tablet serio non
  si limita a registrare, propone la carica corretta per il foro reale.

### Gaps
- Pagine di supporto BlastIQ non leggibili (403): nessun testo primario letto su BlastIQ.
- DataBlast (versione da campo) non trovato nella ricerca.
- Nessuna fonte su come questi prodotti mostrano graficamente la differenza progettato/caricato.
