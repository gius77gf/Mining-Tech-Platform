# Carica oltre la capienza del foro: che cosa fa il mondo

Ricerca solo sulla metà "mondo". Nessun codice nostro è stato aperto.
Legenda: [letto] = pagina o PDF aperto e letto (per le pagine HTML, il riassunto
del lettore automatico, non il testo integrale); [seconda mano] = solo da risultati
di ricerca; [dedotto] = mia inferenza; "non trovato" = con la ricerca fatta accanto.

Ricerche eseguite (tutte con WebSearch, data 10/12/2026): capienza foro
e avviso di carica; Konya-Walter FHWA; SHOTPlus avviso sovraccarica; O-Pitblast
avviso colonna; JKSimBlast/2DBench controllo lunghezza; PPV e carica per ritardo
con foro sovraccaricato; ISEE Blasters Handbook; Kuz-Ram e carica per foro;
testi su carica oltre la capienza (riduzione, decking, diametro).

Pagine non apribili (403 dal sito o PDF illeggibile per WebFetch): Orica/BlastIQ
release notes e "Hole Table" e "Reapply Loading Rules"; PDF Pennsylvania Blaster
Manual; PDF OSMRE "Blast Design Rules of Thumb" (il lettore ha restituito solo i
metadati). Dove riporto il loro contenuto, viene dalla ricerca: [seconda mano].

---

## 1. Il programma calcola la capienza del foro, e che cosa fa se la carica la supera?

**Capienza calcolata: sì, in forma standard.**
- Il Dyno Nobel Blasting and Explosives Quick Reference Guide 2010 (pagina 3,
  tabella "Blast design terminology and formulas") dà: massa di esplosivo per foro
  (kg) = volume della colonna caricata x densità dell'esplosivo; volume del foro
  Vb = pi x D^2 / 4000 x L (D in mm, L in m); lunghezza di carica C = L - SL
  (L lunghezza foro, SL lunghezza di tappo/stemming). Fonte:
  https://www.leg.mn.gov/docs/2015/other/150681/PFEISref_1/Dyno%20Nobel%202010.pdf
  [letto, pagina 3, come immagine]. La tabella non dà la regola per il caso
  "carica più lunga del foro": non trovato nella stessa pagina.
