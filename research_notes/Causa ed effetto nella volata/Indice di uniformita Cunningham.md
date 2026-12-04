# Indice di uniformità n (Rosin-Rammler, Kuz-Ram) — Cunningham 1987 / 2005

Ricerca solo sul mondo, 04/12/2026. Strumenti: WebSearch + WebFetch.
Marcatura: [letto] = pagina/PDF aperto e passo letto; [seconda mano] = riportato da un risultato di ricerca o da un testo che cita Cunningham; [dedotto] = mio.

## Esito sintetico
Il testo PRIMARIO di Cunningham (1987 Fragblast/Lulea; 2005 EFEE «The Kuz-Ram fragmentation model – 20 years on», pp. 201-210) NON è stato aperto: il PDF del Wits risponde 404 (URL con caratteri accentati corrotti, anche codificato), Springer/MDPI/ResearchGate/core.ac.uk 403 o redirect di autenticazione, Scribd non carica. Tutto sotto è quindi terza mano rispetto a Cunningham, salvo dove indicato.

## Fonti realmente aperte
- A. Jethro, Ogbodo, Peter, «Rock Fragmentation Prediction using Kuz-Ram Model», J. Environment and Earth Science 6(5), 2016, pp. 110-111: https://www.iiste.org/Journals/index.php/JEES/article/download/30610/31442 (PDF aperto, testo estratto con pdftotext).
- B. Lijojo L., tesi MSc «Simulating the influence of blast geometry and rock geology on rock fragmentation», Wits 2021, §2.5.3: https://wiredspace.wits.ac.za/bitstreams/09d7ee0e-0ccb-46a6-8090-82a2d85a7704/download (PDF aperto).
- C. Scielo SA 2021 (modello KCO): https://www.scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532021000300004 — aperto ma equazioni come immagini: nessuna formula di n leggibile.

## Punto 1 — Cunningham 1987
[letto, fonte A, formula (3), prima forma]: «n = 2.2 − 14 (B/D) · (0.5(1 + S/B))^0.5 · (1 − W/B) · (L/H)» con «B is the burden (m), S is the spacing (m), D is the hole diameter (mm), W is the standard deviation of drilling accuracy (m), L is the total length of drilled hole (m) and H is the bench height (m)». (Nel PDF la formula è resa con simboli spezzati; l'esponente 0.5 sul termine (1+S/B)/2 è l'esponente della radice.)
[letto, fonte A, formula (5), «slight modification»]: n = [2.2 − 14(B/D)] · [0.5(1+S/B)]^0.5 · (1 − Z/B) · (0.1 + abs(Lb − Lt)/L)^0.1 · (L/H) · P; «Lb is the Bottom charge length, Lt the top charge length, P the blast pattern factor, Z is standard deviation of drilling error (m)». Nota: qui Lb/Lt = carica di fondo / carica di colonna (nella tua notazione BCL/CCL). Il fattore P (pattern) non è nella tua versione: P = 1 per maglia quadrata, +10% per sfalsata [letto, fonte B: «there was a 10 percent increase in the value of n when using a staggered pattern» – Cunningham 1987 citato].
Quindi la tua formula (con √((1+S/B)/2), (|BCL−CCL|/L + 0,1)^0,1, L/H) coincide con la forma (5) di A. Unità: B in m, D (d) in mm, W in m, S, L, H in m [letto, A e B]. Attenzione: la parentesi [2,2 − 14B/d] con B in m e d in mm dà 14·B/d dell'ordine di 0,4-0,9 per fori 89-165 mm e B 2-4 m... [dedotto]: B/d con B in m e d in mm è dimensionalmente incoerente ma è la convenzione dichiarata dalle fonti; non verificato sul primario.
Variante carica a due colonne: NON TROVATA come formula separata. Il termine (0,1+|Lb−Lt|/L)^0,1 è quello che tratta la ripartizione fra carica di fondo e di colonna [letto, A (5)]. Altre versioni (patente USA 11199389, sorgente non aperta, 403): «(2 − 30B/D)» con 0,5 e L/H^0,3 [seconda mano, snippet di ricerca].
Un testo polacco (GLL 2/4 2024, non aperto) riporta n = (2,2 − 14B/d)(1 − W/B)[1 + (S/B − 1)/2] L/H, d in mm [seconda mano, snippet].

