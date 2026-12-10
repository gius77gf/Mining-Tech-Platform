# Come i software sismici mostrano il composito "signature hole" — ricerca sul mondo

Data: 2026-12-10. Ambito: solo mondo esterno (nessun codice nostro aperto o giudicato).

## Esito in breve

- **Non ho trovato nessuna schermata, manuale o descrizione primaria** che dica come un prodotto disegni il composito predetto: asse dei tempi, unità della velocità, linea del limite, firma accanto o sovrapposta, marcatura del picco, FFT.
- Il motivo principale: le pagine del produttore e i PDF primari sono o **403 / 404 / redirect** con WebFetch, o sono **scansioni senza testo**. Quindi tutto ciò che segue è **[seconda mano]** (snippet di ricerca) salvo dove dichiarato.
- Il prodotto JKSimBlast non è emerso in nessuna ricerca. Instantel Blastware sì, ma solo come voce di manuale (scansione su Scribd), senza figure.

## Metodo di ricerca (limite dello strumento)

- WebSearch funziona (risultati veri). WebFetch: alcuni domini rispondono (testi onemine, PDF Ausimm/UPSTO non letti, ecc.), altri danno 403 o 404 (dynonobel, ausimm.com, image-ppubs.uspto.gov, scribd), e il PDF orbi.umons.ac.be è arrivato come binario senza testo leggibile.
- Quindi "non trovato" qui significa: **non accessibile a questo strumento**, non "non esiste".

## 1. Che cosa mostra il grafico (domanda 1)

Nessuna fonte primaria trovata. Dati indiretti:

- [seconda mano] Il manuale Blastware elenca, fra gli strumenti sulla forma d'onda, "Select national frequency analysis", insieme a troncare e traslare la forma d'onda. Fonte: https://www.scribd.com/doc/299109798/BlastwareHelp-pdf (il fetch diretto ha restituito errore di pagina: solo lo snippet di ricerca).
- [seconda mano] Il Blastmate III dichiara un range fino a 254 mm/s (10 in/s). Fonte: https://www.scribd.com/document/521163479/Blastmate-III-specifications. Indica che il produttore usa entrambe le unità, ma non dice quale mostri nel grafico.
- [seconda mano] Minimate: frequenza di campionamento 1024 S/s, risposta in frequenza 2–250 Hz tra i punti a -3 dB. Fonte: https://cdn.shopify.com/s/files/1/0037/6635/3966/files/54497_Instantel_Minimate.pdf (snippet).
- Linea del limite PPV orizzontale, firma accanto o sovrapposta, picco marcato con valore e istante: **non trovato** in nessuna fonte leggibile.

## 2. Come si disegna una traccia lunga (domanda 2)

- Nessuna fonte trovata su min/max decimation, inviluppo, zoom/scroll nei prodotti di questo settore.
- [dedotto] Il solo dato di campionamento (1024 S/s, sopra) implica che una registrazione di alcuni secondi sia nell'ordine di migliaia di campioni: è il caso che la domanda descrive, ma non c'è una fonte che dica come lo si riduca a schermo.

## 3. Frequenza e limiti (domanda 3)

- [seconda mano] DIN 4150-3: un articolo lo descrive come la tecnica standard di analisi per le vibrazioni da mina vicino alle strutture, con valori di velocità tollerabile "associati a vibrazioni a breve termine" e limiti **tracciati in funzione della frequenza**. Fonte (ricerca): https://www.deq.nc.gov/... non è la fonte esatta dell'affermazione; la ricerca ha restituito anche https://orbi.umons.ac.be/bitstream/20.500.12907/23742/1/AIN2017d%20-%20ICSV24_p578.pdf, che dice (snippet) che la frequenza dominante, calcolata con Fourier, è legata alla PPV dalla curva Z del DIN. Il PDF non è leggibile (binario): **il grafico non è verificato**.
- [seconda mano] USBM RI 8507 è citato come riferimento per le soglie di vibrazione da mina a cielo aperto; non ho trovato il suo testo né una sua figura di grafico.
- [seconda mano] "Blasting harmonics": una sequenza di fori con ritardo iniziale costante produce una frequenza nel suolo; battimenti possono raddoppiare o triplicare la PPV. Fonte: https://ausimm.com/publications/conference-proceedings/11th-international-symposium-on-rock-fragmentation-by-blasting/blasting-harmonics-and-controlling-peak-particle-velocity (fetch 403: solo snippet).
- [seconda mano] Brevetto US 4725991 "Method for controlling blasting operations": descrive la scelta dei ritardi tramite previsione della risposta nel dominio delle frequenze (snippet, https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/4725991). Non letto.

## Il metodo signature hole (contesto, per capire che cosa si rappresenta)

