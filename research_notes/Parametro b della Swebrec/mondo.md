# Parametro b della Swebrec: la formula empirica con x50^0,25

*Ricerca solo sul mondo, 17/12/2026. Il codice del repository non è stato aperto.*
Strumenti: `WebSearch` e `WebFetch`. I due PDF primari di Ouchterlony del 2005 sono stati scaricati
da DiVA (archivio aperto della Luleå University of Technology) e letti per intero con `pdftotext`.

Marcature: **[letto]** = testo primario aperto e passaggio letto · **[seconda mano]** = solo snippet o
pagina non aperta · **[dedotto]** = inferenza mia.

## Risposta breve

**Sì, la formula esiste**, ed è di Ouchterlony stesso:

    b ≈ 0,5 · x50^0,25 · ln(xmax / x50)        con x50 in **mm**

La prima comparsa che ho trovato è l'**eq. (9)**, ripetuta come **eq. (10d)** nel sistema del modello
KCO, in *Ouchterlony F. (2005), «What does the fragment size distribution of blasted rock look like?»*,
Brighton Conference Proceedings 2005, EFEE, pp. 189–199. La formula è **ricavata**, non adattata ai
dati per conto suo: è l'eq. (4) (pendenza della Swebrec in x50) messa uguale alla legge empirica (8a)
sulla pendenza nelle volate a grandezza reale. **Le unità sono mm**, ed è scritto: «s50 (1/mm with x50
in mm)». **Il testo non dà nessun valore minimo di b.**

## Tabella delle fonti

| Fonte | Che cosa dice (formula, unità) | Marcatura | URL |
|---|---|---|---|
| Ouchterlony F. (2005b), «What does the fragment size distribution of blasted rock look like?», Brighton Conf. Proc. 2005, EFEE, ISBN 0-9550290-0-7, pp. 189–199 | **Eq. (4)**: «s50 = P′(x50) = b/[4x50 ln(xmax/x50)]». **Eq. (8a)**: «s50 = 0.12/x50^0.75 for full-scale blasting»; **(8b)**: «s50 = 0.25/x50^0.75 for cylindrical models». Le unità sono dichiarate subito prima della (8a): «the slope value at x50, s50 (1/mm with x50 in mm) is given by». **Eq. (9)**: «The use of Equations 4 and 8a yields b ≈ 0.5x50^0.25 ln(xmax/x50)» (nell'estrazione il segno «≈» esce come «a»). Sistema KCO: **(10a)** Swebrec; **(10b)** «x50 = AQ^1/6(115/sANFO)^19/30/q^0.8 (in mm)»; **(10c)** «A = 0.6(RMD + RDI + HF)», cioè 10 volte lo 0,06 di Kuz-Ram, per passare da cm a mm; **(10d)** «b ≈ 0.5x50^0.25 ln[xmax/x50]»; xmax = min(SJ in situ, S o B). Conclusioni: «replacing the n equation by one that relates b to x50 and xmax. The new model is called the KCO model». **Attenzione**: l'Appendice 2 dello stesso articolo, che riporta il Kuz-Ram *originale*, dà x50 «in cm!» con A = 0,06(…). Le due unità convivono nello stesso articolo, e la formula di b sta dalla parte dei **mm**. | [letto] | https://www.diva-portal.org/smash/get/diva2:1011151/FULLTEXT01.pdf |
| Ouchterlony F. (2005a), «The Swebrec© function: linking fragmentation by blasting and crushing», *Mining Technology* (Trans. IMM A) 114(1), marzo 2005, A29–A44 | Qui b **non** dipende da x50^0,25. **Eq. (3)**, uguaglianza delle pendenze in x50: n_equiv = b / [2·ln2·ln(xmax/x50)]. **Eq. (11c)**, KCO: «b = [2 ln2 · ln(xmax/x50)] · n», con n dalla formula di Cunningham (2,2 − 0,014B/Øh)(1 − SD/B)… **Eq. (11b)**: x50 = g(n)·A·Q^1/6·(115/sANFO)^19/30/q^0.8 con «x50 = median or size of 50% passing (**cm**)» e A = 0,06(…) (11e). Esempio Bårarp: n = 1,17, xmax = √(B·S) ≈ 2000 mm, x50 = 448 mm → «b = 2·431». Sui valori: «The parameter b normally accepts values in the range 1–4. Only in special cases, like model blasting near the critical burden, does the fitting give a value of b < 1». Su b → 1: «When b → 1, the inflection point tends to x = xmax … which is reached when b = 2». Dati con b = 1,010 (mulino), 1,531 (frantoio), 2,46 ± 0,45 (7 volate di Bårarp). | [letto] | https://www.diva-portal.org/smash/get/diva2:983449/FULLTEXT01.pdf |
| Ouchterlony F. & Sanchidrián J.A. (2019), «A review of development of better prediction equations for blast fragmentation», *JRMGE* 11(5):1094–1109, doi 10.1016/j.jrmge.2019.03.001, open access CC BY-NC-ND | Esiste ed è gold open access (OpenAlex e Semantic Scholar danno il PDF su ScienceDirect). Che discuta il KCO e la Swebrec lo dicono le parole chiave e le citazioni. **Non ho potuto leggere le sue equazioni su b.** | [seconda mano] | https://doi.org/10.1016/j.jrmge.2019.03.001 · PDF (403 dal sito): https://www.sciencedirect.com/science/article/pii/S1674775518305614/pdf |
| Mutinda E.K. et al. (2021?), «Prediction of rock fragmentation using the Kuznetsov-Cunningham-Ouchterlony model», *J. SAIMM* | Presenta il KCO; dice che b si può calcolare «alternatively … by Equation [7], as reported by Choudhary and Gupta (2012)». Le equazioni sono immagini, quindi non leggibili come testo. | [letto] il testo intorno, [seconda mano] la formula | https://pdfs.semanticscholar.org/1778/b7524eb96c31fa5af0d8f7007dd613025722.pdf |
| Studio sulle cave di Kajiado, Kenya (2025), *J. SAIMM* (SciELO) | Stessa costruzione: b «depends on the uniformity index of the Kuz-Ram model» e c'è un'alternativa attribuita a Choudhary & Gupta (2012). Formule in immagine, nessuna unità, nessun minimo. | [seconda mano] (formule non leggibili) | https://scielo.org.za/scielo.php?script=sci_arttext&pid=S2225-62532025000200009&lng=en&nrm=iso&tlng=en |
| Maptek PointStudio 2025, guida «Fragmentation Analysis» | Il programma offre un'opzione «Experimental: Limit parameter b», con limiti scritti dall'utente. **Non dà nessun valore predefinito.** | [letto] | https://help.maptek.com/pointstudio/2025/topics/online-help/menus/query/fragmentation-analysis-and-report.htm |
| Cunningham C.V.B. (2005), «The Kuz-Ram fragmentation model – 20 years on», Brighton Conf. Proc., EFEE, pp. 201–210 | Il PDF su wits.ac.za risulta indicizzato ma risponde **404** con tre codifiche diverse dell'URL. Contenuto non verificato. | [seconda mano] (solo titolo) | https://www.wits.ac.za/media/wits-university/conferences/misgsa/documents/ (percorso dell'indice, 404) |