## Punto 2 — Cunningham 2005
[letto, fonte A, eq. (7)]: n = ns · (2 − 30B/d)^0.5 · ((1 + S/B)/2)^0.5 · (1 − W/B) · (L/H)^0.3 · C(n)
dove «ns is the uniformity factor governed by the scatter ratio. C(n) is a correction factor for the uniformity index». Cioè nel 2005 (come riportato da A): costante 2,2−14B/d sostituita da (2 − 30B/d)^0,5; esponente 0,3 su L/H; sparisce il termine |BCL−CCL|; si moltiplica per ns e C(n). B in m e d in mm come sopra [dedotto da A; A non ripete le unità per la (7)]. Con (7) nella tua ipotesi «n = ns·√(...)·…»: sì, ns è un moltiplicatore.
Definizione di ns: ns = 0,206 + (1 − R/4)^0,8 con R = scatter/ritardo nominale: [seconda mano] da snippet di ricerca del brevetto USPTO 11199389 («n_s = 0.206 + (1 − R_s/4)^0.8»); la pagina non è apribile. Non ho letto il passo di Cunningham: NON confermato. A (fonte letta) dice solo «governed by the scatter ratio» senza formula.
Intervallo valido di n: Cunningham 2005 non letto. Intervalli riportati: «0,6–2,2: 0,6 = muckpile non uniforme (polvere e blocchi), 2,2 = uniforme» attribuiti a Clark (1987) [letto, A e B]; «tipicamente 0,7–2» [seconda mano, snippet]; Cunningham 1987 via Tucker 2015: «The normal range of n … in reasonably competent ground is from 0.75 to 1.5, with the average being around 1.0. … Values of n below 0.75 represent “dust and boulders”… For n = 1.5 and higher, muck pile texture does not change much» [letto, B §2.5.3, citazione di seconda mano]. Cunningham (1983) avrebbe ricavato l'intervallo con maglia quadrata [letto, B].

## Punto 3 — Critiche (Sanchidrián, Ouchterlony)
Solo da snippet di ricerca [seconda mano]; i PDF Springer (s00603-016-1131-9, -1094-x) non sono apribili:
- Il Kuz-Ram poggia su due assunzioni: che RR riproduca bene il setacciamento e che n sia indipendente dalla carica specifica q; il «fragmentation-energy fan» le contraddice (Ouchterlony, Sanchidrián, Moser).
- Forzare un fit RR su dati di setacciamento produce variazioni spurie di n, con conclusioni errate su fattori come la deviazione dei fori (Ouchterlony).
- Sanchidrián & Ouchterlony 2016 (RMRE, «A Distribution-Free Description of Fragmentation by Blasting Based on Dimensional Analysis»): errori <25% a ogni percentile, «metà-un terzo» dei migliori modelli; propongono di predire i percentili direttamente, indipendenti dalla distribuzione (RR, Swebrec…).
- Altro lavoro S&O: i modelli hanno errori −75…+50% in metà dei casi; RR è una descrizione povera o valida solo su un tratto limitato del passante.
- Kanchibotla et al. 1998: Kuz-Ram sottostima i fini; seconda uniformità per i fini [letto, A].
- Correzione: l'uso di x50 invece della media nell'equazione principale è stato segnalato più volte come errore; Cunningham 1987 avrebbe un errore di stampa sul termine joint-factor ripetuto, rimosso nel 2005 [seconda mano, snippet].
Non trovato: un passo esatto di S&O che critichi l'intervallo numerico di n.

## Punto 4 — Precisione di perforazione W
[letto, A]: W (Z, Dt) = «standard deviation of drilling accuracy (m)» / «of drilling error (m)»: va in metri, stessa unità di B. «Gustafsson (1973) suggested 3 cm/meter drill hole as an acceptable number for the faulty drilling or drillhole deviation» [letto, A] — cioè 0,03 m per metro di foro [dedotto: W = 0,03·L]. [letto, B]: «W is the standard deviation of drilling (m)». Valori tipici misurati: non trovati.

## Non trovato
Testo primario di Cunningham 1987/2005; formula ns letta direttamente; intervallo dichiarato da Cunningham 2005; variante esplicita per due colonne di carica diversa da (0,1+|Lb−Lt|/L)^0,1; critica puntuale di S&O all'intervallo di n.

---
**Riverifica di chi ha il codice (04/12).** Il PDF di Jethro et al. 2016 è stato estratto in casa con `pdftotext`.
Si leggono le equazioni 3, 5 e 7, l'intervallo 0,6–2,2 attribuito a Clark 1987 e P = 1,1 nella tabella 1. Due
precisazioni a quanto scritto sopra:
- nell'equazione 7 (2005) l'esponente 0,5 sul termine (2 − 30B/d) **non si legge** nel testo estratto: si legge
  solo lo 0,3 su L/H;
- l'articolo non dice che P = 1,1 valga per la maglia sfalsata: dà solo il valore nella tabella.
Il delta col codice è la decisione 85 in `docs/DECISIONI_WEEKEND.md`.
