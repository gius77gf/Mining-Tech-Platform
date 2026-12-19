# Stato del prodotto — l'ecosistema in parole semplici

Data: 2026-07-23, **con un aggiornamento del 30/07 qui sotto** · Per Giuseppe
(fondatore). Questo file risponde a una
domanda sola: **oggi, cosa fa ciascuna app, cos'è pronto e cosa aspetta una
tua decisione?** Niente gergo. Se una cosa serve una tua scelta, la trovi
anche in `docs/DECISIONI_WEEKEND.md` (l'elenco delle decisioni).

Come leggerlo:
- **Cosa fa già** = funziona adesso, nella demo e (quando il login live sarà
  acceso) anche con i dati veri dell'azienda cliente.
- **Pronto** = testato, si può mostrare a un cliente.
- **Aspetta te** = una decisione o una spesa che spetta a te; finché non la
  dai, i cicli automatici non la toccano.

Regola di fondo valida per TUTTE le app: ogni azienda cliente vede **solo i
propri dati** (isolamento totale — è la promessa numero uno del prodotto).
Le app girano nel browser; senza login mostrano una **demo** con dati finti
così un commerciale può farle vedere senza configurare nulla.

---

## ⚠️ Aggiornamento del 4 settembre — tutte le app guardate in profondità, in quattro righe

**Diciannove difetti veri, corretti, in due giorni di passate.** Ogni app e il
core sono stati aperti schermata per schermata a 390 e 320 px nei temi, ogni
bottone che produce un file è stato premuto e il file aperto, la dimostrazione
svuotata pezzo per pezzo. Le cose più grosse: la home di Genesi che **non
scorreva sul telefono da cinque settimane**; una norma sconosciuta che veniva
sostituita con «DIN residenziale» e usciva nei file con un limite e un
verdetto; il Quadro di Campo e di Sentinella che dicevano «tutto tranquillo»
su una giornata o una cava in cui non era stato registrato niente; un appalto
senza sito che in Scudo diventava «a posto»; un importo tagliato («€ 12.750»
per «€ 12.750,00») nell'ordine di lavoro di Flotta; il rapporto di Terra con la
pastiglia sopra il titolo. E i dati di riferimento tuoi in un file di Genesi
pubblicato sul sito: tolti, con un controllo che legge anche i JSON.

**Quello che resta è tuo**: tre decisioni nuove (22-24) in
`docs/DECISIONI_WEEKEND.md`, che con le altre fanno undici.

**La giornata ha avuto quattro interruzioni per limite di crediti**: ogni
volta si sono persi i cantieri appena aperti e il giro completo del browser;
il giro FILTRATO per famiglia (89 passate, un'ora e un quarto) è arrivato in
fondo ed è la forma che regge.

## ⚠️ Aggiornamento del 3 settembre — il terzo lato del triangolo, in cinque righe

**Le scorte a piazzale si misurano, non si stimano più.** Terra ha una schermata
nuova, «Inventario dei cumuli»: la fotografia del piazzale a una data (per ogni
cumulo il materiale e i metri cubi; un cumulo che nessuno ha misurato resta
«non misurato», non zero). Conti la legge e chiude il conto che ogni cava fa a
fine mese — cavato − venduto − variazione delle scorte — in tonnellate, con la
densità giusta per ciascuno (in banco per il fronte, del listino per i cumuli).
Se lo scarto non torna, Conti dice il verso: materiale sparito (sfrido,
ripristino, uscite non pesate) o materiale in più (manca un rilievo, o una
densità è sbagliata). Il verbale di riconciliazione registra anche questo terzo
lato, o scrive perché restava stimato.

**Il rapportino del fochino ha l'esito dello sparo.** Colpi esplosi contati e
colpi mancati con la nota di dove sono e chi bonifica: se non è scritto niente
l'app dice «non contato», mai «0 mancati». Il pericolo si vede nell'elenco,
nella scheda, nel PDF e nella cronologia della cava. E i chili di esplosivo
sono anche per tipo, come li vuole il registro di carico e scarico.

**Un difetto piccolo ma della famiglia peggiore**, trovato leggendo il core: la
freccia della calotta di una galleria scritta a **zero** (cielo piatto) veniva
letta come «mai scritta» e i fori di contorno nascevano su un arco di un metro
che tu avevi tolto. Corretto, con la prova sul sorgente.

**Sei documenti di ricerca esistevano due volte** con lo stesso nome a
maiuscole diverse: su un computer Windows o Mac il repository non si sarebbe
scaricato intero. Uniti, e un controllo impedisce che ricapiti.

**Due ricerche nuove, con il delta**: il rapporto di volata (le due mancanze
vere sono quelle chiuse sopra) e i ruoli in cava — oggi chi entra in
un'organizzazione vede tutte le app, e le figure di legge (direttore
responsabile, sorvegliante, RSPP, medico) sono nomine in Scudo, non permessi:
è la decisione Q1, tua, preparata e non presa. Nella notte la sessione ha
toccato il limite dei crediti e si è ripresa alle 05:40.

## ⚠️ Aggiornamento del 2 settembre — la giornata dei ponti

*Il blocco del 30 luglio qui sotto resta vero. Questo dice che cosa è cambiato
il 2 settembre, in un giorno solo, con la fase nuova che hai aperto il 26/08
(«i dettagli di ogni app»).*

**Le app si parlano di più.** La mappa dell'ecosistema (`docs/MAPPA_ECOSISTEMA.md`)
contava 6 ponti di dati su 56 possibili; a sera sono **10**. Quattro sono nuovi:
- **Conti ↔ Flotta, nei due versi**: lo stesso euro di gasolio o di officina non
  si conta più due volte senza saperlo. In Conti la schermata Costi mostra
  voce per voce quanto c'è anche in Flotta; in Flotta ogni spesa uguale alla
  cifra porta il contrassegno «anche in Conti». Se l'altra app non risponde
  lo dice per nome, e **non** scrive zero.
- **Terra e Flotta → Scudo**: la schermata Scadenze di Scudo apre con «Tutta
  la cava»: le scadenze della concessione, dei mezzi e delle persone con la
  stessa regola, in un muro solo. È quello che i software del mestiere
  chiamano scadenzario unico.

**La fattura elettronica esce da Conti.** Il bottone «XML per lo SdI» sulla
fattura produce il file per il Sistema di Interscambio. Onestà: Conti lo
prepara; l'invio e la conservazione si fanno gratis dal portale dell'Agenzia
o col commercialista, e il tracciato va passato dal controllo formale del
portale prima del primo invio vero. Se manca un dato (CAP, regime fiscale…)
il file **non** esce e la finestra dice che cosa manca e dove scriverlo.

**Sette passate in profondità, sette app** (Conti, Scudo, Flotta, Campo,
Sentinella, Terra, il core): ogni banco lanciato, ogni schermata guardata,
ogni file che esce aperto. Difetti veri trovati e chiusi: in Conti una pesata
senza tara «vendeva il camion»; in Scudo la copertura formazione diceva
«tutte regolari» sopra una verifica scaduta; in Flotta la tessera del
carburante scriveva «€ 0,00» per un mese senza rifornimenti registrati; in
Terra il foglio per l'ente chiamava «complessiva» un'incertezza stimata su un
rilievo su quattro. Campo, Sentinella e il core: puliti.

**Genesi fuori dal browser**: misurato prima di costruire
(`docs/GENESI_FUORI_DAL_BROWSER.md`): nove chiavi, quattro ponti di file già
vivi, l'offline come vincolo vero; piano in otto unità. Aspetta la tua
decisione 5b (la coda offline).

**Aspetta te**: la PR #345 su GitHub raccoglie tutto questo ed è verde; unire
a main è una tua scelta. I nomi e i temi delle app restano sospesi come hai
chiesto.

---

### La sera del 2 settembre, in sei righe

**Genesi è uscita dal browser.** Fino a stamattina i suoi dati (volate salvate,
confronti A/B, riconciliazioni, legge di sito, lavorazioni del drone) vivevano
solo nella memoria del browser di un computer: nessun'altra app poteva
leggerli, e cambiando computer sparivano. Da stasera Genesi ha la stessa
«porta» delle altre app: da sola sul dispositivo lavora come prima (nessuno
perde niente), con un'organizzazione scrive nelle sue collezioni, e senza rete
torna da sola al browser — misurato staccando la rete. C'è il bottone «Porta
nell'organizzazione» (una volta sola, non cancella niente), e Terra legge già
le lavorazioni del drone da lì: è il **primo ponte di dati verso Genesi**. La
mappa è a **12 ponti su 56**; nessuna app è più senza scambio di dati. Del
piano in otto unità resta solo la coda offline, che è la tua decisione 5b.

**Il triangolo della produzione si legge in un'unità sola.** Sotto «Cavato
contro venduto» Conti mostra ora anche «Prodotto contro venduto» (quello che i
turni di Campo dichiarano, in tonnellate, contro la pesa), e il cavato di Terra
anche in tonnellate con la densità in banco che Terra dichiara sull'atto — con
scritto quando è un valore tipico da verificare. E il **verbale di
riconciliazione**: il divario del periodo si conserva con la causa che gli hai
trovato e una nota; se i dati cambiano dopo, Conti lo dice accanto invece di
sovrascrivere.

**Flotta dice quando un mezzo beve più del suo solito**: gli ultimi trenta
giorni contro la sua storia, con la forbice e «da guardare» sopra una
tolleranza dichiarata come scelta nostra (nessuna norma la fissa).

**Sei ricerche, sei delta dal meccanismo** (Conti, Flotta, Scudo, Sentinella,
Campo, Terra): quasi tutto quello che i concorrenti fanno c'era già, con il
nome del mestiere; le poche mancanze vere sono chiuse (il verbale, il consumo
contro la storia, la densità che era già in casa) o sospese a te — sono le
decisioni **19, 20 e 21** in `docs/DECISIONI_WEEKEND.md`: la volata sparata
come documento emesso, le notifiche fuori dall'app (costano), quattro numeri
di legge che non scrivo senza il testo.

**Tutte e sei le app rimisurate in profondità** dopo le modifiche, nessun
difetto nuovo; un banco «intermittente» rimisurato a macchina ferma tre volte,
verde. Un giro completo del browser è partito a sera sulla copia di quello che
è committato: si legge domattina.

## ⚠️ Aggiornamento del 30 luglio — leggi prima questo

*Il resto del documento è del **23 luglio** e le schede app per app sono ancora
valide: descrivono cose che ci sono e che sono solo cresciute. Quello che è
cambiato in una settimana, però, non c'è — e sono le cose che si vedono per
prime. Questa pagina è la prima che l'indice ti fa aprire: se la leggessi senza
questo blocco, racconteresti il prodotto com'era e la dimostrazione ti
smentirebbe.*

**Quante sono le app.** Il documento dice «6 app + Genesi + Deepwork ID». Il
conto non è cambiato — sono sempre otto strumenti più l'accesso — ma adesso c'è
una **vetrina** (`/apps/`) che li presenta tutti e nove con la schermata vera di
ognuno. È la pagina da aprire per prima davanti a qualcuno.

**⚠️ Il 3 agosto sono stati trovati e chiusi quattro difetti veri**, e uno era
vivo nell'app della **sicurezza**: una scadenza importata da un file con la data
sbagliata di battitura entrava in archivio e restava **verde per sempre** — una
visita medica che non sarebbe mai comparsa fra quelle da fare. Gli altri tre:
Sentinella diceva «**Conforme**» su punti di misura che nessuno aveva ancora
letto (il primo giorno di ogni cliente); Flotta poteva dichiarare «SCADUTA» un
tagliando che **non aveva un obiettivo**; Conti poteva bloccare la pagina.
Non li ha trovati una rilettura: li ha trovati **un programma** che chiama tutte
le funzioni con dati vuoti e cerca **un solo segno** — un numero tranquillo dove
non è stato misurato niente. Quel programma resta e adesso controlla da solo.
Il racconto è in `docs/IL_CONFORME_CHE_NESSUNO_HA_MISURATO.md`.

**Le cose grosse arrivate dopo il 23:**

- **La vetrina dell'ecosistema.** Apertura con tre schermate vere, i sei ponti
  fra le app, nove schede raggruppate per momento del lavoro, e una riga «da
  dove comincio» che smista per problema. Il bottone «Prova il tour» entra
  davvero nel tour, in un colpo solo.
- **I grafici**, in tutte le app. Un motore condiviso scritto in casa (nessuna
  libreria): andamenti con soglia, barre ordinate, ciambelle, sparkline, e
  sotto ogni grafico la tabella «Dati» per chi vuole i numeri.
- **Le app si parlano davvero: sei ponti**, non più uno slogan. Chi va al
  fronte con un documento scaduto, il cavato contro il venduto, le vibrazioni
  misurate che correggono la volata dopo, il carico reale che torna nel
  progetto, un superamento che diventa un'azione con una data, e i turni che
  riempiono il buco fra un volo di drone e l'altro.
- **L'estetica unificata**: le sei verticali hanno la struttura del core pelo
  per pelo, ognuna con la propria tinta. Niente più finestre grigie del
  browser: solo i riquadri del prodotto.
- **Una convenzione sola** per i numeri scritti a mano, per le unità di misura
  e per i soldi, valida in tutte le app — con i controlli automatici che
  impediscono a un'app di riscriversene una propria.

**Quanto è controllato, oggi** *(ricontato il 15/09, dopo aver aggiunto a
`run-kpi.mjs` le due prove sull'associazione ambigua del sismogramma nel
core, poi le due sull'appello di `riposoDiTurno`/`orariDiTurno`, poi quella su «saldata»/«parziale» in `statoFattura`, poi le tre sul limite a tre scritture di `convergiClaims`, poi quella su `kpiFrom` di Scudo con un `oggi` fisso, poi quella sul fronte conteso fra due lotti di Terra, poi quella sul criterio unico di `tagliandiInScadenza` in Flotta, poi quella sulla lettura per valore di `fogliaVolata` in Sentinella, poi quella sulle note di credito di `applicaIncassi` in Conti, poi quella sulla numerazione DDT senza salti dichiarata ma non imposta, poi quella sul margine fra esaurimento e scadenza in `vitaCava` di Terra, poi quella sulla sospensione temporanea in `abilitazioneLavoratore` di Scudo, poi quella sull'aggregazione per ricettore in `reclamiPerRicettore` di Sentinella, poi quella sul costo medio per intervento in `costoControStoria` di Flotta, poi quella sullo scarto del mese in `varianzaMensilePiano` di Terra, poi quella sulle voci "trend" di `prioritaOperative` in Flotta, poi quella sugli avvisi di `avvisiChiusuraTurno` in Campo, poi quella sul ritmo corto contro il lungo in `tendenzaRitmo` di Terra, poi quella sull'escalation per livello in `testoSollecito` di Conti, poi quella sull'elenco dei crediti oltre 90 giorni in `fattureOltre90` di Conti, poi quella sugli infortuni della persona in `cartellaLavoratore` di Scudo, poi quella sulla visita medica di rientro dopo un'assenza oltre 60 giorni in `visitaRientroNecessaria`/`cartellaLavoratore`/`riepilogoInfortuni` di Scudo, poi quella sul terzo e quarto gradino di gravità (permanente/mortale) e sui giorni convenzionali UNI 7249 in `GRAVITA_INFORTUNIO`/`infortunioGrave`/`giornateConvenzionali` di Scudo, poi quella sulla lettura dell'etichetta di gravità dal vocabolario in `#inf-list` invece del campo grezzo, poi quella sul bottone «Scadenze» al posto di «Adempimenti» nella barra in basso di Sentinella, poi quella su `etaMezzo` di Flotta (messa in servizio prima, possesso come ripiego, mai un'età negativa), poi quella sul costo orario col possesso portato nella pagella di Flotta senza toccare il verdetto, poi quella su `avvisiChiusuraTurno` di Campo che vede anche i fermi già documentati ma ancora aperti, poi quella su `testoPromemoriaAzione` di Scudo per il responsabile di un'azione correttiva, poi quella su `lavoriNonConclusi` di Campo che porta causale e minuti nella consegna, poi quella su `attesaRecupero` di Terra, il gemello di `attesaCollaudo` per la transizione esaurito→recupero, poi quella sulla causale della nota nel registro vendite di Conti, poi quella su `scartiInfortuniCsv`/`scartiMonitoraggiCsv` — gli ultimi due lettori CSV rimasti «muti» dal delta della riverifica su ASSENZA, con `frasePersi` che ora nomina anche le loro righe scartate, poi quella su `sezionePeggiore` di Terra — la prima fetta delle sezioni trasversali per fronte, additiva e collegata subito al posto di `conformitaGeometria`, poi quella su `righeCsvNumerate` (dal delta della riverifica sul documento invecchiato PAROLE) — il numero di riga fisico nel file, migrata a un secondo lotto (Scudo, Sentinella), un terzo (Campo, Flotta) e un quarto (Conti: tre lettori standard), poi estesa per accettare anche un predicato oltre a una parola chiave e migrato con lei `scudo.scartiLavoratoriCsv` — restano cinque forme non standard basate su celle già parsate, poi quella su `genesi.burdenPerForo` — il pannello «Burden per foro» sulla scheda Progetto 2D, dal secondo giro di ricerca su Genesi, verificato anche nel browser, poi la regola 33 di `run-stile.mjs` (dal delta su PAROLE, proposta 3 metà b) — mai «non rilevato», che nei rapporti di prova vuol dire il contrario di «non misurato», poi quella su `flotta.scartiTelemetriaCsv` — l'ultima forma non standard con intestazione per NOME di colonna, migrata a riga fisica con un predicato che si chiede «sono la prima riga vista?» invece di riconoscere la parola chiave, poi quella su `conti.concentrazionePortafoglio` (dal delta della ricerca continua, decimo giro) — la quota del cliente più esposto sul credito aperto totale, verificata anche nel browser, poi quella su `flotta.frequenzaFermiControStoria` (dal delta della ricerca continua, undicesimo giro) — il ritmo dei fermi contro la storia del mezzo, terza sorella di consumo/costo, collegata a `prioritaOperative`, poi quella su `leggiCsv().nRighe` (dal delta della riverifica su PAROLE) — il numero di riga fisico anche per i lettori con un a capo dentro le virgolette, che chiude la migrazione dei 21 lettori CSV, poi quella su `scudo.barriereRicorrenti`/`BARRIERE_MANCATE` (dal delta della ricerca continua, undicesimo giro — ICAM) — che cosa avrebbe dovuto fermare l'evento, non che cosa l'ha causato, verificata anche nel browser, poi quella su `conti.scontoCassaMaturato` (dal delta della ricerca continua, decimo giro) — un pagamento più basso dell'aperto che coincide con lo sconto cassa concordato non è più un acconto, poi quella su `flotta.componentiDelMezzo`/`vitaComponenti` (dal delta della ricerca continua, undicesimo giro — prima fetta) — pneumatici, cingoli e denti benna guadagnano un punto di partenza sulle ore del mezzo, verificata anche nel browser dopo un primo collegamento sbagliato, lanciando le suite, non a memoria, poi quella su `conti.statoRecupero` (dal delta della ricerca continua, decimo giro) — lo storico dei solleciti DAVVERO inviati, "mai comunicato" dichiarato come stato a sé e non un livello zero, verificato anche nel browser dopo aver corretto il collegamento del bottone alla fattura giusta, poi quella su `conti.statoPianoRientro` (dal delta della ricerca continua, decimo giro) — un piano di rientro a rate: le rate sono una cascata, tre esiti dichiarati (rispettato/in ritardo/decaduto), prima fetta a sola lettura, verificata anche nel browser, poi quella su `scudo.notificheScadenzeNonLette` (dal delta della ricerca continua, dodicesimo giro) — un contatore di scadenze urgenti persistente finché la pagina non si visita, verificato anche nel browser dopo aver trovato un difetto CSS reale (`.badge` batte `[hidden]` a parità di specificità), poi quella su `scudo.rischio-chimico`/«Scheda dati di sicurezza (SDS)» (dal delta della ricerca continua, dodicesimo giro) — il gemello mancante di `rumore-vibraz`, prima fetta nel ciclo di vita generico dei documenti, poi quella su `scudo.attrezzaturaDiScadenza`/`descriviLegameAttrezzatura` (dal delta della ricerca continua, tema segnalato tre volte — luglio, 09/08, 16/09) — il fascicolo macchina collegato alla verifica periodica, «non collegata» distinta da «collegamento rotto», verificato anche nel browser, poi quella su `terra.varianzaLottoAnno`/`volumePianificatoLottoAnno` (dal delta della ricerca continua sul sequenziamento multi-anno, verificato indipendentemente col codice vero prima di scrivere) — il confronto pianificato-vs-reale PER LOTTO PER ANNO, che l'aggregato `varianzaMensilePiano` non può dare, verificato anche nel browser, poi quella su `terra.sequenzaLotto` (stesso giro di ricerca) — `lotto.ordine` finalmente usato in un controllo, non solo mostrato: badge "fuori sequenza" quando un lotto è aperto prima che il precedente raggiunga la soglia dichiarata, non bloccante, verificato anche nel browser, poi quella su `sentinella.superamentiUltimiGiorni` (dal delta della ricerca continua, nono giro — escalation sui superamenti ripetuti, verificato indipendentemente prima di scrivere) — un pattern di superamenti ripetuti sullo stesso ricettore, sommati su tutti i suoi punti in una finestra mobile, con la soglia come parametro (nessuna fonte del mondo ne dà una universale); il caso non è nella dimostrazione reale (zero superamenti aperti oggi), verificato iniettando un punto apposta nel browser, poi quella su `terra.aperturaFuoriProgramma` (quinto dei sei delta del giro di ricerca sul sequenziamento multi-anno, parente di `sequenzaLotto`) — anticipo o ritardo di un lotto rispetto al mese previsto dal progetto, non rispetto a un altro lotto; il Lotto 4 della dimostrazione è stato aperto con 183 giorni di ritardo, verificato anche nel browser, poi quella su `terra.banchiDaSempre`/`serieAnni` (ultimo delta dello stesso giro) — il valore anno per anno di ogni banco nella sezione «Lo stesso banco, da sempre», non solo il totale «almeno» che diceva CHE manca una misura senza dire DOVE; niente `statoProgettuale` né `volumePianificato` per banco (non esiste un'entità "banco" col proprio ciclo di vita: decisione architetturale non presa qui), verificato anche nel browser, poi quella sul ponte Campo→Sentinella (sovrapposizione 3g della mappa ecosistema) — `meteoDelGiorno` traduce i turni meteo di Campo in `{pioggia, ventoForte}` per giudicare le misure di rumore fuori condizioni (DM 16/03/1998): pioggia solo se tutti i turni del giorno sono d'accordo, vento forte resta un sospetto mai un verdetto, un dato misurato in loco vince sempre su uno dedotto da Campo, non testabile end-to-end in demo per lo stesso motivo di `ponteScudo`, poi quella su `scudo.scadenzaDenunciaInail` (D.P.R. 1124/1965, art. 53, testo verificato via WebSearch) — due termini diversi (2 giorni dal certificato medico, 24 ore dall'evento se mortale), il termine mortale dichiarato come MASSIMO perché Scudo registra solo il giorno, non l'ora; una prognosi ancora aperta non è "non dovuta", è "non si sa ancora" (decisione 17 applicata a un obbligo legale), verificato anche nel browser, poi una revisione di qualità sulla stessa unità: `csvRegistroInfortuni`/`fogliaCartella` non portavano la nota della denuncia INAIL che lo schermo già mostrava — la settima colonna del CSV ora compone un elenco di avvisi invece di sceglierne uno solo, e `csvRegistroInfortuni` guadagna un `oggi` iniettabile, poi un buco di cablaggio trovato in Campo: `rapportoGiornata` — il rapporto di fine turno STAMPATO E FIRMATO — non riceveva mai `volateSentinella` dalla pagina e diceva sempre "Sentinella non raggiungibile" anche col ponte P6 che leggeva dati veri, mentre il documento gemello `testoConsegnaTurno` lo riceveva già; il controllo di cablaggio esistente guardava solo l'inizio della chiamata e non l'aveva mai visto, corretto e rinforzato per nominare il parametro esplicitamente, poi P2 (prima fetta) di ASSENZA: sei costanti `STATO_CELLA_*` in `shared/dw-ponti.js` per dire perché una cella di un CSV è vuota o vale zero per convenzione, un solo scrittore migrato (`csvRicambi` di Flotta, che le aveva già scritte a mano), poi il secondo scrittore (`csvRilievi` di Terra, dove il binario misurato/mai-misurato è l'unico possibile perché il modello non distingue nessuna ragione più fine, ottava colonna, prima fetta), poi il terzo scrittore (`csvIncassi` di Conti, scelto invece di `csvPesate` perché più semplice, stesso binario su `importo`, quinta colonna), poi il quarto scrittore (`csvPesate` di Conti — la prima volta con un terzo codice, `illeggibile` per un ticket con un solo peso dei due, diverso da `mai-misurato`, ventunesima colonna), poi il quinto scrittore (`csvRicettori` di Sentinella — la prima volta che la riga non sparisce mai senza il valore misurato, undicesima colonna), poi il sesto scrittore (`csvListino` di Conti — `prezzo` è il campo per cui D1 misurava una riga persa, sesta colonna, sei scrittori su undici), poi il settimo scrittore (`csvTarature` di Sentinella — la data collassata a monte da `dataIso` non porta un terzo codice come `csvPesate`, quindi binario su `dataISOEsiste(scadenza)`, settima colonna), poi l'OTTAVO scrittore e una correzione (`csvClienti` di Conti — non aveva mai la collisione di nome che gli era stata attribuita per tre unità di fila insieme a `csvGare`: nessuna colonna `stato`, nessun `cliente.stato` altrove nel modulo, verificato con `grep` separato; `fido` è il campo che D1 misurava assente, tredicesima colonna; restano irraggiungibili solo `csvGare`/`csvSquadre`/`csvAzioni`, ognuno verificato singolarmente), poi una passata di profondità su Terra (binario 2, lettura diretta del sorgente): `tolleranzaPct` del rilevatore era wired solo a metà — provato a livello di modulo ma non passato dal gestore di import CSV a `db.aggiungi`, un rilievo re-importato perdeva la tolleranza dichiarata in silenzio (stessa famiglia del bug di `rapportoGiornata` di Campo, stesso giorno), corretto normalizzando a `null` (Firestore lancia su `undefined`), nuovo test di wiring con controprova, poi una correzione in Conti (censimento a doppio punto di chiamata, terzo difetto trovato con lo stesso metodo nello stesso giorno): `csvClienti`/`parseClientiCsv` non portavano `listinoId` — un cliente col listino personalizzato, ri-caricato dalla copia di sicurezza, tornava silenziosamente al listino base — quattordicesima colonna, scrittore e lettore insieme, nuovo test con controprova, poi una correzione in Sentinella (censimento a doppio punto di chiamata, quarto difetto vero nello stesso giorno): `db.aggiungi("adempimenti",...)` sull'import CSV non passava `periodoMesi`/`giorniConsegna` già letti da `parseAdempimentiCsv` — un adempimento re-importato perdeva il periodo dichiarato e il bottone "Prepara il report" si rifiutava di partire, nuovo test con controprova, poi una correzione in Scudo (censimento a doppio punto di chiamata, quinto difetto vero nello stesso giorno, di forma diversa: il lettore `parseInfortuniCsv` non leggeva affatto le tre colonne della denuncia INAIL, non una singola chiamata che le scartava): un registro infortuni esportato e ri-caricato perdeva `dataCertificato`/`denunciaData`/`denunciaNumero` — ottava/nona/decima colonna in coda, scrittore e lettore insieme, nuovo test con controprova)), poi una correzione in Terra (deep-pass) su `sequenzaLotto`: l'articolo scritto a mano («il 80%») invece di `articoloNumero`, e in Flotta (ricerca continua sul mestiere) su `PIANI_TAGLIANDO`, che non dichiarava la fonte dei suoi passi a ore — generici di settore, non il libretto del mezzo, poi tre correzioni in Flotta (secondo giro di deep-pass): i CSV col punto inglese invece della virgola italiana, il libretto senza il costo orario completo, l'età del mezzo mai mostrata a schermo — solo nel CSV, poi quella su `terra.varianzaLottoAnno` (terzo giro di deep-pass) — un rilievo a calendario impossibile ribaltava il verdetto pianificato-vs-reale del lotto, la stessa famiglia già corretta in `proiezioneAnnua`/`kpiFrom`, poi quella su `sentinella.misuraFuoriCondizioni` (quarto giro di deep-pass) — due delle quattro chiamate restavano senza il ponte meteo con Campo, poi quella sul rapporto di fine turno di Campo (terzo giro di deep-pass) — near-miss e giudizio di idoneità medica assenti dal documento stampato e firmato, mentre il Quadro schermo e il documento gemello li mostravano già, poi quella su `conti.registroVendite` (quarto giro di deep-pass) — una fattura corretta con la matita mescolava imponibile/imposta calcolati dalle righe vecchie col totale registrato nuovo, poi quella su `terra.anniConVolumi` (quinto giro di deep-pass) — ultima copia della guardia calendario debole, poi quella su `scudo.abilitazioneLavoratore`/`pillReq`/`csvRegistroInfortuni` (quarto giro di deep-pass) — il ramo "senza data" mancante, e categoria/gravità potenziale/anonimato del near-miss perse su export→import, poi quella su `conti.kpiFrom`/`agingIncassi`/`fattureOltre90`/`esposizioneClienti` (quinto giro di deep-pass) — una fattura scartata dallo SdI trattata come credito vero, poi quella su `flotta.vitaComponenti`/`prioritaOperative` (dal delta della ricerca continua, tredicesimo giro) — la soglia di vita dei componenti a scaglioni, dichiarata e non una costante di prodotto, poi quella su `campo.rapportoGiornata`/`testoConsegnaTurno` (quinto giro di deep-pass) — l'idoneità nei documenti nominava solo chi è NON idoneo, non chi ha un documento HSE scaduto o in scadenza, più un secondo difetto trovato scrivendo il test: `idoneitaDiTurno` non riceveva la data del rapporto, poi due difetti dal deep-pass su dw-shell.js — `_combacia` riconosceva una sottosequenza con buchi come «l'inizio» di una tabella, e `parseCsvLine` perdeva lo spazio bianco protetto dalla guardia anti-formula, poi quella su `flotta.csvLibretto` (quarto giro di deep-pass) — il libretto esportato non portava la sezione «Componenti a vita propria» mostrata a schermo e in stampa, poi quella sul ponte `idoneitaDiTurno` (shared/dw-ponti.js) — mancava un contatore per l'ottavo stato, «senza data», propagato a cinque punti di Campo (mappa colore riga, didascalia, Quadro, riepilogo Personale, i due documenti stampati), poi quella su `scudo.cartellaLavoratore` (quinto giro di deep-pass) — un DPI previsto dalla mansione e mai consegnato non entrava nel fascicolo per l'ispettore, solo nel Quadro (`allarmiDpi`), poi quella sul core (deep-pass mirato) — `esitoSparo`: la guardia di coerenza era asimmetrica, bloccava «mancati > fori caricati» ma non il caso gemello «esplosi > fori caricati» senza mancati scritto, poi quella su `conti.incassoAtteso`/`incassoPerMese` e sulla copia debole del Quadro/delle Fatture (sesto giro di deep-pass) — una fattura scartata dallo SdI restava cassa in arrivo e credito sollecitabile, stessa guardia del quinto giro estesa a due funzioni e a una copia della pagina mai aggiornata, poi tre difetti dal deep-pass su dw-shell.js — `_combacia` riconosceva una sottosequenza CON BUCHI come «l'inizio» di una tabella, `parseCsvLine` perdeva lo spazio bianco protetto dalla guardia anti-formula, e `leggiCsv` trimmava anche i campi quotati apposta per conservare gli spazi di contorno, poi quella su `campo.testoConsegnaTurno` (dal deep-pass QA su Campo) — il semaforo delle azioni correttive HSE accanto a una voce non a posto mancava nella consegna testuale, mentre `rapportoGiornata` lo mostrava già, poi quella su `sentinella.dataIt` (dal deep-pass QA su Sentinella) — una copia debole locale leggeva la forma della stringa invece del calendario vero, scrivendo nei documenti che escono una data inesistente come vera, poi quella su `genesi.pointcloud parseXYZ` (dal deep-pass QA su Genesi) — un file XYZ misto disallineava i colori dalle posizioni, scalandoli sui punti sbagliati, poi quella sul ponte Genesi→Terra (dal deep-pass QA su Terra) — un volume in unità arbitrarie della nuvola passava per metri cubi veri perché la pulizia del testo toglieva anche l'unità, poi tre in Flotta (dal deep-pass QA sull'app) — l'ordinamento del magazzino ricambi, csvBudget col punto inglese, propostaScorte che diceva «soglia oggi 0» per una soglia mai impostata, poi quella su `scudo.calendarioScadenze` (quarto giro di deep-pass) — il titolo dell'evento .ics ricalcolato a mano invece di riusare `etichettaScadenza`, due obblighi con lo stesso tipo uscivano indistinguibili nel calendario del telefono, poi quella su `conti.prioritaIncasso`/`agingIncassi`/`incassoPerMese`/`kpiFrom` (settimo giro di deep-pass) — una fattura stornata per intero da nota di credito, mai incassata, restava scaduta e urgente su un residuo di zero euro, stessa guardia di `apertoDi` già propagata a `fattureOltre90`/`esposizioneClienti`/`testoSollecito`, poi quella su `campo.CLASSE_HSE` (dal deep-pass QA sull'app) — mancava la chiave «senza-scadenze», e un operatore collegato a Scudo senza nessun documento risultava verde «st-ok» come chi è davvero in regola, poi quella su shared/dw-app-ui.js e le superfici che lo usano (dal deep-pass QA su quel file) — il toast del core senza role="status" aria-live="polite" su core/Genesi/admin, e Genesi senza CSS per il toast di errore, poi quella su `terra.renderValore` (dal deep-pass QA sull'app) — usava `rilievoUsabile` invece di `rilievoUsabileConData`: un rilievo a calendario impossibile gonfiava il valore del materiale estratto di oltre 13 volte, mentre la Denuncia, due click più in là nella stessa pagina, restava corretta, poi quella su `conti.margineMese` (settimo giro di deep-pass) — una fattura scartata dallo SdI gonfiava il margine mensile per competenza, stessa guardia già propagata a kpiFrom/agingIncassi/fattureOltre90/esposizioneClienti/incassoAtteso/incassoPerMese, poi quella su `campo.vociChecklist` (dal deep-pass QA su Campo) — il ricontrollo dei fronti dopo il maltempo spariva dal conteggio, dallo schermo e dai documenti di fine turno se il meteo veniva corretto dopo la risposta, poi tre nel quinto giro di deep-pass QA in parallelo (Scudo/Terra/Flotta) — `scudo.prognosiAperta`: un mortale restava "a prognosi aperta" per sempre; `terra.conformitaProgetto`: il quarto asse di conformità "confine" non aveva un aggregato; `flotta`: il contatore sostituito o azzerato aveva quattro regole diverse fra "Registra ore" e "Modifica mezzo", poi tre nel sesto giro di deep-pass QA in parallelo (Sentinella/Genesi/Conti) — sentinella.superamentiAperti scriveva un valore fabbricato (0) su un superamento vero invece del valore che ha causato il superamento; genesi.muckShape/il pannello Decking stimavano un baricentro del cumulo in miliardi di miliardi di metri con l'interasse illeggibile, e "0 kg" fabbricato accanto a "— kg" con la carica illeggibile; conti: il sollecito (lista Fatture e "Segna come inviato") non passava dalla guardia sulle fatture come non emesse, e quattro grafici a barre arrotondavano il valore prima del motore condiviso)*, poi quella su `genesi.pointcloud parseXYZ`/`dxfInTratti` (quarto giro di deep-pass QA su Genesi) — la virgola presa per separatore di campo anche quando la riga aveva già spazi (decimale italiano spaccato in due) e LWPOLYLINE non riconosciuta (falso «nessun tratto leggibile» su un file con la geometria vera), poi quella su `sentinella.allerteTaratura`/badge (quinto giro di deep-pass QA su Sentinella) — una lettura presa in un buco fra due certificati di taratura restava invisibile finché il calendario di oggi era regolare*, poi quella su `campo.csvAttivita`/`checklistUltimePerTurno` (quattordicesimo giro di deep-pass QA su Campo) — il file delle attività non portava mai squadra/operatore, e i due documenti stampati potevano elencare due volte la stessa checklist quando lo schermo ne mostrava una sola*, poi quella su `scudo.fascicoloIspezione` (quindicesimo giro di deep-pass QA su Scudo) — il fascicolo per l'ispettore taceva completamente sulle azioni correttive scadute o in scadenza, mentre lo stesso dato produce il KPI rosso in cima al Quadro*, poi quella su `genesi.puntoSnapEstremo`/`estremiDisegno` (dal delta verificato di docs/RICERCA_GENESI_CAD.md) — lo snap a oggetti sulla pianta, l'unico dei quattro assi del CAD chiesti il 13/09 rimasto scoperto*, poi quella sulla selezione multipla dei fori (G49, Maiusc+clic per aggiungere/togliere, eliminazione batch), poi quella su rifletti la selezione (G50, mirror attorno al centroide, nessun pivot da chiedere), poi quella sull'input relativo/polare per le coordinate esatte (G51, `@dx;dy`/`@distanza<angolo` sopra l'input assoluto di G47a, separatore `;` invece di `,` per non collidere con la virgola decimale italiana), poi quella su `genesi._riconRiassuntoCampo`/`csvRiconciliazione` (G52, dal delta verificato di docs/RICERCA_CONTINUA_GENESI.md) — l'esito della detonazione (colonna opzionale «esito», `sparato`/`misfire`): un foro caricato e MAI sparato aveva lo stesso scostamento vicino a zero di uno sparato regolarmente, e nessun numero della schermata lo segnalava, poi quella sul semaforo di sintesi letto prima di esportare (G53, dallo stesso delta) — un piano con indicatori gravemente fuori fascia si esportava in silenzio, identico a uno sano; un modale di conferma è stato scritto, provato e scartato lo stesso giorno (costo Medio, non Piccolo — rompeva 24 prove su 91 in sei banchi), sostituito da un avviso passivo in coda alla stessa frase di successo, poi quella sul limite dello stack di annulla (G54, docs/RICERCA_GENESI_CAD.md sezione 8: «presunto sì, ma il limite non è misurato») — il limite (40, G33) c'era già nel codice e non era mai stato messo alla prova; il banco lo esercita con 45 modifiche vere e verifica che le voci più vecchie escano per prime (FIFO), poi quella sul misfire nel report stampato (G55, dal delta verificato di docs/RICERCA_CONTINUA_GENESI.md, terzo giro) — il "Report volata" ha sei sezioni tutte pre-sparo; un misfire già noto (G52) al momento di ristampare il documento per l'archivio non veniva mai detto*, poi quella sulla guida di allineamento in Y sul trascinamento di un foro (G56, dal delta di una ricerca in background su snap magnetico/tracking dinamico — G48 agganciava a un estremo esistente solo nel ramo "tratto", trascinare un foro non aveva nessun aiuto visivo; PURA anteprima, non tocca lo snap effettivo), poi quella sull'annulla premuto a metà di un trascinamento (G56b, dal deep-pass QA in background sulle nove unità appena costruite — `d2ApplySnap` non azzerava `d2drag`/`d2dragPt` dopo aver rimpiazzato `D2.holes`: un trascinamento sopravviveva silenziosamente al proprio annullamento)*, poi quella su `genesi.reliefSuMaglia` (G56c, trovato con una verifica diretta sugli export CSV/DXF/XML — non da un agente — dopo aver tolto un foro dalla maglia con drag+Canc: `relief=null` nascondeva sia il vero primo foro della zona sia un vicino già sparato ma oltre la distanza di adiacenza, dietro lo stesso messaggio tranquillo «primo della sua zona»)*, poi quella su `genesi.innescoSuMaglia` (G56d, stessa causa di G56c su un vicino di funzione — `innFrom=-1` diceva sia «primo della volata» sia «nessun raccordo raggiunge questo foro», e la «Rete di innesco» del Validatore contava il secondo caso come se non esistesse)*, poi quella su `genesi.trattiRuotati` (G57, seconda trasformazione CAD dopo il mirror di G50 — ruota tutti i tratti importati/disegnati attorno al loro centroide comune, per correggere sul posto l'orientamento di un rilievo DXF con assi diversi da Genesi; resta fuori dal dominio dei fori, dove mx/my sono burden/spaziatura e non coordinate libere)*, poi quella su `genesi.trattiScalati` (G58, terza trasformazione — scala DALL'ORIGINE, non dal centroide: un errore di unità sbaglia ogni coordinata della stessa proporzione, e scalare attorno al centroide lascerebbe la geometria lontanissima dai fori vicino allo zero, misurato prima di scriverla così)*, poi quella su `genesi.deviazioneStatistiche` (G59, media e massima della deviazione RADIALE di perforazione — `Math.hypot(dx,dy)`, non dx/dy col segno, che dipende dalla convenzione di assi del rilievo boretrack ancora non confermata — segnalata dalla ricerca del 19/09 come mancanza reale rispetto al QC statistico di JKSimBlast, verificata prima con un grep per nome: zero righe)*, poi la correzione di `syncTrattoUI` (trovata da `genesi-snap-estremo.mjs`, G48: Ruota/Scala tratti [G57/G58] restavano visibili anche mentre si disegnava ancora un tratto, e la barra cresciuta spingeva la tela sotto la barra di navigazione fissa — misurato dal vivo: 40 px bastavano a far cadere il clic di chiusura del tratto sull'icona della barra)*: **4.031** prove automatiche che girano senza rete — **3493** sulle
funzioni delle app, **330** sulle regole di stile, 83 sugli aiuti condivisi, 76
sulla nuvola di punti, **22** sull'ordine con cui due o più trigger riscrivono i
claims, 9 sul manifesto, 8 sulla demo, 7 sulle rivendicazioni del
primo avvio, 3 sulle superfici che stampano e su chi le preme — più **144** che
girano con l'emulatore Firestore (**93** sulle
**regole di sicurezza**, 19 sull'SDK, 24 sulle funzioni, 8 sul primo avvio) e
**753 esecuzioni** che aprono davvero le pagine in un browser *( 19/12: +2, Genesi — il contorno dei blocchi nella misura dalla foto si vede su qualunque foto (genesi-foto-contorno-visibile, con controprova); 19/12: +2, Genesi — il visore dice quanto valgono le coordinate del file e legge i punti del topografo, con la sua controprova; 18/12: +2, Genesi — un tocco sui comandi principali risponde subito, con la sua controprova; +1, Genesi — la controprova del primo 3D coi programmi chiesti per lo schermo; +1, Genesi — la controprova del primo 3D che non aspetta compileAsync; +2, Genesi — il primo ingresso nel 3D si vede prima del blocco della compilazione, con la sua controprova; +2, Genesi — la tinta unica dei modelli 3D dichiarata nel visore, con la sua controprova; +1, Genesi — «Ritaglio vuoto» se ne va quando il ritaglio cambia (genesi-visore-ritaglio-fluido, controprova nuova); 18/12: +2, Genesi — la riga del ritaglio non salta mentre il conto è in sospeso (genesi-visore-ritaglio-fluido, due controprove nuove); 18/12: +2, Genesi — i cursori del ritaglio nel visore dicono la misura a chi non vede lo schermo (genesi-visore-cursori-voce, sana e controprova); 18/12: +4, Genesi — il cursore del ritaglio nel visore non aspetta il conto dei punti (genesi-visore-ritaglio-fluido, sana e tre controprove); 18/12: +2, Genesi — lo stesso file scelto di nuovo nel visore dei rilievi si riapre (genesi-visore-stesso-file, sana e controprova); 18/12: +3, Genesi — i tasti della pianta premono i bottoni che ci sono già (genesi-tasti-pianta, sana e due controprove); 18/12: +2, Genesi — il file trascinato sul visore dei rilievi (genesi-visore-trascina, sana e controprova); 18/12: +2, Genesi — Ctrl+Z con una finestra aperta non tocca il progetto dietro (genesi-tasti-sotto-finestra, sana e controprova); 18/12: +1, Genesi — il visore non disegna su una scheda grafica appena tolta (controprova `--difetto=8` di genesi-scheda-grafica-tolta); 17/12: +2, Genesi — i pannelli sul 3D non toccano il bordo dello schermo (genesi-pannelli-margini, con controprova); 17/12: +2, Genesi — nel rilievo di deviazione e nella spalla per foro ogni foro sta sulla sua riga (genesi-rilievo-righe, con controprova); 17/12: +2, Genesi — ogni voce delle tendine del Progetto 2D si legge intera anche a 320 px (genesi-tendine-intere, con controprova); 17/12: +2, Genesi — la provenienza e il riferimento scelti all'import dei referti arrivano nell'elenco (genesi-sito-provenienza, con controprova); 17/12: +2, Genesi — gli elenchi della Home non tagliano una voce a metà (genesi-home-elenchi, con controprova), 16/12: +2, Genesi — il visore dice quante righe del file ha lasciato fuori (genesi-visore-scartati, con controprova), 16/12: +2, Genesi — ogni campo del pannello del Progetto 2D arriva nello stato del progetto (genesi-campi-arrivano, con controprova), 16/12: +2, Genesi — i sei bottoni che aprono un file, premuti davvero (genesi-bottoni-file, con controprova), 16/12: +2, Genesi — la ragione del rifiuto di un'onda resta nella finestra della Signature-hole (genesi-onda-rifiuto, con controprova), 16/12: +2, Genesi — il resoconto dell'import dei referti resta nella finestra della legge di sito (genesi-sito-resoconto, con controprova), 16/12: +2, Genesi — il resoconto dell'import XML con gli avvisi resta sotto il bottone (genesi-xml-resoconto, con controprova), 16/12: +2, Genesi — un campo del piano XML scritto ma illeggibile si dice (genesi-xml-campi-illeggibili, con controprova), 16/12: +2, Genesi — il fronte 3D in coordinate UTM e con un vertice rovinato (genesi-fronte-obj-utm, con controprova), 16/12: +2, Genesi — la scena 3D non si mangia la memoria grafica (genesi-memoria-3d, con la controprova); 16/12: +2, Genesi — il visore legge una nuvola grande senza fermare la pagina (genesi-visore-lettore, con la controprova); 16/12: +2, Genesi — coi colori forzati si vede che cosa è acceso (genesi-colori-forzati, con la controprova); 16/12: +2, Genesi — un foro trascinato segue il dito su una volata grande (genesi-trascina-grande, con la controprova); 16/12: +2, Genesi — il visore della nuvola non ridisegna da fermo (genesi-visore-batteria, con la controprova); 15/12: +2, Genesi — ogni comando ha un nome a parole (genesi-nomi-comandi, con la controprova); 15/12: +2, Genesi — la scheda sulle griglie al limite (un foro, un foro per fila, due fori in fila), con la sua controprova; 14/12: +2, Genesi — «Leggi il consuntivo da Campo (organizzazione)», l'unico bottone che nessun banco premeva, con la sua controprova; 14/12: +2, Genesi — la Home dice quando le volate salvate non si leggono; 14/12: +2, Genesi — la colonna incollata nella tabella dei fori; 12/12: +2, Genesi — il visore si apre senza rete anche la prima volta; 11/12: +2, Genesi — il file del ritaglio del visore dice che cosa contiene; 11/12: +2, Genesi — il visore dice perché un modello glTF non si apre; 11/12: +2, Genesi — il catalogo degli esplosivi che non arriva non cambia l'esplosivo della volata; 11/12: +1, Genesi — la copia senza rete si registra anche a pagina veloce; 11/12: +2, Genesi — col segnale debole si apre in pochi secondi; 11/12: +3, Genesi — dopo un aggiornamento chi l'aveva già aperta la trovava ferma; 11/12: +2, Genesi — con lo spazio del dispositivo pieno un salvataggio che non riesce lo dice; 11/12: +3, Genesi — la foto da 24 megapixel sotto il tetto d'area di Safari su iPhone; 11/12: +2, Genesi — i nove «apri file» rispondono a un file sbagliato; 11/12: +2, Genesi — lo strumento «Piede» premuto davvero; 11/12: +2, Genesi — la tabella dei fori da tastiera, Esc abbandona la modifica; 10/12: +1, Genesi — la riga dei titoli della tabella dei fori a filo del bordo alto, controprova nuova; 10/12: +2, Genesi — i nomi ostili restano testo; 10/12: +2, Genesi — l'Approfondimento come le altre finestre; 10/12: +2, Genesi — il tasto «Indietro»; 10/12: +2, Genesi — il movimento ridotto; 10/12: +2, Genesi — il visore del rilievo sul telefono; 10/12: +2, Genesi — i dati salvati rovinati; 10/12: +1, Genesi — la tastiera dentro le finestre; 10/12: +3, Genesi — le finestre che si chiudono con Esc; 10/12: +2, Genesi — lo storico della riconciliazione; 10/12: +2, Genesi — la scritta del limite nella legge di sito; 10/12: +2, Genesi — la PPV oltre il limite nel confronto A/B; 10/12: +2, Genesi — la frase sulla qualità che aspetta; 10/12: +2, Genesi — il rilievo di deviazione dei fori; 10/12: +3, Genesi — la testata della tabella dei fori; 10/12: +2, Genesi — la scheda del foro e il tempo che non si sa; 10/12: +2, Genesi — l'import di una volata fuori dai limiti lo dice; 10/12: +2, Genesi — le etichette delle isocrone che non coprono i fori; 10/12: +2, Genesi — la finestra del relief che non corregge in silenzio; 10/12: +2, Genesi — nel 3D una carica o un banco assenti restano assenti; 10/12: +2, Genesi — il nome in alto a sinistra si legge sopra la scena 3D (sul cielo chiaro «DEEPWORK» era a contrasto 1,84 e «simulatore di volate» a 1,02: misurato sui pixel veri, perché i banchi del contrasto dietro il 3D non trovano niente), e la sua controprova; 09/12: +2, Genesi — a schermo un numero non va a capo senza la sua unità (quattro larghezze, tre stati: «58,0 / kg/foro» nel riquadro dell'obiettivo, «Ø102 / mm» nell'avviso del confronto spalla), e la sua controprova; 09/12: +2, Genesi — i cinque riquadri di risultato della pianta (obiettivo di pezzatura, confronto spalla, spalla per foro, rilievo deviazioni, import DXF) stanno nella colonna come il resto della schermata (a 1366 px quello dell'import DXF andava da bordo a bordo), e la sua controprova; 09/12: +2, Genesi — i campi del pannello dei parametri si toccano tutti anche in fondo (sul computer il pannello finiva sotto la barra del tempo), e la sua controprova; 09/12: +2, Genesi — il contorno assistito dei blocchi («🪄 Tocco»); 09/12: +2, Genesi — la misura della pezzatura dalla foto toccata davvero, col mouse e col dito: riferimento, blocchi, misure nel confronto, con la sua controprova)* *( 06/12: +2, Genesi — il report stampato su A4 non lascia un titolo da solo in fondo al foglio: stampato 27 volte spostando i salti pagina, con la sua controprova)* *( 06/12: +2, Genesi — i sei livelli del 3D (getti, frammenti, gonna, nuvola, cumulo, zona flyrock) premuti davvero a metà sparo: nessun banco li aveva mai toccati; con la sua controprova)* *( 06/12: +1, Genesi — controprova del «varco»: su iPhone SE la legenda delle quote entra fra la riga delle camere e la barra del tempo anche quando il respiro di 8 px non ci sta; il giro completo aveva trovato le camere del telefono alte 40 e a 8 px dal bordo)* *( 05/12: +2, Genesi — il 3D col telefono in orizzontale: modo «schermo basso», vista libera da 51 a 108 px sull'iPhone 12, nessun comando coperto)* *( 05/12: +1, Genesi — controprova a parte per «le legende stanno sotto i comandi»: col telefono in orizzontale la legenda delle quote copriva otto bottoni)* *( 05/12: +2, Genesi — popup del foro e legende del 3D: sul telefono stavano sotto la barra del tempo, sul computer la legenda dei raggi-X copriva «Modella fronte»)* *( 05/12: +2, Genesi — le quattro camere del 3D anche sul telefono: sotto i 760 px erano nascoste dal primo giorno del repository)* *( 05/12: +2, Genesi — bussola e scala del 3D sopra la barra del tempo: sul telefono stavano sotto la barra in basso, invisibili)* *( 05/12: +2, Genesi — il visore nuvola inquadra il modello nella parte libera: sul telefono il pannello è un foglio in basso e la camera si allontana quanto serve; prima a 320 × 568 copriva l'80 % della vista)* *( 05/12: +2, Genesi — gli elenchi della Home scorrono con la barra del core, 9 px invece dei 15 grigi di sistema; misurati con le barre accese, perché Playwright le nasconde a ogni altro banco)* *( 05/12: +2, Genesi — le caselle del Progetto 2D sulla stessa linea a 320, 390 e 430 px (a 320 «Errore al colletto» scendeva di 12 px), con la sua controprova; 05/12: +2, Genesi — le scorciatoie da tastiera del 3D (Spazio, frecce di un ritardo, R, camere 1–4, e che dentro un campo non tocchino la scena), con la sua controprova; 05/12: +2, Genesi — le nove nuvole LAS di laspy nel visore (col ritaglio aperto su tutto contava 116 punti su 120, e il file esportato perdeva i punti sul bordo), con la sua controprova; 05/12: +2, Genesi — il fronte 3D importato da un file scritto da trimesh (il GLB senza normali si disegnava nero; la frase contava 12 fori su 24), con la sua controprova; 04/12: +2, Genesi — la guida rapida del 3D (il «?»): a 320×640 il suo bottone «Chiudi» stava sotto la barra in basso, ora si legge e si chiude a tre larghezze, con la sua controprova; 03/12: +2, Genesi — la riconciliazione dice quanti fori sono in linea su quanti se ne possono giudicare (`genesi-riconciliazione-sintesi`, con la controprova); 03/12: +2, Genesi — dalla scheda di verifica si tocca il foro nominato e ci si arriva (`genesi-scheda-al-foro`, con la controprova); 03/12: +2, Genesi — la tabella dei fori e la pianta dicono la stessa selezione, nei due versi (`genesi-tabella-selezione`, con la controprova); 02/12: +2, Genesi — il foglio della volata non stacca un numero dalla sua unità a capo riga (`genesi-unita-a-capo`, con la controprova); 01/12: +2, Genesi — a scena ferma il 3D si disegna a riposo, `genesi-disegno-a-riposo.mjs` e la sua controprova; +2, Genesi — due fori trascinati uno sull'altro: la scheda volata e la scheda del foro lo dicono, `genesi-fori-che-si-toccano.mjs` e la sua controprova) *(30/11: +2, Genesi — la finestra «Approfondimento» (esplosivo, innesco) sopra la barra in basso; +2, Genesi — i bottoni dell'ispettore del foro («↺ calcolato», «allinea») e la loro controprova; 30/11: +1, Genesi — la controprova del banco delle camere del 3D, che ora guarda anche il telefono in verticale; 29/11: +2, Genesi — l'inclinazione dei fori nel 3D: il piede va verso la faccia libera, non dentro il banco (segnalato dal fondatore); prima Genesi — lo sparo nel 3D: il cumulo finisce dove finisce la roccia e la polvere non ha bordi (estetica delle volate, richiesta del fondatore), con la sua controprova; prima — stesso giorno — +2, Genesi — il tetto delle 50 volate (la 51ª faceva sparire la più vecchia senza dire quale), con la sua controprova; prima — stesso giorno — +2, Genesi — i file della Signature-hole (un'onda col tempo in secondi entrava come se fosse in millisecondi, con un PPV composito più basso), con la sua controprova; prima — stesso giorno — +2, Genesi — una frase detta con una finestra aperta si legge (il toast stava SOTTO le finestre: l'app rifiutava e non si vedeva perché), con la sua controprova; prima — stesso giorno — +2, Genesi — le misure del cumulo scritte a mano (le stesse sei misure davano due x50 diversi a seconda del separatore), con la sua controprova; prima — stesso giorno — +2, Genesi — il regolatore della qualità che misura solo il 3D (a disegno lento diceva «Qualità ridotta» anche sulla Home e sul progetto 2D, e abbassava il 3D da fuori), con la sua controprova; prima — stesso giorno — +2, Genesi — i tre numeri scritti a mano nella scheda del foro (un ritardo svuotato metteva il foro a 0 ms, «1.250» ms diventava 1,3), con la sua controprova; prima — stesso giorno — +2, Genesi — i referti scritti a mano nella Legge di sito (una distanza «1.250» m entrava come 1,25 m), con la sua controprova; prima — stesso giorno — +2, Genesi — i valori fuori limite nel pannello del 3D («✓ Volata generata» detto su un valore rifiutato, il vento che diventava zero), con la sua controprova; prima — stesso giorno — +2, Genesi — i valori fuori limite nei campi del progetto, digitati davvero (il messaggio diceva «il massimo è :» senza il numero; i campi interi rifiutavano in silenzio lasciando nel campo il valore rifiutato), con la sua controprova; prima — stesso giorno — +2, Genesi — la Riconciliazione usata davvero (l'oversize «12,5» che diventava 125 %, le percentuali impossibili che si salvavano, le unità sotto i campi), con la sua controprova; prima — stesso giorno — +2, Genesi — nessun comando resta sotto la barra in basso (Home, 2D, 3D e parametri, a tre misure di telefono: 121 comandi portati al centro e interrogati uno per uno), con la sua controprova; prima — stesso giorno — +2, Genesi — la riga «Impostazione» del confronto A/B dal percorso vero (virgole, «non leggibile» al posto di «Ønull», data dello scatto all'italiana), con la sua controprova; prima — stesso giorno — +2, Genesi — il primo avvio, provato col tocco vero a cinque misure (su telefoni bassi «Ho capito» stava sotto la barra in basso e non si poteva premere), con la sua controprova; prima — stesso giorno — +3, Genesi — i bottoni delle quattro finestre restano in vista sul telefono (piede fisso come nel core, due righe di bottoni, numero e unità sulla stessa riga), con le sue due controprove; prima — stesso giorno — +2, Genesi — le frasi dei ponti nella Home, scritte premendo i bottoni veri (genere giusto, e per Sentinella la data prevista), con la sua controprova; prima — stesso giorno — +2, Genesi — il visore dei rilievi (tendina dentro il pannello, virgole, la stessa unità per griglia e volume, suggerimento per le dita, e il percorso dal visore alla Home), con la sua controprova; prima — stesso giorno — +2, Genesi — i rilievi salvati nella Home (il volume con la sua unità, lo zero misurato, la data all'italiana), con la sua controprova; prima — 28/11 — +3, Genesi — il numero mostrato in un campo non cambia il progetto (carica, profondità, recettore, esplosivo totale: si tocca un altro campo e si rilegge), con le sue due controprove; prima — stesso giorno — +2, Genesi — le celle della tabella dei fori sul telefono (cinque caratteri senza tagli, a quattro larghezze), con la sua controprova; prima — stesso giorno — +2, Genesi — le volate salvate nella Home (nomi lunghi leggibili, nessuna riga senza nome), con la sua controprova; prima — stesso giorno — +3, Genesi — il pannello «Parametri» del 3D (in fondo ci si arriva a 5 larghezze × 4 altezze, e i numeri sono quelli del 2D), con le sue due controprove; prima — stesso giorno — +2, Genesi — nessuna parola del codice sullo schermo qualunque campo sia rovinato (27 campi in due modi), con la sua controprova; prima — stesso giorno — +2, Genesi — il ritardo che non si legge, con la sua controprova; prima — stesso giorno — +2, Genesi — nel pannello del 3D la mediana non si nega quando manca solo la curva, con la sua controprova; prima — stesso giorno — +2, Genesi — l'indice di uniformità che non si inventa (x20 e x80 con un ingresso illeggibile), con la sua controprova; prima — stesso giorno — +4, Genesi — la barra del tempo col dito e la qualità che si abbassa senza fermare lo sparo, ognuno con la sua controprova; 27/11: +2, il foglio di Genesi con la pianta e la tabella di tutti i fori, e la sua controprova; +3, la pianta di Genesi che si legge e si tocca sullo schermo vero, con le sue due controprove; +1, la controprova dei documenti senza pianta; +2, la colonna del Progetto 2D di Genesi e la sua controprova; 26/11: +2, il piano di carico foro per foro di Genesi e la sua controprova; 21/09, aggiunti anche i banchi su Genesi sulla timeline dello sparo — play/pausa/scrub — sulla modellazione 3D del fronte — trascinamento cresta/piede — sui quattro bottoni camera della scena 3D, sulla selezione di un foro nella vista Raggi-X, con la sua controprova per il difetto vero trovato e corretto (spegnere "Raggi-X progetto" con un foro selezionato lasciava il suo popup orfano), e sul cursore di trasparenza del fronte in vista Raggi-X)*.
⚠️ *Il primo avvio è tornato da 10 a **8** l'08/08, e non è un passo indietro:
le due prove aggiunte quel giorno chiedevano lo* stato finale *delle
rivendicazioni, che dove le Cloud Functions girano è di* `rebuildClaims` *e non
dello script. Sono diventate le* **7** *senza emulatore qui sopra, che guardano
il soggetto giusto — ciò che* `bootstrapOwner` **scrive** *— e girano ovunque.*
⚠️ *Dei quattro addendi dell'emulatore, l'08/08 ne sono stati **rimisurati
tre** — 75, 19 e 8 — lanciandoli davvero. Il quarto (**21** sulle funzioni)
resta **non verificato**: vuole l'emulatore delle funzioni, che in questo
contenitore non parte perché chiede la rete e la politica la nega. Il numero
era 58 e non 68 perché nessuno l'aveva più lanciato in casa: la suite delle
regole si lancia con* `firebase emulators:exec --only firestore --project
demo-deepwork "cd tests && node run.mjs"`.
*(⚠️ Il **4.031** conta nove suite (19/12: +2 sul Tocco che non riprende i blocchi già tracciati (`mascheraDaPoligoni`, `regioneDaTocco({ escludi })`); +1 sul contorno dei grani VERI contornati a mano (area esatta, e la semplificazione della pagina regge); +1 sui modelli in millimetri; +1 sui file in Unicode (UTF-16) letti come gli altri; +1 sui punti del topografo salvati da LibreOffice; +1 sul volume di un rilievo a passi grossi nella Home; +1 sulle superfici scritte da CloudCompare; +3 sul lettore dei punti in testo; +10 sul passo con cui un file scrive le coordinate (il PLY in testo di Open3D a passi di 10 m, un PLY in float, il LAS, il riquadro del visore); 18/12: +1 sulle facce di un PLY contate e dette nel visore, +1 sui CSV salvati da un foglio di calcolo nella codifica di Windows, +1 sul ritaglio .xyz di Genesi letto da Open3D e CloudCompare, +1 sui file .xyz, .xyzn, .xyzrgb, .pts e PLY scritti da Open3D, +1 su ogni bottone che nomina un tasto e lo dichiara in aria-keyshortcuts, 17/12: +1 sulle facce di un OBJ che chiamano un vertice che il file non ha, +1 sul tono d'errore di ogni messaggio di rifiuto della pagina, +1 sulla frase di un salvataggio non riuscito nell'organizzazione, +1 sulla frase del modello 3D che non si legge, una sola per il visore e il «Fronte 3D», +1 sulla ragione che il visore dà quando il volume del ritaglio non si calcola, +1 sulle frasi del visore dei rilievi quando da un file non esce nessun punto, +1 sui messaggi con avvisi che prendono l'ambra, +1 sulla pastiglia della qualità grafica, 16/12: +1 sulle righe che i due import CSV lasciano fuori, dette per numero e per cella, 16/12: +1 su «ogni bottone della pagina lo nomina un banco», 16/12: +1 sul LAS troncato o con l'intestazione rovinata, 16/12: +1 sul rifiuto dell'onda che resta nella finestra, 16/12: +1 sul resoconto dell'import dei referti che resta nella finestra, 16/12: +1 sul resoconto dell'import XML che resta sotto il bottone, 16/12: +1 sull'andata e ritorno del CSV della legge di sito, 16/12: +1 sulla volata JSON (carica e profondità di progetto illeggibili si dicono), 16/12: +1 su fraseCampiXmlIlleggibili (un campo del piano XML scritto ma illeggibile si dice), 16/12: +1 sul consuntivo da Campo (una carica reale scritta ma illeggibile non è «non registrata»), 16/12: +1 sul fronte 3D OBJ (passa da preShiftOBJ: precisione UTM e vertici rovinati), 16/12: +1 su preShiftOBJ (un vertice OBJ rovinato esce con le facce che lo usano, e si dice), 16/12: +1 su parseXYZ/parsePLY (le righe e i vertici senza coordinate si contano e il visore lo dice), 16/12: +1 su dxfLeggi (una linea con un estremo illeggibile e i vertici rovinati di una polilinea si dichiarano invece di sparire), 16/12: +1 su versoDaPiano (un foro senza ritardo in un piano XML non capovolge il verso di sparo), 16/12: +1 su ondaDaCsv (un buco nei campioni dell'onda non si stira, si rifiuta), 16/12: +1 su profiloDelFronte (i punti illeggibili della cresta si lasciano fuori e si contano), 16/12: +1 su campiIllegibili (un campo del file scritto ma illeggibile si dice), 16/12: +1 su ordineLungoIlFronte (una posizione illeggibile non mescola la skyline di una volata importata), 16/12: +1 sulle correzioni della seconda revisione del visore (GLB superato, lavoratore fermato e servito dallo stesso posto, punti ceduti), 16/12: +1 sugli indirizzi temporanei dei file liberati (foto, volata, ritaglio), 16/12: +1 sul lettore delle nuvole che lavora fuori dalla pagina, 16/12: +1 sull'OBJ grande letto una riga alla volta, 16/12: +1 sulla nuvola grande letta senza tenerla tutta in memoria (una nuvola da 5 milioni di punti chiedeva ~700 MB), 16/12: +1 sull'esito di ogni riga della scheda detto a parole e con un segno coi colori forzati, 16/12: +1 sui comandi accesi coi colori forzati (contorno di sistema e stato dichiarato a chi non vede), 16/12: +1 sul trascinamento di un foro su una volata grande (la scheda si rifà quando il gesto si ferma, non a ogni movimento), 15/12: +1 sulla fascia «sei senza rete» (sul dispositivo Genesi diceva «non viene salvato» mentre salvava), 15/12: +1 sui nomi dei comandi (le tendine «Esplosivo» e «Innesco» erano legate al bottone ⓘ: toccare la parola apriva l'approfondimento; diciannove bottoni-simbolo senza un nome a parole), 15/12: +1 su `requisitoMinimo` (la riga «Flyrock inverso» mostrava il minimo arrotondato al più vicino e giudicava sul minimo vero: «borr. ≥ 2,2 m» e «NON rispetta» a chi aveva scritto 2,2), 15/12: +1 su `cifreFedeli` (la riga della precisione di perforazione scriveva la spalla 3,25 come «3,3 m di progetto» e l'errore al colletto 0,05 come «0,050 m»), 15/12: +1 su `fraseTrattiRuotati`/`fraseTrattiScalati` (il messaggio di «Scala tratti» scriveva «×0,30» per un fattore 0,3048: ora il numero applicato, con le sue cifre), 15/12: +1 su `intervalloScritto` (due estremi scritti uguali sono un numero solo: «12,0» e «Qui vale», non «12,0–12,0» e «da 12,0 a 12,0»), 15/12: +1 sulla Home che non promette lo scambio col gestionale che non esiste (decisione 100), 15/12: +1 su `schedaForo3D` (un tempo che manca non è «0 ms», un valore che manca è «—» senza unità), 15/12: +1 su `nessunaFilaConDueFori` («Timing inter-foro» non si applica quando nessuna fila ha due fori), 15/12: +1 su `eAltri`/`tuttiI` (le frasi da uno: «e altri 1» → «e un altro», «tutti i 1 foro» → «l'unico foro»), 15/12: +1 su `fraseNessunForoLibero` (una volata di un foro solo con la sua carica: «Tutti i 1 foro ha» → «L'unico foro ha»), 15/12: +1 su `volataDaScena`, il `.volata.json` della scena 3D salito dalla pagina (ritardo nominale, valori propri, profondità illeggibile `null`, file contate sui fori che escono), 15/12: +1 sulla carica dei fori scritta come testo nel file della volata (`numeroDiFile`: «12,5» letto 12 da `parseFloat`), 15/12: +1 sul ritardo dei fori scritto come testo nel file della volata (`ritardoScritto`/`versoDellaScena`: un vuoto letto «0 ms» capovolgeva il verso di sparo, «17,5ms» diventava 175), 15/12: +1 sui due riferimenti della foto quasi alla stessa altezza (`misuraFotoFrammenti`: blocchi identici da 8 a 93 cm, e la scala negativa data a chi traccia), 15/12: +1 sul CSV dell'onda composita (`csvOndaComposita`, l'ultimo file che Genesi componeva nella pagina), 15/12: +2 sul file che Genesi consegna a Sentinella (`csvVolataPerSentinella`: lo componeva la pagina, nessuna prova sui documenti lo apriva; ora lo rilegge il lettore di Sentinella), 14/12: +1 sulla roccia che il conto ha usato (`rocciaUsata`: il foglio stampabile scriveva «UCS 0 MPa» o «UCS — MPa» accanto a previsioni fatte coi 100 MPa della litologia), +1 sull'angolo di lancio del cumulo, che la scheda scriveva fisso a 42° invece di leggerlo dal conto, +2 sulla finestra del relief, che era scritta tre volte (mappa, legenda, riga della scheda) e adesso è `finestraRelief`, +3 su due formule scritte due volte, adesso una (`kfFlyrock` per le due gittate, `rosinPassante` per i fini e la curva), +3 sulla curva KCO/Swebrec, che era scritta tre volte (scheda, riquadro del 3D, curva disegnata) e adesso è una sola regola del modulo, +3 sulla gittata inversa (borraggio e burden minimi dalla distanza ammessa), salita nel modulo come `flyrockInverso`, +1 sulla gittata del cumulo che non si stima più su una carica o una profondità assenti, +3 sulla forma del cumulo, salita nel modulo come `formaCumulo`, +3 sui numeri che partono per Sentinella, saliti nel modulo come `datiPerSentinella`, +4 sulla volata salvata, salita nel modulo come `istantaneaVolata` (con le 43 chiavi del file fissate: una che sparisce è un dato perso alla riapertura), +3 sul riquadro del consuntivo letto da Campo, salito nel modulo come `riconCampoHtml` (e una frase che diceva «qui sotto» per righe che stanno sopra), +4 sulla tabella foro per foro progetto contro consuntivo, salita nel modulo come `riconForiHtml`, +5 sulla curva granulometrica, salita nel modulo (dove disegna le tacche, l'asse logaritmico, le curve sovrapposte), +7 sulla banda d'incertezza della perforazione, salita nel modulo come `simulaPerforazioneDi`, +1 sulla scelta delle costanti della PPV prevista (legge di sito al 95%, se no litologia), +2 sul numero di un foro deciso in un posto solo (era ricopiato quattordici volte), +2 sulla copia del progetto che «Annulla» conserva e rimette, +2 su `jitterGeo` e `worldJitter`, +2 sulle due funzioni del fronte del 3D salite dalla pagina nel modulo, +1 sulle volate illeggibili, +1 sulla colonna incollata, +1 sul lettore dei numeri condiviso; 11/12: +1 sul file del ritaglio che dice che cosa contiene, +1 sul .pts di Leica, +1 sulle normali che non diventano un colore, +1 sul CSV di Excel in italiano letto giusto, +1 sull’OBJ senza facce letto come nuvola, +1 sul visore che dice perché un glTF non si apre; +1 con lo spazio del browser bloccato; +1 con lo spazio del dispositivo pieno che fa sollevare la porta di Genesi; 10/12: +1 con `elencoNumeriFori`, +1 coi punti della cresta senza quota, +1 col nome del file del composito, +1 con il file a virgole non ambiguo della legge di sito, +1 con `puntiMinMax`, +1 con `timbroRiconciliazione`, +1 con `nomeRiconciliazione`/`realeScritto`, +1 con `postoMenoAffollato`, +1 con `ritardiAManoDaPiano`, +1 con `ragioneMagliaDaPiano`, +1 con `passoDellaScena`, +1 con `rigaDellaScena`, +1 col formattatore tenuto da parte, +1 con `nomeSequenza`, +1 col tempo di ogni foro nel DXF, +1 con la stima di Devine giudicata nella Signature-hole, +1 coi pezzi staccati delle isocrone, +1 con le etichette delle isocrone che non coprono i fori, +1 col passo della griglia scritto «0,25», +1 con i limiti delle caselle uguali a quelli del codice, +1 con inclinazione e colonna d'acqua assenti che non diventano zero; 09/12: +1 con `legaUnita` salita a funzione esportata, +1 con `bloccoSulBordo`, +5 con il contorno assistito dei blocchi, +1 con la sua lisciatura sulla grana; +1 con la provenienza dell'x50 reale, `descriviX50Da`; ricontato il 01/12, 06/12: +1 con «finestra» al posto di «modale» nelle stringhe a schermo; 06/12: +1 con la distanza scalata scritta «m/√kg»; 06/12: +1 con la carica automatica che nomina il campo mancante (`caricaAutoSenzaConto`); +1 il 02/12 con «@ 25 Hz» unito anche nella finestra verso Sentinella (`normaSenzaACapo`), +1 con le letture del sismografo «non scattato» contate a parte (`cellaNonScattata`), +1 con la quota d'urto in una funzione sola (`quotaShockDaVod`), +1 con il periodo dei referti anche sul foglio e sulla scheda (`frasePeriodoReferti`), +1 con il periodo dei referti della legge di sito (`periodoReferti`), +1 con le colonne di velocità dichiarate nella legge di sito (`pScelte`), +1 con l'asse 3D dei fori nel DXF (livello `FORI_3D`), +1 prima con le frecce di primo movimento accanto alle isocrone (`frecceDiPrimoMovimento`), +3 con lo snap all'incrocio di due linee (`intersezioniDisegno`), +2 con quello alla perpendicolare (`piediPerpendicolari`), +2 con l'interruttore «Ortogonale» (`puntoOrtogonale`), +1 con la guida rapida del 3D che dice i gesti del dito sul telefono, +1 con annulla e ripeti che vanno a capo insieme, +1 con la tendina dell'esplosivo del 3D su una riga sua, +1 con le tendine lunghe del Progetto 2D a tutta riga, +1 con «Carica 3D» del visore alto 44 px, +2 con i fori che si toccano (`foriCheSiToccano`); il 30/11 +1 con «Timing inter-fila» che con una fila sola non giudica (`unaFilaSola`), +1 con la riga in cima alla scheda del foro (unità attaccata al numero, tempo mancante «—»), +1 con gli accenti del catalogo esplosivi e dei consigli KPI di Genesi (nessun «piu», «densita», «sull ultimo» nei testi mostrati), +3 con la polvere del 3D che prende il colore della roccia (`tintaPolvere`), +3 con lo snap al punto medio della pianta di Genesi (`puntiMediDisegno`, `puntoSnapDisegno`, e un vertice senza coordinata non è più un aggancio sull'origine), +1 con la freccia della sequenza di Genesi che per V-cut e box parte dal centro (`versoDellaSequenza`), +1 con l'apertura della camera del 3D di Genesi sul telefono (`aperturaCamera`), +1 con le tre funzioni pure di Genesi salite nel modulo (`badgeValidatore`, `_dxfBilancioHtml`, `_borraggioTroppoLungo`), +1 con V-cut e box che partono da 0 ms, +2 con le due decisioni del fondatore sulla sequenza di Genesi («riga per riga» col ritardo tra fori, diagonale col primo foro a 0 ms), +2 con il tetto delle 50 volate di Genesi, +1 con le misure del cumulo scritte a mano in Genesi, +1 con le frasi dei ponti nella Home di Genesi, +2 con la riga dei rilievi salvati nella Home di Genesi, +1 con le tendine di Genesi che mostrano il valore del progetto, +1 con i campi di Genesi riletti uguali (`decimaliFedeli`), +1 con le celle della tabella dei fori di Genesi sul telefono, +1 con la riga della volata salvata nella Home di Genesi (`rigaVolataSalvata`), +1 con gli strumenti del pannello 3D di Genesi, +1 con il riquadro e il pannello del 3D di Genesi, +1 con la frase della capienza di Genesi nel modulo (`capienzaFrase`), +1 con la precisione dell'innesco nel 3D di Genesi, +1 con la classe di brillabilità di Genesi (`classeBrillabilita`, `fattoreRocciaSenzaConto`), +1 con la simulazione di Genesi che non parte senza i tempi (`nonSimulaSenzaTempi`), +1 con le righe dei ritardi nella scheda di Genesi (`ritardiDellaScheda`, `scatterDellaVolata`), +1 con la sequenza di Genesi che non inventa i tempi (`ritardiDellaSequenza`), +1 con i lettori della mediana nel pannello del 3D di Genesi, +1 con la mediana di Genesi che resta quando manca solo la curva, +1 con la prova «a tappeto» sui campi illeggibili di Genesi, +1 con l'indice di uniformità di Genesi in un posto solo (`indiceUniformita`), +2 con i numeri della volata di Genesi saliti nel modulo (`kpiVolata`), +1 con la prova sugli import che la pagina di Genesi non usa, +1 con la stima della gittata di Genesi salita nel modulo, +1 con `micDaMostrare` di Genesi salita nel modulo, +1 con il foglio stampabile di Genesi composto dal modulo, +1 con il CSV della scheda volata di Genesi composto dal modulo; il 27/11, +1 con le righe del piano di carico di Genesi preparate dal modulo, +1 con il CSV del confronto A/B di Genesi composto dal modulo, +1 con il CSV della legge di sito di Genesi composto dal modulo, +1 con il bottone «MIC» sulla tela di Genesi, +1 con il fondo arancio ai fori della MIC sulla pianta del foglio di Genesi, +1 con le cariche nel tempo sul foglio di Genesi, +1 con la MIC di Genesi che dice quali fori la formano e quando, +1 con il foglio di Genesi che porta la pianta e la tabella dei fori, +1 con la vista della pianta di Genesi che si ingrandisce, +1 con la disciplina dei tocchi sulla pianta di Genesi, +4 con la pianta di Genesi misurata in px di schermo, +2 con la parola del campo e la frase sulla tela dove la pianta non è disegnabile, +1 con la guardia sui documenti senza pianta, +2 col lettore PLY provato su file scritti da un altro programma, +1 con la riga dello storico che dice i fori con valori loro, +1 col confronto A/B che dice i fori con valori loro, +1 col piede dei fori nel DXF, +1 con la gittata sul foro tipo dichiarata, +1 col rientro del file di scambio, +1 col report che elenca i fori con valori loro, +1 con l'inclinazione per foro [F6b], +1 con le spline di un DXF, +1 con le ellissi di un DXF, +1 coi blocchi inseriti di un DXF, +2 con le nuvole LAS/LAZ scritte da laspy, +1 col diametro per foro [F6], +1 con la carica che non entra nel foro, +2 col piano d'innesco XML foro per foro [F5], +1 con la tabella dei fori [F4], +3 col comando che dà a un foro carica, profondità e borraggio suoi [F3], +1 coi metri perforati veri, +1 con volume e consumo specifico per foro, +2 col campo «Esplosivo totale» a due versi e la maglia che si rigenera solo se cambia la geometria, +1 con la carica totale vera nel report e nella scheda volata, +1 con la carica massima per ritardo che somma le cariche vere dei fori, +2 con la prima fetta del progetto foro per foro di Genesi, +2 col lettore DXF di Genesi rimisurato contro file scritti da un CAD e +1 coi lettori di sismografo e sonda che rifiutano col nome ciò che non è il loro formato; prima, il 19/09: dal sesto giro 3172→3177, dal settimo (Terra/Campo) 3177→3178, dall'ottavo (Deepwork ID/Terra) 3178→3180, dal dodicesimo (Sentinella) 3180→3181, dal quattordicesimo (Campo) 3181→3183, dal quindicesimo (Scudo) 3183→3184, dal sedicesimo (Genesi, G48) 3184→3190, dallo stesso giro (Genesi, G49) 3190→3193, dallo stesso giro (Genesi, G50) 3193→3197, dallo stesso giro (Genesi, G51, input relativo/polare) 3197→3204, dallo stesso giro (Genesi, G52, esito della detonazione) 3204→3206, dallo stesso giro (Genesi, G53, semaforo di sintesi prima di esportare) 3206→3207, dallo stesso giro (Genesi, G54, limite dello stack di annulla) 3207→3208, dallo stesso giro (Genesi, G55, misfire nel report stampato) 3208→3209, dallo stesso giro (Genesi, G56, guida di allineamento sul trascinamento di un foro) 3209→3210, dallo stesso giro (Genesi, G56b, l'annulla premuto a metà di un trascinamento) 3210→3211, dallo stesso giro (Genesi, G56c, `relief=null` distingue il primo della zona da un vicino fuori dalla distanza di adiacenza — trovato con una verifica diretta sugli export, non da un agente) 3211→3213, dallo stesso giro (Genesi, G56d, stessa causa su `innescoSuMaglia` — un foro senza nessun raccordo che lo raggiunga spariva dalla rete di innesco come se fosse il primo della volata) 3213→3214, dallo stesso giro (Genesi, G57, `trattiRuotati` — seconda trasformazione CAD) 3214→3220, dallo stesso giro (Genesi, G58, `trattiScalati` — terza trasformazione, scala DALL'ORIGINE non dal centroide: un errore di unità sbaglia ogni coordinata della stessa proporzione, compreso il centroide, quindi scalare attorno a lui lascia la geometria lontanissima dai fori vicino allo zero — misurato prima di scriverla così) 3220→3227, dallo stesso giro (Genesi, G59, `deviazioneStatistiche` — media e massima della deviazione RADIALE di perforazione [`Math.hypot(dx,dy)`, non dx/dy col segno: quel segno dipende dalla convenzione di assi del rilievo boretrack, ancora non confermata], segnalata dalla ricerca del 19/09 come mancanza reale rispetto al QC statistico di JKSimBlast, verificata prima con un `grep` per nome — zero righe) 3227→3229, dallo stesso giro (Genesi, correzione di `syncTrattoUI` trovata da `genesi-snap-estremo.mjs` G48: Ruota/Scala tratti restavano visibili mentre si disegnava ancora un tratto, spingendo la tela sotto la barra di navigazione fissa — 40 px bastavano a far cadere il clic di chiusura del tratto sull'icona della barra) 3229→3230; il 26/11 3230→3241→3249→3250→3251→3252→3253→3254→3255→3256→3257→3258→3259→3260→3262→3266→3267→3268→3269→3270→3271→3272→3273→3274→3275→3276→3277→3278→3279→3280→3281→3283→3284→3285→3286→3287→3288→3289→3290→3291→3292→3293→3294→3295→3296→3297→3298→3299→3301→3302→3303→3305): il giro completo ne esegue **4955** (19/12: +1 dal banco nuovo del contorno visibile; +2 sul Tocco che non riprende i blocchi tracciati; +1 sul contorno dei grani veri; +2 dalla seconda misura sulle foto vere e dal suo lettore; +2 dai campioni di foto vere e dalla misura del Tocco su di esse; +1 sui modelli in millimetri; +1 sui file in Unicode (UTF-16); +1 sui punti del topografo salvati da LibreOffice; +1 sul volume di un rilievo a passi grossi nella Home; +1 sulle superfici scritte da CloudCompare; +1 sugli import del banco nuovo del visore che dice quanto valgono le coordinate del file; +3 sul lettore dei punti in testo (la virgola seguita da uno spazio, l'intestazione Punto/Nord/Est/Quota, la terza colonna che non è una quota); +10 sul passo con cui un file scrive le coordinate (anche l'OBJ di Open3D, il «Fronte 3D», il volume e il file del ritaglio, il PLY di CloudCompare); 18/12: +1 sugli import del banco nuovo dei tocchi che rispondono, +1 sugli import del banco nuovo del primo ingresso nel 3D, +1 in run-pointcloud sulle facce di un PLY, +1 in run-kpi sui CSV nella codifica di Windows, +2 in import-esistenti sui due script nuovi dei campioni del ritaglio, +1 in run-pointcloud sul ritaglio letto da Open3D e CloudCompare, +1 sugli import del banco nuovo della tinta dei modelli, +1 in run-pointcloud sui file scritti da Open3D, +1 sugli import del banco nuovo della voce dei cursori, +1 sugli import del banco nuovo del cursore del ritaglio, +1 sugli import del banco nuovo dello stesso file nel visore, +1 sui bottoni che dichiarano il loro tasto in aria-keyshortcuts, +1 sugli import del banco nuovo dei tasti della pianta, +1 sugli import del banco nuovo del file trascinato sul visore, +1 sugli import del banco nuovo dei tasti sotto le finestre; ricontato il 17/12: +1 sulla prova del tono che legge anche le frasi con un apostrofo sfuggito, +1 sul tono d'errore di ogni messaggio di rifiuto della pagina, +1 sulla frase di un salvataggio non riuscito nell'organizzazione, +1 sulla frase del modello 3D che non si legge, una sola per il visore e il «Fronte 3D», +1 sulla ragione che il visore dà quando il volume del ritaglio non si calcola, +1 in run-pointcloud sulle frasi del visore quando non esce nessun punto, +1 in run-kpi sui messaggi con avvisi in ambra, +1 da un banco nuovo nel giro (margini dei pannelli), +1 da un banco nuovo nel giro (righe del rilievo), +1 da un banco nuovo nel giro (tendine intere), +1 da un banco nuovo nel giro (provenienza dei referti), +1 da un banco nuovo nel giro (griglia del Progetto 2D), +1 da un banco nuovo nel giro (elenchi della Home), +1 sulla pastiglia della qualità grafica, +1 sulle righe che gli import CSV lasciano fuori, +1 da un banco nuovo nel giro (righe scartate nel visore), +1 sugli indirizzi temporanei liberati, +1 da un banco nuovo nel giro, +1 sul lettore delle nuvole fuori dalla pagina, +1 dal modulo nuovo nel censimento delle funzioni mai usate, +1 da un banco nuovo nel giro, +1 sull'OBJ grande, +1 sulla nuvola grande, +1 sull'esito delle righe della scheda a parole, +1 sui comandi accesi coi colori forzati, +1 da un banco nuovo nel giro, +1 sul trascinamento su una volata grande, +1 da un banco nuovo nel giro, +1 da un banco nuovo nel giro, +1 sulla fascia senza rete, +1 da un banco nuovo nel giro, +1 sui nomi dei comandi, +1 su `requisitoMinimo`, +1 su `cifreFedeli`, +1 sulle frasi di «Ruota/Scala tratti», +1 sulla minuscola dopo il punto nei documenti di Genesi, +1 sul ritorno dal visore nuvola, +1 su `volataDaScena`, +1 su `fraseNessunForoLibero`, +1 su `eAltri`/`tuttiI`, +1 su `nessunaFilaConDueFori`, +1 su `schedaForo3D`, +1 sulla Home e +1 su `intervalloScritto` in run-kpi; +1 in run-kpi sulla carica scritta come testo; +1 in run-kpi sul ritardo scritto come testo; +1 in run-kpi sui riferimenti della foto; +1 in nomi-liberi sul `c` avanzato (parametri con uno scope); +1 in run-kpi sull'onda composita; +2 in run-kpi sul file per Sentinella; +1 in documenti-dimostrazione sulla cella mozza; 14/12: +1 sulla roccia che il conto ha usato; +1 con le costanti della PPV; +2 col numero del foro in un posto solo; +2 con la copia di «Annulla»; +2 con `jitterGeo` e `worldJitter`; +2 con le due funzioni del fronte del 3D; +2 con le volate illeggibili; +2 con la colonna incollata; +1 sul lettore dei numeri condiviso; il 12/12: +1 col visore senza rete; l'11/12: +2 col file del ritaglio; +1 col .pts di Leica; +1 con le normali che non sono un colore; +1 col CSV di Excel in italiano; +1 con l’OBJ senza facce; +2 col glTF illeggibile nel visore; +1 col banco del catalogo mancante; +1 col banco dell'aggiornamento; +1 con lo spazio bloccato; +2 con lo spazio pieno, una prova e un banco; +1 col banco della foto grande; +1 col banco dei file sbagliati; 10/12: +1 col banco della PPV nel confronto; +1 col banco della qualità che non copre; +1 col banco del rilievo di deviazione; +1 con `ritardiAManoDaPiano`; +1 con `ragioneMagliaDaPiano`; +1 con `passoDellaScena`; +1 con `rigaDellaScena`; +1 col banco della testata della tabella; +3 col formattatore, i nomi delle sequenze e il tempo del foro; +1 col banco dell'import fuori dai limiti; +8 col livello TEMPI del DXF e il suo campione letto da ezdxf; +1 con Devine nella Signature-hole; +1 coi pezzi staccati delle isocrone; +2 con le etichette delle isocrone; +1 col passo della griglia; +1 coi limiti delle caselle; +1 col banco della finestra del relief; +1 con inclinazione e colonna d’acqua assenti, +1 col banco dei valori assenti nel 3D, che un controllo conta fra i file; 09/12: +4 con la misura assistita da foto, 4691 a finestra montata nella pagina, 4692 con la provenienza dell'x50 reale, 4698 col contorno assistito (+6: cinque prove nuove in run-kpi, una in un'altra suite; 4700 con la lisciatura sulla grana e la misura sul cumulo sintetico, 4701 dopo il banco nuovo del pannello, 4702 coi blocchi tagliati dal bordo, 4703 col banco nuovo dei riquadri nella colonna, perché una suite conta i file; 4705 con `legaUnita` e il banco delle unità a schermo; il 10/12 4706 col banco del nome sopra la scena); il 06/12: +1 col banco nuovo del report stampato, perché una suite conta i file; +1 con «finestra» al posto di «modale» nelle stringhe a schermo; 06/12: +1 con la distanza scalata scritta «m/√kg»; 06/12: +1 con la carica automatica che nomina il campo mancante (`caricaAutoSenzaConto`); 06/12: +1 perché una suite conta i file e ne è nato uno, `genesi-livelli-3d.mjs`; 05/12, +6 perché una suite conta i file e ne sono nati sei, `genesi-home-barra-elenchi.mjs`, `genesi-visore-inquadra.mjs`, `genesi-hud-telefono.mjs`, `genesi-camere-telefono.mjs`, `genesi-hud-legende.mjs` e `genesi-schermo-basso.mjs`; 03/12, +1 perché una suite conta i file e ne è nato uno, `genesi-riconciliazione-sintesi.mjs`; +2 perché una suite conta i file e ne sono nati due, `genesi-tabella-selezione.mjs` e `genesi-scheda-al-foro.mjs`; il 01/12, +1 perché una suite conta i file e ne è nato uno, `genesi-disegno-a-riposo.mjs`; +1 con le frecce di primo movimento (`frecceDiPrimoMovimento`); +1 perché una suite conta i file e ne è nato uno, `genesi-bersagli-misura.mjs`; il 30/11, +1 con il documento del piano sulla fisica dello sparo, +1 con la fila sola, +1 con la riga della scheda del foro, +2 con la prova degli accenti del catalogo esplosivi, +1 con `versoDellaSequenza`, +1 con `aperturaCamera`, +1 con le tre funzioni pure di Genesi salite nel modulo; il 29/11, +3 per le decisioni sulla sequenza di Genesi; +1 per il file nuovo `genesi-inclinazione-3d.mjs`; prima il 28/11 — due sono i due banchi nuovi di Genesi, che `import-esistenti` conta come file —, coi 47 comandi tutti a posto — i quattro nuovi sono il disegno DXF e il piano d'innesco XML di Genesi letti da un altro programma, con le loro controprove — non lo si insegue a mano, lo stampa `giro-node.mjs` ogni volta che gira, e i documenti si correggono su quel numero, mai il contrario; i cinque banchi nuovi di Genesi — timeline dello sparo (play/pausa/scrub), modellazione 3D del fronte (trascinamento cresta/piede), i quattro bottoni camera, la selezione di un foro nella vista Raggi-X con la sua controprova, e il cursore di trasparenza del fronte in vista Raggi-X — sono banchi del BROWSER e contano nei 463 banchi sorvegliati altrove, non in queste 4336).
⚠️ **E L'«OSCILLA» SCRITTO QUI ERA UN FALSO ALLARME, RISOLTO LO STESSO GIORNO.** Il 4046→4091→4092 misurato nel pomeriggio non era instabilità: era il confronto fra un numero scritto nei documenti da un commit PRECEDENTE e una misura fresca presa dopo che il codice era già cambiato nel frattempo — la stessa causa del «non c'è» scaduto, applicata a un totale invece che a un verdetto. Tre lanci consecutivi sullo STESSO commit invariato hanno dato 4092 tutte e tre le volte. Il numero cambia SOLO quando cambia il codice che conta (una prova aggiunta o tolta), non da un lancio all'altro a parità di commit — e da
oggi quel numero **lo stampa il giro** — `node apps/deepwork-id/tests/giro-node.mjs`,
riga «Asserzioni eseguite dal giro». Le altre suite contano **file** invece che
casi — crescono da sole quando nasce un file — e fra i comandi ci sono le
**controprove**, che sono asserzioni vere ma su un difetto messo apposta:
per questo il numero da citare resta il primo.
⛔ **Fino al 09/08 questo secondo numero era DERIVATO a mano** («era 2.663
l'08/08 e questa unità ha aggiunto un caso»), e diceva **2.728** dove il vero è
2.757. Un conto che si muove da solo va derivato da un **comando**, non
ricopiato — ed è la stessa ragione per cui la riga qui sopra era rimasta ferma a
2.251 e 2.474 mentre il titolo era già aggiornato: il controllo sorveglia il
**totale**, non la prosa che lo spiega.
⚠️ E il giro lo stampa **col suo denominatore**: 27 comandi su 40 hanno una riga
da sommare (misura del 15/09, dopo aver corretto un difetto in `numeri-nei-documenti.mjs`
che lo teneva fuori: la sua riga di verdetto non veniva letta quando falliva),
e gli altri **13 sono nominati** — non vuol dire che non abbiano
provato niente, vuol dire che quel conto non li vede.)*
E **1053 funzioni pure su 1053** delle sei app sono chiamate per nome dalle prove
*(ricontato il 18/09 con `copertura-funzioni.mjs`, dopo le unità della giornata)*:
tutte al 100%. Vuol dire che non ne resta nessuna che nessuno ha ancora
guardato — non che siano provate *bene*, che è un'altra domanda.
✅ *E quella rinuncia era falsa, come misurato il 13/08 e rimisurato il 05/09 in
questo contenitore: l'emulatore delle funzioni parte — mancava* `npm ci` *nella
cartella* `functions`*, non la rete. In un solo* `emulators:exec --only
firestore,auth,functions`*: 81 + 19 + 8 + 21, tutti verdi.*

⛔ **Delle sei app**, appunto: **Genesi non ha un modulo dati** e le sue 192
funzioni stanno dentro la pagina, dove `node` non arriva. Il 100% è vero per
quello che guarda, e dal 01/08 il censimento lo dice da sé invece di lasciarlo
intendere.
⏱️ *17/12: questa riga è dell'agosto e oggi non è più vera. Genesi ha il suo
modulo dati (`apps/genesi/genesi-data.js`): le funzioni che decidono i numeri
sono uscite dalla pagina una per una, `node` le prova, e il censimento della
copertura le conta insieme alle altre — tutte provate (il conto, aggiornato, è
in `docs/DEVELOPMENT.md`). Nella pagina restano disegno e collegamenti, che
provano i banchi del browser.*

Le prove sulle funzioni delle app sono passate da **433 a 971 in una giornata**,
e non sono prove di forma: hanno fatto emergere **otto difetti veri** — fra cui
un grafico del core che mostrava la produzione del mese sbagliato, un ruolo di
sicurezza obbligatorio che risultava coperto da una persona non più in azienda,
e una misura del sismografo che spariva dal report per l'ente.

⚠️ **Le suite girano anche con l'orologio del cliente** (`TZ=Europe/Rome`), non
solo con quello del contenitore, che è a Greenwich. La differenza non è teorica:
tre punti del prodotto sbagliavano il giorno **ogni giorno**, e in UTC erano
tutti verdi.

Ognuno ha la sua **controprova**: si rimette il difetto e si pretende che il
controllo fallisca.

⚠️ **E il 01/08 si è scoperto che non basta.** La regola che vieta i dialoghi
del browser aveva la sua controprova, e passava — ma quella controprova
guardava **tre superfici a un punto ciascuna**. Rimettendo il difetto in tutti
i punti difficili, **764 iniezioni su 1030 non venivano viste**: la regola era
cieca su gran parte del codice, core compreso, mentre diceva «a posto». La
lezione è entrata nelle regole di lavoro: *una controprova va misurata anche
nella sua **copertura**, non solo nel suo esito.* Sapere fallire in un punto
non dimostra niente sugli altri mille. Tutte le regole sono state rifatte così,
e adesso ognuna **stampa quante superfici e quanti punti ha davvero toccato**.
*(Le 106 con l'emulatore il 31/07 non hanno potuto girare in questo ambiente:
la rete di lavoro blocca una chiamata che l'emulatore fa all'avvio. Il numero
qui sopra è contato sui file, non su un'esecuzione di oggi — e questa
distinzione va tenuta, perché «contate» e «passate» non sono la stessa cosa.)*

### Il 1º agosto, in quattro righe: i controlli che non guardavano

Una giornata sui **controlli**, non sulle funzioni. Serve saperlo, perché sullo
schermo non si vede niente di nuovo — e proprio per questo va raccontata.

- **Una regola era cieca, e diceva di stare bene.** Quella che vieta le
  finestrelle grigie del browser (`alert`, `conferma`) — vietate perché su
  Android compaiono incollate in cima e il bottone che cancella è
  indistinguibile da quello che annulla. Aveva la sua verifica, e passava. Ma
  la verifica guardava **tre pagine in un punto ciascuna**: rimettendo il
  difetto in tutti i punti difficili, **764 volte su 1030 non veniva visto**.
  Adesso la verifica è a tappeto, e ogni controllo **dice quanti punti ha
  guardato davvero**. Un «nessun problema» ottenuto senza guardare niente è la
  bugia più costosa che ci sia in un programma.
- **«La pagina si apre» non voleva dire «l'app funziona».** Spegnendo il
  programma di ogni app, la verifica passava lo stesso su nove pagine su nove:
  guardava quanta roba c'è in pagina, e la struttura delle app è scritta a
  mano nel file, quindi c'è comunque. Adesso si controlla un segno che
  **solo il programma acceso** può lasciare.
- **Un messaggio ne cancellava un altro.** In tre app l'esito delle
  esportazioni veniva scritto sopra la riga che dice se stai lavorando sui
  **dati veri** o su dati di prova: dopo il primo export quella conferma non
  tornava più. Ora ogni comando ha il suo posto dove parlare.
- **I documenti: l'indice ne citava 26 su 46.** Fuori c'erano tutte e dodici le
  ricerche e i due documenti sull'estetica. Sistemato, e verificato anche il
  contrario — nessun nome citato punta a un file che non esiste.

Una cosa **non** fatta, e volutamente: si è misurato se i messaggi d'errore
delle app dicono «e adesso cosa faccio», su 127 messaggi letti uno per uno. La
risposta è che **vanno già bene**, quindi non è stato riscritto niente.
Riscrivere messaggi che funzionano per far vedere del lavoro fatto è il
contrario di quello che serve.

### Il 31 luglio, in quattro righe: caricare e ri-caricare i dati

Una giornata sola su una cosa sola — **far entrare i dati del cliente e poterli
riportare fuori** — perché è il primo giorno del pilota, ed è lì che un
prodotto fa bella o brutta figura.

- **Il doppione dentro il file.** Se lo stesso lavoratore, prodotto o mezzo
  compare due volte nello **stesso** file, adesso entra **una volta sola**, in
  tutte le app. Prima entrava due volte, e il caso non era teorico:
  l'esportazione di Scudo scrive una riga per ogni scadenza, quindi
  ri-caricare il proprio file faceva comparire **tre volte lo stesso
  lavoratore**.
- **Il file esportato si ri-carica davvero — ma solo sette.** Provati uno per
  uno mandandoli dentro l'app: squadre, gare, listino, magazzino ricambi,
  anagrafica, registro infortuni, ricettori. Tutti gli altri file che le app
  scaricano sono **prospetti** per il commercialista o per l'ente e **non**
  sono una copia di sicurezza: il documento lo diceva, ed era falso per più
  della metà. Ora è corretto, ed è la **decisione 12**.
- **Un bottone di Conti non faceva niente.** Due bottoni avevano lo stesso
  identificativo, e cliccando «Esporta listino» non succedeva nulla. Trovato,
  corretto, e chiuso con un controllo automatico che d'ora in poi lo vede.
- **Il file sbagliato non entra più.** Ri-caricando nel listino il file dei
  *prezzi convertiti* entravano tutti i prodotti a **prezzo zero** con l'IVA
  sbagliata, senza un avviso. Adesso non entra niente e l'app dice quale file
  serve.

**Due cose che aspettano una tua decisione**, nuove rispetto al 23:
`docs/REVISIONE_SICUREZZA_202607.md` (l'isolamento fra aziende tiene ed è
provato; dentro l'azienda, invece, tutti possono tutto) e
`docs/PERCHE_DEEPWORK_E_GENESI.md` (la frase da dire quando ti chiedono perché
esistono tutti e due).

---

## ⚠️ Aggiornamento del 9 agosto — i numeri che dicevano una cosa tranquilla senza aver misurato niente

C'è una regola del prodotto che vale per tutte le app: **quando un dato manca,
l'app deve dirlo, non tirare a indovinare.** Un numero rassicurante dove nessuno
ha misurato niente è peggio di nessun numero, perché nessuno va a
controllarlo.

Oggi quella regola è stata applicata a **Genesi**, e ha trovato tre numeri che
la violavano — tutt'e tre fra quelli con cui si decide se una volata si può
sparare:

- **la carica massima che parte insieme.** Su un progetto senza fori disegnati
  l'app rispondeva la carica di **un solo foro**: il valore più basso possibile,
  quindi la vibrazione prevista più tranquilla. Nei numeri: **3,28 mm/s invece
  di 23,95**, sette volte più bassa. Adesso dice «non calcolabile» e spiega
  perché.
- **la carica totale e il costo.** Con la carica per foro illeggibile il foglio
  scriveva «0 kg» e un costo **più basso del vero** — cioè un margine più alto
  di quello reale. Adesso il costo non calcolabile si dichiara: gli addendi che
  si possono ancora contare restano contati, e manca solo quello che manca.
- **la pezzatura prevista** (quanto vengono grossi i blocchi). Sbagliava in
  **due direzioni opposte sullo stesso schermo**: il consumo specifico scriveva
  «0,00 kg/m³», che rassicura, e la pezzatura passava da 27 a **97 cm**, che
  allarma.

⛔ **E la cosa più importante è arrivata dopo.** Sistemate tutte e tre, si è
scoperto che **bastavano due clic per rimetterle a inventare**: aprendo una
volata con un valore illeggibile e toccando **un campo qualunque** — anche uno
che con la carica non c'entra niente — l'app rimetteva **5 kg per foro** al
posto del «non calcolabile», senza nessun avviso. Una difesa che si spegne così
non è una difesa. Adesso un campo il cui valore non si legge **resta vuoto** e
l'app lo **dice per nome** quando apri la volata.

⚠️ **Quello che resta da fare, detto chiaro**: la stessa cosa vale ancora per la
**geometria** (spalla, spaziatura, profondità) e per altri dodici campi — ci sto
lavorando. E per due valori del **recettore** delle vibrazioni l'invenzione va
nella direzione che *allarma* invece che rassicurare: sono meno pericolosi, ma
restano invenzioni.

E in **Scudo** sono state corrette due tendine che sul telefono si leggevano a
metà: una diceva «— nessun esito registrat…» e l'altra tagliava il nome
dell'ente che fa la verifica. ⚠️ La cosa che vale la pena sapere: la frase era
scritta bene e la funzione che la accorcia funzionava — **a sbagliare era il
righello**, che si dimenticava dei venti pixel della freccina della tendina. E
il controllo automatico che avrebbe dovuto accorgersene **aveva lo stesso identico
errore**: sorvegliante e sorvegliato sbagliavano insieme.

## ⚠️ Aggiornamento del 7 agosto — i colori nei tre modi di guardare lo schermo

Le app hanno **tre modi di mostrarsi**: scuro (di sera, in ufficio), chiaro, e
un modo **«sole»** pensato per il telefono in cava, dove la luce di mezzogiorno
sbianca tutto. Fino a stamattina i colori delle sei app erano stati controllati
**solo nel modo scuro**: sugli altri due nessuno li aveva mai aperti.

Aperti, sono venute fuori **54 scritte troppo pallide per essere lette** —
compresa la parola «Conforme» nell'esito di un report per l'ente, e i numeroni
grandi dei cruscotti. Adesso sono **zero in tutti e tre i modi**, in tutte e sei
le app, e ogni palette è stata decisa sui **suoi** sfondi, non con una formula
uguale per tutti (gli sfondi chiari di ogni app sono velati del suo colore, e
la differenza si vede).

**E c'era un secondo pezzo che nessuno guardava**: le **barrette colorate** a
lato delle righe — quelle che dicono a colpo d'occhio se una cosa è a posto, in
scadenza o scaduta. Non sono testo, quindi nessun controllo le misurava. Sul
chiaro erano **quasi invisibili**: la gialla, che in Campo è *il* segno che una
persona non è stata spuntata all'appello, si leggeva meno della metà di quanto
serve. Anche quelle adesso sono a posto, e i **badge pieni** («SCADUTA»,
«INSOLUTA») non sono cambiati di un pixel: si è aggiunto un colore per le
scritte, non si è tirato quello dei fondi.

**Nel core** è stato tolto un intero foglio di stile per un modo di
visualizzazione che **non si accende dalla versione 4.4** (137 regole, 11 KB): non si
vedeva, ma due volte in un giorno qualcuno ci ha ragionato sopra credendo che
servisse. E la scheda «Sistema» delle Impostazioni scriveva «Outdoor mode:
disattivato» — una riga che poteva stampare **una parola sola per sempre**, su
un pannello che si apre proprio quando si vuole capire come sta l'app: adesso
dice il tema che stai davvero usando.

---

## Il quadro d'insieme
Abbiamo **6 app verticali** (una per problema di cava) + **Genesi** (il
simulatore di volata) + **Deepwork ID** (il login/abbonamenti comune, la
"Fase 0" da cui dipendono tutte). Le 6 verticali sono a un buon punto:
ognuna ha le sue schermate, i suoi calcoli utili e, dove ha senso, l'**import
da CSV** per caricare lo storico senza riscriverlo a mano.

Cosa manca in generale, per passare da "demo" a "vendibile davvero":
1. **Accendere il login live** (progetto Firebase nuovo) — decisione + serve
   il tuo account Google. Vedi `DECISIONI_WEEKEND.md` punto 1.
2. **Messaggio d'errore quando un salvataggio live non riesce** — oggi in
   demo non fallisce mai; in live un problema di rete resterebbe muto. È una
   scelta di stile, poi è meccanica. Vedi `DECISIONI_WEEKEND.md` punto 5.

Nessuna delle due tocca le funzioni: sono il "collaudo per la vendita".

### Novità trasversali (dopo il 21/07) — valgono per tutte e 6 le app
Rifiniture d'uso quotidiano aggiunte in modo uniforme, verificate con screenshot:
- **Ricerca + conteggio in ogni lista**: scrivi e trovi subito (una fattura, un
  mezzo, una scadenza, un ricambio…), con "N · su totale".
- **Modifica dei record al volo** (icona matita ✎): correggi un dato senza cancellare
  e rifare (prima si perdeva lo storico). Cambiare pagina annulla la modifica in corso.
- **Export CSV di ogni lista principale** (per il commercialista/consulente/ente).
- **App installabili sul telefono** (PWA): ogni app si può mettere sulla home come
  un'app vera, a schermo intero, utile in cava con poca connettività.

---

## 1. Scudo — sicurezza e idoneità del personale
**A cosa serve**: tenere sotto controllo visite mediche, formazione e
scadenze dei lavoratori, così non ti trovi un operaio non idoneo sul fronte.

**Cosa fa già**:
- Semaforo delle scadenze (in regola / in scadenza / scaduto) con quanti
  giorni mancano.
- **Idoneità**: etichetta chiara, qual è il prossimo controllo e quanto è
  critico se salta.
- **Copertura formazione**: a colpo d'occhio quanti sono coperti e quanti no.
- **Adempimenti tipici di cava preimpostati** (sorveglianza sanitaria,
  formazioni, patentini, DSS…): li scegli da un elenco invece di scriverli.
- **Promemoria pronto da inviare**: su una scadenza scaduta o in scadenza copi
  con un tasto il testo della convocazione da mandare al lavoratore (email/SMS).
- **Registro infortuni e near-miss** con il numero grande dei **giorni senza
  infortuni** (il "cartellone" della sicurezza): i near-miss non azzerano il
  conto ma si registrano; import/export CSV per l'RSPP.
- **Import scadenzario** e anagrafica da CSV; **export** CSV per il consulente
  o il medico competente.

**Aggiunto dopo il 23 luglio** *(riletto il 30/07 con l'app aperta davanti)*:
- **Le azioni correttive**: un problema smette di essere segnalato e basta —
  ha chi se ne occupa, entro quando, e uno stato che si chiude. È anche il
  **ponte con Sentinella**: un superamento ambientale o il reclamo di un
  residente arrivano qui come non conformità da chiudere.
- **Ispezioni e checklist periodiche**: quello che va guardato ogni tanto,
  con la sua ricorrenza, invece di ricordarselo.
- **Cantieri e siti** e i **documenti aziendali**: i documenti fisici — DVR,
  DSS, nomine — con la loro scadenza, non solo quelli delle persone.
- **La matrice della formazione per mansione** e il **registro dei DPI** per
  lavoratore: chi ha ricevuto cosa e quando va sostituito.
- Il **ponte con Campo**: prima che la squadra vada al fronte si sa **chi ha
  un documento scaduto**. È la cosa che questa app fa e che nessun foglio di
  calcolo fa, perché richiede di sapere anche chi è in turno oggi.

**Pronto**: sì, come vetrina. **Aspetta te**: solo l'accensione live comune.

---

## 2. Campo — rapportini e fermi macchina di cantiere
**A cosa serve**: raccogliere cosa è successo in giornata (produzione, fermi,
scarti) senza carta.

**Cosa fa già**:
- Rapportino di giornata con un **riassunto in una riga** pronto da leggere.
- **Fermi macchina** raggruppati per causale (guasto, attesa, ecc.): vedi
  subito dove perdi tempo.
- **Scarto %** con livello (accettabile/alto) sul materiale.
- **Avanzamento della giornata**: quante attività concluse sul totale.
- **Copertura rapportini di turno**: quante squadre hanno già consegnato il
  rapportino e chi manca ancora, prima del cambio turno.
- **Import piano da CSV** ed **export** consuntivo.

**Aggiunto dopo il 23 luglio** *(riletto il 30/07 con l'app aperta davanti)*:
- **«Cosa tocca a me»**: chi apre l'app dice chi è, e vede solo le attività
  della sua squadra. Prima l'app rispondeva a «cosa sta succedendo», non a
  «cosa devo fare io», che è la domanda vera di chi arriva alle sei.
- **Il turno vero e proprio**: inizio turno con checklist, chi c'è oggi, meteo
  e condizioni del sito, obiettivo del turno con lo scostamento, e la
  **chiusura del turno** — dopo la quale il turno **non si riscrive più**.
- **Squadre e operatori**: chi lavora dove, e l'assegnazione delle attività.
- **Il piano di carico che arriva da Genesi**, e la **carica reale** che torna
  indietro nella riconciliazione: è uno dei sei ponti.
- **La settimana in cava**, giorno per giorno, e **dove si perde tempo**.
- **La foto sull'anomalia**, ridimensionata nel telefono prima di partire.

**Pronto**: sì. **Aspetta te**: solo l'accensione live comune.

---

## 3. Flotta — mezzi, manutenzioni e ricambi
**A cosa serve**: sapere quali mezzi sono disponibili, quando scadono i
tagliandi e se stai finendo i ricambi.

**Cosa fa già**:
- **Disponibilità** della flotta (quanti mezzi operativi ora).
- **Urgenza manutenzioni**: ordina cosa va fatto prima, anche in ore-motore.
- **Previsione**: fra quanti giorni un mezzo arriva alla soglia tagliando.
- **Ricambi sotto scorta** e scarico automatico della giacenza.
- **Ripartizione dei costi** per voce (dove va la spesa: carburante/ricambi/…).
- **Priorità operative del giorno**: un'unica lista "cosa fare oggi" che unisce
  manutenzioni urgenti (a data e a ore motore), **ricambi sotto scorta** e mezzi
  fermi, con i più gravi in cima.
- **Import telemetria da CSV** (ore-motore dai portali OEM) ed **export** della
  situazione del parco per la direzione/officina.

**Aggiunto dopo il 23 luglio** *(riletto il 30/07 con l'app aperta davanti)*:
- **Il giro macchina di inizio turno**: il controllo che l'operatore fa sul
  mezzo prima di partire diventa la **lista di lavoro dell'officina**. È il
  passaggio che trasforma un modulo in un flusso: prima il controllo finiva su
  un foglio che nessuno rileggeva.
- **La scheda del mezzo**: registro ore, storico dei fermi, interventi fatti.
- **I piani ricorrenti di manutenzione** (ogni N ore motore o ogni N mesi) e
  il **semaforo delle scadenze di legge**.
- **Il carburante per mezzo**: rifornimenti, litri per ora di lavoro e costo
  orario — che è il numero con cui ci si accorge di un guasto che sta
  arrivando, prima che il mezzo si fermi.
- **I costi della flotta** per voce, e **quanto tenere a scorta** di ogni
  ricambio.

**Pronto**: sì. **Aspetta te**: l'accensione live comune. Il collegamento
**automatico in tempo reale** con i portali dei mezzi richiede un pezzo di
server (non si può fare solo nel browser) — de-rischiato, scritto nel vault,
si fa quando decidi di investirci.

---

## 4. Conti — fatture, incassi e gare
**A cosa serve**: sapere chi ti deve pagare, quando, e come stanno le gare.

**Cosa fa già**:
- **Scadenzario incassi** per fasce (a scadere / scaduto da 30-60-90 gg).
- **Priorità di incasso** e **solleciti a livelli** (dal promemoria gentile
  al sollecito formale) sulle fatture non pagate.
- **Incasso atteso** nel periodo e **previsione incassi mese per mese**.
- **Esposizione per cliente** (chi ci deve di più → chi chiamare per primo).
- **Interessi di mora di legge** stimati sulle insolute (un numero vero per il
  sollecito) e **riepilogo gare**.
- **Sollecito pronto da inviare**: su una fattura scaduta copi con un tasto il
  testo del sollecito (con mora e totale dovuto) da mandare al cliente.
- **Estratto conto cliente**: per un cliente con più fatture aperte, copi un
  unico documento con tutte le fatture, la mora e il totale dovuto.
- **Import fatture da CSV** ed **export** della situazione.

**Aggiunto dopo il 23 luglio** *(riletto il 30/07 con l'app aperta davanti)*:
- **Il registro delle pesate / DDT** e la **fattura differita**: i documenti di
  trasporto diventano una fattura senza ricopiare una riga. È il pezzo che
  cambia la giornata di chi fattura, e non c'era.
- **Il listino prodotti** con la densità, e le **consegne da fatturare** —
  l'elenco di quello che è uscito dal cancello e non è ancora stato fatturato.
- **Canoni e diritti di escavazione**: quello che si paga al Comune o alla
  Regione, che cambia da posto a posto e va tenuto per anno.
- **I dati della tua azienda**, cioè l'intestazione dei documenti che escono.
- **Il ponte con Terra — «cavato contro venduto»**: i metri cubi misurati dal
  rilievo messi accanto alle tonnellate uscite dal cancello. Se c'è un divario
  che non si spiega con lo sfrido, l'app lo dice invece di lasciarlo scoprire a
  fine anno. C'è anche il **valore del cavato ai prezzi del listino**.
- **I grafici che rispondono alle domande vere**: emesso contro incassato,
  tempi reali di pagamento per cliente, crediti aperti per fascia di ritardo,
  previsione incassi, venduto per prodotto.

**Pronto**: sì. **Aspetta te**: l'accensione live comune. La **fattura
elettronica** vera (invio allo SdI dell'Agenzia delle Entrate) **non si può
fare solo nel browser**: serve un intermediario o la PEC. Studiato e scritto
nel vault; è una scelta tua se e quando aggiungerlo.

---

## 5. Sentinella — vibrazioni e conformità delle volate
**A cosa serve**: dimostrare che le tue volate rispettano i limiti di legge
su vibrazioni e rumore, così eviti contestazioni dei vicini/enti.

**Cosa fa già**:
- Stato di ogni misura rispetto alla soglia.
- **Preset di soglia** normativi già pronti da scegliere (invece di
  inventarli): parti dal riferimento giusto.
- **Distanza scalata** e **carica massima per ritardo** (in progettazione
  volata: quanti kg non superare per restare sotto la soglia di vibrazione).
- **Riepilogo conformità**: quante misure dentro/fuori limite.
- **Registro delle volate** (brogliaccio di brillamento): il log di ogni volata
  (data, fronte, fori, kg, distanza), con la distanza scalata calcolata per
  ognuna e le eventuali contestazioni; import/export CSV per gli enti.
- **Import sensori** da CSV ed **export** di monitoraggi e adempimenti.

**Aggiunto dopo il 23 luglio** *(riletto il 30/07 con l'app aperta davanti)*:
- **I ricettori — case, scuole, confini**: il monitoraggio smette di essere
  «una misura» e diventa «una misura *in un punto che ha un nome*», che è
  quello che chiede chi legge il report.
- **Il programma di monitoraggio** e l'**andamento per ricettore**: cosa va
  misurato, dove e quando, invece di ricordarselo.
- **Il punto messo peggio**, in cima: si apre l'app e si sa dove guardare.
- **Le allerte con «cosa abbiamo fatto»** — è il **ponte con Scudo**: un
  superamento di soglia o il reclamo di un residente smettono di essere un
  numero rosso e diventano una non conformità con chi se ne occupa ed entro
  quando. Un grafico rosso non chiude niente.
- **Reclami ed esposti** registrati, e il **report di conformità** che esce
  già scritto per l'ente.
- **I referti per la legge di sito**: è il **ponte con Genesi**, le vibrazioni
  misurate che correggono la previsione della volata dopo.
- **Importa le letture dello strumento** direttamente dal file del sismografo.

**Pronto**: sì, ed è una delle app con più "personalità" (pochi competitor la
raccontano in modo semplice). **Aspetta te**: l'accensione live comune. Le
**soglie di legge esatte** per zona sono un riferimento nel vault: vanno
confermate col tuo tecnico prima di venderle come "a norma".

---

## 6. Terra — volumi, rilievi drone e riserve
**A cosa serve**: sapere quanto materiale hai estratto (dai rilievi drone) e
quanto te ne resta in autorizzazione.

**Cosa fa già** *(riletto il 30/07 con l'app aperta davanti, non a memoria:
metà di questo elenco è arrivata dopo il 23 e mancava)*:
- Volumi del mese e avanzamento sul piano annuo, **calcolati** dai rilievi
  (mai scritti a mano: sono difendibili in un controllo).
- **Da m³ a valore**: metri cubi → tonnellate → euro (leghi il rilievo alla
  contabilità).
- **Qualità e classe di accuratezza** del rilievo (metodo RTK/GCP, GSD) con la
  **banda di incertezza** sul volume ("19.400 m³ ± 388"), così il numero è
  difendibile in un controllo o in riconciliazione col venduto.
- **Riserva residua** e fra quanti anni si esaurisce; **andamento volumi**
  (ultimo rilievo vs precedente).
- **Proiezione di fine anno**: al ritmo attuale, quanti m³ arriverai a estrarre
  entro dicembre, con avviso se rischi di **superare il volume autorizzato**.
- **Import rilievi da CSV** ed **export** di fronti e rilievi.

**Aggiunto dopo il 23 luglio** (le schermate ci sono: si controlla aprendo l'app):
- **I fronti di cava**: stato di ognuno, e *«da dove esce il materiale»*.
  Prima il volume era un numero solo per tutta la cava.
- **Il riepilogo annuale dei volumi**, che è quello che l'ente chiede: mese per
  mese, da quale fronte, rispetto al volume concesso, anno per anno, gli
  **oneri di escavazione** e la voce *«come lo consegni»*.
- **Confronto fra due rilievi**: quanto è cambiato fra un volo e l'altro.
- **Lo scadenzario di Terra**, col semaforo e le ricorrenze: le scadenze
  dell'autorizzazione smettono di vivere su un calendario a parte.
- **Il ponte con Campo**: *«quello che dichiarano i turni»*, *«da quale fronte,
  secondo i turni»* e *«il confronto col rilievo»*. Il drone vola ogni tanto;
  nel frattempo i turni danno la stima del momento, **tenuta separata dalla
  misura vera** — che è la parte importante: una stima messa accanto a una
  misura, in una settimana, diventa indistinguibile da essa.
- **Il piano estrattivo** e le **impostazioni del controllo**.

**Pronto**: sì. **Aspetta te**: solo l'accensione live comune.

---

## Genesi — il simulatore di volata (a parte)
**A cosa serve**: provare la volata sullo schermo invece che sulla roccia, e
uscirne col piano di carico per il fochino.

*Questa scheda era rimasta una riga («il gioiello tecnico…») che non diceva
cosa fa. Riscritta il 30/07 con l'app aperta davanti: è l'app che fa più
impressione a chi guarda, e aveva la scheda più povera.*

**Cosa fa già**:
- **Progetto 2D**: si disegna la maglia dei fori e la **sequenza di sparo** in
  pianta, coi ritardi decisi foro per foro e le linee di innesco.
- **Simulazione 3D**: la volata sul fronte, fase per fase, col fronte
  modificabile dentro la scena (maniglie su cresta e piede, quote, annulla) e
  le **colonne di carica segmentate a colori** dentro ogni foro.
- Sette gruppi di parametri, che sono le sette domande di una volata:
  **geometria**, **carica e sequenza**, **roccia e geologia**, **fori
  bagnati**, **presplit** (il taglio del profilo), **vibrazioni e recettore**,
  **costi e resa**.
- **La banda d'incertezza** che nasce dalla precisione di perforazione: un
  risultato dichiarato senza il suo margine è un risultato che promette troppo.
- **La mappa dell'energia** foro per foro: dove ce n'è troppa e dove troppo poca.
- **Le tue volate** salvate, e il **caricamento della nuvola del drone** per
  lavorare sul fronte vero invece che su un fronte inventato.
  ⏱️ *19/12:* il visore dei rilievi adesso **dice quanto valgono le coordinate del
  file**. Alcuni programmi diffusi (Open3D, CloudCompare) salvano i rilievi di testo
  con poche cifre: a coordinate UTM vuol dire che il file distingue solo **10 metri**
  sul nord — una parete profonda 2 m può apparire profonda 10. Genesi non può
  ridare le cifre che il file non ha, ma ora lo scrive accanto alle dimensioni, al
  volume, al ritaglio esportato, al «Fronte 3D» e nella Home. E legge giusto i file
  di punti del topografo (numero, nord, est, quota): prima prendeva il numero del
  punto per una coordinata, senza dirlo.
  E dice quando un modello **si vede sdraiato**: alcuni programmi tengono l'alto su
  un asse diverso da quello che Genesi si aspetta, e una parete alta 11 metri appariva
  come un piazzale alto 2, senza una parola. Quando le coordinate sono UTM i numeri
  lo rivelano (una «quota» di cinque milioni di metri), e ora il visore e il «Fronte
  3D» lo scrivono — e il volume di un modello così non viene più presentato come il
  volume del cumulo. Come leggere l'asse una volta per tutte è una scelta tua
  (punto 86 di `DECISIONI_WEEKEND.md`).
  E apre anche i file salvati da Excel o LibreOffice come «Testo Unicode»: prima il
  visore diceva «0 punti» e la legge di sito leggeva colonne storpiate. E un modello
  esportato in millimetri non viene più scambiato per un rilievo in metri lungo 42 km.
  E una domanda nuova per te (punto 117): vuoi l'ortofoto del drone sotto la pianta
  del progetto? Chi fa i rilievi la consegna quasi sempre, e un programma concorrente
  la apre; Genesi oggi disegna su un fondo vuoto.
  E una brutta notizia detta per intero (punto 118): il «🪄 Tocco», che propone il
  contorno di un blocco con un tocco, provato per la prima volta su foto vere di
  pietre (ghiaia, con i contorni fatti a mano da chi ha pubblicato le foto), prende
  bene il blocco solo una volta su cinquanta (su quelli grandi una su venti):
  quasi sempre ne prende un pezzo. Siccome
  oggi la proposta si tiene da sola, il rischio è misurare pezzature più fini del
  vero senza accorgersene. Ti propongo di far confermare ogni proposta.
  Anche aggiustando ogni blocco coi bottoni «Più largo» e «Più stretto» nel modo
  migliore possibile, viene bene meno di una pietra su dieci.
- **Riconciliazione previsto contro reale**: il consuntivo di carico che torna
  da Campo si mette accanto al previsto. È uno dei sei ponti, e con quello delle
  vibrazioni da Sentinella è il motivo per cui il modello migliora invece di
  restare quello del manuale.

**Pronto**: da mostrare, sì — è la schermata che fa capire in dieci secondi che
non è un foglio di calcolo. **Aspetta te**: il **motore fisico non si tocca
senza una tua indicazione** — è una regola tua. Per la prossima mossa serve che
tu dica *quale* rifinitura vuoi per prima: vedi `DECISIONI_WEEKEND.md` punto 6
e `apps/genesi/PIANO_3D.md`. Nel vault c'è già la ricerca (formula Swebrec)
pronta per quando deciderai di procedere, e in
`docs/GENESI_FRAMMENTAZIONE_DA_FOTO.md` sta scritto **onestamente cosa quella
strada non può dare**: serve a non promettere in vendita quello che non c'è.

---

## Deepwork ID — l'accesso comune (la "Fase 0")
**A cosa serve**: una password sola per tutte le app, e i dati di ogni azienda
chiusi in casa propria.

**Cosa fa già**: registrazione e accesso, il **tour senza registrarsi** (che è
come si fa vedere il prodotto senza configurare niente), l'organizzazione coi
suoi membri e i suoi inviti, i ruoli, e la griglia degli abbonamenti per app.

**Quello che va detto con precisione**, perché è la domanda numero uno di un
cliente: **l'isolamento fra aziende concorrenti tiene, ed è provato** — 58 test
automatici che provano a leggere, scrivere, cancellare ed elencare i dati del
concorrente, e falliscono tutti come devono. Dentro la stessa azienda, invece,
**oggi tutti possono tutto**: chi è stato invitato per compilare i rapportini
può anche cancellare una fattura. Non è un difetto nascosto, è un lavoro non
ancora fatto — e la scelta di dove passa la riga è tua:
`docs/REVISIONE_SICUREZZA_202607.md`.

**Aspetta te**: l'accensione del progetto Firebase (gratis, dieci minuti) —
è il collo di bottiglia di tutto il resto.

---

## In una frase
Le 6 app verticali **funzionano e si possono mostrare oggi**. Il passo che
sblocca la vendita vera non è dentro le app: è **accendere il login live**
(progetto Firebase) e decidere **come avvisare l'utente se un salvataggio non
riesce**. Tutto il resto (fattura elettronica, telemetria in tempo reale,
soglie di legge esatte, motore di Genesi) è **studiato e in attesa di una tua
scelta**, non di lavoro tecnico bloccato.