## La verifica sulle unità, fatta coi numeri degli articoli **[dedotto]**

Il coefficiente vero è 4 × 0,12 = **0,48**, arrotondato da Ouchterlony a 0,5. Ho preso i b che lui
stesso ha adattato a volate vere e li ho confrontati con la formula nelle due unità:

| Volata (fonte) | x50 / xmax (mm) | b adattato | 0,48·x50^0,25·ln, x50 in **mm** | 0,5·x50^0,25·ln, x50 in **cm** |
|---|---|---|---|---|
| Bårarp round 4 (2005a, Tab. 1) | 459 / 1497 | 2,238 | 2,63 | 1,54 |
| Dolomite, Otterness 1991 (2005b, Fig. 4c) | 147 / 571 | 2,150 | 2,27 | 1,33 |
| Kristiansen 1990 (2005b) | 132 / 500 | 1,965 | 2,17 | 1,27 |

In mm la formula si scosta dal b adattato del **5–17%**. In cm sbaglia del **35–40%**, sempre per
difetto. Fra le due unità c'è un fattore 10^0,25 = **1,778**. Con x50 in cm la formula darebbe b
attorno a 1,2–1,5, e tutte e tre le volate starebbero nella fascia bassa che Ouchterlony descrive
come rara.

## Confronto con la forma KCO con n **[letto] + [dedotto]**

- KCO del marzo 2005 (Mining Technology, eq. 11c): **b = 2·ln2·ln(xmax/x50)·n**. È adimensionale,
  perché dentro c'è solo il rapporto xmax/x50, e qui le unità di x50 **non contano**. In questa forma
  n e x50 restano **indipendenti**, come nel Kuz-Ram.
