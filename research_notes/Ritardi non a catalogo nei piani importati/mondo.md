# Ritardi nei piani di brillamento importati: come li gestisce il mondo

Ricerca sul mondo (non sul nostro codice). Data: 10/12/2026.

Legenda marcature:
- [letto] = pagina aperta e letta con WebFetch
- [seconda mano] = solo da snippet dei risultati di ricerca, pagina non letta (403, vuota o troppo grande)
- [dedotto] = mia inferenza, da leggere come ipotesi

Nota di metodo: il test richiesto per i programmi con nome (SHOTPlus, O-Pitblast, DynoConsult, JKSimBlast/2DBench, Austin, BlastLogic, Maxam) ha dato poco. Molte pagine dei fornitori rispondono 403 al nostro strumento di lettura. Le risposte sotto sono quindi parziali e dichiarate come tali.

---

## 1. Il file porta orari assoluti per foro, oppure ritardi di connettore?

**Che cosa dice lo standard IREDES (il formato aperto del settore).**

- Nel drill plan (il piano di perforazione) IREDES i campi importati sono: ID, nome, tipo, orientamento, inclinazione, diametro, lunghezza e coordinate del foro. [letto] https://help.fieldsystems.trimble.com/tbc/12438.htm (pagina Trimble che descrive l'import IREDES)
- Quella stessa pagina non parla di ritardi né di tempi. Parla solo di sub-perforazione. [letto] stessa fonte.
- Il ritardo sta nello schema di carica, nell'elemento `Detonator`. Il campo `Delay` è definito come "Detonation delay in msec", cioè in millisecondi. [letto] https://iredes.org/irdocs/detonator.html
- Nello stesso elemento il campo `Type` ammette: Electric, Non-Electric, Electronic. Il campo `LocationInHole` è in metri dal punto di contatto con la roccia. [letto] stessa fonte.
- Il ritardo è per detonatore, quindi per foro (l'elemento può ripetersi da 1 a 10 volte). [letto] stessa fonte.
- Lo schema dichiara il tipo di `Delay` come `xsd:duration` (formato durata ISO 8601), mentre la descrizione dice millisecondi. Non è chiaro quale formato di scrittura il file debba usare. [letto] stessa fonte. Questa è una incoerenza dello standard, come lo leggo io.
- Esiste anche l'elemento `ECShotData` con una lista `SDelay` per `HoleID`, con un campo `Delay` (anch'esso `xsd:duration`). Non ha descrizioni: sembra un registro di tiro (dati di esecuzione), non un piano. [letto] https://iredes.org/irdocs/ecshotdata.html [dedotto] sul fatto che sia un registro e non un piano.

