# Sviluppo — come si lavora su questo repository

*Aggiornato il 31/07/2026. La versione precedente era ferma alla primissima
fase («v1.0 Field Operations Platform», «localStorage per persistenza dati») e
descriveva un prodotto che non esiste più: chi la leggeva si faceva un'idea
sbagliata di tutto — di dove stanno i dati, di quante superfici ci sono, di
cosa è già coperto da prove.*

## Cos'è, in due righe

Un monorepo di applicazioni web **senza framework e senza build**: HTML, CSS e
JavaScript a moduli, aperti direttamente dal browser. I dati stanno su
**Firestore**, isolati per organizzazione; senza login le app mostrano una
**demo** con dati finti, così si possono aprire e far vedere senza configurare
niente.

## Le superfici

| Dove | Cos'è |
|---|---|
| `index.html` (radice) | il **core** Deepwork: un monolite di ~8.000 righe, PWA |
| `apps/index.html` | la **vetrina** dell'ecosistema |
| `apps/<nome>/` | le sei app verticali: `campo`, `conti`, `flotta`, `scudo`, `sentinella`, `terra` |
| `apps/genesi/` | il simulatore di volata |
| `apps/deepwork-id/` | accesso, abbonamenti, isolamento (la «Fase 0») |
| `shared/` | stile vincolante + SDK identità + motore grafici + convenzioni comuni |

Ogni app verticale è fatta di due file: `index.html` (la pagina) e
`<nome>-data.js` (le **funzioni pure**: calcoli, letture CSV, riepiloghi). La
divisione non è estetica — è quello che rende le app **provabili senza
browser**.

## Aprire il progetto in locale

```sh
python3 -m http.server 8823        # dalla radice del repo
# poi: http://127.0.0.1:8823/apps/       (la vetrina)
#      http://127.0.0.1:8823/apps/conti/ (una app)
```

⚠️ **Il core (`/index.html`) non si apre in locale, e non è colpa del login.**
Tutto il suo programma sta in un `<script type="module">` che importa Firebase
da `gstatic.com`: senza rete l'import fallisce, il modulo non parte e restano i
segnaposto («Funzione nav non ancora pronta»). Per aprirlo davvero si monta
`apps/deepwork-id/tests/browser/finto-firebase.mjs` **prima** di navigare.

## Le prove