- Forma empirica del settembre 2005 (Brighton, eq. 9/10d): **b ≈ 0,5·x50^0,25·ln(xmax/x50)**. Prende
  il posto dell'equazione di n: secondo Ouchterlony i dati smentiscono che n e x50 siano indipendenti
  («x50 and n are directly coupled, not independent of each other as the Kuz–Ram model would have us
  think»).
- Le due forme coincidono quando **n ≈ 0,5·x50^0,25 / (2·ln2) ≈ 0,36·x50^0,25** (x50 in mm). Per
  x50 = 300 mm vuol dire n ≈ 1,49, cioè proprio il «valore base» 1,5 che Ouchterlony attribuisce al
  primo fattore della formula di Cunningham. **[dedotto]**: è il probabile legame fra «1,5» e la
  domanda, ma **non** è un minimo di b.

## Conclusioni

1. La formula **b ≈ 0,5·x50^0,25·ln(xmax/x50)** esiste ed è di Ouchterlony. Prima comparsa trovata:
   Ouchterlony (2005b), Brighton/EFEE, **eq. (9)** e **(10d)**. È ricavata da s50 = 0,12/x50^0,75
   (eq. 8a), adattata empiricamente sulle volate a grandezza reale. [letto]
2. **x50 va in mm.** Il testo lo dice per la (8a) e per la (10b), e alza A di un fattore 10 (0,6 al
   posto di 0,06) proprio per stare in mm. Con x50 in cm b esce più basso di 1,78 volte, e i dati
   dell'articolo stesso lo smentiscono. [letto] + [dedotto]
3. Trappola nello stesso articolo: l'appendice col Kuz-Ram originale usa x50 «**in cm!**». Chi
   mescola le due parti rischia l'errore di 1,78. [letto]
4. **Ouchterlony non scrive nessun minimo di b** (né 1,5 né altro). Dà solo la fascia tipica «1–4» e
   dice che b < 1 compare solo in casi speciali (volate in modello vicino al burden critico). [letto]
5. Il KCO di Mining Technology (marzo 2005) usa invece **b = 2·ln2·ln(xmax/x50)·n**, con x50 in cm
   nella formula di x50. Su b le unità non pesano, perché lì conta solo il rapporto xmax/x50. [letto]
6. Il 2019 (JRMGE) è open access, ma da qui non si è aperto (403). Come riporti le due forme resta
   **non verificato**. [seconda mano]

## Non trovato

- **Un valore minimo di b (per esempio 1,5)**: assente nei due testi primari del 2005, letti per
  intero, e in tutte le ricerche fatte. Il solo «limite» trovato è l'opzione sperimentale di Maptek,
  senza valori predefiniti. Query usate: `Swebrec function undulation parameter b minimum value "b > 1"
  OR "b ≥ 1.5" OR "b < 1.5" KCO prediction`; `Swebrec "b" "should not be less than" OR "lower limit"
  OR "minimum value of b" fragmentation x50 xmax`.
- **Il testo del review 2019 (JRMGE)**: 403 su sciencedirect.com (pagina, `/pdf`, `/pdfft`), 403 su
  pure.unileoben.ac.at e su core.ac.uk, 503 su libmast.utm.my, limite di richieste su
  scholar.archive.org. Query: `"A review of development of better prediction equations for blast
  fragmentation" pdf`; `oa.upm.es Ouchterlony Sanchidrián "better prediction equations"`.
- **Cunningham (2005), «20 years on»**: 404 sul solo PDF indicizzato (wits.ac.za).
- **Choudhary & Gupta (2012)**, citato da due articoli SAIMM come fonte di una formula alternativa
  per b: non cercato a fondo. Le formule degli articoli che lo citano sono immagini.
- **Sanchidrián & Ouchterlony (2017), RMRE**, «Percentile fragment size predictions…»: 403 sia
  dall'archivio UPM (oa.upm.es/50717) sia da Springer. Da uno snippet [seconda mano] risulta che, per
  restare coerente col «fragmentation-energy fan», **b dovrebbe essere costante**: è una visione più
  recente, diversa dalla (9).
- Una comparsa della formula **anteriore** a Brighton 2005 (per esempio nei rapporti SveBeFo 2003–2004
  che l'articolo cita come fonte dei dati): non trovata, quindi «prima comparsa» vale come «la prima
  che ho trovato».