**Che cosa dice la documentazione di Kirra (software di progettazione, non nell'elenco, ma utile come confronto).**

- Kirra modella il tempo come una catena di ritardi di superficie che si risolve in tempi assoluti: "the sum of the delays along the tie chain from the initiation point". [letto] https://brentbuffham.github.io/kirra-docs/blast-design/timing-sequences.html
- Il ritardo di superficie di un collegamento con un prodotto include anche il tempo di viaggio del segnale (distanza diviso velocità del prodotto). Il ritardo digitato a mano non lo include. [letto] stessa fonte.
- Il ritardo in foro (dentro il foro) non è descritto nella pagina. [letto] stessa fonte.
- Per gli elettrici elettronici la pagina usa "temporal mesh contours", cioè tempi interpolati sulla bocca di ogni foro. [letto] stessa fonte.

**Formati legacy visti in Kirra.** [letto] https://brentbuffham.github.io/kirra-docs/importing/other-formats.html
- Datavis DBS: solo il ritardo del detonatore nel foro. Nessun tempo di superficie, "The files hold no surface ties and no firing times."
- ShotPlan 3 (.xel): collegamenti di superficie tra fori con i loro ritardi. I ritardi si leggono dal nome del connettore (per esempio "TLD 42", "CD 17"), non da un valore salvato.
- Per SHOTPlus, O-Pitblast, DynoConsult, JKSimBlast e gli altri: [non trovato] nella documentazione letta. Il formato SHOTPlus/BlastIQ (LFG) è citato solo di sfuggita nei documenti di release. [seconda mano]

**Conclusione per la domanda 1 (con onestà sui limiti).**
- Lo standard IREDES porta il ritardo per detonatore, in millisecondi, dentro la carica. Non porta un tempo assoluto per foro nel piano di perforazione. [letto, con l'avvertenza sul formato]
- Se un programma conserva il tempo assoluto o il ritardo di connettore è [non trovato] per i programmi nominati. [dedotto] che molti programmi ricostruiscano il tempo assoluto dalla catena dei connettori, come fa Kirra.

---

## 2. Con sistemi non elettrici (Nonel, 17/25/42/65/100 ms), che cosa succede a un valore fuori catalogo, per esempio 35 ms?

Domanda centrale, ed è quella con meno risposte.

**Che cosa ho trovato.**
- In DataBlast (software di Dataminesoftware, non nell'elenco della domanda) i ritardi non elettrici si gestiscono in una tabella per prodotto con il pulsante "Add Delay". Le regole di validazione descritte sono: nome del sito unico, nome breve massimo 5 caratteri, campi obbligatori, massa per unità tra 0 e 5 grammi. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/K-System-Administration/Product-Maintenance/Maintain-Non-Electric-Detonators.htm
- La stessa pagina non dice se il valore di ritardo sia da una lista chiusa o libero. Non descrive nessun avviso per il ritardo. Dice solo di consultare le specifiche del produttore. [letto] stessa fonte.
- La pagina della schermata "Detonator Delay" non dice come si inserisce il valore né se c'è controllo o arrotondamento. [letto] https://docs.dataminesoftware.com/DataBlast/Pro/2.14/M-DataBlastScreens/SCREEN-DetonatorDelay.htm
- In Kirra un ritardo digitato a mano è un'alternativa esplicita alla scelta di un prodotto dal catalogo ("Delay Amount"). Quindi un valore libero è ammesso, e non passa per il catalogo. [letto] timing-sequences (vedi punto 1). Quanto a rifiuto o arrotondamento non viene detto nulla.
- In Kirra, un collegamento di un import ShotPlan con un nome di connettore senza ritardo leggibile viene importato a 0 ms. Il riepilogo di import elenca questi casi perché l'utente li sistemi a mano. Un ritardo non nella mappa dei colori viene dipinto in indaco. [letto] other-formats. Questo è un fallback silenzioso verso un valore di default, non un arrotondamento al connettore più vicino.
- I cataloghi di colori dei connettori non elettrici, pubblicati da altri produttori, elencano per esempio: 17 giallo, 25 rosso, 42 bianco, 67 blu, 100 blu o simili. I valori variano da un produttore all'altro. [seconda mano] https://www.e-mj.com/?p=25526 (snippet). Il valore 35 ms non compare in nessuna di queste liste viste. [dedotto: nei cataloghi letti non c'è]

**Che cosa non ho trovato.** Per ciascuno dei programmi nominati (SHOTPlus, O-Pitblast, DynoConsult, JKSimBlast/2DBench, Austin, BlastLogic, Maxam) [non trovato] se un ritardo fuori catalogo viene rifiutato, arrotondato al connettore più vicino, tenuto come valore personalizzato o segnalato. Ricerche fatte: "SHOTPlus import blast plan delay Nonel connector 17 25 42 ms"; "JKSimBlast 2DBench import delay timing nonel custom delay"; "Nonel delay not standard value rounded nearest connector blast software warning custom delay"; "Orica SHOTPlus manual detonator delay non-electric connector delay list custom delay entry"; "Dyno Nobel DynoConsult or O-Pitblast import delay file warning rounded delay". Nessuna ha dato la risposta.

**Un indizio da SHOTPlus (non sul Nonel, ma sul tipo di arrotondamento).** La nota "EBS Integer Timing Change" dice che SHOTPlus prima usava numeri decimali per i ritardi, e che all'esportazione in file LFG venivano arrotondati a intero; ora usa interi. [seconda mano] https://support.blastiq.com/hc/en-us/articles/29779775522073-EBS-Integer-Timing-Change (la pagina dà 403; ho usato lo snippet). Questo è un arrotondamento documentato, ma riguarda l'elettronico/EBS e l'esportazione, non il Nonel né l'import.

---

## 3. Con detonatori elettronici: risoluzione e intervallo tipici, e si accetta "qualsiasi valore"?

- Per i sistemi Orica i-kon: programmabili a passi di 1 ms tra 0 e 15.000 ms, con precisione dichiarata dello 0,01% del ritardo nominale. [seconda mano] https://www.quarrymagazine.com/benefits-of-electronic-delay-detonators/ (la pagina ha dato contenuto vuoto alla lettura, uso lo snippet); stessa cifra da https://industrytoday.com/?p=2141 (snippet).
- Per i non elettrici Orica Exel la pagina prodotto riporta un intervallo 0–9500 ms. [seconda mano] https://www.orica.com/products-services/initiating-systems/exel/exel (403, uso lo snippet)
- Lo standard IREDES dà il ritardo in millisecondi, ma non dichiara risoluzione né intervallo. [letto] https://iredes.org/irdocs/detonator.html
- Brevetti sui detonatori elettronici citano intervalli diversi (per esempio passi di 1 ms fino a 25.000 ms, oppure 1–16.000 ms codificati su 14 bit). Non ho aperto i brevetti, quindi [seconda mano] dallo snippet, e non attribuisco il dato a un prodotto preciso.
- Ricerca fatta: "electronic detonator delay programming resolution 1 ms 20000 ms blast design software"; "Orica i-kon electronic detonator delay range milliseconds 1 ms resolution datasheet". Non ho trovato una scheda tecnica ufficiale letta. Il valore "0–20.000 ms" della domanda non è stato confermato da nessuna fonte letta.
- Se un valore "qualsiasi" è accettato: [non trovato]. Il dato più vicino è la precisione in passi di 1 ms per i-kon, che suggerisce che i valori non interi vengano arrotondati, ma non è confermato.

---

## 4. Come mostrano all'utente che un valore importato è stato cambiato o non accettato?

- Trimble (import IREDES): le proprietà non specificate nel file vengono impostate ai valori predefiniti del progetto. Nessun avviso descritto. [letto] https://help.fieldsystems.trimble.com/tbc/12438.htm
- Kirra: il riepilogo di import segnala i collari a 0 m (molti piani non hanno quota) e i collegamenti a 0 ms, perché l'utente li corregga. [letto] other-formats
- Kirra (Datavis e KAP): il riepilogo conta fori caricati e primer; i primer fuori posto vengono spostati e il riepilogo lo dice. Nel merge di un progetto KAP i fori già presenti non vengono importati di nuovo. [letto] other-formats
- Kirra: un collegamento senza un percorso fino a un punto di innesco non ha tempo di sparo, e Kirra conta quanti fori sono in questa situazione. [letto] timing-sequences
- SHOTPlus: la finestra di import BlastIQ chiede se cancellare i fori non presenti nel piano importato. Non ho trovato una descrizione di avvisi sui ritardi. [seconda mano] https://support.blastiq.com/hc/en-us/articles/4403608662553 (snippet)
- [non trovato] per O-Pitblast, DynoConsult, JKSimBlast/2DBench, Austin, BlastLogic, Maxam: nessuna descrizione letta di log, avvisi o messaggi di modifica sui valori importati.

---

## Che cosa resta incerto

- Il formato del campo `Delay` in IREDES: descrizione in millisecondi, schema in `xsd:duration`. Quale scrittura accettano i programmi reali non è verificato.
- Se IREDES nel piano porti un tempo assoluto per foro o solo un ritardo per detonatore: [dedotto] solo per detonatore, in base allo schema letto.
- Il comportamento di tutti i programmi nominati di fronte a un ritardo Nonel fuori catalogo (35 ms): [non trovato]. È la domanda principale e resta aperta.
- Se i programmi arrotondino i valori elettronici a passi di 1 ms: [dedotto], non verificato.
- Intervallo esatto degli elettronici (0–15.000 contro 0–20.000 ms): i due dati letti sono solo da snippet; la scheda tecnica ufficiale non è stata letta.
- Pagine non lette per blocco 403 o dimensione: BlastIQ (EBS Integer Timing Change, Settings Blast Properties, Import from BlastIQ), Orica Exel, OSMRE 2009 (troppo grande), Quarry Magazine (contenuto vuoto).
- Maptek Vulcan, pagina Export to IREDES: letta solo per i primi 100.000 caratteri su 356.865. Nessun dato sui ritardi in quella parte.
- Nessuna fonte aperta su JKSimBlast/2DBench, O-Pitblast, DynoConsult, Austin, BlastLogic, Maxam.
