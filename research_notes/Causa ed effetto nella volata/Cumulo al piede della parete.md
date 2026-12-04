# Cumulo al piede della parete nuova (fondo volata) — ricerca sul mondo

Data: 2026-12-04. Solo mondo, nessun codice letto. Metà «mondo» senza delta.

## Esito in breve
Poche le cose accertate, nessuna letta nel testo primario. Il limite non è del contenitore: i domini ACG/UWA, stacks.cdc.gov, uknowledge.uky.edu hanno risposto, ma i PDF sono tornati come binario compresso (non leggibile da WebFetch) o 403 (ResearchGate, AusIMM, Springer non provati dopo il 403 degli altri). `geomet.engineering.queensu.ca` non risolve (dominio non permesso in questa sessione). Quindi TUTTO ciò che segue è [seconda mano] (risultati di ricerca) o [dedotto]; dove manca scrivo «nessuna misura trovata».
Copie salvate localmente dei PDF non leggibili: Henley & Spathis, Etchells et al., cdc 10401 (in tool-results della sessione) — leggibili con un estrattore PDF (pdftotext) se si vuole proseguire.

## 1. Cumulo appoggiato alla parete o piazzale scoperto?
- Nessuna misura trovata, né un profilo in sezione (altezza vs distanza dalla parete) letto in una fonte aperta.
- [seconda mano] Il «buffer shooting» è descritto come confinare il cumulo contro roccia già sparata, che dà «un banco alto di materiale» e produttività maggiore alla pala (OSMRE Module 3, https://www.osmre.gov/sites/default/files/inline-files/Module3_0.pdf). Parla del confinamento davanti, non del profilo al piede della parete nuova.
- [seconda mano] Yang e Kavetsky: il cumulo ideale ha poco spostamento del frammentato e un «power trough» minimo al fondo della volata (riportato da un risultato di ricerca, https://www.ausimm.com/publications/conference-proceedings/explosives-in-mining-workshop-melbourne/a-three-dimensional-kinematic-model-of-muckpile-formation-in-bench-blasting/). Frase non verificata nel testo; non dice se il cumulo tocca la parete.
- Forma tipica (cresta, altezza al piede/altezza gradone): nessuna misura trovata.

## 2. BMM: spostamento delle file posteriori
- Nessuna misura per fila (posteriori vs anteriori) trovata.
- [seconda mano] Studio costi-benefici sul numero di BMM: in un singolo sparo lo spostamento orizzontale ai punti misurati varia molto; in una miniera dei tre studiati da 2,4 a 19,7 m, media 10,3 m (https://www.researchgate.net/publication/327592654_A_Cost_Benefit_Analysis_to_Explore_the_Optimum_Number_of_blast_movement_monitors — pagina non aperta, 403). È variazione nello sparo, NON confronto per fila.
- [seconda mano] Un brevetto BMM dice che i monitor si comportano in modo un po' diverso per posizione (fronte, retro, bordo, corpo), senza cifre (https://patents.google.com/patent/US7891233B2/en).
- [seconda mano] Il cumulo non si muove come massa rigida (vari risultati, p.es. La Rosa APCOM 2011 via Scribd https://www.scribd.com/document/490634365/larosa-apcom-2011-pdf — non aperto).
- Dipendenza dello spostamento dalla profondità rispetto al fronte libero: nessuna misura trovata. [dedotto, non fonte] ci si aspetta meno spostamento verso il retro, ma non l'ho trovato scritto con numeri.

## 3. Backbreak e crest loss
- [seconda mano] Boddington (Newmont): risultato operativo «crest loss medio sotto i 3 m» (da risultato di ricerca ACG; metodo di misura non noto; articolo non identificato con certezza).
- [seconda mano] Confinamento: se la roccia davanti all'ultima fila non può muoversi, molta energia va indietro e in alto → backbreak e flyrock; rimedi: meno file, ritardo maggiore fra penultima e ultima, burden un po' minore (https://www.dnr.wa.gov/Publications/ger_misc_blasting_workshop.pdf — non aperto, riportato da ricerca). Il confinamento eccessivo è citato fra le cause di backbreak (stacks CDC/USBM, https://stacks.cdc.gov/view/cdc/10401/cdc_10401_DS1.pdf — non leggibile).
- [seconda mano] AusIMM Explo 2004, «Final pit wall stability — crest loss mechanisms»: https://www.ausimm.com/publications/conference-proceedings/explo-2004/final-pit-wall-stability---understanding-crest-loss-mechanisms-and-possible-solutions-to-block-movement/ — solo titolo/riassunto: prefissurazione da 127 mm e basse vibrazioni al muro.
- Henley & Spathis (ACG): strain superficiale vicino alla cresta di una highwall di carbone, 10 m dalla cresta; vibrazione di picco 50–226 mm/s, deformazione di trazione 123–542 microstrain (https://papers.acg.uwa.edu.au/d/1308_94_Henley/94_Henley.pdf; dati da un riassunto di ricerca, PDF non leggibile). Non è una misura di roccia caduta.
- Metri di roccia caduta dalla parete nuova per sparo: nessuna misura trovata.

## 4. Simulazioni
- [seconda mano] Lamont (Univ. Kentucky, 2024, tesi) e articolo 2025: DEM + Monte Carlo per profili di cumulo di cast blast; elementi poliedrici; riduzione dei parametri pre-sparo alla sola velocità iniziale; la parte centrale del gradone basta a rappresentare tutto (https://uknowledge.uky.edu/mng_etds/82; PDF https://uknowledge.uky.edu/cgi/viewcontent.cgi?article=1086&context=mng_etds → 403). Profilo vicino alla parete posteriore: non letto.
- [seconda mano] Yan et al., simulazione: gettata cresce con altezza gradone e cala con burden; altezza del cumulo cresce con entrambi (riportato da ricerca; fonte non identificata).
- [seconda mano] Yang–Kavetsky–Lilly 1986, modello cinematico (AusIMM; https://onemine.org/documents/a-kinematic-model-for-the-prediction-of-fragment-trajectories-and-muckpile-shape-during-bench-blasting): input = parametri di progetto, output = sezione del cumulo; tre parametri tarati (energia per lunghezza di foro, attenuazione della massa rocciosa, ritardo fra file) su un profilo rilevato. Versioni 2D (1989) e 3D (1990). Equazioni e profilo al fondo: non letti.
- Blo-Up e SPH: nessun risultato trovato sul profilo vicino alla parete posteriore.

## Disaccordi fra fonti
Nessuno rilevabile: le fonti trovate non trattano lo stesso punto. Mancanza di dati non è disaccordo.

## Prossimo passo per chi continua
Estrarre testo dai PDF salvati (Henley, Etchells, cdc 10401), aprire la tesi Lamont da un percorso non 403, cercare il testo di Yang 1986/1989 (OneMine) e un rilievo reale pre/post (LiDAR/drone) con sezione del cumulo.