- [seconda mano] Il composito è ottenuto combinando una forma d'onda di un singolo foro registrato con la funzione dei ritardi del disegno di volata; il metodo è descritto come **convoluzione o sovrapposizione**. Fonti: https://onemine.org/documents/signature-hole-method-for-ground-vibration-and-airblast-in-mine-blasting-convolution-or-superposition- ; https://www.scribd.com/document/516744223/synthesis-of-single-hole (snippet).
- [seconda mano] D.P. Blair (AUSIMM EXPLO 2004) mette in dubbio l'assunto che ogni foro dia la stessa forma d'onda e raccomanda la sovrapposizione; i dettagli del modello sono riservati. Fonte: https://www.ausimm.com/publications/conference-proceedings/explo-2004/analysis-and-modelling-of-airblast-and-ground-vibration/ . **Nota:** nel risultato di ricerca il nome di Blair è associato a un "Monte Carlo"; la ricerca non ha confermato un lavoro Monte Carlo di Blair.
- [seconda mano] Lusk (ISEE): approccio Monte Carlo, con forme d'onda casuali diverse per ogni foro, basate su una serie di Fourier. Fonte: https://onemine.org/documents/monte-carlo-approach-to-signature-hole-analysis (solo abstract, testo a pagamento).
- [seconda mano] Li (Univ. Kentucky, tesi): sintesi statistica di una forma d'onda per ogni foro. Fonte: https://uknowledge.uky.edu/mng_etds/42 .
- [seconda mano] Anderson (ISEE 2008), "Signature Hole Blast Vibration Control – Twenty Years Hence and Beyond", 12 pp. Fonte: https://onemine.org/documents/signature-hole-blast-vibration-control-twenty-years-hence-and-beyond (solo abstract).
- [seconda mano] Christopherson & Papillon (ISEE 2008), "Vibration Reduction Through Production-Signature Hole Blasting": si spara un foro rappresentativo prima della volata per isolare la firma. Fonte: https://onemine.org/documents/vibration-reduction-through-production-signature-hole-blasting (testo a pagamento).
- [seconda mano] ISEE 2012 (Lusk?): alcune simulazioni danno forme d'onda "che non hanno senso" o previsioni lontane dal reale. Fonte: https://onemine.org/documents/development-of-an-equation-describing-signature-waveform-based-on-the-fourier-series-for-blast-vibration-prediction-sme-transactions-2012 (snippet; attribuzione dell'autore non verificata).
- [seconda mano] Dyno Nobel **SignaShot** / **Dyno42**: software proprietario di analisi della firma; Dyno42 usa dati di firma e un algoritmo di elaborazione "Dirac"; SignaShot simula sequenze di ritardo con analisi statistica. Fonte: https://www.dynonobel.com:443/~/media/Files/Dyno/ResourceHub/Case%20Studies%20and%20Abstracts/New%20Template%20DNA/Dyno42%20%20SignaShotProprietary%20Signature%20Hole%20Analysis%20Software%20and%20Technical%20Expertise%20Control%20Coal%20Mine%20Cast%20Shot%20Vibration.pdf — **fetch 404**, solo snippet. Né l'interfaccia né le figure sono verificate.
- [seconda mano, attribuzione incerta] Un software con "dynamic simulation" permette di cambiare i ritardi fra fori e fra file e vedere subito il risultato. Lo snippet lo attribuisce ad Alpha-Blast (White Industrial Seismology). Fonte: https://www.slideshare.net/ssuser40fb56/dynamic-simulationpdf . Non verificato.
- [seconda mano] Dyno "Electronic Initiation and Waveform Analysis…": titolo nei risultati, non letto.
- **JKSimBlast / JKBench**: nessun risultato su come mostra la forma d'onda prevista.
- **Vibra-Tech, Nomis, Sandvik/Blast Movement, Austin Powder/Instantel "Blast Analysis"**: non cercati in modo specifico; nessun risultato rilevante.

## Query eseguite (per chi rifarà la ricerca)

1. signature hole blast vibration software composite waveform display
2. Anderson 2008 signature hole blast vibration control paper
3. Blair Monte Carlo blast vibration signature hole waveform summation
4. JKSimBlast signature hole predicted waveform
5. Instantel Blastware blast analysis waveform frequency PPV software screenshot
6. signature hole predicted waveform plot PPV frequency USBM RI 8507 DIN 4150-3 limit blast software

Fetch falliti o senza testo: dynonobel (Signature Hole Analysis PDF: redirect; Dyno42 PDF: 404), scribd BlastwareHelp (errore pagina), onemine Improved Signature Hole Technique (403), ausimm Blasting Harmonics (403), USPTO 4935748 (403), orbi AIN2017 (binario senza testo).

## Lacune da chiudere (prossimi passi per la ricerca, non per il codice)

- Manuale Blastware o brochure Instantel con figure (URL del produttore, o copia pubblica del manuale).
- Documentazione o manuale utente di JKSimBlast; brochure Orica SHOTPlus/BlastIQ.
- Testo completo di Blair 2004 e di Anderson 2008 (accesso ISEE/AUSIMM).
- Testo di DIN 4150-3 e di USBM RI 8507, con le figure dei limiti.
- Figure di articoli che mostrano PPV vs frequenza con curva limite (orbi AIN2017 da leggere in forma testuale, se disponibile).