**4.010 prove girano senza rete e senza browser**, con `node` (contate lanciandole, non a memoria — al 18/12: 3489 + 330 + 83 + 59 + 9 + 8 + 7 + 3 + 22) *(con le facce di un OBJ che chiamano un vertice che il file non ha [`preShiftOBJ`, `facceSenzaVerticeAParole`, +1 prova], con il tetto delle volate di Genesi [`chiEsceDalTetto`: chi esce se ne aggiungo una, e la stessa regola verificata scrivendo davvero nella porta, +2 prove], con le misure del cumulo di Genesi [`misureScritte`: separatori, decimali, unità, e ciò che non si può sapere dichiarato, +1 prova], con le frasi dei ponti nella Home di Genesi [`riepilogoPontiGenesi`: la coda della data per ponte, +1 prova], con la riga dei rilievi salvati nella Home di Genesi [`volumeRilievo` e `rigaRilievoSalvato` nel modulo, +2 prove], con le tendine di Genesi che mostrano il valore del progetto [`selMostra` nella pagina, +1 prova sul sorgente], con i campi di Genesi scritti con le cifre che servono a rileggerli uguali [`decimaliFedeli`, +1 prova: 5.000 numeri fino a tre decimali, nessuno cambia fra scritto e riletto], con le celle della tabella dei fori di Genesi sul telefono [+1 prova sul sorgente], con la riga della volata salvata nella Home di Genesi [`rigaVolataSalvata`, +1 prova: un nome c'è sempre, e nessun separatore resta appeso al niente], con gli strumenti del pannello 3D di Genesi [+1 prova sul sorgente: l'obiettivo letto dal lettore dei campi, i messaggi per l'ingresso illeggibile, il campione della legenda come rettangolo, il vento con la virgola], con il riquadro e il pannello del 3D di Genesi [+1 prova sul sorgente: durata nominale, decimali dal formattatore, pannello sopra la barra sotto i 480 px], con la frase della capienza di Genesi nel modulo [`capienzaFrase`, +1 prova], con la precisione dell'innesco nel 3D di Genesi [+1 prova: la quota la dà `scatterDellaVolata`, che senza il ritardo tra fori risponde `null`; il riquadro conta i fori della scena e non quelli per fila], con la classe di brillabilità di Genesi [`classeBrillabilita`, `fattoreRocciaSenzaConto`, +1 prova: un fattore roccia che non è un numero non ha classe, e una parola nel campo non sceglie il ramo della durezza], con la simulazione di Genesi che non parte senza i tempi [`nonSimulaSenzaTempi`, +1 prova: col ritardo illeggibile il comando si ferma e dice quale campo riscrivere; l'angolo del lancio non si ricava più da 25 e 50 ms di ripiego], con le righe dei ritardi nella scheda di Genesi [`ritardiDellaScheda`, `scatterDellaVolata`, +1 prova: «Timing inter-fila», la forma del cumulo e lo scatter chiedono i ritardi a chi decide i tempi veri, e dicono «non calcolabile» col campo da riscrivere], con la sequenza di Genesi che non inventa i tempi [`ritardiDellaSequenza`, +1 prova: senza un ritardo leggibile i fori restano senza tempo, la MIC mostrata è «non calcolabile» e il piano d'innesco lo dichiara], con i tre lettori della mediana nel pannello del 3D di Genesi [+1 prova: riquadro, calcolo inverso e confronto con le misure chiedono la bandiera della mediana, non quella della curva], con la mediana che resta quando manca solo la curva [+1 prova: CSV e foglio di Genesi dicono quale metà della pezzatura c'è, e la riconciliazione non nega un x50 che mostra], con la prova «a tappeto» di Genesi [+1 prova: un campo illeggibile alla volta, nessun numero di KPI, CSV o foglio cambia restando un numero — sul foglio uscivano «10 / 0 m», «0°» e «~0 kg/deck»], con l'indice di uniformità di Genesi in un posto solo [`indiceUniformita`, +1 prova: un clamp non è una guardia — diametro, borraggio e sottoperforazione illeggibili rispondono null con la loro ragione], con i numeri della volata di Genesi saliti nel modulo [`kpiVolata`, +2 prove: l'oggetto dei KPI rifatto da node col catalogo vero, e `stimaGittata` che senza UCS risponde «non calcolabile»], con la prova che la pagina di Genesi non importi nomi che non usa [+1 prova: erano 24, residui dei traslochi di B3], con la stima della gittata di Genesi salita nel modulo [`stimaGittata`, +1 prova: il numero da cui escono le distanze di sgombero], con `micDaMostrare` di Genesi salita nel modulo [`micDaMostrareDi`, +1 prova: il punto unico da cui passano tutti i lettori della MIC], con il foglio stampabile di Genesi salito nel modulo [`foglioReportVolata`, +1 prova: duecento righe che nessuna prova poteva chiamare], con il CSV della scheda volata di Genesi salito nel modulo [`csvSchedaVolata`, +1 prova: era l'ultimo CSV che la pagina componeva da sé], con le righe del piano di carico di Genesi salite nel modulo [`righePianoDiCarico`, +1 prova], con il CSV del confronto A/B di Genesi salito nel modulo [`csvConfrontoAB`, +1 prova], con il CSV della legge di sito di Genesi salito nel modulo [`csvLeggeDiSito`, +1 prova], con il bottone «MIC» sulla tela di Genesi [`foriNellaMic` e la pagina che la usa, +1 prova], con il fondo arancio ai fori della MIC sulla pianta del foglio di Genesi [dentro `piantaPerFoglio`, +1 prova], con le cariche nel tempo sul foglio di Genesi [`caricheNelTempo`, `diagrammaTempiPerFoglio`, +1 prova], con la MIC di Genesi che dice quali fori la formano e quando [`finestraDellaMic`, `fraseFinestraMic`, e `micFinestra` che conta sulle stesse finestre, +1 prova], con il foglio di Genesi che porta la pianta e la tabella di tutti i fori [`piantaPerFoglio`, `tabellaForiPerFoglio` e la pagina che le usa, +1 prova], con la vista della pianta di Genesi che si ingrandisce e si sposta [`vistaLimitata`, `vistaApplica`, `vistaZoomAttorno`, `gestoDueDita`, +1 prova], con la disciplina dei tocchi sulla pianta di Genesi [`eUnTocco` e la pagina che la usa, +1 prova], con la pianta di Genesi misurata in px di schermo [`raggioForoTela`, `raggioPresaTela`, `righeDiVoci` e la pagina che li usa, +4 prove], con la parola del campo dove la pianta non è disegnabile e la frase sulla tela scritta nella misura vera [`fraseMagliaAssente`, `scalaTestoTela`, +2 prove], con la guardia che non fa uscire documenti da una pianta non disegnabile [`nonEsceSenzaPianta`, +1 prova], col lettore PLY provato su 21 file scritti da un altro programma [`parsePLY`, +2 prove], con la riga dello storico che dice i fori con valori loro [`sintesiVolata`, +1 prova], col confronto A/B che dice i fori con valori loro [`cmpForiPropri`, +1 prova], col piede dei fori inclinati nel DXF [`dxfPianoFori`, +1 prova], con la gittata che dichiara di essere sul foro tipo [`avvisoForoTipo`, +1 prova], col file di scambio che rientra col valore del progetto e non con la media dei fori [`valoreProgettoDaFile`, +1 prova], col report di volata che elenca i fori con valori loro [`foriPropriPerFoglio`, +1 prova], con l'inclinazione per foro [F6b, `scostamentoPiedeForo`, +1 prova], con le spline di un DXF lette dove il file ne porta la curva [`dxfLeggi`, +1 prova], con le ellissi lette come spezzate [+1 prova], coi blocchi inseriti di un DXF che entrano dove il disegno li mette [`dxfLeggi`, +1 prova: il blocco che richiama sé stesso, quello che non c'è, la scala nulla, la schiera smisurata], col lettore DXF di Genesi rimisurato contro file scritti da un CAD [`dxfLeggi`, +2 prove] e i due lettori di strumento che rifiutano col nome ciò che non è il loro formato [`ondaPercheNo`, +1], e la prima fetta del progetto foro per foro [`valoreDiForo`, +2] e la carica massima per ritardo che somma le cariche vere [F2, `micFinestra`, +1] e la carica totale vera nel report e nella scheda volata [`scartoCaricheProprie`, +1], il campo «Esplosivo totale» a due versi [`caricaProgettoDaTotale`, +1] e la maglia che si rigenera solo se cambia la sua geometria [`firmaMaglia`, +1], e volume e consumo specifico per foro [`energiaSuMaglia`, +1] e i metri perforati veri [`scartoProfonditaProprie`, +1]; al 19/09, ventiquattresimo giro, erano 3.728)*, dopo aver corretto in Genesi (trovato da `genesi-snap-estremo.mjs`, G48: `syncTrattoUI` mostrava Ruota/Scala tratti [G57/G58] anche mentre si stava ancora disegnando un tratto, facendo crescere `#d2-tools` proprio nel momento in cui la tela viene spinta sotto la barra di navigazione fissa — misurato dal vivo con Playwright: 40 px bastavano a far cadere il secondo clic, quello che dovrebbe chiudere il tratto, sull'icona della barra invece che sulla tela. Corretto con una guardia `!inCorso`, verificato che il banco che l'aveva trovato torna verde e che rotate/scale restano raggiungibili subito dopo "Fine tratto") e, prima di questo, dopo aver aggiunto in Genesi (G59, `deviazioneStatistiche` — media e massima della deviazione RADIALE di perforazione [`Math.hypot(dx,dy)`, non dx/dy col segno], dalle righe già lette da `deviazioneForiDaCsv`: segnalato dalla ricerca del 19/09 su Genesi come mancanza reale rispetto al modulo di QC statistico di JKSimBlast, verificato di persona aprendo il codice — zero righe per il nome prima di scriverla. Deliberatamente radiale e non con segno: il verso dipende dalla convenzione di assi del rilievo boretrack, ancora NON confermata su un caso reale — una distanza è invariante per rotazione/riflessione degli assi, quindi sicura da mostrare comunque) e, prima di questo, dopo aver aggiunto in Genesi (G58, `trattiScalati` — la terza trasformazione CAD: scala tutti i tratti importati/disegnati DALL'ORIGINE — non dal centroide come rotate/mirror, perché un errore di unità di misura sbaglia ogni coordinata della stessa proporzione, compreso il centroide — per correggere un rilievo DXF disegnato in un'unità diversa dai metri di Genesi, es. millimetri: fattore 0,001. Misurato prima di scriverla che la copia dal pivot di G57 dava un risultato sbagliato: un DXF fino a 10 m scalato di 0,001 attorno al centroide restava a ~7,5 invece di andare a ~0,01) e, prima di questo, dopo aver aggiunto in Genesi (G57, `trattiRuotati` — la seconda trasformazione CAD dopo il mirror di G50: ruota tutti i tratti importati/disegnati attorno al loro centroide comune, per correggere sul posto l'orientamento di un rilievo DXF con una convenzione di assi diversa da Genesi, senza dover annullare e reimportare. Resta fuori dal dominio dei fori apposta: mx/my dei fori sono burden/spaziatura, non coordinate cartesiane libere) e, prima di questo, dopo aver corretto in Genesi (G56d, `innescoSuMaglia` — stessa causa di G56c, un posto più pericoloso: `innFrom=-1` diceva sia «è il primo della volata» sia «un vicino ha già sparato ma nessun raccordo lo raggiunge» — un foro senza carica innescata spariva dal conteggio della rete di innesco senza nessun avviso; trovato con la stessa verifica diretta, gap più grande, dopo G56c) e, prima di questo, dopo aver corretto in Genesi (G56c, `reliefSuMaglia` — un `relief=null` nascondeva due cause diverse dietro lo stesso messaggio tranquillo: il vero primo foro della zona e un vicino che ha già sparato ma è oltre la distanza di adiacenza per un foro mancante nella maglia; trovato con una verifica diretta — non da un agente — sugli export CSV/DXF/XML di Genesi dopo aver tolto un foro con drag+Canc) e, prima di questo, dopo aver corretto in Genesi (G56b, l'annulla premuto a metà di un trascinamento — trovato da un deep-pass QA in background sulle nove unità appena costruite) e, prima di questo, dopo aver aggiunto in Genesi (G56, la guida di allineamento in Y sul trascinamento di un foro, dalla ricerca in background su snap magnetico/tracking dinamico) e, prima di questo, dopo aver corretto in Scudo (fascicoloIspezione, azioni correttive scadute mai dichiarate) e, prima di questo, in Campo (csvAttivita/checklistUltimePerTurno) e in Sentinella/Genesi/Conti (sesto giro di deep-pass, tre agenti in parallelo) `superamentiAperti`/`kpiFrom`, `muckShape`/il pannello Decking, e la guardia sul sollecito di una fattura "come non emessa" — poi, prima di questo, dopo aver corretto in Scudo/Terra/Flotta (quinto giro di deep-pass, tre agenti in parallelo) `prognosiAperta`/`riepilogoInfortuni` (un mortale restava "a prognosi aperta" per sempre), l'aggregato mancante del quarto asse di conformità "confine", e le quattro regole diverse sul contatore sostituito o azzerato di un mezzo — poi, dopo aver corretto in Campo `vociChecklist`/`statoChecklist`: il ricontrollo dei fronti dopo il maltempo spariva dal conteggio, dallo schermo e dai documenti di fine turno se il meteo veniva corretto dopo la risposta — poi, prima di questo, dopo aver corretto in Conti (margineMese, settimo giro di deep-pass) — una fattura scartata dallo SdI gonfiava il margine mensile per competenza, stessa guardia già propagata a sei altre funzioni — poi, prima di questo, dopo aver corretto in shared/dw-app-ui.js e nelle superfici che lo usano (dal deep-pass QA su quel file) — il toast del core senza role="status" aria-live="polite" su core/Genesi/admin, e Genesi senza CSS per il toast di errore — poi, prima di questo, dopo aver corretto in Campo (dal deep-pass QA sull'app) CLASSE_HSE — mancava la chiave «senza-scadenze», e la card di un operatore collegato a Scudo senza nessun documento registrato usciva verde «st-ok», indistinguibile da «regolare» — poi, prima di questo, dopo aver corretto in Conti (dal deep-pass QA sull'app) quattro funzioni — prioritaIncasso, agingIncassi, incassoPerMese, kpiFrom — che non escludevano una fattura stornata per intero da nota di credito dal conteggio urgenza/rischio, a differenza di fattureOltre90/esposizioneClienti/testoSollecito che già lo facevano — poi, prima di questo, dopo aver corretto in Flotta (dal deep-pass QA sull'app) tre copie deboli mai propagate — l'ordinamento del magazzino ricambi con la formula grezza già sostituita in sottoScorta, csvBudget col punto inglese come i quattro export gemelli prima del 17/09, e propostaScorte che diceva «soglia oggi 0» per un ricambio mai impostato come statoScorta prima della correzione — poi, prima di questo, dopo aver corretto il ponte Genesi→Terra (dal deep-pass QA su Terra) — un volume in unità arbitrarie della nuvola («u³», nuvola non georeferenziata) passava per metri cubi veri perché la regex di pulizia toglieva anche l'unità, entrando così nella denuncia annuale e negli altri conti che presumono metri cubi reali — poi, prima di questo, dopo aver corretto in Genesi `pointcloud.js:parseXYZ` (dal deep-pass QA sull'app) — un file XYZ misto (righe con e senza RGB) disallineava l'array dei colori da quello delle posizioni, scalando i colori sui punti sbagliati da quel punto in poi — poi, prima di questo, dopo aver corretto in Sentinella (dal deep-pass QA sull'app) `dataIt`: una copia debole locale leggeva la forma della stringa invece del calendario vero, e un documento che esce (referto, report, scheda volata) scriveva una data inesistente come «30/02/2026» invece di «—» — poi, prima di questo, dopo aver corretto in Campo (dal deep-pass QA sull'app) `testoConsegnaTurno`: il semaforo delle azioni correttive HSE mancava nella checklist della consegna testuale, mentre `rapportoGiornata` già lo mostrava — dopo aver corretto in dw-shell.js i tre difetti dal deep-pass su quel file: `leggiCsv` trimmava OGNI campo, quotato o no, mentre `parseCsvLine` dichiara che un campo tra virgolette conserva apposta gli spazi di contorno (una causale bancaria «  SALDO  » li perdeva comunque solo in `leggiCsv`) — `_combacia` riconosceva una sottosequenza CON BUCHI come «l'inizio» di una tabella (un file estraneo con tre colonne comuni veniva rifiutato come file di un'altra app), e `parseCsvLine` perdeva lo spazio bianco che la guardia anti-formula protegge (il `.trim()` arrivava dopo aver tolto l'apostrofo) — dopo aver corretto in Flotta (quarto giro di deep-pass) il libretto esportato in CSV, che non portava la sezione «Componenti a vita propria» mostrata a schermo e in stampa — dopo aver corretto il ponte `idoneitaDiTurno` (shared/dw-ponti.js): mancava un contatore per l'ottavo stato, «senza data» — propagato a cinque punti di Campo (mappa colore riga, didascalia, Quadro, riepilogo Personale, i due documenti stampati) — dopo aver corretto in Scudo (quinto giro di deep-pass) `cartellaLavoratore`: un DPI previsto dalla mansione e mai consegnato non entrava nel fascicolo per l'ispettore, solo nel Quadro — dopo aver corretto nel core `esitoSparo`: la guardia di coerenza era asimmetrica, bloccava «mancati > fori» ma non il gemello «esplosi > fori» senza mancati scritto — dopo aver corretto in Conti (sesto giro di deep-pass) `incassoAtteso`/`incassoPerMese` e la copia debole del Quadro/delle Fatture: una fattura scartata dallo SdI restava cassa in arrivo e credito sollecitabile — dopo aver corretto in Campo (quinto giro di deep-pass) `rapportoGiornata`/`testoConsegnaTurno`: l'idoneità nei documenti nominava solo chi è NON idoneo, non chi ha un documento HSE scaduto o in scadenza (e un secondo difetto trovato scrivendo il test: `idoneitaDiTurno` non riceveva la data del rapporto, quindi giudicava le scadenze contro l'orologio reale) — dopo aver aggiunto in Flotta (dal delta della ricerca continua, tredicesimo giro) la soglia di vita per i componenti a scaglioni (`vitaAttesaOre` opzionale, non una costante di prodotto): `vitaComponenti` giudica ok/attenzione/scaduto solo se qualcuno l'ha dichiarata, e un componente scaduto o vicino a scadere entra in `prioritaOperative` — dopo aver corretto in Conti (quinto giro di deep-pass) sei funzioni che trattavano una fattura scartata dallo SdI (non emessa) come credito vero — dopo aver corretto in Scudo (quarto giro di deep-pass) `abilitazioneLavoratore`/`pillReq` e `csvRegistroInfortuni`: mancava il ramo "senza data" fra i quattro che `statoScadenzaHSE` sa dire (un corso con la scadenza illeggibile spariva da bloccanti/attenzioni e la pastiglia lo disegnava come "in ordine"), e categoria/gravità potenziale/anonimato del near-miss non facevano il giro export→import — dopo aver corretto in Terra (quinto giro di deep-pass) `anniConVolumi`: ultima copia della guardia calendario debole, un rilievo a calendario impossibile allargava di 73 anni la finestra "Banchi da sempre" — dopo aver corretto in Conti (quarto giro di deep-pass) `registroVendite`: una fattura corretta con la matita mescolava imponibile/imposta calcolati dalle righe vecchie col totale registrato nuovo — dopo aver corretto in Campo (terzo giro di deep-pass) il rapporto di fine turno stampato e firmato, che non portava né i near-miss del turno né il giudizio di idoneità medica (ponte con Scudo) mentre il Quadro schermo e il documento gemello li mostravano già — dopo aver corretto in Sentinella (quarto giro di deep-pass) due delle quattro chiamate a `misuraFuoriCondizioni` rimaste senza il ponte meteo con Campo — dopo aver corretto in Terra (terzo giro di deep-pass) `varianzaLottoAnno`: un rilievo a calendario impossibile ribaltava il verdetto pianificato-vs-reale del lotto — dopo aver corretto in Flotta (secondo giro di deep-pass) tre difetti veri: i CSV esportati scrivevano i decimali col punto inglese invece della virgola italiana; il libretto macchina — «il foglio che si consegna a chi compra la macchina» — non riportava mai il costo orario completo (possesso + esercizio), il numero che il codice stesso dichiara decisivo; l'età del mezzo era calcolata e testata ma non compariva mai a schermo, solo nel CSV — dopo aver corretto in Terra (deep-pass) `sequenzaLotto`: l'articolo scritto a mano («il 80%») invece di `articoloNumero`, e in Flotta (ricerca continua sul mestiere) `PIANI_TAGLIANDO` che non dichiarava la fonte dei suoi passi a ore (generici di settore, non il libretto del mezzo) — dopo aver corretto in Scudo (censimento a doppio punto di chiamata, quinto difetto vero nello stesso giorno, ma di forma diversa: qui il lettore `parseInfortuniCsv` non leggeva affatto le tre colonne della denuncia INAIL, non una singola chiamata che le scartava) il registro infortuni: `dataCertificato`/`denunciaData`/`denunciaNumero`, scritte già nella settima colonna come frase per l'RSPP ma mai come dati rileggibili — un registro esportato e ri-caricato perdeva la denuncia già presentata, senza modale per correggerla dopo la registrazione; ottava/nona/decima colonna in coda, scrittore e lettore insieme, nuovo test con controprova, dopo aver corretto in Sentinella (censimento a doppio punto di chiamata, quarto difetto vero trovato con lo stesso metodo nello stesso giorno) `db.aggiungi("adempimenti",...)`: l'import CSV non passava `periodoMesi`/`giorniConsegna` che `parseAdempimentiCsv` già leggeva — un adempimento re-importato perdeva il periodo dichiarato, `periodoAdempimento` tornava "senza-periodicita" e il bottone "Prepara il report" si rifiutava di partire; nuovo test di wiring con controprova, dopo aver corretto in Conti (censimento a doppio punto di chiamata, terzo difetto vero trovato con lo stesso metodo nello stesso giorno) `csvClienti`/`parseClientiCsv`: la copia di sicurezza dell'anagrafica non portava `listinoId`, quindi un cliente col listino personalizzato ri-caricato dal backup tornava silenziosamente al listino base — quattordicesima colonna, scrittore e lettore insieme (non prima fetta: il campo esisteva già su entrambi i lati dello schermo), nuovo test con controprova, dopo aver corretto in Terra (passata di profondità, binario 2, nessun agente di ricerca) un ponte wired solo a metà: `tolleranzaPct` del rilevatore, provato a livello di modulo (`csvRilievi`/`parseRilieviCsv`/`classeAccuratezza`), non passava dal gestore di import CSV a `db.aggiungi` — un rilievo re-importato perdeva la tolleranza dichiarata e ricadeva sulla tipica in silenzio; stessa famiglia del bug di `rapportoGiornata` in Campo, trovato lo stesso giorno con lo stesso metodo (censimento a doppio punto di chiamata); normalizzato a `null`, non `undefined` (Firestore lancia su un campo `undefined`); nuovo test di wiring con controprova, dopo aver migrato a Conti (`csvClienti`) l'OTTAVO scrittore del vocabolario condiviso di P2 — e la CORREZIONE di un errore ripetuto tre volte: `csvClienti` non ha mai avuto una collisione di nome su `stato` (a differenza di `csvGare`, con cui era stato scartato "per contagio" senza un `grep` separato); `fido` è il campo che D1 misurava «assente (ok)», tredicesima colonna, restano davvero irraggiungibili solo `csvGare`/`csvSquadre`/`csvAzioni`, dopo aver migrato a Sentinella (`csvTarature`) il settimo scrittore del vocabolario condiviso di P2 — l'ultimo dei sei candidati liberi di D1 (allora creduti quattro, poi corretti a tre); settima colonna, prima fetta, dopo aver migrato a Conti (`csvListino`) il sesto scrittore del vocabolario condiviso di P2 — `prezzo` è il campo per cui D1 misurava una riga persa, stesso binario di Terra e degli incassi; sesta colonna, prima fetta; sei scrittori su undici, più della metà, dopo aver migrato a Sentinella (`csvRicettori`) il quinto scrittore del vocabolario condiviso di P2 — la prima volta che la riga non sparisce mai senza il valore misurato (un ricettore senza distanza resta un ricettore); scartati come candidati `csvClienti` e `csvGare` perché avevano già una colonna chiamata `stato` con un significato diverso; undicesima colonna, prima fetta, dopo aver migrato a Conti (`csvPesate`) il quarto scrittore del vocabolario condiviso di P2 — la prima volta con un TERZO codice: `pesiPesata` (riusata, non riscritta) distingue già un peso completo da uno letto a metà (un solo dei due, lordo o tara — `illeggibile`, un ticket guasto) da nessun peso (`mai-misurato`), tre stati genuinamente diversi; ventunesima colonna, prima fetta, dopo aver migrato a Conti (`csvIncassi`) il terzo scrittore del vocabolario condiviso di P2 — scelto invece di `csvPesate` perché più semplice (quattro colonne, un solo campo scartabile), stesso binario misurato/mai-misurato su `importo`, quinta colonna, prima fetta, dopo aver migrato a Terra (`csvRilievi`) il secondo scrittore del vocabolario condiviso di P2 — a differenza di Flotta, che aveva già i due stati scritti a mano, qui il modello non distingueva nessuna ragione per un volume mancante, quindi il binario resta lo stesso (misurato/mai-misurato); ottava colonna, prima fetta (solo lo scrittore, `parseRilieviCsv` resta posizionale e compatibile con i file vecchi), aggiornata anche `CSV_TABELLE` in `dw-shell.js`, dopo aver aggiunto in `shared/dw-ponti.js` il vocabolario condiviso di P2 (docs/RICERCA_CONTINUA_ASSENZA.md §4) — sei costanti (`STATO_CELLA_*`) per dire PERCHÉ una cella di un CSV è vuota o vale zero per convenzione, non solo CHE lo è; prima fetta: un solo scrittore migrato, `csvRicambi` di Flotta, che P4 aveva già trovato scritto con le stesse due parole a mano — il rischio che una seconda copia dello stesso vocabolario nasca da una firma troppo stretta era già lì, pronto a mordere il prossimo scrittore; gli altri dieci CSV restano il passo successivo, dopo aver corretto in Campo un buco di CABLAGGIO trovato con una lettura diretta del sorgente (nessun agente): il rapporto di fine turno STAMPATO E FIRMATO (`rapportoGiornata`, wired il 15/09 con la sezione "Volate del giorno", provata a fondo come funzione pura) non riceveva mai `volateSentinella` dalla pagina — diceva SEMPRE "Sentinella non raggiungibile", anche col ponte P6 che aveva letto dati veri — mentre il documento gemello `testoConsegnaTurno` lo riceveva già; il controllo di cablaggio che esisteva per questa chiamata guardava solo l'inizio della riga e non l'aveva mai visto, rinforzato per nominare esplicitamente il parametro; dopo una revisione di qualità sulla stessa unità: `csvRegistroInfortuni` e `fogliaCartella` non portavano la nota della denuncia INAIL che lo schermo già mostrava — la settima colonna del CSV era un `?:` che poteva dire un solo avviso alla volta, e ora compone un elenco (`note`, unito con " · ", la stessa forma dello schermo) invece di sceglierne uno tacendo gli altri; `csvRegistroInfortuni` guadagna anche un `oggi` iniettabile (prima usava `new Date()` fisso, non testabile a una data precisa), dopo aver aggiunto a Scudo (dal delta della ricerca continua sulla scadenza della denuncia INAIL, D.P.R. 1124/1965 art. 53, testo verificato via WebSearch) `scadenzaDenunciaInail`: due termini diversi da due basi diverse — 2 giorni dalla ricezione del certificato medico (`dataCertificato`, campo nuovo) per il caso ordinario (oltre 3 giorni di assenza), 24 ore dall'evento per il caso mortale. Il termine mortale è dichiarato come MASSIMO, non preciso: Scudo registra solo il giorno dell'infortunio, non l'ora, quindi non si può contare un termine in ore — si tiene il caso peggiore (il giorno dopo) e lo si dice. Applica anche la decisione 17 (l'assenza non è un dato favorevole) a un obbligo legale: una prognosi ancora aperta (`giorniAssenza: null`) non è "non dovuta", è "non si sa ancora" — due `motivo` diversi per due `null` diversi, non lo stesso "da valutare" indistinto. Wired nel registro degli eventi (nota testuale, non badge: la barra dei comandi è già piena) e nel modale di analisi; tre campi nuovi nel form di registrazione (`dataCertificato`/`denunciaData`/`denunciaNumero`) — nessun modo di tornarci sopra DOPO la registrazione, il registro è di sola aggiunta: un limite dichiarato, non nascosto. Verificato anche nel browser (`tests/browser/scudo-denuncia-inail.mjs`: i casi reali della dimostrazione, i2/i7/i9 con "manca il certificato" e i8 con "prognosi aperta" — le due ragioni non si scambiano mai), dopo aver costruito il ponte Campo→Sentinella (sovrapposizione 3g di `docs/MAPPA_ECOSISTEMA.md`, cercata il 15/09): `meteoDelGiorno` (in `shared/dw-ponti.js`, perché guarda la forma del dato di Campo) traduce i turni meteo di un giorno in `{pioggia, ventoForte}` — `pioggia` solo se TUTTI i turni di quel giorno sono d'accordo (altrimenti `null`, mai dedotta a caso), `ventoForte` è **sempre e solo** un sospetto qualitativo perché Campo non sa dare un numero in m/s, mai un verdetto. `ponteCampo()` in `sentinella-data.js` (stessa forma di `ponteScudo`, stessa esclusione dalla copertura) fa da async fetch; `misuraFuoriCondizioni` accetta un terzo argomento opzionale e retrocompatibile — un dato misurato in loco vince sempre su uno dedotto dal turno di Campo, e il confronto resta per GIORNO, non per l'istante della misura (Sentinella non registra il turno), dichiarato sempre nella frase mostrata all'utente. Wired su un solo punto di consumo (la riga della lettura), CSV ed export invariati di proposito. Non testabile end-to-end nel browser demo per lo stesso motivo di `ponteScudo`/`AZI` (in demo il ponte torna sempre "non leggibile"): verificato con test puri su `meteoDelGiorno` e `misuraFuoriCondizioni`, più un controllo sul cablaggio nel sorgente della pagina, dopo aver aggiunto a Terra (ultimo delta del tredicesimo giro di ricerca continua) `serieAnni` dentro `banchiDaSempre`: il totale «almeno 62.700 m³» diceva CHE un banco non è stato misurato in tutti gli anni della finestra, non DOVE — il modulo calcolava già il valore anno per anno dentro il proprio ciclo di somma e lo buttava via all'uscita. Prima fetta: solo il valore misurato/non misurato per anno, niente `statoProgettuale` né `volumePianificato` per banco (non esiste nel modello un'entità "banco" con un ciclo di vita proprio — decisione architetturale non presa qui, di proposito, per non scriverla di sfuggita). Nella sezione «Lo stesso banco, da sempre» della Denuncia, sotto il totale, compare la riga anno per anno (mostrata solo con più di un anno in finestra). Verificato anche nel browser (`tests/browser/terra-banchi-serie-anni.mjs`: la riga del banco 2 deve riportare ESATTAMENTE 2024 non misurato, 2025 22.000 m³, 2026 40.700 m³ — la stessa serie che il totale aggregato già dichiarava, non un secondo conto), dopo aver aggiunto a Terra (quinto dei sei delta dello stesso giro di ricerca, parente di `sequenzaLotto`) `aperturaFuoriProgramma`: un lotto può dichiarare `aperturaPrevista: "AAAA-MM"`, e la funzione confronta quel mese col vero `apertoIl` — non con l'avanzamento di un altro lotto (quello è `sequenzaLotto`), col CALENDARIO del progetto. `verso` usa un vocabolario diverso apposta ("anticipo"/"ritardo", non "avanti"/"indietro" di `varianzaLottoAnno"): una data non è un volume. Nella dimostrazione il Lotto 4, previsto per novembre 2023, è stato aperto a maggio 2024 — 183 giorni di ritardo, il caso più comune in cava (un'autorizzazione, un accesso). Verificato anche nel browser (`tests/browser/terra-apertura-programma.mjs`), dopo aver aggiunto a Sentinella (dal delta della ricerca continua, nono giro — escalation sui superamenti ripetuti, verificato indipendentemente sul codice vero prima di scrivere: `statPeriodo`/`confrontoMesi`/`andamentoRicettore` non sommano mai i superamenti di TUTTI i punti di un ricettore su una finestra mobile) `superamentiUltimiGiorni`: conta gli episodi sopra la soglia EFFICACE (quella del ricettore, non quella grezza del punto) di tutti i punti di un ricettore in una finestra mobile, e dichiara un `pattern` quando raggiungono la soglia — un parametro, non un numero cablato, perché nessuna fonte del mondo ne dà uno universale. La frase entra nella bozza dell'azione correttiva («è il 3° superamento negli ultimi 30 giorni su questo ricettore») e un badge compare nel ponte, entrambi silenziosi finché non c'è un pattern vero. Il caso non è nella dimostrazione reale (zero superamenti aperti oggi, misurato) — forzarlo su V2 avrebbe rotto la sua dimostrazione dedicata (la soglia del ricettore, 20 mm/s, vince su quella del punto, 5) — quindi verificato nel browser iniettando un punto apposta (`tests/browser/sentinella-escalation-superamenti.mjs`), mai sul file su disco, dopo aver aggiunto a Terra (stesso giro di ricerca) `sequenzaLotto`: `lotto.ordine` esiste da sempre ma non era mai usato in nessun controllo, solo mostrato nel verbale — un lotto può dichiarare `dipendeDa: {lottoId, percentuale}`, e la funzione dice (non blocca: Terra non ha un bottone "apri" distinto dal form generico) se è stato aperto rispettando la soglia sul lotto precedente, con la stessa forma `{pertinente, frase}` già usata da `attesaCollaudo`/`attesaRecupero`. Due stati nella dimostrazione, di proposito: il Lotto 5 è fuori sequenza (aperto prima che il Lotto 4 raggiungesse l'80%, oggi al 34,8%), il Lotto 6 la rispetta — verificato anche nel browser (`tests/browser/terra-sequenza-lotto.mjs`: il badge "fuori sequenza" e la frase devono riportare ESATTAMENTE la percentuale calcolata dal modulo), dopo aver aggiunto a Terra (dal delta della ricerca continua, sequenziamento multi-anno, verificato indipendentemente prima di scrivere codice) `varianzaLottoAnno`/`volumePianificatoLottoAnno`: `varianzaMensilePiano` è aggregata su TUTTI i lotti insieme, quindi non dice QUALE lotto sta slittando — un ritardo sul Lotto 3 si nasconde dietro un Lotto 1 in anticipo. Il nuovo campo opzionale `lotto.volumiAnnuali` porta il piano per anno, e il confronto riusa `volumeMisuratoDiLotto` filtrando i rilievi sull'anno invece di riscrivere il ponte lotto→fronte→rilievo — prima fetta: un solo lotto della dimostrazione (`lo4`) dichiara il piano, gli altri cinque restano silenziosi (campo nuovo, nessun numero inventato), il form per scriverlo dagli altri lotti resta il passo successivo — verificato anche nel browser (`tests/browser/terra-piano-lotto-anno.mjs`: la riga del lotto deve mostrare ESATTAMENTE il verso e lo scarto calcolati dal modulo, non un numero riscritto nella pagina), dopo aver aggiunto a Scudo (dal delta della ricerca continua, tema segnalato tre volte — luglio, 09/08, 16/09 — mai colmato prima d'ora) il fascicolo macchina: entità `attrezzature/{id}` (tipo/modello/matricola/costruttore/anno) collegata alla verifica periodica tramite `attrezzaturaId`, con `attrezzaturaDiScadenza` a distinguere «non ancora collegata» da «collegamento rotto» (un id che non trova più niente perché l'attrezzatura è stata tolta dall'anagrafica) e `descriviLegameAttrezzatura` a scriverne la frase — prima fetta: la verifica periodica già esistente si arricchisce (tendina di collegamento + nota viva con matricola/costruttore/anno), un form di censimento dedicato resta il passo successivo — verificato anche nel browser (`tests/browser/scudo-verifica-periodica.mjs`, esteso: la tendina deve mostrare il legame salvato e il salvataggio deve persistere alla riapertura, non solo mostrare la selezione fatta), dopo aver aggiunto a Scudo (dal delta della ricerca continua, dodicesimo giro) il preset `rischio-chimico` (gemello di `rumore-vibraz`, titolo IX D.Lgs 81/08) e il tipo di documento «Scheda dati di sicurezza (SDS)» — prima fetta: entrano nel ciclo di vita generico già esistente (scadenzario, valido/da rivedere/scaduto), i campi propri (sostanza, classificazione, data di revisione) restano il passo successivo — dopo aver aggiunto a Scudo (dal delta della ricerca continua, dodicesimo giro — "notifiche automatiche", primo passo senza server) `notificheScadenzeNonLette`: un contatore di scadenze urgenti che RESTA acceso finché la pagina Scadenze non si visita, non solo mentre la si guarda — "nuova" non è un campo salvato, si deduce confrontando `livelloScadenza` alla data dell'ultima visita (un solo timestamp, `impostazioni.scadenzeVisteIl`) con quello di oggi, senza dover storicizzare ogni scadenza — verificato anche nel browser (`tests/browser/scudo-notifiche-scadenze.mjs`: il badge deve sparire DOPO la visita, scrivendo il record davvero — un `aggiorna`→`aggiungi` scambiato non lo vedrebbe nessuna suite `node` — e nel farlo si è trovato un difetto CSS reale: `.badge` dichiara `display:inline-flex` con la stessa specificità di `[hidden]{display:none}`, quindi l'attributo `hidden` da solo non nasconde mai il badge — visibile solo misurando il RENDERING, non la proprietà DOM), dopo aver aggiunto a Conti (dal delta della ricerca continua, decimo giro) `statoPianoRientro`: un accordo di pagamento a rate su una fattura scaduta, fra il sollecito e la messa in mora formale — le rate sono una CASCATA (ogni rata copre il cumulato fino a lì, non un incasso a sé), e tre esiti dichiarati (`rispettato`/`in-ritardo`/`decaduto`, mai un "a posto" tacito): "decaduto" solo se la rata in ritardo resta scoperta anche quando scade anche la rata successiva, e allora il residuo torna nell'escalation intera del sollecito. Prima fetta come `componentiDelMezzo`/`sezionePeggiore`: sola lettura (un badge nell'elenco fatture), il form per registrare un piano dalla fattura resta il passo successivo — verificato anche nel browser (`tests/browser/conti-piano-rientro.mjs`: il badge deve comparire sulla fattura GIUSTA, un difetto — il confronto per `id` invece che per `fatturaId` — che nessuna suite `node` può vedere), dopo aver aggiunto a Conti (dal delta della ricerca continua, decimo giro) `statoRecupero`: `livelloSollecito`/`testoSollecito` ricalcolano il livello dal solo ritardo, ogni volta, senza sapere se una lettera è già PARTITA — un log leggero (`fattura.solleciti: [{livello, data, canale}]`) scritto SOLO quando l'utente conferma un invio già avvenuto (bottone "Segna come inviato" accanto a "Sollecito", nessun invio automatico) rende "mai comunicato" uno stato dichiarato invece di un livello zero, e distingue il livello comunicato da quello che il ritardo di oggi implicherebbe — verificato anche nel browser (`tests/browser/conti-solleciti-storico.mjs`: il bottone deve aprire la modale sulla FATTURA GIUSTA, un difetto — l'ID scambiato per il numero — che nessuna suite `node` può vedere, e la registrazione deve sopravvivere alla chiusura della modale), dopo aver aggiunto a Flotta (dal delta della ricerca continua, undicesimo giro — prima fetta) `componentiDelMezzo`/`vitaComponenti`: pneumatici, cingoli e denti benna guadagnano un punto di partenza sulle ore del mezzo, riusando lo schema di `azzeramentiDelMezzo`/`spezzaLetture` — verificato nel browser (`tests/browser/flotta-componenti-vita.mjs`), dove il PRIMO collegamento alla pagina aveva un difetto reale (il filtro per nome mezzo applicato a un elenco già scoperto a un mezzo solo, quindi sempre vuoto) che nessuna suite `node` poteva vedere, dopo aver corretto in Conti (dal delta della ricerca continua, decimo giro) `esitoMovimento`: un pagamento più basso dell'aperto che coincide con lo sconto cassa concordato (`scontoCassa: {pct, giorniEntro}` sulla fattura, `scontoCassaMaturato` la calcola) non è più letto come "è un acconto" — diventa grado `certo` con l'indicazione di registrare anche la nota di credito che chiude davvero la fattura; fuori termine, o senza uno sconto dichiarato, il comportamento resta quello di sempre, dopo aver aggiunto a Scudo (dal delta della ricerca continua, undicesimo giro — ICAM) `barriereRicorrenti`/`BARRIERE_MANCATE`: non «che cosa ha causato l'evento» ma «che cosa avrebbe dovuto fermarlo e non l'ha fatto», sorella di `causeRicorrenti` (stessa guardia di leggibilità, non ricopiata), con un chip multi-select nella modale di analisi (a differenza della causa, che è singola) — verificato anche nel browser (`tests/browser/scudo-barriere-icam.mjs`: il multi-select e la sua persistenza al salvataggio, che nessuna suite `node` può vedere) e con un caso vero già in demo (`an1`/i1, la fascia di rispetto non delimitata che il suo stesso «perché» già descriveva), dopo aver aggiunto a `leggiCsv` (dal delta della riverifica su PAROLE) `nRighe` — il numero di riga FISICO su cui comincia ogni riga logica, che un a capo dentro le virgolette può spostare senza chiudere la riga — e migrati con lei gli ultimi due lettori non standard rimasti (`scudo.scartiAzioniCsv`, `conti.scartiClientiCsv`): la migrazione dei 21 lettori CSV alle righe fisiche, aperta dal delta PAROLE del 15/09, è ora completa, dopo aver aggiunto a Flotta (dal delta della ricerca continua, undicesimo giro, che riprende un gap dichiarato aperto il 15/09) `frequenzaFermiControStoria` — terza sorella di `consumoControStoria`/`costoControStoria`: il RITMO dei fermi (episodi al giorno, non giorni persi) confrontato fra la finestra recente e la storia del mezzo, per accorgersi che un mezzo si guasta più spesso prima che scada un tagliando a soglia fissa — collegata a `prioritaOperative` come terza voce "trend" (badge "Fermi in aumento", tolleranza dichiarata `TOLLERANZA_FERMI_PCT=40`, nessuna fonte di settore per questo numero), dopo aver aggiunto a Conti (dal delta della ricerca continua, decimo giro) `concentrazionePortafoglio` — quanto pesa il cliente più esposto sul credito aperto totale, riusando `esposizioneClienti` invece di ricalcolare il totale una seconda volta, `calcolabile:false` quando il credito aperto è zero — mostrata nella scheda Clienti sotto la lista dell'esposizione, e verificata anche nel browser (`tests/browser/conti-barre-peso.mjs`, sezione 6: la quota scritta nella nota deve essere quella che le righe della lista stessa danno, non una copia ricalcolata a parte), dopo aver migrato anche l'ultima forma standard-nel-verdetto-ma-non-nella-firma rimasta fuori dal quarto lotto — `scartiTelemetriaCsv` di Flotta, che riconosce l'intestazione per NOME di colonna (`mappaTelemetriaCsv`) e non con una parola chiave fissa: il predicato passato a `righeCsvNumerate` chiede «sono la prima riga vista?» invece di «assomiglio a un'intestazione?», e la riga persa senza nome del mezzo torna a essere quella FISICA anche nella forma posizionale senza intestazione riconosciuta (controprova: rimessa la vecchia numerazione per posizione, `riga 5` torna `riga 3` e la prova cade), dopo aver aggiunto a `righeCsvNumerate` (dal delta della riverifica sul documento invecchiato PAROLE, proposta 4 del Blocco 2 — riscontrata identica in tutti e 21 i lettori) il numero di riga FISICO nel file invece della posizione nell'elenco già scartato, e migrati un secondo lotto (`scartiScadenzeCsv`/`scartiInfortuniCsv` di Scudo, `scartiMonitoraggiCsv`/`scartiRicettoriCsv`/`scartiAdempimentiCsv`/`scartiVolateCsv` di Sentinella) un terzo (`scartiSquadreCsv`/`scartiPianoCsv` di Campo, `scartiRicambiCsv`/`scartiMezziCsv` di Flotta) e un quarto (`scartiFattureCsv`/`scartiGareCsv`/`scartiListinoCsv` di Conti — i lettori standard sono ora tutti migrati), dopo aver esteso `righeCsvNumerate` per accettare anche un PREDICATO oltre a una parola chiave (senza cambiare il contratto a stringa per i 18 chiamanti già migrati) e aver migrato con lui `scartiLavoratoriCsv` di Scudo, che riconosce l'intestazione sulla prima cella già scomposta invece che con `isIntestazione` — restano cinque forme non standard basate su celle già parsate invece che su testo grezzo (`scartiAzioniCsv` di Scudo, `scartiTelemetriaCsv` di Flotta, `scartiPesateCsv`/`scartiIncassiCsv`/`scartiClientiCsv` di Conti), dopo aver aggiunto a Genesi (dal secondo giro di ricerca) `burdenPerForo` — il pannello «Burden per foro» sulla scheda Progetto 2D, che elenca il burden vero di TUTTI i fori insieme leggendo `h.burdenVero`/`h.burdenLoc` già scritti da `computeEnergia2D` a ogni rigenerazione della maglia: nessun import, nessun calcolo nuovo, verificato anche nel browser (`tests/browser/genesi-burden-per-foro.mjs`, 11 prove più la controprova), dopo aver riscritto in Sentinella (dal delta della riverifica su PAROLE, proposta 2) la provenienza del periodo di un adempimento al positivo invece che in negazione, e aggiunto a `run-stile.mjs` la regola 33 (proposta 3, metà b) — mai «non rilevato» in nessun testo, perché nei rapporti di prova italiani vuol dire il contrario di «non misurato» — dopo aver corretto in `numeri-nei-documenti.mjs` una regex che smetteva di leggere un modulo condiviso appena la sua copertura saliva sopra il fondo storico (l'ancora di fine riga non ammetteva il testo «(il fondo era N: alzalo)» che `copertura-funzioni.mjs` appende in quel caso — trovato perché `dw-shell.js` è salito da 61/61 a 62/62 nella stessa unità), dopo aver aggiunto a `sezionePeggiore` di Terra (dal delta del sesto giro di ricerca, lacuna 2 sulle sezioni trasversali per fronte, scomposta il 15/09 prima di scrivere codice) la prima fetta — un fronte porta un array opzionale e additivo di sezioni, e con zero sezioni il verdetto ricade identico su `conformitaGeometria`; collegata subito al posto di `conformitaGeometria` in `conformitaProgetto`, senza cambiare nessun contratto quando nessuna sezione è dichiarata (il form a righe ripetibili per scriverle resta la fetta successiva), dopo aver aggiunto a `scartiInfortuniCsv` di Scudo e `scartiMonitoraggiCsv` di Sentinella (dal delta della riverifica sul documento invecchiato ASSENZA) i due ultimi lettori CSV rimasti «muti» — adesso ogni riga scartata si nomina con la sua ragione, e `frasePersi` la appende ai messaggi d'import delle due pagine, dopo aver aggiunto al registro vendite di Conti (dal delta della ricerca su trasporto conto terzi e rese) la causale della nota, già scritta e mostrata altrove ma tenuta fuori dal CSV per il commercialista, a `attesaRecupero` di Terra (dal delta della ricerca sul ripristino progressivo) il gemello di `attesaCollaudo` per la transizione esaurito→recupero iniziato, a `lavoriNonConclusi` di Campo (dal delta della ricerca sulla consegna di turno) la causale e i minuti di un fermo nella riga stampata, non solo nel Pareto interno, a `testoPromemoriaAzione` di Scudo (dal delta della ricerca sulle azioni correttive) lo stesso promemoria manuale già usato per le scadenze dei lavoratori, ma per il responsabile di un'azione correttiva, a `etaMezzo` di Flotta (dal delta della ricerca continua sul TCO) la messa in servizio prima e il possesso come ripiego, mai un'età negativa su una data nel futuro, alla pagella di Flotta il costo orario col possesso portato in riga (già calcolato, mai passato al confronto fra mezzi) senza toccare verdetto o ordine, a `run-kpi` la prova che «saldata» e «parziale» non sono mai vere insieme in `statoFattura` di Conti, a `claims-convergenza` il limite a tre scritture, a `kpiFrom` di Scudo un `oggi` fisso, alla conformità di Terra il fronte conteso fra due lotti, a `tagliandiInScadenza` di Flotta lo stesso criterio di `urgenzaManutenzione`, a `fogliaVolata` di Sentinella la lettura trovata per valore e non solo per (data, ora), a `applicaIncassi` di Conti la cecità alle note di credito, a `cancellazioneLasciaBuco` la numerazione DDT senza salti dichiarata ma non imposta, al margine fra esaurimento e scadenza in `vitaCava` di Terra, alla sospensione temporanea in `abilitazioneLavoratore` di Scudo, a `reclamiPerRicettore` di Sentinella l'aggregazione per punto, a `costoControStoria` di Flotta il costo medio per intervento contro la sua storia, a `varianzaMensilePiano` di Terra lo scarto del mese corrente dal piano annuo, a `prioritaOperative` di Flotta le voci "trend" sul consumo e sul costo fuori tolleranza, a `avvisiChiusuraTurno` di Campo gli avvisi (non bloccanti) sull'appello e sulle attività aperte alla chiusura del turno, a `tendenzaRitmo` di Terra il ritmo corto contro quello lungo, a `testoSollecito` di Conti l'escalation per livello del sollecito, a `fattureOltre90` di Conti l'elenco per il commercialista, a `cartellaLavoratore` di Scudo gli infortuni della persona collegati al fascicolo, a `visitaRientroNecessaria`/`riepilogoInfortuni`/`cartellaLavoratore` di Scudo la visita medica di rientro dopo un'assenza oltre 60 giorni (art. 41 c.2 lett. e-ter), a `GRAVITA_INFORTUNIO`/`infortunioGrave`/`giornateConvenzionali` di Scudo il terzo e quarto gradino di gravità di un infortunio vero coi giorni convenzionali UNI 7249 nell'indice di gravità, a `#inf-list` di Scudo la lettura dell'etichetta di gravità dal vocabolario invece del campo grezzo (trovato da una QA visiva), e alla barra in basso di Sentinella il bottone «Scadenze» al posto di «Adempimenti» (i bersagli di tocco a 320px, misurati con Playwright, sono saliti da 41,4 a 45,61–46,86 px):

> ⚠️ **E quel numero conta NOVE suite, non tutto quello che gira.** Il giro
> `node` completo esegue **4927** asserzioni su **47** comandi *(18/12: +1 sugli import del banco nuovo del primo ingresso nel 3D, +1 in run-pointcloud sulle facce di un PLY, +1 in run-kpi sui CSV nella codifica di Windows, +2 in import-esistenti sui due script nuovi dei campioni del ritaglio, +1 in run-pointcloud sul ritaglio letto da Open3D e CloudCompare, +1 sugli import del banco nuovo della tinta dei modelli, +1 in run-pointcloud sui file scritti da Open3D, +1 sugli import del banco nuovo della voce dei cursori, +1 sugli import del banco nuovo del cursore del ritaglio, +1 sugli import del banco nuovo dello stesso file nel visore, +1 sui bottoni che dichiarano il loro tasto in aria-keyshortcuts, +1 sugli import del banco nuovo dei tasti della pianta, +1 sugli import del banco nuovo del file trascinato sul visore, +1 sugli import del banco nuovo dei tasti sotto le finestre; ricontato il 17/12, +1 sulla prova del tono che legge anche le frasi con un apostrofo sfuggito, +1 sul tono d'errore di ogni messaggio di rifiuto della pagina, +1 sulla frase di un salvataggio non riuscito nell'organizzazione, +1 sulla frase del modello 3D che non si legge, una sola per il visore e il «Fronte 3D», +1 sulla ragione che il visore dà quando il volume del ritaglio non si calcola, +1 in run-pointcloud sulle frasi del visore quando non esce nessun punto, +1 in run-kpi sui messaggi con avvisi in ambra, +1 da un banco nuovo nel giro (margini dei pannelli), +1 da un banco nuovo nel giro (righe del rilievo), +1 da un banco nuovo nel giro (tendine intere), +1 da un banco nuovo nel giro (provenienza dei referti), +1 da un banco nuovo nel giro (griglia del Progetto 2D), +1 da un banco nuovo nel giro (elenchi della Home), +1 sulla pastiglia della qualità grafica, +1 sulle righe che gli import CSV lasciano fuori, +1 da un banco nuovo nel giro (righe scartate nel visore), +1 da un banco nuovo nel giro (campi che arrivano), +1 sui bottoni nominati da un banco, +1 da un banco nuovo nel giro (bottoni che aprono un file), +1 sul LAS troncato, +1 sul rifiuto dell'onda, +1 da un banco nuovo nel giro, +1 sul resoconto dei referti, +1 da un banco nuovo nel giro, +1 sul resoconto dell'import XML, +1 da un banco nuovo nel giro, +1 sull'andata e ritorno della legge di sito, +1 sulla volata JSON, +1 su fraseCampiXmlIlleggibili, +1 sul righello degli import (lo spread), +1 sul consuntivo da Campo, +1 sul fronte 3D OBJ, +1 su preShiftOBJ, +1 su parseXYZ/parsePLY, +1 su dxfLeggi, +1 da un banco nuovo nel giro, +1 su versoDaPiano, +1 su ondaDaCsv, +1 su profiloDelFronte, +1 da un banco nuovo nel giro, +1 su campiIllegibili, +1 su ordineLungoIlFronte, +1 da un banco nuovo nel giro, +1 da un banco nuovo nel giro, +1 da un banco nuovo nel giro, +1 da un banco nuovo nel giro, +1 sulle correzioni della seconda revisione del visore, +1 sugli indirizzi temporanei liberati, +1 da un banco nuovo nel giro, +1 sul lettore delle nuvole fuori dalla pagina, +1 dal modulo nuovo nel censimento delle funzioni mai usate, +1 da un banco nuovo nel giro, +1 sull'OBJ grande, +1 sulla nuvola grande, +1 sull'esito delle righe della scheda a parole, +1 sui comandi accesi coi colori forzati, +1 da un banco nuovo nel giro, +1 sul trascinamento su una volata grande, +1 da un banco nuovo nel giro, +1 da un banco nuovo nel giro, +1 sulla fascia senza rete, +1 da un banco nuovo nel giro, +1 sui nomi dei comandi, +1 su `requisitoMinimo`, +1 su `cifreFedeli`, +1 sulle frasi di «Ruota/Scala tratti», +1 sulla minuscola dopo il punto nei documenti di Genesi, +1 sul ritorno dal visore nuvola, dopo `volataDaScena`, `fraseNessunForoLibero`, `eAltri`/`tuttiI`, `nessunaFilaConDueFori`, `schedaForo3D`, la Home senza lo scambio finto e `intervalloScritto`, +1 ciascuno in run-kpi; prima ricontato il
> 15/12: +1 in run-kpi sulla carica scritta come testo; +1 in run-kpi sul ritardo scritto come testo; +1 in run-kpi sui riferimenti della foto; +1 in nomi-liberi sul `c` avanzato (parametri con uno scope); +1 in run-kpi sull'onda composita; +2 in run-kpi sul file per Sentinella; +1 in documenti-dimostrazione sulla cella mozza; 14/12: +1 in run-kpi sulla roccia che il conto ha usato; +1 in run-kpi sulle costanti della PPV prevista; +2 in run-kpi sul numero del foro deciso in un posto solo; +2 in run-kpi sulla copia del progetto di «Annulla»; +2 in run-kpi su `jitterGeo` e `worldJitter`; +2 in run-kpi sulle due funzioni del fronte del 3D salite nel modulo; 14/12: +1 in run-kpi sulle volate illeggibili, e +1 perché una suite conta i file e ne è nato uno, `genesi-home-illeggibili.mjs`; 14/12: +1 in run-kpi sulla colonna incollata, e +1 perché una suite conta i file e ne è nato uno, `genesi-tabella-incolla.mjs`; 14/12: +1 in run-kpi sul lettore dei numeri condiviso (una colonna incollata non è un numero); 12/12: +1 perché una suite conta i file e ne è nato uno, `genesi-visore-senza-rete.mjs`; 11/12: +1 in run-pointcloud su `testoRitaglio`, e +1 perché una suite conta i file e ne è nato uno, `genesi-visore-ritaglio.mjs`; 11/12: +1 in run-pointcloud sul .pts di Leica; 11/12: +1 in run-pointcloud sulle normali e sull'intestazione delle colonne; 11/12: +1 in run-pointcloud sul CSV col punto e virgola; 11/12: +1 in run-pointcloud su `puntiOBJ`; 11/12: +1 perché una suite conta i file e ne è nato uno, `genesi-visore-gltf.mjs`, e +1 in run-pointcloud su `gltfNonLeggibile`; 11/12: +1 perché una suite conta i file e ne è nato uno, `genesi-catalogo-mancante.mjs`; 11/12: +1 perché una suite conta i file e ne è nato uno, `genesi-aggiornamento.mjs`; 11/12: +1 in run-kpi sullo spazio del browser bloccato; 11/12: +2, una in run-kpi sullo spazio del dispositivo pieno e una perché una suite conta i file e ne è nato uno, `genesi-spazio-pieno.mjs`; 11/12: +1 perché una suite conta i file e ne è nato uno, `genesi-foto-grande.mjs`; 11/12: +1 perché una suite conta i file e ne è nato uno, `genesi-file-sbagliati.mjs`; 10/12: +1 perché una suite conta i file e ne è nato uno, `genesi-nome-sulla-scena.mjs`; 09/12: +2, una con `legaUnita` in run-kpi e una perché una suite conta i file e ne è nato uno, `genesi-unita-schermo.mjs`; 09/12: +1 perché una suite conta i file e ne è nato uno, `genesi-colonna-esiti.mjs`; 06/12: +1 con «finestra» al posto di «modale» nelle stringhe a schermo; 06/12: +1 con la distanza scalata scritta «m/√kg»; 06/12: +1 con la carica automatica che nomina il campo mancante (`caricaAutoSenzaConto`); 06/12: +1 perché una suite conta i file e ne è nato uno, `genesi-livelli-3d.mjs`; 05/12: +6 perché una suite conta i file e ne sono nati sei, `genesi-home-barra-elenchi.mjs`, `genesi-visore-inquadra.mjs`, `genesi-hud-telefono.mjs`, `genesi-camere-telefono.mjs`, `genesi-hud-legende.mjs` e `genesi-schermo-basso.mjs`; 03/12: +1 perché una suite conta i file e ne è nato uno, `genesi-riconciliazione-sintesi.mjs`; +2 perché una suite conta i file e ne sono nati due, `genesi-tabella-selezione.mjs` e `genesi-scheda-al-foro.mjs`; 01/12: +1 perché una suite conta i file e ne è nato uno, `genesi-disegno-a-riposo.mjs`; +1 con le frecce di primo movimento (`frecceDiPrimoMovimento`); +1 perché una suite conta i file e ne è nato uno, `genesi-bersagli-misura.mjs`; il 30/11: +1 con `versoDellaSequenza`, +1 con `aperturaCamera`; +1 con le tre funzioni pure di Genesi salite nel modulo; il 29/11: +1 perché una suite conta i file e ne è nato uno, `genesi-inclinazione-3d.mjs`; prima il
> 28/11, con TUTTI e 47 i comandi a
> posto: gli ultimi due sono `xml-nostro-da-altri.mjs` — il piano d'innesco XML che Genesi SCRIVE, letto dal parser severo della libreria standard di Python: 21 asserzioni — e la sua controprova, 26 (più 3 in `import-esistenti`); i due prima, sempre del 27/11, sono `dxf-nostro-da-cad.mjs` — il disegno DXF che Genesi SCRIVE, letto da ezdxf: 22 asserzioni — e la sua controprova, 23 (più 3 in `import-esistenti`, che conta un'asserzione per file); i due del 26/11 erano `dxf-da-cad.mjs` e la sua controprova — lo stampa `giro-node.mjs` ogni volta che gira, non lo si insegue a
> mano. I due banchi nuovi di Genesi (timeline dello sparo
> [play/pausa/scrub, 13 asserzioni] e modellazione 3D del fronte
> [trascinamento cresta/piede, 13 asserzioni]) sono banchi del BROWSER:
> e il banco sul cursore di trasparenza del fronte in vista Raggi-X contano nei 664 banchi sorvegliati altrove, non in queste 4829. ⚠️ Tenendo il conto di ogni lancio della stessa giornata è successa
> la STESSA causa già chiusa per G56c/G56d, non una nuova: un 4229 misurato
> subito dopo aveva `numeri-nei-documenti.mjs` ancora rosso (il documento
> non aveva ancora il conto giusto delle funzioni di `genesi-data.js`, 175
> invece di 176 dopo `trattiRuotati`) — e un comando che cade non viene
> contato mentre cade, quindi le sue 43 asserzioni mancavano dal totale.
> Corretto quel documento, il giro torna verde su tutti i comandi e il
> numero sale ai 4272, poi 4279 dopo G58, poi 4281 dopo G59 (+2, esattamente
> i due test nuovi di `deviazioneStatistiche`), poi 4282 dopo
> la correzione di `syncTrattoUI` (+1, il nuovo test sulla guardia `!inCorso` —
> rimisurato SOLO dopo aver chiuso `numeri-nei-documenti.mjs` sui numeri nuovi,
> non a mente sopra il 4281 vecchio). **Non era instabilità
> nei tre giri precedenti: era lo
> stesso comando rosso, la stessa mancata conta**, la terza volta nello
> stesso giro di unità — ed è la controprova che la regola "un comando che
> cade non conta" non è un caso isolato del 19/09, è strutturale a come
> `giro-node.mjs`
> somma. La lezione non è sul numero, è sul metodo: **si rimisura DOPO ogni
> correzione, non si propaga a mente il delta di
> un'unità sopra un numero che potrebbe già essere sbagliato per un'altra
> ragione**)* — ⚠️ e quel
> numero **NON oscilla a parità di codice**: cambia solo quando cambiano le
> prove (misurato il 17/09 — la stessa apparente "oscillazione" vista quel
> pomeriggio, 4046→4091→4092, era il confronto fra un numero scritto in un
> commit precedente e una misura fresca dopo che il codice era già cambiato,
> non instabilità: tre lanci sullo STESSO commit invariato hanno dato 4092
> tutte e tre le volte), quindi non lo si insegue a mano: lo
> stampa `giro-node.mjs` ogni volta che gira (il
> quarantunesimo comando, dal 16/09, è `prove-grep-scadute.mjs`: rilancia i comandi
> `grep` scritti nei documenti di ricerca continua e confronta l'uscita con
> quella dichiarata — un "non c'è" scaduto in poche ore, non in giorni).
> ⏱️ **Dal 09/08 quel numero non si scrive più a mano: lo stampa il giro**
> (`node apps/deepwork-id/tests/giro-node.mjs`, riga «Asserzioni eseguite dal
> giro»), col suo denominatore accanto — 27 comandi su 41 hanno una riga da
> sommare (dal 15/09 anche `numeri-nei-documenti.mjs`, corretto un difetto suo:
> vedi il suo commento), e gli altri **14 sono nominati** invece che contati.
> ⛔ *E «lo stampa il giro» non bastava: era rimasto **2.757** mentre il giro ne
> eseguiva 2.815 — stale di cinquantotto — perché stamparlo e ricopiarlo a mano
> sono la stessa cosa. Dal 09/08 il giro, dopo aver stampato il totale,* **apre
> questi due documenti e pretende che dicano lo stesso numero**: se no scrive
> quale documento sbaglia e *esce diverso da zero. Un dato si sorveglia dove
> nasce — qui, che è l'unico posto che li ha lanciati tutti; in*
> `numeri-nei-documenti.mjs` *vorrebbe dire rilanciare il giro dentro il giro.*
> ⛔ *Prima era ricopiato a mano e diceva **2.663**, poi **2.728**: il vero è
> 2.757. E il difetto stava anche nel modo di misurarlo — il primo righello
> scritto per automatizzarlo prendeva il **primo** «N passati» dell'uscita di
> ogni comando, e* `orologio-cliente.mjs` *RILANCIA tre suite in ora italiana
> stampandone i riepiloghi: il conto si riprendeva il «1984 passati» di*
> `run-kpi` *una seconda volta e diceva **4741**, gonfiato del 72% da un comando
> solo. È una RIPETIZIONE contata come roba nuova — la stessa famiglia del
> riepilogo del giro del browser — e l'ha presa solo il confronto fra due
> righelli indipendenti. La forma che regge: si legge l'**ultima** riga, cioè il
> verdetto che il comando dà **di sé**.*
> ⚠️ *Fra i 12 non contati ci sono le controprove, che stampano un verdetto
> invece di un totale: girano davvero, e le loro asserzioni sono vere, ma su un
> difetto messo apposta.*
> ⚠️ *Questa nota era ferma al 07/08 e diceva 2.474 e «il numero da citare resta
> 2.251» mentre il titolo sopra diceva già 2.310: il controllo sorveglia il
> **totale**, non la prosa che lo spiega. È la quarta forma di invecchiamento
> raccolta in `CLAUDE.md`.*
> **Il numero da citare resta 3.203**, e la ragione è che le altre dieci contano
> **file, non prove**: `import esistenti` fa un'asserzione per file e `classi
> orfane` una per pagina, quindi il loro totale si muove ogni volta che nasce un
> file — un numero che cresce senza che nessuno abbia scritto una prova è un
> numero che non vuol dire niente. Le sei suite contano **casi**, e per questo
> sono quelle sorvegliate da `numeri-nei-documenti.mjs`.

E **1053 funzioni pure su 1053** sono chiamate per nome da quelle prove *(ricontato il 19/09 con `copertura-funzioni.mjs`, dopo il quattordicesimo giro — Campo ha guadagnato `checklistUltimePerTurno`, con la sua prova; dopo il dodicesimo giro Sentinella aveva già guadagnato `BADGE_LETTURE_SCOPERTE`)*: tutte e
sei le app al 100%. Non è «provate bene» — è «non ce n'è nessuna che nessuno ha
ancora guardato», che è il minimo e finora non c'era.

⚠️ **Quel 802 conta le sei app, non i moduli condivisi**, e la riga di riepilogo
lo dice («in 6 app»). I condivisi si contano a parte — **559 su 559** in sei
moduli: `nuvola-lettore.js` **1/1** (il 16/12, il lavoratore che legge le nuvole fuori dalla pagina), `dw-shell.js` **62/62**, `dw-ponti.js` **97/97**, `genesi-data.js` **371/371** (il 18/12 `testoDelFile`, il 17/12 `fraseSalvataggioFallito`, il 16/12 `_ragioneCella`, la cella che ferma una riga di un import CSV; il 16/12 `esitoSchedaAParole` e il suo vocabolario `ESITO_SCHEDA_PAROLE`, l'esito delle righe della scheda a parole; il 15/12 `lettureGenesi` e `fraseScaricaTutto`, «Scarica tutto» anche in Genesi; il 15/12 `requisitoMassimo`, la capienza del foro scritta per difetto; il 15/12 `requisitoMinimo`, un minimo scritto per eccesso e giudicato su quel numero; il 15/12 `cifreFedeli`, un numero scritto ripetuto con le sue cifre; il 15/12 `fraseTrattiRuotati` e `fraseTrattiScalati`, il fattore e l'angolo scritti come sono stati applicati; il 15/12 `intervalloScritto` e `fraOppureA`, gli intervalli dagli estremi uguali; il 15/12 `nessunaFilaConDueFori`, il timing fra i fori con un foro per fila; il 15/12 `eAltri` e `tuttiI`, le frasi da uno; il 15/12 `fraseNessunForoLibero`, «Tutti i 1 foro ha»; il 15/12 `volataDaScena`, il `.volata.json` della scena 3D salito dalla pagina; il 15/12 `numeroDiFile`, la carica dei fori scritta come testo; il 15/12 `ritardoScritto` e `versoDellaScena`, il ritardo dei fori scritto come testo nel file della volata; il 15/12 `csvOndaComposita`, l'ultimo file composto nella pagina; il 15/12 `CSV_SENT_HEAD` e `csvVolataPerSentinella`, il file per Sentinella salito dalla pagina; il 15/12 `fratturazioneUsata`, «sconosciuta = media» scritto una volta per il fattore roccia e per la curva KCO; il 14/12 `rocciaUsata` e `testoRocciaUsata`, la roccia che il conto ha usato detta al foglio e alla scheda; `finestraRelief`, la finestra del relief una volta sola; `kfFlyrock` e `rosinPassante`, due formule scritte due volte; `parametriSwebrec`, `swebrecPassante`, `swebrecDimensione` e `BLOCCO_IN_SITU`, la curva KCO una volta sola; `flyrockInverso`, la gittata inversa; `formaCumulo`, forma e gittata del cumulo; `datiPerSentinella`, i numeri per il ponte verso Sentinella; `istantaneaVolata`, l'oggetto della volata salvata; `riconCampoHtml`, il riquadro del consuntivo di carico; `riconForiHtml`, la tabella foro per foro contro il consuntivo; `_fragCurveSVG`, la curva granulometrica; `simulaPerforazioneDi`, la banda d'incertezza della perforazione; `costantiPpv`, la scelta fra legge di sito al 95% e litologia per la PPV prevista; `istantaneaProgetto` e `daIstantanea`, la copia del progetto che «Annulla» conserva e rimette; `jitterGeo` e `worldJitter`, che increspano sassi, suolo e pannelli; `spostamentoNelMondo` e `tintaFronte`, l'increspatura e la tinta del fronte del 3D salite dalla pagina; `statoIlleggibili`, `fraseIlleggibili`, `testoIlleggibili`, la Home che dice quando i dati salvati non si leggono; `righeIncollate` e `foriConColonna`, la colonna incollata nella tabella dei fori; l'11/12 `storageDelBrowser`, lo spazio del browser chiesto senza morire se è bloccato; `scrivi` dentro `genesiData`, la scrittura che solleva quando lo spazio del dispositivo è pieno; il 10/12 `elencoNumeriFori`, i numeri dei fori di un avviso in ordine; `puntiMinMax`, il tracciato del composito che non salta i picchi; `nomeRiconciliazione`, `realeScritto` e `timbroRiconciliazione`, la riga dello storico della riconciliazione e la colonna «data» del suo CSV; `postoMenoAffollato`, il posto meno affollato per la scritta del limite nella legge di sito; `ritardiAManoDaPiano`, i tempi dei fori di un piano XML riletti; `ragioneMagliaDaPiano`, quale regola cambia i fori di un piano XML importato; `passoDellaScena`, il passo fra i fori letto dalla fila della scena; `rigaDellaScena`, quale fila di una volata importata mostra la scena 3D e quanti fori; `nomeSequenza`, i nomi delle sequenze in un posto solo; `senzaFrammenti`, i pezzi staccati delle isocrone; `rettangoloRuotato` e `poligonoSovrapposto`, le etichette delle isocrone fuori dai fori; il 09/12 `legaUnita`, salita dal foglio della volata perché la usa anche la pagina; `bloccoSulBordo`; la costante `FONTE_FASCE_PF`, che il censimento conta fra gli export; e `areaPoligono`, `misuraFotoFrammenti`, `descriviX50Da` e le quattro del contorno assistito — `regioneDaTocco`, `contornoDaMaschera`, `semplificaPoligono`, `puntoNelPoligono`; il 06/12 `caricaAutoSenzaConto` e `conCausaCarica`; il 05/12 `schedaForo3D`; il 03/12 `sintesiConfrontoPerForo`, quanti fori in linea su quanti giudicabili, e `foriDellaFinestra`, i fori di una barra di «Cariche nel tempo»; il 02/12 `normaSenzaACapo`; prima `cellaNonScattata`, la lettura del sismografo che non è scattato; prima `quotaShockDaVod` e `VOD_PREDEFINITA_MS`, la quota d'urto da una formula sola; il 01/12 `periodoReferti` e `frasePeriodoReferti`, il periodo dei referti della legge di sito; `frecceDiPrimoMovimento`, le frecce di primo movimento accanto alle isocrone; `foriCheSiToccano`, i fori che si toccano; `intersezioniDisegno` e `piediPerpendicolari`, lo snap all'incrocio di due linee e alla perpendicolare, e `puntoOrtogonale`, l'interruttore «Ortogonale»; il 30/11, `unaFilaSola`, la volata con una fila sola; `tintaPolvere`, la polvere col colore della roccia; `puntiMediDisegno` e `puntoSnapDisegno`, lo snap al punto medio; `versoDellaSequenza`, la freccia della sequenza dal centro per V-cut e box; lo stesso giorno `aperturaCamera` e `APERTURA_CAMERA_DEG`, l'apertura della camera del 3D sul telefono; lo stesso giorno le tre funzioni pure salite dalla pagina: `badgeValidatore`, `_dxfBilancioHtml`, `_borraggioTroppoLungo`; il 29/11, chi esce dal tetto delle volate: `chiEsceDalTetto`; lo stesso giorno, le misure del cumulo scritte a mano: `misureScritte`; lo stesso giorno, la riga «Impostazione» di una volata: `impostazioneVolata`; lo stesso giorno, il volume di un rilievo salvato e la sua riga nella Home: `volumeRilievo`, `rigaRilievoSalvato`; il 28/11, le cifre che servono a rileggere un campo uguale: `decimaliFedeli`; la riga della volata salvata: `rigaVolataSalvata`; la frase della capienza: `capienzaFrase`; la classe di brillabilità e la sua ragione: `classeBrillabilita`, `fattoreRocciaSenzaConto`; la guardia della simulazione: `nonSimulaSenzaTempi`; i ritardi della scheda e lo scatter con la sua ragione: `ritardiDellaScheda`, `scatterDellaVolata`; i due ritardi della sequenza: `ritardiDellaSequenza`; l'indice di uniformità: `indiceUniformita`, con le ragioni `INDICE_SENZA_CONTO`; i numeri della volata: `kpiVolata`, con la ragione `FLY_SENZA_UCS`; la stima della gittata: `stimaGittata`; che cosa fare di una MIC: `micDaMostrareDi`; il foglio stampabile: `foglioReportVolata`, e il CSV della scheda volata: `csvSchedaVolata`; il 27/11, le righe del piano di carico: `righePianoDiCarico`; il CSV del confronto A/B: `csvConfrontoAB`, e `righeDiDatoCsv` per i messaggi «esportato: N righe»; il CSV della legge di sito: `csvLeggeDiSito`; i fori della MIC per la tela: `foriNellaMic`; le cariche nel tempo: `caricheNelTempo`, `diagrammaTempiPerFoglio`; la MIC che dice chi la forma: `finestraDellaMic`, `fraseFinestraMic`, `FINESTRA_MIC_MS`; il foglio con la pianta e la tabella dei fori: `piantaPerFoglio`, `tabellaForiPerFoglio`; la vista della pianta: `vistaLimitata`, `vistaApplica`, `vistaZoomAttorno`, `gestoDueDita`, `VISTA_ZOOM_MAX`; i tocchi sulla pianta: `eUnTocco`; la pianta in px di schermo: `raggioForoTela`, `raggioPresaTela`, `righeDiVoci`; la parola del campo e la frase sulla tela leggibile: `fraseMagliaAssente`, `scalaTestoTela`; nessun documento da una pianta non disegnabile: `nonEsceSenzaPianta`; la riga che resta nello storico: `sintesiVolata`; il confronto A/B coi fori con valori loro: `cmpForiPropri`; il 26/11, le previsioni sul foro tipo dette accanto al numero: `foriFuoriDalForoTipo`, `avvisoForoTipo`, `CAMPI_DELLA_GITTATA`, `CAMPI_DELLA_PEZZATURA`; il rientro del file di scambio: `valoreProgettoDaFile`; il foglio coi fori diversi: `foriPropriPerFoglio`; F6b del foro per foro: `scostamentoPiedeForo`; gli archi del DXF: `DXF_FRECCIA_ARCO_M`; la carica che non entra nel foro: `capienzaFori` e `MARGINE_CAPIENZA_FORO`; F5 del foro per foro: `valoriPerForoDaPiano`; F4: `tabellaFori` e `COLONNE_TABELLA_FORI`; F3: `LIMITI_PER_FORO`, `foriConValoreProprio`, `foriSenzaValoriPropri`, `valoreComuneDiFori`, `contaValoriPropri`; prima: G57 `trattiRuotati`, G58 `trattiScalati`, G59 `deviazioneStatistiche`; il 26/11 `dxfLeggi` e `dxfFraseNonLette` al posto di `dxfInTratti`, `ondaPercheNo`, e le quattro della fetta F1 del foro per foro: `CAMPI_PER_FORO`, `valoreProprioDiForo`, `valoreDiForo`, `valoriPropriDiForo`, più `scartoCaricheProprie` e `caricaProgettoDaTotale` e `scartoProfonditaProprie` di F2 e `firmaMaglia`), `genesi-formato.js` **9/9**, `pointcloud.js` **19/19** (il 17/12 `facceSenzaVerticeAParole` e `nuvolaSenzaPunti`, `CELLE_MASSIME`, `MODELLO_NON_LETTO` e `MODELLO_ROVINATO`, l'11/12 `testoRitaglio`, il file del ritaglio che dice che cosa contiene; il 26/11 `LAZ_NON_LETTO`: il messaggio del LAZ, uno solo; l'11/12 `gltfNonLeggibile` coi suoi tre messaggi: il glTF compresso o coi dati a parte, riconosciuto dal contenuto; e `puntiOBJ` con `OBJ_VUOTO` e `MESH_VUOTA`: l'OBJ senza facce è una nuvola, il modello vuoto si rifiuta). Vanno guardati
con più attenzione delle app, non con meno: una funzione sbagliata lì sbaglia in
sei posti insieme.
⏱️ **Questi sei numeri sono invecchiati due volte in due giorni, e la seconda
volta sotto la riga che spiegava perché sarebbe successo.** Prima erano fermi a
«593 · 23/23 · 31/31 · 5/5», cioè a un perimetro di **tre** moduli; corretti
l'08/08 a «142 · 46/46 · 46/46 · 37/37», l'09/08 erano di nuovo falsi in cinque
valori su sei (165 · 47/47 · 47/47 · **58**/58). E accanto c'era scritto: *«il
controllo sorveglia il totale delle app, non questa scomposizione: rimisurati a
mano»*. **Dichiarare un punto cieco non lo illumina** — è la stessa lezione
della tabella di Genesi qui sopra, nello stesso documento, lo stesso giorno.
Da adesso li sorveglia `numeri-nei-documenti.mjs`, **modulo per modulo**, con
l'elenco dei moduli **derivato dall'uscita del censimento**: un modulo condiviso
nuovo entra da sé, e non c'è nessun elenco a mano che possa non sapere che
esiste.

⛔ **E il 100% vale per il perimetro misurato, non per tutto il prodotto.**
Le sei app hanno la loro logica in `apps/<nome>/<nome>-data.js`, che `node`
importa. **Genesi no**: le sue **188 funzioni** stanno dentro
`apps/genesi/genesi.html`, e da lì non si importano — di Genesi entrano nel
conto solo i moduli già tirati fuori (`pointcloud.js`, `genesi-formato.js`,
`genesi-data.js`, elencati con i loro conti nella tabella dei condivisi qui
sopra). ⏱️ *Fino al 09/08 questa riga diceva «entra solo `pointcloud.js`», ed
era vera il 01/08: gli altri due sono nati dopo. Terza riga dello stesso
documento invecchiata nella stessa giornata, e la sola difesa che ha funzionato
è stata un censimento che conta i numeri dichiarati e guarda quanti ne
sorveglia una regola.* Non è una svista da correggere in una riga — ma dal
01/08 «è un cantiere intero» ha smesso di essere una frase ed è diventato un
**numero**, perché una frase non dice da dove si comincia né quanto si è
avanzati. `node apps/deepwork-id/tests/genesi-estraibili.mjs` misura quante
funzioni si possono portare fuori **senza cambiargli la firma**:

| variabili del modulo che legge | funzioni |
|---|---|
| nessuna — si porta fuori com'è | **34** |
| una o due | **102** |
| da tre a cinque | 36 |
| da sei a dieci | 13 |
| più di dieci — lì è un rifacimento | 3 |

Cioè **107 su 188 si estraggono senza rifare il modo in cui Genesi tiene il suo
stato**, e le restanti 81 sono una decisione di architettura. ⏱️ *17/12: 108→107 — `_salvataggioFallito` legge adesso `navigator.onLine` (la regola condivisa vuole sapere se il browser è senza rete), cioè l'ambiente del browser: resta nella pagina, e la sua decisione è salita nel modulo (`fraseSalvataggioFallito`).* ⏱️ *16/12: 187→188 e gli estraibili restano 108 — `sigRifiuto` (la ragione del rifiuto di un'onda resta nella finestra) non legge variabili del modulo ma tocca il DOM, quindi conta fra le «nessuna» e non fra le estraibili com'è.* ⏱️ *16/12: 107→108 e 186→187 — `fronteDaOBJ` (il fronte 3D passa dalla lettura del visore) non legge niente del modulo; e il «78» accanto era già sbagliato di uno (186 − 107 = 79).* ⏱️ *16/12: 104→106 e 182→184 — le due funzioni nuove del trascinamento (la scheda si rifà quando il gesto si ferma) leggono una variabile del modulo ciascuna.* ⏱️ *15/12: 105→104 — il gestore dei campi del pannello 3D legge adesso anche da dove viene la scena e i suoi fori, per non sostituire in silenzio la scena del progetto quando si tocca «Numero fori».* ⏱️ *14/12, notte: 104→105, e 20 funzioni su 182 cambiano riga, perché il righello leggeva anche i COMMENTI e le STRINGHE: un nome citato in una spiegazione contava come letto (`volSnapshot` «chiamava» `simulaPerforazione`, `renderScheda2D` «leggeva» `track` dalla classe `sv-bip-track`). Adesso cerca nel codice vivo (`codiceVivo`).* ⏱️ *14/12, notte: 105→104 e 183→182 con `_fragCurveSVG`, la curva granulometrica (era nello scaglione «una o due» per un `P(x)` scritto in un commento: non leggeva niente della pagina).* ⏱️ *14/12, sera: 106→105 e 184→183 con `sitoLegge`, fusa in `costantiPpv` nel modulo (la pagina tiene `ppvSite`, una riga).* ⏱️ *14/12, sera: 108→106 e 186→184 con `jitterGeo` e `worldJitter`, salite anche loro (scrivono in una geometria THREE ma non usano THREE: le prove usano una geometria finta).* ⏱️ *14/12, sera: 110→108 estraibili, 188→186 funzioni: `spostamentoNelMondo` e `tintaFronte` — due delle dieci «che si portano fuori come sono» — sono salite in `genesi-data.js` (blocco G7b) con le loro prove; la scena 3D è identica pixel per pixel.* ⏱️ *14/12: 109→110 estraibili, 187→188 funzioni: `incollaColonnaForo` (la colonna incollata nella tabella dei fori) legge una o due variabili della pagina.* ⏱️ *11/12: 110→109 estraibili perché `maybeConsent` dice anche quando il catalogo degli esplosivi non è arrivato (legge `_catalogoMancante` e `_AVVISO_CATALOGO`: tre variabili del modulo); 186→187 con `_soloInMemoria` (legge `GDB`), e `maybeConsent` passa da «nessuna» a «una o due» perché adesso legge `GDB.memoria`; 185→186 e 107→108 estraibili con `_salvataggioFallito` (la frase di un salvataggio che non riesce: chiama solo il toast); 106→107 estraibili perché `_fotoPunto` legge adesso la foto (`_foto`) per dare i punti in pixel della foto, non della tela ridotta: una variabile del modulo in più.* ⏱️ *10/12: 183→184 con `_riarmaIndietro` (il tasto «Indietro» di Android, legge la schermata corrente).* ⏱️ *09/12: 170→177 con la finestra «Misura dalla foto» (stato, disegno, aggiornamento, punto dal tocco, chiusura del blocco, zoom, tocco al rilascio); più tardi `_measUpdate` (legge `_fotoInviate`) e `riconRender` (legge `_measDist` e `_ricX50Da`) salgono da «una o due» a «da tre a cinque»; e il modo «🪄 Tocco» porta quattro funzioni della finestra (177→181), tutte fra le «una o due»; e infine `_fotoAggiorna`, che dice quante foto sono già nel confronto, sale a «da tre a cinque» (legge `_fotoInviate` e `_fotoSerie`), mentre `_finestraSopraLaScena` del regolatore della qualità entra fra le «una o due» (182) e con le funzioni nate fra il 03 e il 09/12; il plurale della finestra usa `plurale` di `shared/` invece di una copia locale.* ⏱️ *03/12: 164→167 per `_bottoniFori`, `vaiAlForo` e `scegliFinestraDelGrafico` (i fori nominati dalla scheda di verifica, da toccare per andarci): leggono una variabile sola, `D2`, quindi scaglione «una o due».* ⏱️ *30/11: le tre funzioni pure aperte a mano (`_dxfBilancioHtml`, `_borraggioTroppoLungo`, `badge` → `badgeValidatore`) sono salite nel modulo con le loro prove: la pagina scende a 163 funzioni, la colonna «com'è» a 33.* ⏱️ *30/11, più tardi: `quotaFronte` (la proiezione che usano il drone per inquadrarsi e il getter dei banchi) la riporta a 164; legge `cam` e `SIM`, quindi sta fra le «una o due».* ⏱️ *29/11, a notte
fonda: **il righello era sbagliato, non il codice.** Per decidere che cosa è una
«variabile del modulo» guardava il rientro (al più quattro spazi), e così
contava per globali **667 variabili locali** delle funzioni (`fori`, `lastDet`,
`B` dentro `buildSim`) e perdeva i nomi dopo il primo in `let a=[], b=…`: 761
nomi dove sono 136. Adesso legge la profondità vera delle parentesi col
tokenizzatore di casa, e si interroga sui suoi sette punti di decisione prima
di misurare. Da 59 a 94 estraibili senza che il codice sia cambiato; la colonna
«più di dieci» scende da 46 a 4. Nella colonna «com'è» sono comparse funzioni
tenute fuori da una globale falsa: tre ricevono uno shader, la tela o una
tendina (adesso la seconda domanda le riconosce), tre sono pure davvero e
aperte a mano (`_dxfBilancioHtml`, `_borraggioTroppoLungo`, `badge`).* ⏱️ *01/12: l'interruttore «Ortogonale» fa leggere a una funzione del disegno anche l'anteprima dell'ortogonale — passa da «tre a cinque» a «da sei a dieci» (31→30, 11→12); la regola dell'ortogonale sta nel modulo (`puntoOrtogonale`).* ⏱️ *29/11, a notte: è nata `uvDelMondo`, che dà a ogni punto del fronte intatto la trama del suo punto nel mondo (legge `TEXM` e la geometria: «da tre a cinque», 23→24); e il ponte di sola lettura per i banchi dello sparo, che vive dentro la funzione che espone `__genesi`, ha portato quella da «sei a dieci» a «più di dieci» (22→21, 45→46); 29/11, la sera: sono nate `puntiDiPolvere` e `polvereAPunti`, che danno a ogni particella di polvere dello sparo la misura e il tono che il simulatore le assegna (scaglione «una o due», 48→50); 29/11, ancora più tardi: è nata `sbuffoComePalla`, che riscrive lo shader di uno sbuffo della nuvola dello sparo (legge una funzione del modulo: scaglione «una o due», 47→48); 29/11, più tardi: `sitoAggiungi` legge i tre campi col lettore di casa e passa da «tre a cinque» a «da sei a dieci» (23 e 22); 29/11: è nata `rimettiParametri3D` (le righe che scrivono i valori della scena nei campi del pannello del 3D stavano in due posti) e i comandi del pannello passano dalle guardie del 2D — 162 funzioni; due di quelle che leggevano «una o due» variabili ora ne leggono «da tre a cinque», e le estraibili scendono da 58 a 56: non perché il codice sia peggiorato, ma perché due funzioni adesso chiedono a più pezzi della pagina prima di agire; 28/11, notte: è nata `selMostra` (una tendina che non ha la voce per il valore del progetto se la aggiunge: tocca il DOM, resta nella pagina) — 161 funzioni, una in più fra quelle da «tre a cinque»; 28/11, sera: `capienzaFrase` (tre righe, pura) è salita nel modulo — una in meno fra quelle da «una o due», e la pagina scende a 160; 28/11, dopo ancora: `computeKPI` è diventata una riga che passa progetto e catalogo a `kpiVolata` — anche lei da «più di dieci» a «una o due»; 28/11, dopo: `flyrockEst` è diventata una riga che passa progetto e catalogo a `stimaGittata` — da «più di dieci» a «una o due»; 28/11: da 162 a 161 — `computeMIC` è sparita dalla pagina: la chiamava solo `micDaMostrare`, salita nel modulo; 27/11, sera: da 158 a 162 — la vista della pianta (ingrandire e spostare) sono quattro funzioni nuove nella pagina, tutte legate allo stato del disegno; i conti — i limiti, il punto che resta sotto le dita, il gesto a due dita — stanno nel modulo.* ⏱️ *27/11, ancora più tardi: da 153 a 158 — la disciplina dei tocchi sulla pianta (un dito conduce, il secondo annulla, col dito si crea alzandolo) sono cinque funzioni nuove nella pagina, legate allo stato del disegno; la sola regola che non lo è, «è un tocco o una passata?», sta nel modulo (`eUnTocco`).* ⏱️ *27/11, più tardi: da 151 a 153 — le due legende scritte su una riga sola sono diventate tre funzioni (che cosa scrivere, su quante righe, il disegno) perché sul telefono vanno a capo, ed è nata `_presaPx`, il raggio con cui un tocco prende un foro; il conto del raggio e dell'andare a capo sta nel modulo.* ⏱️ *27/11: da
150 a 151 per `_senzaPianta`, la guardia unica dei comandi che fanno uscire un
documento (legge una variabile: scaglione «una o due»); e una funzione che ora
la chiama è passata da «tre a cinque» a «sei a dieci».*
⏱️ *148→150 il 26/11 col controllo «la carica entra nel foro?»: `capienzaD2`
(passa il progetto al modulo) e `capienzaFrase` (la frase coi due numeri,
usata in quattro posti).*
⏱️ *142→148 il 26/11 con F4 (la tabella dei fori): `applicaValoreForo` — la
regola di scrittura portata fuori da `valoriForoCollega` perché la usano
scheda e tabella —, `renderTabellaFori`, `tabellaForiDaRifare` e tre piccole
funzioni di frase. Le righe e l'ordinamento stanno nel modulo (`tabellaFori`).*
⏱️ *139→142 il 26/11 con F3 del foro per foro: `valoriForoHtml` e
`valoriForoCollega` (i tre campi della scheda del foro) e `renderInspectorDopo`
(ridisegna la scheda dopo che il fuoco si è spostato: senza, il tasto Tab
perdeva il campo successivo) sono disegno e gesti, e restano nella pagina; le
regole che applicano stanno nel modulo.*
⏱️ *19→18 e 42→43 il 19/09, correggendo il difetto vero trovato da
`genesi-snap-estremo.mjs` (G48): `syncTrattoUI` ha guadagnato la guardia
`!inCorso` su `mostraRuota` (G57/G58 mostravano Ruota/Scala tratti anche
mentre si stava ancora disegnando, facendo crescere la barra proprio nel
momento in cui la tela viene spinta sotto la barra di navigazione fissa —
misurato: 40 px bastavano a far cadere il secondo clic sull'icona della
barra invece che sulla tela). Il totale estraibili (45) non cambia: nessuno
dei due bucket coinvolti ci contribuisce.*
⏱️ *38→37 e 18→19 il 19/09, dopo G58 (`trattiScalati`, terza trasformazione
CAD): rimisurato con lo strumento, non dedotto — una funzione è passata dal
bucket "una o due" a "3-5" (causa non isolata a mano, per non scriverla
sulla parola di chi committa); il totale estraibili scende di 1 (46→45)
perché il bucket che scende pesa uno in più di quello che sale.*
⏱️ *39→38 e 41→42 il 19/09 (G56b, l'annulla premuto a metà di un
trascinamento — deep-pass QA su G48-G56): `d2ApplySnap` leggeva solo `D2`
("una o due"); il difetto vero era proprio che non azzerava anche
`d2drag`/`d2dragPt` quando l'annulla rimpiazzava `D2.holes` — la cura fa
scivolare la funzione direttamente a "più di dieci". Gli estraibili
scendono (47→46): nessuna funzione nuova, il totale (138) non cambia.*
⏱️ *40→39, 17→18, 18→17 e 40→41 il 19/09 (G56, la guida di allineamento sul
trascinamento di un foro): la nuova variabile del modulo `d2AlignGuide`
tocca DUE funzioni, in direzioni opposte del conto. `d2Up` (prima 2
variabili: `d2drag`, `d2dragPt`) ne legge/scrive una terza e scivola da
"una o due" a "3-5". `d2Move` (già oltre la soglia "6-10") ne legge una in
più e scivola a "più di dieci". Gli estraibili scendono (48→47): nessuna
funzione nuova, il totale (138) non cambia.*
⏱️ *18→17 e 39→40 il 18/09 (`genesi-estraibili.mjs`, ricontato dopo le unità
della giornata): una funzione è scivolata dal bucket "sei-dieci" a "più di
dieci", stessa forma già vista il 14/09 qui sotto.*
⏱️ *137→138 e 39→40 il 19/09 (G53, `fraseGraviExport`): una funzione nuova
che legge una variabile del modulo (`D2._sintesi`) cade nel bucket "una o
due", alzando sia il totale che gli estraibili (47→48).*
⏱️ *49→48, 57→56 e 143→142 il 14/09 (B3, stesso giorno): `_snapXY(D2, v)`,
l'ultimo "legame di una riga" rimasto nel blocco G34 (l'aggancio opzionale
alla griglia) — componeva solo `snapAGriglia` già pura. Dieci punti di
chiamata nella pagina, tutti dentro gli event handler del mouse dell'editor
2D, tutti aggiornati a passare `D2` (sostituzione globale sicura: `_snapXY(`
non compare in nessun altro contesto). Nessun wrapper lasciato. Stesso
margine dello strumento già visto su `activeProf`: `d2Move` guadagna
`renderInspector` nel proprio elenco "chiama" (chiamata presente nel suo
corpo da sempre, prima mascherata da `_snapXY`) — bucket "3-5" invariato.*
⏱️ *48→47, 56→55 e 142→141 il 15/09 (B3, cantiere ripreso dopo la misura
sul costo di `selRoccia`/`selEsplosivo`/`selInnesco`, vedi checkpoint
`20260914-234319`): `computeInnesco2D(D2)`. Il G39 del 14/09 aveva già
estratto `innescoSuMaglia`, ma aveva lasciato in pagina il legame a zero
argomenti — stessa forma di `computeEnergia2D`/`computeRelief2D` prima di
loro, e nessuna ragione strutturale per fermarsi un passo prima: unico
chiamante (`computeSeq2D`) già con `D2` in scope. Non lascia un wrapper
(era già zero-arg, ora è un'importazione). Difetto iniettato provato e
rimesso: uno scambio S/B è invisibile per costruzione (usati solo dentro
un `Math.max` simmetrico); il difetto verificabile è sulla sorgente dei
fori. Unico effetto collaterale: `computeSeq2D` perde `computeInnesco2D`
dal proprio elenco "chiama" (stessa famiglia già vista su
`computeEnergia2D`/`computeRelief2D`).*
⏱️ *47→46, 55→54 e 141→140 il 15/09 (B3, stesso giorno): `_sigDetTimes`
è uscita del tutto dalla pagina (nessuna funzione nuova nel modulo:
componeva SOLO `tempiDetonazione(D2)`, già esattamente la forma che
`genesi-data.js` espone dal G23 del 10/09 — un alias senza logica
propria, come `sitoStore`). I suoi due chiamanti (la modale del PPV
composito, il nome del file esportato) chiamano `tempiDetonazione(D2)`
direttamente. Nessuno spostamento di bucket per altre funzioni,
misurato confrontando `--elenco` prima/dopo.*
⏱️ *46→42, 54→50 e 140→139 il 15/09 (B3, stesso giorno): `mdlProfSnap`
è uscita del tutto dalla pagina (nessuna funzione nuova: componeva SOLO
`scattoProfili(P.profilo, D2.piede)`, già pura dal blocco G30 dell'11/09).
I suoi tre chiamanti (`mdlPushUndo`, `mdlUndo`, `mdlRedo`, la stessa
famiglia undo/redo del modello 3D) chiamano `scattoProfili` direttamente.
⚠️ **Effetto collaterale reale, non un margine dello strumento**: i tre
chiamanti leggevano `mdlUndoStack` (e `mdlRedoStack`/`MDL_UNDO_MAX`) e
basta — `P`/`D2` restavano dentro `mdlProfSnap()`, quindi mascherati.
Inlineando la composizione dentro i loro corpi, `P` e `D2` diventano
letture dirette e tutti e tre salgono dal bucket "1-2" al "3-5" (bucket
"1-2" 46→42, "3-5" 14→17: −4 e +3, non −1 e +0 come nelle unità
precedenti). Misurato confrontando `--elenco` prima/dopo su una
worktree, non dedotto.*
⏱️ *42→41, 50→49 e 139→138 il 15/09 (B3, stesso giorno): `crestZ` è
uscita del tutto dalla pagina (nessuna funzione nuova: componeva SOLO
`quotaCresta(P.profilo, x)`, già pura dal blocco G24 del 10/09). I sei
chiamanti — sparsi su funzioni non correlate (la scheda dei fori, la
sincronizzazione 3D del modello, l'esportazione del piede) — chiamano
`quotaCresta(P.profilo, x)` direttamente. A differenza di `mdlProfSnap`,
nessuno spostamento di bucket per altre funzioni: i sei chiamanti
leggevano già altre variabili proprie in numero sufficiente da non
cambiare scaglione con l'aggiunta di `P`, misurato confrontando
`--elenco` prima/dopo.*
⏱️ *41→40, 49→48, 168 su 168 condivisi (era 167) e 138→137 il 15/09
(B3, stesso giorno): `measureGeom2D(design)`. Il G35 del 13/09 aveva
già estratto `misuraGeom2D` ma lasciato in pagina il legame a zero
argomenti — sette punti di chiamata, tenuto per il nome corto invece
di ripetere tre campi ad ogni chiamata. Nessuna ragione per lasciarlo
in pagina: stesso nome, salito nel modulo con lo stato come primo
argomento esplicito. Difetto iniettato provato e rimesso: uno scambio
dei due campi nel composer si vede SOLO nel caso senza fori (con fori
veri la spaziatura si ricalcola dalle posizioni, stessa famiglia di
`_spazTipico`/`computeInnesco2D`), catturato dal test dedicato.
Nessuno spostamento di bucket per altre funzioni: i sette chiamanti
leggevano già abbastanza altre variabili di modulo, come per `crestZ`
e a differenza di `mdlProfSnap`, misurato confrontando `--elenco`
prima/dopo.*
⏱️ *40→39, 48→47 e 137→136 il 15/09 (B3, stesso giorno): `interpFronte`
è uscita del tutto dalla pagina
(nessuna funzione nuova: componeva SOLO `interpProf(D2.profilo, mx)`,
già pura dal blocco G9 del 09/08). Il legame più grande chiuso finora
per punti di chiamata (sedici, sparsi su funzioni di rendering non
correlate — il disegno 2D, la mappa dell'energia, la rete di
collegamento, l'editor del piede), sostituito con uno script Python
di replace globale (sicuro: la sottostringa non compare altrove,
confermato con `grep -c` prima e dopo). Nessuno spostamento di bucket
per altre funzioni, misurato confrontando `--elenco` prima/dopo: i
sedici chiamanti erano già in buckets più alti. Resta deferred il
gruppo `selRoccia`/`selEsplosivo`/`selInnesco` (46 punti di chiamata,
quasi tre volte questo).*
⏱️ *52→49, 60→57 e 146→143 il 14/09 (B3, stesso giorno): TRE funzioni uscite
insieme — `activeProf(D2)`, `d2HitTest(D2, px, py)`, `d2HitTestPt(D2, px, py)`
— perché `d2HitTest`/`d2HitTestPt` compongono `puntoTela`/`indicePiuVicino`
già pure e `d2HitTestPt` compone anche `activeProf`: non potevano cambiare
firma separatamente. `activeProf` è la prima fetta di B3 senza una funzione
pura preesistente da comporre — calcola direttamente da `D2.tool`, pura di
suo. `d2HitTest` sostituisce `interpFronte(mx)` (wrapper di pagina, resta:
sedici altri punti di chiamata) con `interpProf(D2.profilo, mx)` diretto,
come già per G41. Nessuna delle tre lascia un wrapper: sei punti di chiamata
in tutto.
⚠️ Effetto collaterale nel censimento, non un bucket-shift: `d2Move` mostra
`computeSeq2D` nel proprio elenco "chiama" dove prima non compariva — quella
chiamata è nel suo corpo da sempre (riga non toccata da questa unità), il
censimento la vedeva mascherata mentre elencava `activeProf`. Margine noto
dello strumento, non un difetto di questa fetta.*
⏱️ *54→52, 62→60 e 148→146 il 14/09 (B3, stesso giorno): DUE funzioni
indipendenti in un'unica unità — `_spazTipico(D2, H)` (componeva solo
`spaziaturaTipica` già pura dal blocco G24) e `innTaglioOk(D2, dt)`
(componeva solo `taglioRealizzabile` già pura dal blocco G25). Non
accoppiate come `scatterMs`/`computeRelief2D`: erano semplicemente gli
ultimi due "legami di una riga" rimasti nei rispettivi blocchi. Nessuna
delle due lascia un wrapper (tre punti di chiamata in tutto). Nessuno
spostamento di bucket per altre funzioni.*
⏱️ *55→54, 15→14, 63→62 e 150→148 il 14/09 (B3, stesso giorno): DUE funzioni in un'unica
unità, perché accoppiate — `scatterMs(D2)` (dal bucket "3-5": un falso
positivo del censimento, leggeva solo `D2` più tre parole corte di un
commento vicino) e `computeRelief2D(D2)` (dal bucket "1-2"), che chiama
`scatterMs` e quindi non poteva cambiare firma da sola. Componevano solo
`scatterInnesco`/`reliefSuMaglia` già pure. Nessuno dei due lascia un
wrapper (tre punti di chiamata in tutto, tutti aggiornati a passare `D2`).
Unico effetto collaterale reale: `computeSeq2D` perde `computeRelief2D`
dal proprio elenco "chiama" (stessa famiglia di `computeEnergia2D`).*
⏱️ *56→55, 64→63 e 151→150 il 14/09 (B3, stesso giorno): `isoPasso`, stesso
schema (`isoPasso(D2)`), componeva solo `passoIsocrone` già pura dal blocco
G24 (10/09) — come `computeEnergia2D`, esce DEL TUTTO dalla pagina (nessun
wrapper: due punti di chiamata, entrambi aggiornati a `isoPasso(D2)`).
Nessuno spostamento di bucket per altre funzioni.*
⏱️ *57→56, 65→64 e 152→151 il 14/09 (B3, stesso giorno): `computeEnergia2D`
è uscita dalla pagina DEL TUTTO (non lascia un wrapper: era void, un solo
punto di chiamata dentro `computeSeq2D`), stesso schema
(`computeEnergia2D(D2)`), componeva solo `energiaSuMaglia` già pura dal
blocco G41 (14/09). Unico effetto collaterale misurato confrontando
`--elenco` prima/dopo: `computeSeq2D` perde `computeEnergia2D` dal proprio
elenco "chiama" (non è più una funzione della pagina, è un import) —
nessuno spostamento di bucket vero.*
⏱️ *58→57, 66→65 e 153→152 il 14/09 (B3, stesso giorno): `reliefCls` è
uscita dalla pagina, stesso cambio di firma (`reliefCls(D2, r)`).
Componeva solo `classeRelief`, già pura in `genesi-data.js` dal blocco G26
(10/09) — la prima volta che B3 tocca un "legame di una riga" già marcato
"resta come legame" da un cantiere precedente, invece di uno senza quel
commento: la nota descriveva l'architettura di quel momento, non un
divieto a finire l'estrazione dopo. I suoi due chiamanti (`drawDesign2D`,
`renderInspector`) leggono già `D2` per conto proprio: nessuno spostamento
di bucket, misurato confrontando `--elenco` prima/dopo su una worktree.*
⏱️ *59→58, 67→66 e 154→153 il 14/09 (B3, stesso giorno): `pieDev` è
uscita dalla pagina, stesso cambio di firma (`pieDev(D2, x)`). Effetto
collaterale VERO, non rumore dello strumento: `mdlBuild` (che la
chiama) è passata dal bucket "sei-dieci" a "più di dieci" (19→18,
38→39) perché ora scrive `D2` esplicitamente nella chiamata — quel
token è nel suo corpo per davvero, non nel commento di qualcun altro.
Misurato confrontando `--elenco` prima/dopo: è l'unica funzione che ha
cambiato bucket.*
⏱️ *60→59, 68→67 e 155→154 il 14/09 (B3, cantiere del trasloco di Genesi,
ripreso dopo G47): `pfNominale` è uscita dalla pagina, con CAMBIO DI
FIRMA (`pfNominale(D2)` invece di leggere `D2` dalla chiusura) — lo
stesso schema già usato per ogni altro "legame di una riga" di questa
fascia. Componeva solo due funzioni già pure (`consumoSpecifico`,
`volumeForo`, già in `genesi-data.js`): nessun calcolo nuovo, solo
l'argomento esplicito. I cinque punti che la chiamavano nella pagina
passano ora `D2`.*
⏱️ *61→60, 18→19 e 69→68 il 14/09 (G47d, ULTIMA fetta di G47), e come per
G47a QUESTA VOLTA NON È UN CANTIERE VERO: `d2Snap` (una riga, legge solo
`D2` davvero) è finita nel bucket "sei-dieci" perché il commento italiano
appena scritto sopra di lei contiene le parole «dxf», «pts», «e», «a»,
«lo» — lo stesso margine accettato dello strumento già misurato su G47a.
`d2Down`/`drawDesign2D` hanno guadagnato "tratti" nel loro elenco per la
stessa ragione (il commento su G47d nomina "tratti" più volte). 155 non
cambia: nessuna funzione nuova, solo tre lette come se leggessero più
variabili di quante ne leggano davvero.*
⏱️ *60→61, 68→69 e 154→155 il 14/09 (G47b): una funzione nuova
(`syncStratiUI`, i livelli veri — mostra/nascondi/blocca per entità,
non i vecchi interruttori di un calcolo).*
⏱️ *59→60, 67→68 e 153→154 il 14/09 (G47c-2): una funzione nuova
(`syncTrattoUI`, la primitiva di disegno libero — tratti/polilinee senza
la semantica di prodotto di foro/fronte/piede), anche lei nel bucket
"una o due" (legge poco `D2`/`D2.tratti`).*
⏱️ *53→59, 61→67 e 147→153 il 14/09 (G47c-1): sei funzioni nuove
(`d2Snap`, `d2BtnSync`, `d2PushUndo`, `d2ApplySnap`, `d2Undo`, `d2Redo`),
l'annulla/ripristina per l'editor 2D che l'editor di modellazione 3D già
aveva (`mdlUndo`/`mdlRedo`) e l'editor 2D no. Tutte e sei nel bucket "una
o due": leggono poco stato del modulo (soprattutto `D2` e le due pile
`d2UndoStack`/`d2RedoStack`, dichiarate lì per lì), quindi si estraggono
senza rifare niente — il 86 (le funzioni che sono una vera decisione di
architettura) non si tocca.*
⏱️ *19→18 e 37→38 il 14/09 (G47a, prima fetta di "Genesi simile a un CAD" —
il fondatore ha risposto "tutto" alla domanda di chiarimento), e QUESTA VOLTA
NON È UN CANTIERE VERO: è il margine accettato dello strumento stesso
(intestazione di `genesi-estraibili.mjs`, "contenuto di stringa o commento
scambiato per una dipendenza da variabile del modulo"). Misurato confrontando
l'elenco `--elenco` prima/dopo in una worktree su HEAD: il commento italiano
aggiunto contiene 4 volte la parola «da» e il codice dichiara 5 volte `dy`
(il nome del nuovo campo "spalla") — due token corti che lo strumento tratta
come nomi di variabili del modulo ovunque compaiano nel testo, non solo dove
sono davvero letti. Sette funzioni lontanissime dal punto toccato
(`riconRender`, `_riconCampoHtml`, `sitoRender`, `applyDesign`,
`_riconForiHtml`, `sentRender`, `drawIsocrone2D`, `salvaVolata`,
`rockTextures`, `drawInnesco2D`, `flyrockInv`…) hanno guadagnato "da" o "dy"
nel proprio elenco di letture senza che una sola riga del loro corpo sia
cambiata — la riga numeri è la stessa, solo spostata più in basso nel file.
61 non si tocca: nessuna funzione ha cambiato bucket per una ragione vera.*
⏱️ *38→37 il 14/09 (G42), stesso giorno, ULTIMA fetta del gruppo:
`computeSeq2D` è diventata un legame di poche righe (`sequenzaSuMaglia` è
salita in `genesi-data.js`), settima volta sulla stessa famiglia di falso
positivo di G39/G40/G41. Il 60 sale a 61 per la stessa ragione.*
⏱️ *39→38 il 14/09 (G41), stesso giorno: `computeEnergia2D` è diventata un
legame di una riga (`energiaSuMaglia` è salita in `genesi-data.js`), sesta
volta sulla stessa famiglia di falso positivo di G39/G40. Il 59 sale a 60 per
la stessa ragione (bucket "più di dieci" → "una o due").*
⏱️ *20→19 il 14/09 (G40), stesso giorno: `computeRelief2D` è diventata un
legame di una riga (`reliefSuMaglia` è salita in `genesi-data.js`), stessa
famiglia esatta di G39 appena sopra. Il 59 sale di uno per la stessa ragione.*
⏱️ *21→20 il 14/09 (G39): `computeInnesco2D` è diventata un legame di una
riga (`innescoSuMaglia` è salita in `genesi-data.js`), e il legame stesso
legge una sola variabile del modulo — scivolato da "sei-dieci" a "una o
due". Il 58 sale di uno per la stessa ragione.*
⏱️ *22→21 e 38→39 il 14/09: `genMaglia2D` ha guadagnato una variabile del
modulo in più (la dichiarazione della maglia assente, G37/B0-septies) ed è
scivolata da "sei-dieci" a "più di dieci". Il 57 non cambia: le due colonne
che lo formano restano ferme.*

✅ **13/09 (G34): 147 → 148.** `_snapXY`, l'aggancio opzionale alla griglia nel
Progetto 2D (disegno di precisione — secondo pezzo di "tutte e tre le
alternative"), è nuova nella pagina e legge due variabili del modulo
(`D2.snap`, `D2.snapPasso`): cade nel bucket "una o due" e alza sia il totale
sia gli estraibili (55 → 56).

✅ **13/09 (G35), stesso giorno: `measureGeom2D` è salita in genesi-data.js
come `misuraGeom2D`.** Il totale nella pagina resta 148 (il wrapper c'è
ancora, una riga sola), ma la sua forma ridotta a `return
misuraGeom2D(D2.holes, D2.S, D2.B);` sposta il conteggio del censimento
statico dal bucket "3-5" (dove viveva per un falso positivo del
tokenizzatore sulle variabili locali `o`/`minx`) al bucket "una o due" (17→16,
48→49): il totale estraibile sale di uno (56→57), perché il wrapper stesso è
ormai un legame di una riga.

✅ **13/09 (G36), stesso giorno: `_puntiNuvola` è salita in genesi-data.js
con lo stesso nome, senza lasciare un wrapper.** Non leggeva `D2` per
niente: il censimento la marcava legata a nove variabili del modulo
(«lo, conta, c, locale, n, riga, a, si, su») per lo stesso falso positivo
già preso tre volte su questo file — lettere e parole dentro le sue
STRINGHE («nel ritaglio», «caricati», «disegnati su») e nei suoi commenti.
Effetto: il totale nella pagina scende **148 → 147** (nessun wrapper resta,
l'import la sostituisce), il bucket "6-10" scende **23 → 22**, gli
estraibili restano **57** (non erano mai stati contati lì: una funzione
tolta dalla pagina non è più "da estrarre", è già uscita).

⚠️ **13/09, stesso giorno: `d2Down` passa dal bucket "3-5" a "11+" per un
commento, non per il codice.** Aggiungendo la memoria dell'ultima selezione
(`D2.selPrev`, per la misura fra due fori qualunque — vedi G34quinquies in
`genesi.html`) è entrato anche un commento esplicativo di sei righe: il
tokenizzatore del censimento conta le parole sull'indentazione, non
distingue prosa da codice, e alcune parole del commento sono finite lette
come variabili del modulo. Non è un difetto della funzione (che legge
sempre `D2` e basta): 16→**15**, 37→**38**.

✅ **12/09 (unità 121, 122 e 124): 151 → 147.** `_sitoParseCsv`, `_sentCell`,
`esplCardHtml` e `innCardHtml` sono salite in `genesi-data.js`: il censimento
le marcava legate a variabili del modulo per due varianti dello stesso falso
positivo del suo tokenizzatore — lettere dentro le regex della funzione
(`_sitoParseCsv`, `_sentCell`) o dentro le sue STRINGHE (`esplCardHtml`,
`innCardHtml`: `'ritardi '`, `"es-nome"`) — lette a mano non leggevano nessuno
stato. I 55 estraibili non cambiano: erano già in quel conto, solo nel bucket
sbagliato.

⏱️ **Questi sette numeri erano tutt'e sette diversi fino al 09/08** — 46 · 64 ·
27 · 31 · 24, cioè «110 su 192» — e non perché qualcuno li avesse sbagliati:
erano veri il 01/08, e nel frattempo tre fette di Genesi sono uscite dalla
pagina. Erano scritti qui, e **identici** dentro il commento dello strumento
che li produce, sotto un avvertimento che diceva testualmente *«se un giorno
divergono, ha ragione l'uscita e torto il commento»*. Sono diversi da giorni.
Adesso li sorveglia `numeri-nei-documenti.mjs`, che lancia il censimento e
pretende che questa tabella sia la sua uscita: **dichiarare un punto cieco non
lo illumina**, sorvegliarlo sì. La domanda giusta non era
«quante sono», era «quante dipendono da uno stato condiviso»: una funzione che
legge una variabile del modulo non è una funzione pura scritta nel posto
sbagliato, è una funzione che va richiamata da capo in ogni punto che la usa (tirarne fuori
un modulo dati resta un cantiere intero), ma il numero non deve poter essere letto
per più di quello che è: dal 01/08 lo dichiara il censimento stesso, in fondo
alla sua uscita, e il conto lo **misura** invece di scriverlo a mano. Lo conta
`copertura-funzioni.mjs`, e questo numero lo verifica `numeri-nei-documenti.mjs`:
era già finito sbagliato due volte perché scritto a memoria.

```sh
node apps/deepwork-id/tests/run-kpi.mjs        # i calcoli delle sei app + i lettori CSV
node apps/deepwork-id/tests/run-stile.mjs      # le regole di stile vincolanti, rese verificabili
node apps/deepwork-id/tests/run-helpers.mjs    # numeri, unità, soldi, CSV condivisi
node apps/deepwork-id/tests/run-pointcloud.mjs # lettura nuvole di punti
node apps/deepwork-id/tests/run-manifest.mjs   # i manifest delle PWA
node apps/deepwork-id/tests/run-demo.mjs       # i dati della demo

# ⚠️ E POI, SEMPRE, con l'orologio del cliente. Questo contenitore è a
# Greenwich; le cave sono in Italia. Il 31/07 tre punti del prodotto
# sbagliavano il giorno OGNI GIORNO, e in UTC erano tutti verdi.
node apps/deepwork-id/tests/orologio-cliente.mjs   # le suite sensibili alla data, in TZ=Europe/Rome

# I numeri scritti QUI SOPRA e nei documenti del fondatore sono quelli veri?
# Il 31/07 tre conteggi erano invecchiati senza che nessuno se ne accorgesse:
# un numero in un documento non fallisce, sta lì.
node apps/deepwork-id/tests/numeri-nei-documenti.mjs

# Quante funzioni delle app sono davvero PROVATE? Per due giorni questo numero
# è stato contato a mano, e due volte è finito sbagliato in un documento.
# Stampa quante funzioni ha GUARDATO, e ha un FONDO per app: se scende, cade.
node apps/deepwork-id/tests/copertura-funzioni.mjs
node apps/deepwork-id/tests/copertura-funzioni.mjs --elenco   # dice anche QUALI mancano

# Lo stesso nome esportato da due app: è un alias o una copia? La regola del
# `shared/` era scritta in CLAUDE.md, cioè affidata alla memoria — e in un
# giorno solo ne sono uscite cinque violazioni. Qui o le due cose sono lo
# STESSO oggetto, o la differenza va DICHIARATA con la ragione.
# Guarda DUE coppie, e la seconda è arrivata dopo: app contro app, e app
# contro `shared/` — che è quella più facile da sbagliare, e per due giorni
# non la guardava nessuno. Stampa quanti confronti ha fatto.
node apps/deepwork-id/tests/nomi-doppi.mjs
```

**144 con l'emulatore Firestore** (**93** regole di sicurezza, 19 SDK, 24
funzioni, 8 primo avvio) — servono `firebase-tools` e Java.
✅ *Rimisurati il 05/09 in questo contenitore, in un solo* `emulators:exec
--only firestore,auth,functions` *(la CLI con* `npx --yes firebase-tools@13`*, le
dipendenze già installate): 81 + 19 + 8 + 21, tutti verdi, in circa un minuto.*
⏱️ **Qui c'era scritto 125, e i quattro addendi accanto ne fanno 123**: due
numeri che si contraddicono **nella stessa frase**, che è peggio di un numero
vecchio perché fanno dubitare di tutti gli altri. `STATO_PRODOTTO.md`, con gli
stessi quattro addendi, diceva **123** — cioè i due documenti del fondatore si
smentivano a vicenda. Trovato il 09/08 con un censimento dei numeri dichiarati
che nessuna regola sorveglia; adesso lo sorveglia `numeri-nei-documenti.mjs`,
in **tutt'e due** i documenti e **addendo per addendo**.
⚠️ E la distinzione che quel controllo ha reso chiara: le **21** sulle funzioni
si possono **contare** come le altre tre — sono `test(` scritti in
`run-fns.mjs`, e contarli non chiede nessun emulatore. Quello che non si può
verificare è che **passino**. «Non misurabile» riguardava il verde, non il
numero: tenerle fuori dal conto le lasciava invecchiare da sole. Il vecchio **106** portava un **58** sulle
regole di sicurezza che era fermo da tempo:

```sh
cd apps/deepwork-id && firebase emulators:exec --project demo-deepwork "cd tests && npm test"
```

⚠️ **Nel contenitore di sviluppo quel comando non parte**, e la ragione non è un
difetto nostro: `firebase` non è sul PATH e le `node_modules` non ci sono. Il
giro che gira davvero è uno solo:

```sh
node apps/deepwork-id/tests/giro-sicurezza.mjs   # 144 prove: 93 regole, 19 SDK, 8 primo avvio, 24 funzioni
```

Un comando solo, che alza l'emulatore da sé, ripiega su `npx firebase-tools@13`
quando `firebase` non c'è, e **dichiara in fondo quello che non ha potuto
guardare** — oggi **niente**. Se gli attrezzi o le dipendenze mancano si ferma
dicendo quale `npm ci` lanciare (uscita 2) invece di stampare «0 caduti», che
sarebbe il verde più falso che ci sia.

⛔ **Fino al 13/08 questa riga diceva 102, e le 21 prove sulle funzioni erano
dichiarate «verificabili solo in CI» perché «l'emulatore delle funzioni chiede
la rete e la politica del contenitore la nega».** Era falso. L'emulatore parte;
le 21 cadevano con `functions/not-found` perché
`apps/deepwork-id/functions/node_modules` era **vuota**. Un `npm ci` lì dentro e
fanno **21 passati, 0 falliti**. Per cinque giorni le difese che contano di più
— un'email non verificata non riscatta inviti, un utente anonimo non crea
un'organizzazione — sono state fuori dalla verifica di casa **per una cartella
vuota**, e nessuno ha riletto quel messaggio d'errore perché **la spiegazione
c'era già**. Il segno da riconoscere non è l'errore: è la **rinuncia scritta
accanto**.

**745 esecuzioni che aprono davvero le pagine** in Chromium *( 18/12: +2, Genesi — il primo ingresso nel 3D si vede prima del blocco della compilazione, con la sua controprova; +2, Genesi — la tinta unica dei modelli 3D dichiarata nel visore, con la sua controprova; +1, Genesi — «Ritaglio vuoto» se ne va quando il ritaglio cambia (genesi-visore-ritaglio-fluido, controprova nuova); 18/12: +2, Genesi — la riga del ritaglio non salta mentre il conto è in sospeso (genesi-visore-ritaglio-fluido, due controprove nuove); 18/12: +2, Genesi — i cursori del ritaglio nel visore dicono la misura a chi non vede lo schermo (genesi-visore-cursori-voce, sana e controprova); 18/12: +4, Genesi — il cursore del ritaglio nel visore non aspetta il conto dei punti (genesi-visore-ritaglio-fluido, sana e tre controprove); 18/12: +2, Genesi — lo stesso file scelto di nuovo nel visore dei rilievi si riapre (genesi-visore-stesso-file, sana e controprova); 18/12: +3, Genesi — i tasti della pianta premono i bottoni che ci sono già (genesi-tasti-pianta, sana e due controprove); 18/12: +2, Genesi — il file trascinato sul visore dei rilievi (genesi-visore-trascina, sana e controprova); 18/12: +2, Genesi — Ctrl+Z con una finestra aperta non tocca il progetto dietro (genesi-tasti-sotto-finestra, sana e controprova); 18/12: +1, Genesi — il visore non disegna su una scheda grafica appena tolta (controprova `--difetto=8` di genesi-scheda-grafica-tolta); 17/12: +2, Genesi — i pannelli sul 3D non toccano il bordo dello schermo (genesi-pannelli-margini, con controprova); 17/12: +2, Genesi — nel rilievo di deviazione e nella spalla per foro ogni foro sta sulla sua riga (genesi-rilievo-righe, con controprova); 17/12: +2, Genesi — ogni voce delle tendine del Progetto 2D si legge intera anche a 320 px (genesi-tendine-intere, con controprova); 17/12: +2, Genesi — la provenienza e il riferimento scelti all'import dei referti arrivano nell'elenco (genesi-sito-provenienza, con controprova); 17/12: +2, Genesi — gli elenchi della Home non tagliano una voce a metà (genesi-home-elenchi, con controprova), 16/12: +2, Genesi — il visore dice quante righe del file ha lasciato fuori (genesi-visore-scartati, con controprova), 16/12: +2, Genesi — ogni campo del pannello del Progetto 2D arriva nello stato del progetto (genesi-campi-arrivano, con controprova), 16/12: +2, Genesi — i sei bottoni che aprono un file, premuti davvero (genesi-bottoni-file, con controprova), 16/12: +2, Genesi — la ragione del rifiuto di un'onda resta nella finestra della Signature-hole (genesi-onda-rifiuto, con controprova), 16/12: +2, Genesi — il resoconto dell'import dei referti resta nella finestra della legge di sito (genesi-sito-resoconto, con controprova), 16/12: +2, Genesi — il resoconto dell'import XML con gli avvisi resta sotto il bottone (genesi-xml-resoconto, con controprova), 16/12: +2, Genesi — un campo del piano XML scritto ma illeggibile si dice (genesi-xml-campi-illeggibili, con controprova), 16/12: +2, Genesi — il fronte 3D in coordinate UTM e con un vertice rovinato (genesi-fronte-obj-utm, con controprova), 16/12: +2, Genesi — la scena 3D non si mangia la memoria grafica (genesi-memoria-3d, con la controprova); 16/12: +2, Genesi — il visore legge una nuvola grande senza fermare la pagina (genesi-visore-lettore, con la controprova); 16/12: +2, Genesi — coi colori forzati si vede che cosa è acceso (genesi-colori-forzati, con la controprova); 16/12: +2, Genesi — un foro trascinato segue il dito su una volata grande (genesi-trascina-grande, con la controprova); 16/12: +2, Genesi — il visore della nuvola non ridisegna da fermo (genesi-visore-batteria, con la controprova); 15/12: +2, Genesi — ogni comando ha un nome a parole (genesi-nomi-comandi, con la controprova); 15/12: +2, Genesi — la scheda sulle griglie al limite (un foro, un foro per fila, due fori in fila), con la sua controprova; 14/12: +2, Genesi — «Leggi il consuntivo da Campo (organizzazione)», l'unico bottone che nessun banco premeva, con la sua controprova; 14/12: +2, Genesi — la Home dice quando le volate salvate non si leggono e lascia scaricare il testo (decisione 94); 14/12: +2, Genesi — una colonna incollata da un foglio di calcolo nella tabella dei fori riempie i fori sotto (decisione 96); 12/12: +2, Genesi — il visore del rilievo si apre senza rete anche la prima volta (era fuori dalla copia del worker: offline si apriva la pagina principale); 11/12: +2, Genesi — il file del ritaglio del visore dice che cosa contiene: i punti mostrati di un rilievo campionato (e quanti), il colore del file, i vertici di una superficie una volta sola; 11/12: +2, Genesi — il visore dice in italiano perché un modello glTF (compresso con Draco o meshopt, o coi dati in un .bin a parte) non si apre, e come riesportarlo; 11/12: +2, Genesi — col catalogo degli esplosivi che non arriva dalla rete una volata salvata con l'emulsione si apriva come ANFO, e salvando l'esplosivo vero era perso: ora resta, e il messaggio dice la causa; con la sua controprova; 11/12: +1, Genesi — a pagina veloce la copia per lavorare senza rete non si registrava MAI (la riga aspettava un evento già passato): controprova nuova sul banco dell'aggiornamento; 11/12: +2, Genesi — col segnale debole la pagina non aspetta la rete per ogni file (22,3 s → 5,6 s) e una pagina arrivata tardi non finisce in cache accanto ai moduli vecchi: due controprove nuove sullo stesso banco dell'aggiornamento; 11/12: +3, Genesi — chi l'aveva già aperta, dopo un aggiornamento, la trovava ferma sullo schermo d'avvio (il service worker teneva i moduli in cache per sempre): ora il codice viene dalla rete e la pagina si ricarica una volta dopo un import mancato; con due controprove a parte; 11/12: +2, Genesi — con lo spazio del dispositivo pieno «✓ Volata salvata» era detto su una volata che non c'era: ora la porta solleva e la pagina dice «Volata NON salvata» con la causa (salva, duplica, scatto A), con la sua controprova; 11/12: +3, Genesi — la foto da 24 megapixel nella misura dalla foto: la tela era di 24 milioni di pixel, sopra il tetto di 16.777.216 che Safari su iPhone (prima di iOS 18) non disegna; ora sta sotto, e i tocchi restano in pixel della foto, con due controprove a parte perché insieme i due difetti si annullano; 11/12: +2, Genesi — i nove «apri file» davanti a un file vuoto, binario o di testo qualunque: 27 casi su 27 dicono una frase, nessun errore di pagina, con la sua controprova; 11/12: +2, Genesi — lo strumento «Piede» premuto davvero (l'unico bottone su 108 che nessuna prova raggiungeva), con la sua controprova; 11/12: +2, Genesi — la tabella dei fori da tastiera (Esc lasciava il valore scritto, e uscendo dalla cella lo applicava), con la sua controprova; 10/12: +1, Genesi — la riga dei titoli della tabella dei fori sta a filo del bordo alto (stava a 56 px «sotto il marchio», che su quella schermata non c'è, e sopra scorrevano le righe), controprova nuova sul banco della testata; 10/12: +2, Genesi — un nome con dentro del codice resta testo; 10/12: +2, Genesi — l'«Approfondimento» come le altre finestre; 10/12: +2, Genesi — il tasto «Indietro» di Android come nel core; 10/12: +2, Genesi — il movimento ridotto e l'alone solo col mouse, come nel core; 10/12: +2, Genesi — il visore del rilievo sul telefono non promette il trascinamento di un file; 10/12: +2, Genesi — i dati salvati rovinati non fermano la pagina e non si perdono; 10/12: +1, Genesi — il Tab resta dentro le finestre e il fuoco torna al bottone; 10/12: +3, Genesi — le sei finestre si chiudono con Esc e col tocco fuori, come quella del core; 10/12: +2, Genesi — lo storico della riconciliazione dice la data all'italiana e mostra ciò che è stato scritto; 10/12: +2, Genesi — la scritta del limite nella legge di sito non sta sotto i referti; 10/12: +2, Genesi — nel confronto A/B una PPV oltre il limite dice «SUPERA»; 10/12: +2, Genesi — «Qualità ridotta» non copre un messaggio che si sta leggendo; 10/12: +2, Genesi — il rilievo di deviazione dei fori importato; 10/12: +3, Genesi — con 180 fori la riga dei titoli della tabella resta in vista; 10/12: +2, Genesi — la scheda del foro non scrive «0 ms» per un tempo che non si sa; 10/12: +2, Genesi — l'import di una volata fuori dai limiti lo dice; 10/12: +2, Genesi — le etichette delle isocrone che non coprono i fori; 10/12: +2, Genesi — la finestra del relief che non corregge in silenzio; 10/12: +2, Genesi — nel 3D una carica o un banco assenti restano assenti, e la sua controprova; 10/12: +2, Genesi — il nome in alto a sinistra si legge sopra la scena 3D (sul cielo chiaro «DEEPWORK» era a contrasto 1,84 e «simulatore di volate» a 1,02: misurato sui pixel veri, perché i banchi del contrasto dietro il 3D non trovano niente), e la sua controprova; 09/12: +2, Genesi — a schermo un numero non va a capo senza la sua unità (quattro larghezze, tre stati: «58,0 / kg/foro» nel riquadro dell'obiettivo, «Ø102 / mm» nell'avviso del confronto spalla), e la sua controprova; 09/12: +2, Genesi — i cinque riquadri di risultato della pianta (obiettivo di pezzatura, confronto spalla, spalla per foro, rilievo deviazioni, import DXF) stanno nella colonna come il resto della schermata (a 1366 px quello dell'import DXF andava da bordo a bordo), e la sua controprova; 09/12: +2, Genesi — i campi del pannello dei parametri si toccano tutti anche in fondo (sul computer il pannello finiva sotto la barra del tempo), e la sua controprova; 09/12: +2, Genesi — il contorno assistito dei blocchi («🪄 Tocco»), col mouse e col dito, e la sua controprova; 09/12: +2, Genesi — la misura della pezzatura dalla foto toccata davvero, col mouse e col dito: riferimento, blocchi, misure nel confronto, con la sua controprova)* *( 06/12: +2, Genesi — il report stampato su A4 non lascia un titolo da solo in fondo al foglio: stampato 27 volte spostando i salti pagina, con la sua controprova)* *( 06/12: +2, Genesi — i sei livelli del 3D (getti, frammenti, gonna, nuvola, cumulo, zona flyrock) premuti davvero a metà sparo: nessun banco li aveva mai toccati; con la sua controprova)* *( 06/12: +1, Genesi — controprova del «varco»: su iPhone SE la legenda delle quote entra fra la riga delle camere e la barra del tempo anche quando il respiro di 8 px non ci sta; il giro completo aveva trovato le camere del telefono alte 40 e a 8 px dal bordo)* *( 05/12: +2, Genesi — il 3D col telefono in orizzontale: modo «schermo basso», vista libera da 51 a 108 px sull'iPhone 12, nessun comando coperto)* *( 05/12: +1, Genesi — controprova a parte per «le legende stanno sotto i comandi»: col telefono in orizzontale la legenda delle quote copriva otto bottoni)* *( 05/12: +2, Genesi — popup del foro e legende del 3D: sul telefono stavano sotto la barra del tempo, sul computer la legenda dei raggi-X copriva «Modella fronte»)* *( 05/12: +2, Genesi — le quattro camere del 3D anche sul telefono: sotto i 760 px erano nascoste dal primo giorno del repository)* *( 05/12: +2, Genesi — bussola e scala del 3D sopra la barra del tempo: sul telefono stavano sotto la barra in basso, invisibili)* *( 05/12: +2, Genesi — il visore nuvola inquadra il modello nella parte libera: sul telefono il pannello è un foglio in basso e la camera si allontana quanto serve; prima a 320 × 568 copriva l'80 % della vista)* *( 05/12: +2, Genesi — gli elenchi della Home scorrono con la barra del core, 9 px invece dei 15 grigi di sistema; misurati con le barre accese, perché Playwright le nasconde a ogni altro banco)* *( 05/12: +2, Genesi — le caselle del Progetto 2D sulla stessa linea a 320, 390 e 430 px (a 320 «Errore al colletto» scendeva di 12 px), con la sua controprova; 05/12: +2, Genesi — le scorciatoie da tastiera del 3D (Spazio, frecce di un ritardo, R, camere 1–4, e che dentro un campo non tocchino la scena), con la sua controprova; 05/12: +2, Genesi — le nove nuvole LAS di laspy nel visore (col ritaglio aperto su tutto contava 116 punti su 120, e il file esportato perdeva i punti sul bordo), con la sua controprova; 05/12: +2, Genesi — il fronte 3D importato da un file scritto da trimesh (il GLB senza normali si disegnava nero; la frase contava 12 fori su 24), con la sua controprova; 04/12: +2, Genesi — la guida rapida del 3D (il «?»): a 320×640 il suo bottone «Chiudi» stava sotto la barra in basso, ora si legge e si chiude a tre larghezze, con la sua controprova; 03/12: +2, Genesi — la riconciliazione dice quanti fori sono in linea su quanti se ne possono giudicare (`genesi-riconciliazione-sintesi`, con la controprova); 03/12: +2, Genesi — dalla scheda di verifica si tocca il foro nominato e ci si arriva (`genesi-scheda-al-foro`, con la controprova); 03/12: +2, Genesi — la tabella dei fori e la pianta dicono la stessa selezione, nei due versi (`genesi-tabella-selezione`, con la controprova); 02/12: +2, Genesi — il foglio della volata non stacca un numero dalla sua unità a capo riga (`genesi-unita-a-capo`, con la controprova); 01/12: +2, Genesi — a scena ferma il 3D si disegna a riposo, `genesi-disegno-a-riposo.mjs` e la sua controprova; +2, Genesi — due fori trascinati uno sull'altro: la scheda volata e la scheda del foro lo dicono, `genesi-fori-che-si-toccano.mjs` e la sua controprova) *(30/11: +2, Genesi — la finestra «Approfondimento» (esplosivo, innesco) sopra la barra in basso; +2, Genesi — i bottoni dell'ispettore del foro («↺ calcolato», «allinea») e la loro controprova; 30/11: +1, Genesi — la controprova del banco delle camere del 3D, che ora guarda anche il telefono in verticale; 29/11: +2, Genesi — l'inclinazione dei fori nel 3D: il piede va verso la faccia libera, non dentro il banco (segnalato dal fondatore); prima Genesi — lo sparo nel 3D: il cumulo finisce dove finisce la roccia e la polvere non ha bordi (estetica delle volate, richiesta del fondatore), con la sua controprova; prima — stesso giorno — +2, Genesi — il tetto delle 50 volate (la 51ª faceva sparire la più vecchia senza dire quale), con la sua controprova; prima — stesso giorno — +2, Genesi — i file della Signature-hole (un'onda col tempo in secondi entrava come se fosse in millisecondi, con un PPV composito più basso), con la sua controprova; prima — stesso giorno — +2, Genesi — una frase detta con una finestra aperta si legge (il toast stava SOTTO le finestre: l'app rifiutava e non si vedeva perché), con la sua controprova; prima — stesso giorno — +2, Genesi — le misure del cumulo scritte a mano (le stesse sei misure davano due x50 diversi a seconda del separatore), con la sua controprova; prima — stesso giorno — +2, Genesi — il regolatore della qualità che misura solo il 3D (a disegno lento diceva «Qualità ridotta» anche sulla Home e sul progetto 2D, e abbassava il 3D da fuori), con la sua controprova; prima — stesso giorno — +2, Genesi — i tre numeri scritti a mano nella scheda del foro (un ritardo svuotato metteva il foro a 0 ms, «1.250» ms diventava 1,3), con la sua controprova; prima — stesso giorno — +2, Genesi — i referti scritti a mano nella Legge di sito (una distanza «1.250» m entrava come 1,25 m), con la sua controprova; prima — stesso giorno — +2, Genesi — i valori fuori limite nel pannello del 3D («✓ Volata generata» detto su un valore rifiutato, il vento che diventava zero), con la sua controprova; prima — stesso giorno — +2, Genesi — i valori fuori limite nei campi del progetto, digitati davvero (il messaggio diceva «il massimo è :» senza il numero; i campi interi rifiutavano in silenzio lasciando nel campo il valore rifiutato), con la sua controprova; prima — stesso giorno — +2, Genesi — la Riconciliazione usata davvero (l'oversize «12,5» che diventava 125 %, le percentuali impossibili che si salvavano, le unità sotto i campi), con la sua controprova; prima — stesso giorno — +2, Genesi — nessun comando resta sotto la barra in basso (Home, 2D, 3D e parametri, a tre misure di telefono: 121 comandi portati al centro e interrogati uno per uno), con la sua controprova; prima — stesso giorno — +2, Genesi — la riga «Impostazione» del confronto A/B dal percorso vero (virgole, «non leggibile» al posto di «Ønull», data dello scatto all'italiana), con la sua controprova; prima — stesso giorno — +2, Genesi — il primo avvio, provato col tocco vero a cinque misure (su telefoni bassi «Ho capito» stava sotto la barra in basso e non si poteva premere), con la sua controprova; prima — stesso giorno — +3, Genesi — i bottoni delle quattro finestre restano in vista sul telefono (piede fisso come nel core, due righe di bottoni, numero e unità sulla stessa riga), con le sue due controprove; prima — stesso giorno — +2, Genesi — le frasi dei ponti nella Home, scritte premendo i bottoni veri (genere giusto, e per Sentinella la data prevista), con la sua controprova; prima — stesso giorno — +2, Genesi — il visore dei rilievi (tendina dentro il pannello, virgole, la stessa unità per griglia e volume, suggerimento per le dita, e il percorso dal visore alla Home), con la sua controprova; prima — stesso giorno — +2, Genesi — i rilievi salvati nella Home (il volume con la sua unità, lo zero misurato, la data all'italiana), con la sua controprova; prima — 28/11 — +3, Genesi — il numero mostrato in un campo non cambia il progetto (carica, profondità, recettore, esplosivo totale: si tocca un altro campo e si rilegge), con le sue due controprove; prima — stesso giorno — +2, Genesi — le celle della tabella dei fori sul telefono (cinque caratteri senza tagli, a quattro larghezze), con la sua controprova; prima — stesso giorno — +2, Genesi — le volate salvate nella Home (nomi lunghi leggibili, nessuna riga senza nome), con la sua controprova; prima — stesso giorno — +3, Genesi — il pannello «Parametri» del 3D (in fondo ci si arriva a 5 larghezze × 4 altezze, e i numeri sono quelli del 2D), con le sue due controprove; prima — stesso giorno — +2, Genesi — nessuna parola del codice sullo schermo qualunque campo sia rovinato (27 campi in due modi), con la sua controprova; prima — stesso giorno — +2, Genesi — il ritardo che non si legge, con la sua controprova; prima — stesso giorno — +2, Genesi — nel pannello del 3D la mediana non si nega quando manca solo la curva, con la sua controprova; prima — stesso giorno — +2, Genesi — l'indice di uniformità che non si inventa (x20 e x80 con un ingresso illeggibile), con la sua controprova; prima — stesso giorno — +4, Genesi — la barra del tempo col dito e la qualità che si abbassa senza fermare lo sparo, ognuno con la sua controprova; 27/11: +2, il banco sul foglio di Genesi con la pianta e la tabella di tutti i fori, con la sua controprova; +3, il banco sulla pianta di Genesi — si legge e si tocca sullo schermo vero — con le sue due controprove; +1, la controprova dei documenti nel banco della maglia assente di Genesi; +2, il banco sulla colonna del Progetto 2D di Genesi — nessun comando al bordo dello schermo — con la sua controprova; 26/11: +2, il banco del piano di carico foro per foro di Genesi con la sua controprova; 21/09,
aggiunti anche i banchi su Genesi sulla timeline dello sparo —
play/pausa/scrub — sulla modellazione 3D del fronte —
trascinamento cresta/piede — sui quattro bottoni camera della scena
3D, sulla selezione di un foro nella vista Raggi-X, con la sua
controprova — un difetto vero trovato e corretto: spegnere "Raggi-X
progetto" con un foro selezionato lasciava il suo popup orfano — e sul
cursore di trasparenza del fronte in vista Raggi-X)* —
banchi distinti, ognuno seguito dalla sua **controprova** (Chromium è già
installato in `/opt/pw-browsers/chromium`, **non** si lancia
`playwright install`):

```sh
node apps/deepwork-id/tests/browser/tutti.mjs
```

### La regola che vale più del numero di prove

**Una prova che non sa fallire non dimostra niente** — e, dal 01/08, anche:
**una controprova va misurata nella sua COPERTURA, non solo nel suo esito.**

Il caso che l'ha insegnato: la regola che vieta i dialoghi del browser aveva la
sua controprova, e passava. Ma iniettava il difetto in **tre superfici a un
punto ciascuna**. Rimettendolo in tutti i punti dove la scansione era in
difficoltà, **764 iniezioni su 1030 non venivano viste**: la regola era cieca su
gran parte del codice, core compreso, mentre rispondeva «a posto».

Quindi, quando si scrive un controllo nuovo:

1. si rimette il difetto **nei file veri**, non su tre righe inventate — su tre
   righe inventate funzionava benissimo anche quella cieca;
2. lo si rimette **dove il codice è difficile** (dentro i template, dopo le
   stringhe), non in fondo al file, che è il posto più facile;
3. si **stampa quanti soggetti si sono guardati davvero** (`9 superfici`,
   `1030 iniezioni`, `84 tendine misurate`). Un numero che non torna si vede;
   uno «zero violazioni» ottenuto su zero soggetti no;
4. se il controllo ha un elenco di soggetti attesi, lo si **asserisce**: è così
   che è saltata fuori una settima superficie di cui non sapevamo.

Gli aiuti per farlo esistono già in `run-stile.mjs`: `controprovaSuiVeri(...)`
per i difetti che si **aggiungono**, e il blocco della regola 12 come esempio
per quelli che si **tolgono** (lì il difetto è l'assenza di una difesa).

Il dettaglio di ogni banco sta in `apps/deepwork-id/tests/browser/LEGGIMI.md`.

### Due cose da sapere prima di aggiungere una prova

1. **Va inserita PRIMA del blocco di riepilogo finale**, che chiude con
   `process.exit`: appesa in coda non viene mai eseguita, e il totale resta
   fermo senza che niente lo segnali.
2. **Si controlla che il totale sia SALITO**, non solo che i falliti siano
   zero: un file di prova inerte dice «0 falliti» esattamente come uno che
   funziona.

E ogni controllo nuovo va **provato contro il difetto**: si rimette il difetto
e si pretende che il controllo fallisca. Le ragioni, con i casi veri in cui è
servito, stanno in `CLAUDE.md`.

## Credenziali di prova

**Non sono elencate qui.** Nel core esistono utenti storici con password in
chiaro nel sorgente: è un problema noto e tracciato in
`docs/AUDIT_SICUREZZA.md`, con la mitigazione già scritta e **non attivata** in
`docs/MITIGAZIONE_PASSWORD.md` (aspetta una decisione del fondatore). Copiarle
in un secondo documento aumenta la superficie senza aggiungere niente: chi
sviluppa le trova nel core, chi legge questo file deve sapere che **esistono e
vanno sistemate**, non quali sono.

## Le regole che non sono opinioni

Stanno in `CLAUDE.md` e valgono per chiunque tocchi il codice: lo **stile**
identico al core con la palette propria di ogni app, l'**isolamento
multi-tenant** che passa sempre dall'SDK, e la regola che una **logica usata da
due app vive in `shared/`** e si chiama, non si ricopia. `run-stile.mjs` ne
rende **diciannove** verificabili in automatico.
