# Mappe di energia dell'esplosivo nella roccia: come le calcolano i software di volata

Ricerca solo sulla metà "mondo" (nessun confronto con il codice del repository).
Marcature: [letto] = testo primario aperto con WebFetch; [seconda mano] = da risultato di ricerca o fonte secondaria; [dedotto] = deduzione.

## Sintesi (10 righe)

1. La ricerca ha trovato poca documentazione primaria leggibile: la maggior parte dei siti e dei PDF restituisce 403, redirect a login o PDF binari non estraibili.
2. JKSimBlast è l'unico software per cui c'è una fonte sull'unità di misura: l'energia può essere espressa in kg/t, kg/m3, MJ/t, MJ/m3 e MJ/m2 [seconda mano, help del 2009 su Scribd].
3. In JKSimBlast la distribuzione 3D è calcolata carica per carica e sommata; la 4D aggiunge il tempo di detonazione con un "cooperation time" [seconda mano].
4. Per SHOTPlus, O-Pitblast, Blast-Maker, Dyno/Austin, Aquila/BlastIQ e Datamine NON si è trovata una descrizione verificata della mappa di energia (tipo di visualizzazione, griglia, soglie, colori).
5. Le formule esatte di Holmberg-Persson per l'energia lungo la carica NON sono state lette: le fonti aperte trattano il modello PPV (vibrazioni), non una mappa di energia.
6. Il modello Holmberg-Persson ha un errore matematico nella forma originale, segnalato da Hustrulid e Lu (2002) [seconda mano]; la versione corretta è in un rapporto NIOSH non leggibile dal tool.
7. Tesi TU Delft di Klerkx (2021) [letto]: l'energia esplosiva è calcolata su un block model dei banchi, sia da fori di progetto sia da fori deviati, e l'ottimizzazione modifica l'altezza delle colonne di carica. Formule, dimensione delle celle e unità non sono nel testo letto.
8. Le critiche note sono quelle citate nella tesi: differenze blocco-a-blocco che non sono sempre un problema, blocchi vicini ai fori deviati non correggibili con la sola carica, sensibilità al percentile scelto.
9. "Energy factor", "Kleine" e "Voronoi" non sono stati trovati in fonti leggibili con formule. Il concetto di energy factor è descritto solo in termini generali nel manuale NPS (letto, senza formule).
10. Per chiudere i punti aperti servono: manuali JKTech e Orica (oggi 403), e l'articolo di Pyra e Gądek su O-Pitblast (non aperto).

## 1. Software

### JKSimBlast (JKTech) – 2DBench / 3DBench
- **Che cosa mostra:** distribuzione dell'energia esplosiva in unità di massa o volume (kg/t, kg/m3, MJ/t, MJ/m3) e in flusso (MJ/m2) [seconda mano: https://www.scribd.com/doc/243969242/1-JKSimBlast-pdf e https://www.scribd.com/document/320458992/JKSIM].
- **Moduli 2D:** la documentazione utente cita 2DView, Energy e 2DContour per la lettura del layout di banco [seconda mano, stesso Scribd, indici 2-2/2-3/2-4]. Non è stata trovata la descrizione della mappa in pianta o in sezione.
- **Metodo 3D:** la concentrazione in un punto si ottiene risolvendo le equazioni integrate per ogni carica e sommando i risultati [seconda mano, help 2009].
- **Metodo 4D:** richiede prima una simulazione dei tempi; ogni deck è pesato in base al tempo di detonazione rispetto al deck più vicino, con un parametro "cooperation time" specifico della roccia [seconda mano, help 2009].
- **Limite:** le fonti sono vecchie (help del 2009, manuale per Windows 95-XP). Il manuale corrente di JKTech non è stato letto.