- Penn State MNG 230, lezione 8.3 (https://courses.ems.psu.edu/mng230/node/869):
  carica per metro = pi/4 x D^2 x densità; la colonna caricata è spesso circa i
  due terzi della lunghezza del foro. [letto, tramite riassunto della pagina]
- FHWA, capitolo 3.6 (https://www.fhwa.dot.gov/clas/ctip/context_sensitive_rock_slope_design/ch_3_6.aspx):
  stessa formula kg/m; lunghezza caricata suggerita come 70% dell'altezza di banco.
  [letto, tramite riassunto]

**Che cosa fa il software se la carica non entra.** Esempi con testo leggibile:

- Maptek BlastLogic, API delle regole di carica
  (https://help.maptek.com/blastlogic/2026/topics/quick-reference/charge-rule-api/object-interfaces.htm):
  la funzione `hole.fillToMass` "fills the given interval with the given product, up to
  the given mass" e, se "the interval is too small for the given mass, then the
  interval will be filled as much as possible". Quindi: **la massa viene tagliata
  alla capienza, in silenzio, senza rifiuto né avviso nel testo della API**. [letto]
  Per i prodotti sfusi, la pagina dice che le colonne oltre la lunghezza massima
  "have the potential to be desensitised" (`product.maximumViableDepth`). [letto]
- Dataminesoft DataBlast, controllo del burden
  (https://docs.dataminesoftware.com/DataBlast/Pro/2.14/D-Design-Module/Burden-Checking.htm):
  il controllo segnala con colori (colonna esplosivo gialla, distanza minima dal
  fronte in rosso, massima in blu) e non descrive messaggi di testo, né se il foro
  viene rifiutato o accettato. Non è un controllo di capienza, ma mostra lo stile
  di segnalazione. [letto]
- Orica SHOTPlus, versione 6.14.2 (note di rilascio, sito BlastIQ, pagina non
  apribile): secondo lo snippet, compare un avviso all'esportazione verso BlastIQ
  "with rules that may be affected by this inconsistency", e l'utente può
  proseguire. Un altro avviso riguarda dati di perforazione incompleti. [seconda mano]
  Per le regole di carica in SHOTPlus, lo snippet di BlastIQ "Reapply Loading Rules"
  dice che un foro più lungo del progetto riceve un deck di riempimento in fondo, e
  uno più corto riduce il deck di fondo. [seconda mano] Nessun testo trovato su un
  avviso di sovraccarica.
- O-Pitblast, JKSimBlast/2DBench, Kirra, Austin, Dyno Nobel DynoConsult, Maxam,
  Aquila: ricerca mirata senza esito. Non trovato: nessun testo di documentazione
  pubblica con l'avviso di sovraccarica per questi prodotti.

**Riassunto della domanda 1.** Nei pochi casi con testo leggibile, la reazione
standard è il taglio alla capienza (Maptek), oppure un avviso non descritto nel
dettaglio (SHOTPlus, per le inconsistenze di regole). Il rifiuto del valore non
compare in nessuna fonte letta.

---

## 2. Fragmentazione, vibrazione e lancio sono calcolati sulla carica richiesta o su quella che entra?

**Nessuna convenzione documentata trovata sul caso del foro sovraccaricato.**

- PPV e distanza scalata (ritardo di 8 ms). Pennsylvania Blaster Manual (PDF,
  non leggibile): la carica per la distanza scalata è il peso massimo detonato
  in un ritardo sotto 8 millisecondi. [seconda mano, snippet della ricerca
  "charge per delay"]. Penn State usa la stessa base (carica w sparata entro
  8 ms) e la radice quadrata, S = D/sqrt(w). [seconda mano]
- Quindi la norma parla di **esplosivo effettivamente detonato per ritardo**. La
  carica "effettiva" in foro è la base naturale per il PPV di conformità. Questo
  è un ragionamento [dedotto]: nessuna fonte letta dice esplicitamente se si usa
  la carica di progetto o quella caricata. Il registro di carica reale è chiesto
  dal Pennsylvania manual (documentare quanto caricato per foro) [seconda mano].
- Kuz-Ram (Kuznetsov con Rosin-Rammler): la carica per foro entra come scala
  (la dimensione media cresce con Q^(1/6), e la powder factor con un esponente
  negativo). [seconda mano, snippet di ricerca su Kuz-Ram 20 anni dopo, Wits].
  Se il software calcola la powder factor come Q/(B x S x H), un foro
  sovraccaricato alza sia Q sia la powder factor: [dedotto] dalla formula, non
  da una fonte.
- Lancio (flyrock): non trovato alcun testo sulla carica usata nel calcolo.

Limite: non ho trovato un manuale che dica "usare la carica caricata" o "usare la
carica di progetto". È una lacuna da segnare, non una risposta.

---

## 3. Manuali e testi: che cosa fare quando la colonna non entra

Fonti lette direttamente sono poche, perché l'ISEE Blasters Handbook, il Konya &
Walter FHWA (surface blast design) e i manuali Dyno Nobel/Orica completi non sono
apribili con questi strumenti. Quindi:

- **Lunghezza di tappo.** Dyno Nobel (guida di progetto, via snippet): stemming
  >= 20 x D, oppure 0,7-1,2 x burden. Il testo è una "prima stima in assenza di
  dati migliori". [seconda mano, da Dyno Nobel design data nello stesso PDF del
  Minnesota, ma non letto nel dettaglio]
- **Decking.** Penn State: il decking è spazio non caricato, riempito con
  materiale inerte. [seconda mano, snippet]. Un'altra scheda di stima calcola la
  colonna di carica come profondità del foro meno tappo, backfill e decking,
  moltiplicata per una densità di carica che cresce con il quadrato del diametro.
  [seconda mano, fonte non identificata nello snippet]. Quindi per ridurre una
  carica troppo grande: più tappo o più decking. Il diametro maggiore **aumenta**
  la capienza, non la riduce.
- **Tamponi d'aria.** OSMRE Module 3: il decking d'aria con sacchi o tappi di
  qualità dà gli stessi risultati con meno tempo di caricamento. [seconda mano]
- **Powder factor e MIC.** Penn State e FHWA (letti): PF = (Mc x Lc) / (B x S x L),
  con Lc la lunghezza caricata. [letto, FHWA cap. 3.6]. Cioè la powder factor
  dipende dalla lunghezza **caricata**, non da quella del foro. Non trovato un
  testo che dica che cosa fare della MIC quando la colonna è più lunga del foro.
  Dedotto: la MIC va calcolata sulla carica effettiva.
- **Verifica sul campo.** Army field manual (citato in ricerca, non aperto): il
  progetto richiede prove sul campo. [seconda mano]
- Konya & Walter: non trovato il testo originale nel FHWA. Uno snippet
  Indonesiano lo usa per il raggio della zona frantumata, non per la colonna.
  [seconda mano]

---

## 4. Come i programmi mostrano l'incoerenza?

- **Colori:** DataBlast usa colori fissi per colonna di esplosivo, burden minimo e
  massimo. [letto] Nessun colore per la capienza è stato trovato in altri
  prodotti.
- **Messaggi:** SHOTPlus avvisa all'esportazione con "warning message" (snippet,
  [seconda mano]). Non ho trovato il testo esatto dei messaggi.
- **Confronto progetto/caricato:** BlastIQ "Hole Table" mostra per ogni foro
  progetto, aggiornato e caricato, affiancati. [seconda mano, da snippet; la
  pagina dava 403]. È il modo più chiaro per vedere un'incoerenza, ma non dice
  se avvisa.
- **Testo di Maptek:** nessun messaggio, il taglio è silenzioso (vedi domanda 1).
- Non trovato: un programma che rifiuti il valore con un messaggio esplicito sulla
  capienza.

---

## Che cosa resta incerto

1. Nessun prodotto ha un testo pubblico leggibile che descriva l'avviso di
   sovraccarica. I cinque documenti che lo descrivono (SHOTPlus, BlastIQ, O-Pitblast,
   JKSimBlast, Dyno Nobel) sono dietro login o 403.
2. Non ho aperto l'ISEE Blasters Handbook, il FHWA Konya & Walter, il Pennsylvania
   manual e l'OSMRE rules of thumb: i PDF non si leggono con questo strumento. Le
   cifre attribuite a questi testi sono [seconda mano].
3. Non c'è una convenzione documentata: quale carica entra nella distanza scalata,
   nel PPV, in Kuz-Ram e nel lancio quando la colonna è troncata.
4. Il taglio silenzioso di Maptek è un comportamento di API, non di interfaccia: non
   so se il programma utente avvisi.
5. Le cifre di tappo (20 D, 0,7-1,2 B) sono di un'unica fonte di ricerca e non le ho
   verificate nel testo del produttore.