### SHOTPlus (Orica)
- **Che cosa è:** software di progettazione e modellazione di volate in superficie e sotterraneo, con vista 3D e rotazione dei fori [seconda mano: https://onemine.org/documents/shotplus-blast-designs-in-a-windows-environment, https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus].
- **Mappa di energia:** NON confermata. La pagina Orica risponde 403 e non è stato trovato un documento che descriva una mappa di energia per tonnellata o per cella.
- **Nota:** la "Next Gen SHOTPlus" del 2024 usa un motore fisico proprietario per prevedere lo spostamento della roccia e il profilo del cumulo [seconda mano: https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus]. Non è un'informazione sulla mappa di energia.

### O-Pitblast (Austin Powder / Pyra e Gądek)
- **Che cosa è:** modulo per ottimizzare le volate con scansioni del fronte libero e layout reali dei fori [seconda mano: https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-99a771ec-6c4a-4a82-ab66-3d52391e7e8f/c/124_138_HEM_12_2.pdf; l'articolo è di Pyra e Gądek, rivista polacca, circa 2019 secondo lo snippet].
- **Mappa di energia:** non verificata. Il PDF non è stato letto (solo lo snippet di ricerca).

### Blast-Maker, Dyno/Austin, Aquila/BlastIQ, Datamine
- Nessuna fonte trovata con una descrizione della mappa di energia. Non si scrive nulla su di loro senza verifica.

## 2. Formule

### Holmberg–Persson
- **Fonti aperte:** la ricerca ha trovato solo il modello PPV (velocità di picco delle vibrazioni), basato sull'integrale della carica lungo la sua lunghezza [seconda mano: https://stacks.cdc.gov/view/cdc/9898/cdc_9898_DS1.pdf, https://www.researchgate.net/profile/Ozgur-Yilmaz-9/publication/262491791_An_application_of_the_modified_Holmberg-Persson_approach_for_tunnel_blasting_design/links/60925a17458515d315f782a3/An-application-of-the-modified-Holmberg-Persson-approach-for-tunnel-blasting-design.pdf].
- **Costanti (seconda mano, da estrazione corrotta):** uno snippet riporta K = 700 con esponenti 0,7 e 1,5, unità Q in kg, R in m, PPV in mm/s. Il testo estratto è deformato: l'assegnazione degli esponenti va verificata sull'originale. Non è una formula di energia.
- **Non trovato:** la distribuzione assiale dell'energia lungo il foro (il modello che interessa qui) non è stata letta in nessuna fonte aperta.
- **Riferimenti bibliografici:** Holmberg e Persson, perimeter control, data 1979 in alcune fonti e 1980 in altre (seconda mano: stessi risultati del tool di ricerca). Persson, Holmberg e Lee, 1993, *Rock Blasting and Explosives Engineering*, CRC Press (seconda mano). Da verificare sugli originali.

### Kleine
- Nessuna formula trovata. Una presentazione su ring blasting sotterraneo cita il "campo di Kleine" per la zona di rottura intorno al foro, e osserva che la carica specifica non associa direttamente l'energia esplosiva [seconda mano: https://www.slideshare.net/CJP1225/modeling-of-dynamic-break-in-underground-ring-blasting-58022290].

### Energy factor e volume tributario (Voronoi / celle)
- Il manuale NPS definisce l'energy factor come rapporto tra energia dell'esplosivo e quantità di roccia rotta; non riporta formule per volume tributario [seconda mano/letto parzialmente: https://www.nps.gov/parkhistory/online_books/npsg/explosives/Chapter8.pdf. Il PDF è stato aperto ma la pagina risultata è una storia del Park Service, non un manuale di esplosivi: letto, senza contenuto utile.]
- Nella tesi di Klerkx la mappa è costruita su celle (block model) e non su Voronoi [letto: https://repository.tudelft.nl/record/uuid:18960322-d74c-4591-ba30-683eb58f24f1].
- Nessuna fonte trovata con soglie o colori standard.

### Dimensione della griglia
- Non riportata in nessuna fonte letta. La tesi usa celle di blocco senza dichiarare il lato [letto, sezione metodo].

## 3. Critiche note ai metodi

Fonti: tesi Klerkx 2021 [letto: https://repository.tudelft.nl/record/uuid:18960322-d74c-4591-ba30-683eb58f24f1].

- **Differenza blocco-a-blocco non è sempre errore:** lo scambio di energia fra blocchi vicini può essere voluto; l'obiettivo "minimizza le differenze" può non essere quello giusto.
- **Fori deviati:** i blocchi vicini a un foro deviato hanno differenze che la sola modifica della carica non risolve. L'autore li esclude con un limite percentile.
- **Sensibilità al percentile:** la scelta del percentile cambia la soluzione ottimale; percentili alti favoriscono riduzioni di carica, quelli bassi aumenti, e lo squilibrio della quantità totale di esplosivo non è desiderato.
- **Errori GPS non considerati:** le posizioni reali dei fori hanno errori che non sono nello studio.
- **Entità del miglioramento:** i risultati dell'ottimizzazione sono pochi punti percentuali (0,53–1,54% sul valore obiettivo; 2,14–3,94% sui blocchi modificati) [letto].

Sul modello Holmberg-Persson:
- **Errore matematico nella forma originale:** segnalato da Hustrulid e Lu (2002), corretto in una versione NIOSH [seconda mano: https://www.researchgate.net/profile/Ozgur-Yilmaz-9/publication/262491791_An_application_of_the_modified_Holmberg-Persson_approach_for_tunnel_blasting_design/links/60925a17458515d315f782a3/An-application-of-the-modified-Holmberg-Persson-approach-for-tunnel-blasting-design.pdf]. Il dettaglio dell'errore non è stato letto.
- **Ipotesi di detonazione istantanea:** la forma originale assume che tutta la carica detoni insieme [seconda mano: https://stacks.cdc.gov/view/cdc/9898/cdc_9898_DS1.pdf]. Questo è rilevante per la mappa di energia, ma non è stato verificato che l'ipotesi valga anche per la distribuzione di energia.

## 4. Fonti

### Letti con contenuto utile (1)
- Klerkx, S. (2021), *Development of an Explosive Energy Distribution Optimization System to accommodate drilling errors by adjusting blasthole charges*, tesi magistrale, TU Delft. https://repository.tudelft.nl/record/uuid:18960322-d74c-4591-ba30-683eb58f24f1 [letto]

### Aperti senza contenuto utile (1)
- NPS, *Blasting chapter 8*, https://www.nps.gov/parkhistory/online_books/npsg/explosives/Chapter8.pdf [letto; pagina non pertinente]

### Tentati e non letti (6)
- NIOSH, cdc 227054 (Holmberg-Persson): https://stacks.cdc.gov/view/cdc/227054/cdc_227054_DS1.pdf – PDF binario
- NIOSH, cdc 161098 (Holmberg-Persson modificato): https://stacks.cdc.gov/view/cdc/161098/cdc_161098_DS1.pdf – PDF binario
- Springer, s00603-016-1094-x: https://link.springer.com/content/pdf/10.1007/s00603-016-1094-x.pdf – redirect a login
- SciELO ZA, JSAIMM v124n7/08: https://scielo.org.za/pdf/jsaimm/v124n7/08.pdf – PDF binario
- ScienceDirect, S0886779814000583: https://www.sciencedirect.com/science/article/abs/pii/S0886779814000583 – 403
- Orica, pagina SHOTPlus: https://www.orica.com/digital-solutions/blast-design-and-execution/shotplus – 403
- e-mj.com, "Software solutions for better blasting": https://www.e-mj.com/features/software-solutions-for-better-blasting/ – 403

### Solo come snippet di ricerca (seconda mano)
- JKSimBlast help 2009 (Scribd): https://www.scribd.com/doc/243969242/1-JKSimBlast-pdf ; https://www.scribd.com/document/320458992/JKSIM
- Pyra e Gądek, O-Pitblast: https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-99a771ec-6c4a-4a82-ab66-3d52391e7e8f/c/124_138_HEM_12_2.pdf
- Hustrulid e Lu (2002), citato in Yilmaz e altri: https://www.researchgate.net/profile/Ozgur-Yilmaz-9/publication/262491791_An_application_of_the_modified_Holmberg-Persson_approach_for_tunnel_blasting_design/links/60925a17458515d315f782a3/An-application-of-the-modified-Holmberg-Persson-approach-for-tunnel-blasting-design.pdf
- Persson, Holmberg e Lee (1993), *Rock Blasting and Explosives Engineering*, CRC Press (riferimento bibliografico citato in fonti secondarie)

## Prossimi passi (proposti, non verificati)
- Ottenere il manuale corrente di JKSimBlast (2DBench) da JKTech, e il manuale SHOTPlus da Orica, per la sezione delle mappe.
- Leggere il rapporto NIOSH su Holmberg-Persson con un PDF testuale (OCR) per avere la forma corretta e la distribuzione assiale.
- Leggere Pyra e Gądek per O-Pitblast.
