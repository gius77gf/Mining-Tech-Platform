# Esempi numerici pubblicati del modello Kuz-Ram (e KCO / Swebrec)

Convenzioni di marcatura: **[letto]** = letto da me nel testo primario (PDF aperto e convertito con pdftotext);
**[seconda mano]** = da snippet di ricerca o da un altro autore che cita; **[dedotto]** = mio calcolo o mia
interpretazione, MAI numero della fonte. Le righe "[dedotto] verifica" contengono solo i miei conti.
Copie locali dei testi convertiti (non tracciate): `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/kuzram/` (c2005/, hr/, iiste/, nijo/, cam/).

Esito in una riga: **nessuno degli esempi trovati è un "esempio da manuale" completo e verificabile cifra per
cifra dall'inizio alla fine.** Il testo primario di Cunningham 2005 NON contiene un esempio numerico (lo dice
lui stesso). Gli esempi pubblicati e apribili sono articoli applicativi: uno (Strelec 2011) è internamente
coerente sulla parte Rosin-Rammler (n, xc → % passante); uno (Adebola 2016) è internamente coerente sulla
scala K^-0,8 ma omette A e ha un D in metri; due (Agyei 2022, Ngamy Kamwa 2026) NON si riproducono dai dati
stampati. Gli esempi "veri" da manuale (Hustrulid 1999, Cunningham 1983/1987, Ouchterlony 2005) non li ho
potuti aprire.

## 1. I paper di Cunningham (1983, 1987, 2005) contengono un esempio svolto?

### Takeaway
Cunningham 2005 ("20 years on") NON contiene alcun esempio numerico: lo dichiara esplicitamente ("There is
insufficient space in this kind of paper to illustrate the process in detail") e mostra solo una figura
qualitativa (Fig. 6). Contiene però tutte le equazioni nella forma 2005, che copio sotto. I paper 1983 e 1987
non sono reperibili ad accesso aperto: non so se contengano un esempio.

### Cited Findings
Fonte: C.V.B. Cunningham (2005), "The Kuz-Ram fragmentation model – 20 years on", Brighton Conference
Proceedings 2005, R. Holmberg et al. (eds), EFEE, ISBN 0-9550290-0-7, pp. 201–210 — copia PDF su
[smctesting.com](https://www.smctesting.com/documents/mine-to-mill/The%20kuz%20ram%20fragmentation%20model%2020%20years%20on.pdf)
(il link Wits indicato dalla ricerca risponde 404).

- [letto] p. 209: «There is insufficient space in this kind of paper to illustrate the process in detail, but
  Figure 6 shows the kind of effect expected when introducing electronic delay detonators». Fig. 6: curve X
  (pirotecnici, intervallo 25 ms) e Y (elettronici, intervallo 9 ms), «Identical geometry and powder factor»;
  **nessun valore numerico di input né di output è stampato**. — [Cunningham 2005](https://www.smctesting.com/documents/mine-to-mill/The%20kuz%20ram%20fragmentation%20model%2020%20years%20on.pdf)
- [letto] Eq. (1), p. 201, "adapted Kuznetsov equation": `xm = A · K^-0.8 · Q^(1/6) · (115/RWS)^(19/20)`;
  xm = «mean particle size, cm»; A = rock factor «varying between 0.8 and 22»; K = powder factor kg/m³;
  Q = «mass of explosive in the hole, kg»; RWS = «weight strength relative to ANFO, 115 being the RWS of TNT».
  — [Cunningham 2005](https://www.smctesting.com/documents/mine-to-mill/The%20kuz%20ram%20fragmentation%20model%2020%20years%20on.pdf)
- [letto] Eq. (2), p. 202: `Rx = exp(-0.693 · (x/xm)^n)`, Rx = «mass fraction retained on screen opening x»;
  n «usually between 0.7 and 2». (Nota: con 0,693 = ln 2, xm è di fatto la mediana x50.) — idem
- [letto] Eq. (3), p. 202 (forma 1987 riportata): `n = (2.2 − 14B/d) · ((1 + S/B)/2)^0.5 · (1 − W/B) ·
  (abs(BCL − CCL)/L + 0.1)^0.1 · (L/H)`; B burden m, S spacing m, d diametro **mm**, W «standard deviation of
  drilling precision, m», L charge length m, BCL bottom charge length m, CCL column charge length m, H bench
  height m. (La disposizione di esponenti 0.5 e 0.1 è ricostruita dal layout di pdftotext: la radice e
  l'esponente 0.1 sono leggibili, il simbolo di radice no → vedi Inferenze.) — idem
- [letto] Eq. (4)/(7), p. 204: `A = 0.06 · (RMD + RDI + HF)`; versione finale `A = 0.06 · (RMD + RDI + HF) ·
  C(A)`, «C(A) would normally be well within the range 0.5–2». — idem
- [letto] RMD: «powdery/friable = 10; massive formation (joints further apart than blasthole) = 50; vertically
  jointed – derive jointed rock factor (JF)»; Eq. (5) `JF = (JCF · JPS) + JPA`. JCF: tight 1, relaxed 1.5,
  gouge-filled 2.0. — idem
- [letto] JPS (2005): reduced pattern `P = (B × S)^0.5` (Eq. 6); joint spacing < 0.1 m → JPS = 10;
  0.1–0.3 m → 20; 0.3 m a 95% di P → 80; > P → 50. — idem
- [letto] JPA (2005): dip out of face 40; strike out of face 30; dip into face 20; «This is a change from the
  1987 paper». — idem
- [letto] HF: «If Y < 50, HF = Y/3; If Y > 50, HF = UCS/5» (Y = modulo elastico GPa, UCS in MPa). La formula di
  RDI **non compare** nel testo 2005. — idem
- [letto] Tempi (Eq. 8–9): `Tmax = 15.6/Cx · B` (ms; Cx km/s); `At = 0.66(T/Tmax)^3 − 0.13(T/Tmax)^2 −
  1.58(T/Tmax) + 2.1` per T/Tmax tra 0 e 1; `At = 0.9 + 0.1(T/Tmax − 1)` oltre. — idem
- [letto] Dispersione (Eq. 10–11): `Rs = Tr/Tx = 6σt/Tx`; `ns = 0.206 + (1 − Rs/4)^0.8`. Eq. (12)
  `F(A) = (A/6)^0.3`. — idem
- [letto] Tetti: fattore S/B «capped» fra 0.92 e 1.12 (S/B fra 0.5/0.7 e 1.5); burden/diametro «capped between
  25 and 35 diameters»; il termine BCL/CCL «has been removed». Table 1, p. 208 (simboli persi
  nell'estrazione): S/B f() range 0.7–1.5 → 0.92–1.12; 30B/d range 24–36 → 1.2–0.9; W/B range 0–0.5B → 1–0.5;
  L/H esponente 0.3, range 0.2–1 → 0.62–1; A `(A/6)^0.3` range 0.8–21 → 0.5–1.45; scatter ratio ns 0–1.6 →
  0.87–1.21. — idem
- [letto] Eq. (13) 2005: `xm = A · AT · K^-0.8 · Q^(1/6) · (115/RWS)^(19/20) · C(A)`; Eq. (14):
  `n = ns · (2 − 30B/d)^? · ((1+S/B)/2)^? · (1 − W/B) · (L/H)^0.3 · C(n)` (gli esponenti dei primi due fattori
  non sono leggibili nell'estrazione; vedi la stessa equazione stampata da Agyei & Assua 2022 sotto). — idem
- [seconda mano] Cunningham 1983: Proc. 1st Int. Symp. Rock Fragmentation by Blasting, Luleå, pp. 439–454;
  Cunningham 1987: Proc. 2nd Symp., Keystone, pp. 475–487 (riferimenti stampati in Cunningham 2005, p. 209–210).
  Nessuna copia aperta trovata. — [Cunningham 2005](https://www.smctesting.com/documents/mine-to-mill/The%20kuz%20ram%20fragmentation%20model%2020%20years%20on.pdf); [SCIRP reference](https://www.scirp.org/reference/referencespapers?referenceid=2271764)

### Inferences
- [dedotto] Per la Table 1 2005: con f(S/B) = ((1+S/B)/2)^0.5 si ha 0.922 a S/B = 0.7 e 1.118 a 1.5, cioè
  esattamente il range stampato 0.92–1.12 → l'esponente perso è quasi certamente 0.5.
- [dedotto] Per 30B/d: se B/d è espresso in diametri (24–36) e d in mm, 30·B/d vale 0.72–1.08; `(2 − x)`
  senza esponente dà 1.28–0.92, compatibile col range stampato «1.2–0.9»; con esponente 0.5 darebbe
  1.13–0.96, NON compatibile. Quindi il fattore 2005 è probabilmente `(2 − 30B/d)` lineare — da verificare
  sull'originale.
- [dedotto] Tutta la catena di esempi applicativi qui sotto mescola tre versioni: 19/20 (Cunningham) e 19/30
  (= 0.633, esponente originale di Kuznetsov / usato nel KCO di Ouchterlony); n 1983 senza BCL/CCL, n 1987 con
  `(abs(BCL−CCL)/L + 0.1)^0.1`, n 2005 con `ns` e `(L/H)^0.3`. Un'implementazione deve dichiarare quale usa.

### Gaps
- Testo di Cunningham 1983 e 1987: non trovati ad accesso aperto (OneMine/SAIMM non raggiunti). Non so se
  contengano un esempio svolto (lo ritengo plausibile per il 1987, ma non l'ho visto).
- Valori esatti di RDI (formula `0.025·ρ − 50`) e del limite di HF nella versione 2005: non stampati nel 2005.
  La formula RDI compare solo di seconda mano (Ngamy Kamwa 2026, sotto).

## 2. Esempi numerici pubblicati trovati (input e output come stampati)

### Takeaway
Quattro esempi apribili e uno solo citato. Il più utile per un test cifra-per-cifra è **Strelec et al. 2011**
(Tabella 1: 15 righe di n, xc e % passante a 0,1/0,2/0,4/0,6 m, coerenti col Rosin-Rammler entro gli
arrotondamenti). **Adebola et al. 2016** è utile come test della scala `K^-0.8` (15 righe con prodotto
X50·K^0.8 costante), ma non stampa A. Gli altri due non si riproducono dagli input stampati e vanno usati solo
come controesempio.

### Cited Findings

#### Esempio A — Strelec, Gazdek, Mesec (2011), "Blasting design for obtaining desired fragmentation", Tehnički vjesnik 18(1), 79–86, Tabella 1 p. 82 — [hrcak](https://hrcak.srce.hr/file/98636)
- [letto] Contesto: cava "Očura" (Varaždin); programma "SB" degli autori; A previsto dal Kuz-Ram = 6,1,
  ricalibrato con WipFrag a **A = 5,6**; condizione richiesta: 50 % passante a 0,2 m; «bench height (15 m),
  explosive (AMONAL), blasthole diameter (76 mm) and rock factor A = 5,6»; tabella a «same specific
  consumption (B×S = constant)». n calcolato «according to the expression, that was modified by Cunningham
  (1987)». — [Strelec 2011](https://hrcak.srce.hr/file/98636)
- [letto] Non stampati: Q per foro, K, RWS dell'AMONAL, W, lunghezza di carica, stemming. Quindi **solo la
  parte Rosin-Rammler è verificabile**, non la parte Kuznetsov né la formula di n.
- [letto] Tabella 1 «Calculated drilling patterns for required example» (B m; S m; B×S; m = S/B; n; Xc m;
  % cumulativo passante a 0,10 / 0,20 / 0,40 / 0,60 m), virgola decimale come nell'originale:
  - 2,33; 3,49; 8,11; 1,50; 1,50; 0,255; 21,77; 50,00; 85,87; 97,24
  - 2,36; 3,43; 8,11; 1,45; 1,48; 0,256; 22,05; 50,00; 85,46; 97,01
  - 2,41; 3,37; 8,11; 1,40; 1,45; 0,257; 22,34; 50,00; 85,04; 96,75
  - 2,45; 3,31; 8,11; 1,35; 1,43; 0,258; 22,64; 50,00; 84,61; 96,48
  - 2,50; 3,25; 8,11; 1,30; 1,41; 0,259; 22,95; 50,00; 84,16; 96,18
  - 2,55; 3,18; 8,11; 1,25; 1,39; 0,260; 23,27; 50,00; 83,70; 95,86
  - 2,60; 3,12; 8,11; 1,20; 1,36; 0,262; 23,60; 50,00; 83,22; 95,51
  - 2,66; 3,05; 8,11; 1,15; 1,34; 0,263; 23,94; 50,00; 82,73; 95,14
  - 2,72; 2,99; 8,11; 1,10; 1,32; 0,264; 24,29; 50,00; 82,21; 94,74
  - 2,78; 2,92; 8,11; 1,05; 1,29; 0,266; 24,65; 50,00; 81,68; 94,31
  - 2,85; 2,85; 8,11; 1,00; 1,27; 0,267; 25,03; 50,00; 81,13; 93,84
  - 2,92; 2,78; 8,11; 0,95; 1,24; 0,269; 25,42; 50,00; 80,56; 93,34
  - 3,00; 2,70; 8,11; 0,90; 1,21; 0,271; 25,83; 50,00; 79,96; 92,79
  - 3,09; 2,63; 8,11; 0,85; 1,19; 0,272; 26,26; 50,00; 79,34; 92,20
  - 3,18; 2,55; 8,11; 0,80; 1,16; 0,275; 26,71; 50,00; 78,69; 91,55
  — [Strelec 2011](https://hrcak.srce.hr/file/98636)
- [letto] Eq. (1) p. 84: quota fra 1,0 e 1,5 m `R(1,0 to 1,5) = [(1 − e^-(1,5/Xc)^n) − (1 − e^-(1,0/Xc)^n)] ×
  100` → la forma RR usata è `P(x) = 1 − exp(−(x/Xc)^n)` con Xc caratteristico. — idem
- [letto] Secondo caso nel testo p. 84: per 60 % passante a 0,4 m il programma dà «B × S = 3,42 × 4,11 and
  specific consumption of explosives q = 0,275 kg/m3», H = 15 m, Ø 76 mm, Q = 7200 t, A = 5,6. — idem
- [dedotto] verifica: con `P = 100·(1 − exp(−(x/Xc)^n))` la riga n = 1,50, Xc = 0,255 dà 21,77 / 50,07 /
  85,98 / 97,29 contro 21,77 / 50,00 / 85,87 / 97,24 stampati; n = 1,27, Xc = 0,267 dà 24,97 / 49,99 / 81,19 /
  93,90 contro 25,03 / 50,00 / 81,13 / 93,84; n = 1,16, Xc = 0,275 dà 26,60 / 49,90 / 78,66 / 91,56 contro
  26,71 / 50,00 / 78,69 / 91,55. Scarti ≤ 0,11 punti, spiegabili con n e Xc stampati a 2–3 decimali (il
  programma usa valori non arrotondati). x50 implicito `Xc·(ln 2)^(1/n)` = 0,1997–0,2005 m, cioè 0,2 m come
  imposto. **Test utile: tolleranza ±0,15 punti percentuali se si parte dai valori stampati.**

#### Esempio B — Adebola, Ajayi, Elijah (2016), "Rock Fragmentation Prediction using Kuz-Ram Model", Journal of Environment and Earth Science 6(5), pp. 110–115 (Obajana Cement, cava di calcare) — [iiste PDF](https://www.iiste.org/Journals/index.php/JEES/article/download/30610/31442)
- [letto] Eq. (1) p. 111: `X50 = A · (Q^(1/6)/K^0.8) · (115/REE)^0.633` (0.633 ≈ 19/30), REE = «relative
  effective energy ... absolute weight strength ... divided by ... ANFO and multiplying by 100%». — [Adebola 2016](https://www.iiste.org/Journals/index.php/JEES/article/download/30610/31442)
- [letto] Eq. (2a): `%passing = 100 − 100 · e^(−0.693·(meshsize/X50)^n)`; (2b) `R = e^(−(X/Xc)^n)`. — idem
- [letto] Eq. (5) (versione 1987 come la stampano): `n = (2.2 − 14 B/D) · (0.5(1 + S/B))^0.5 · (1 − Z/B) ·
  (0.1 + abs(Lb − Lt)/L)^0.1 · (L/H) · P`, con P = «blast pattern factor», Z = deviazione standard di
  perforazione. L'impaginazione è rovinata: la posizione dell'esponente 0.1 è leggibile, quella di L/H no. — idem
- [letto] Tabella 1 p. 114 «Blast design database»: Burden 3 m; Spacing 5.5 m; Diameter of hole (D) **0.127 m**;
  Bench height 10.5 m; Blast pattern factor (P) 1.1; Stemming length (L) 3 m; Length of bottom charge (Lb) 2 m;
  Length of column or top charge (Lt) 5.5 m; Powder factor 0.638 kg/m³; REE **1.5**; Mass of explosive per
  hole 110.4 kg; Standard deviation of drilling error (W) 0.3 m. **A NON è stampato da nessuna parte.** — idem
- [letto] Risultati p. 113: «Mean fragment size (X50) =113.55, the uniformity index (n) =1.37634 and the
  %passing = 26.85%» (misura a cui si riferisce il 26,85 % non dichiarata; unità di X50 non dichiarata, il
  testo poi parla di «113cm»). Ottimo proposto: B 2.5, S 6.0 → n ≈ 1.5, X50 105.5 cm. — idem
- [letto] Tabella 2 p. 115 (Spacing; Burden; Powder Factor; Uniformity index; X50):
  4.0; 3.0; 0.876; 1.249; 88.33 — 4.5; 3.0; 0.778; 1.292; 97.13 — 4.5; 4.0; 0.584; 1.177; 122.18 —
  5.0; 3.5; 0.601; 1.272; 119.41 — 5.0; 3.0; 0.701; 1.335; 105.57 — 5.5; 3.0; 0.637; 1.376; 113.98 —
  5.5; 2.0; 0.956; 1.509; 82.37 — 5.5; 2.2; 0.869; 1.485; 88.90 — 5.5; 2.5; 0.765; 1.445; 98.45 —
  5.5; 2.8; 0.683; 1.404; 107.80 — 5.5; 3.2; 0.597; 1.348; 120.05 — 6.0; 3.0; 0.584; 1.416; 122.18 —
  6.0; 2.5; 0.701; 1.490; 105.57 — 6.5; 3.0; 0.540; 1.455; 130.08 — 6.5; 2.0; 0.809; 1.606; 94.14. — idem
- [dedotto] verifica: K della Tabella 2 = 110.4 / (B·S·10.5) per tutte le righe controllate (es. 110.4/(3·5.5·
  10.5) = 0.637), cioè Q costante e K da volume B·S·H. Il prodotto X50·K^0.8 vale **79,45–79,46 in tutte le
  8 righe controllate** → la tabella è coerente con `X50 ∝ K^-0.8` a Q fisso. Ne segue `A·(115/REE)^0.633 =
  79,46 / 110.4^(1/6) = 36,28` [dedotto]: con REE = 1.5 darebbe A ≈ 2,3, con REE = 100 A ≈ 33, con REE = 150
  A ≈ 43 — nessuno plausibile per un calcare, quindi l'esempio **non permette di ricostruire A**.
- [dedotto] verifica: incoerenza interna testo/tabella — il testo dà X50 = 113.55 con K = 0.638, la tabella
  113.98 con K = 0.637 per lo stesso caso; con la costante 79,46 e K = 0.638 si otterrebbe ≈ 113,8.
- [dedotto] verifica: n. Con D = 127 mm, L = Lb + Lt = 7.5, eq. (5) come la leggo dà n ≈ 1,486, non 1,376.
  Con D = 0.127 (m, come stampato) il termine `2.2 − 14B/D` diventa negativo. **n non riproducibile.**

#### Esempio C — Agyei & Assua (2022), "Predicting Fragmentation Distribution of Rock Blasting at Eshiem Pit of Aliko Resources Limited, Ghana", Nigerian Journal of Technology 41(4), 651–661, doi 10.4314/njt.v41i4.3 — [NIJOTECH PDF](https://www.nijotech.com/index.php/nijotech/article/download/2823/1925/8267)
- [letto] Eq. (1) p. 652: `Xm = A · K^-0.8 · Q^(1/6) · (115/RWS)^(19/20)` (RWS ANFO = 100, TNT 115). Eq. (2)
  `Rx = exp(−0.693 (x/xm)^n)`. Eq. (3): `n = (2.2 − 14B/d) · ((1 + S/B)/2)^0.5 · (1 − W/B) · (abs(BCL −
  CCL)/L + 0.1)^0.1 · (L/H)` (forma 1987; d in mm). Eq. (4) `A = 0.06(RMD + RDI + HF)`. — [Agyei 2022](https://www.nijotech.com/index.php/nijotech/article/download/2823/1925/8267)
- [letto] Modified Kuz-Ram, eq. (5)–(9) p. 653: `X50 = A · AT · K^-0.8 · Q^(1/6) · (115/RWS)^(19/20) · C(A)`;
  `Tmax = 15.6/Cx · B`; `n = ns · (2 − 30B/d)^0.5 · ((1 + S/B)/2)^0.5 · (1 − W/B) · (L/H)^0.3 · C(n)` (nel layout
  la radice copre «2 − 30B/d»; vedi Inferenze); `ns = 0.206 + (1 − Rs/4)^0.8`; `Rs = Tr/Tx`. — idem
- [letto] **KCO**, eq. (10)–(12) p. 653: `X50 = A · (1/q^0.8) · Q^(1/6) · (115/S_ANFO)^(19/30)` (q kg/m³, X50 cm,
  S_ANFO = forza in peso relativa ad ANFO); Swebrec eq. (11) `P(x) = 1 / (1 + [ln(xmax/x) / ln(xmax/x50)]^b)`;
  eq. (12) `b = [2 · ln2 · ln(xmax/x50)] · n`; «Xmax is the maximum in-situ block size, cm, or value can be
  either the spacing or the burden». — idem
- [letto] Input Tabelle 1–3 p. 654, Shot 1/2/3/4: Spacing 3.5/3.6/3.5/3.8 m; Burden 3.0/3.1/3.0/3.2 m; Hole
  diameter 115 mm (tutti); Bench height 6 m; Stemming 2.8 m; Volume blasted per hole 63/66.96/63/72.96 m³;
  Powder factor 0.60/0.57/0.72/0.65 kg/m³; Charged length 4.0 m; Average quantity per hole 54/55/54/56 kg.
  Esplosivo Riomex 8000, densità 1.2 g/cm³, VOD 4900 m/s, «relative weight energy ... 83%». Roccia: UCS
  48.9 MPa, bulk density 1.40 t/m³, «Rock factor 5.0». Subdrill 0.8 m; ritardi 500 ms in foro, 25 ms
  superficie, 42 ms fra fori. **Non stampati: W, BCL/CCL, xmax scelto, Xm, n, b.** — idem
- [letto] Output Tabella 5 (Blast 1) p. 656 — Size (mm); %PASSING misurato; KCO; KUZ-RAM; MODI-KUZ-RAM:
  2500; 100.00; 100.00; 100.00; 100.00 — 2000; 100.00; 99.98; 99.99; 100.00 — 1750; 100.00; 99.92; 99.98; 99.99 —
  1500; 100.00; 99.77; 99.92; 99.96 — 1250; 100.00; 99.38; 99.73; 99.83 — 1000; 100.00; 98.39; 99.04; 99.30 —
  900; 100.00; 97.63; 98.43; 98.79 — 800; 100.00; 96.52; 97.43; 97.92 — 600; 100.00; 92.28; 93.22; 94.00 —
  500; 100.00; 88.31; 89.07; 89.96 — 400; 100.00; 82.07; 82.51; 83.37 — 300; 85.24; 72.14; 72.24; 72.85 —
  250; 83.37; 65.16; 65.16; 65.52 — 125; 48.94; 39.54; 39.49; 38.94 — 88; 35.19; 29.49; 29.18; 28.41 —
  60; 22.27; 21.22; 20.47; 19.62 — 31; 7.09; 12.15; 10.68; 9.96 — 16; 1.26; 7.12; 5.42; 4.91 —
  8; 0.26; 4.37; 2.62; 2.31 — 6; 0.15; 3.60; 1.93; 1.68 — 1; 0.00; 1.25; 0.29; 0.23 — 0.32; 0.00; 0.71; 0.08; 0.07 —
  0.22; 0.00; 0.60; 0.06; 0.04 — 0.15; 0.00; 0.51; 0.04; 0.03 — 0.1; 0.00; 0.43; 0.02; 0.02. Tabelle 6–7 e 8
  (Blast 2–4) hanno la stessa forma. — idem
- [dedotto] verifica: incoerenza K — 54 kg / 63 m³ = 0,857 kg/m³, non 0,60 stampato (idem shot 3: 54/63 con
  0,72 stampato).
- [dedotto] verifica: dalla colonna KUZ-RAM di Blast 1 (125 mm → 39.49 %, 250 mm → 65.16 %) si ricava n ≈
  1,07, xc ≈ 238 mm, x50 ≈ 169 mm; la coppia 31/500 mm dà lo stesso (n 1,070, x50 169) → la colonna è un RR
  coerente. Ma da eq. (1) con A = 5, Q = 54: K 0,60 e RWS 83 → 19,9 cm; K 0,60 e RWS 100 → 16,7 cm; K 0,857 e
  RWS 83 → 15,0 cm. **Nessuna combinazione stampata dà 16,9 cm**: esempio non riproducibile cifra per cifra.

#### Esempio D — Ngamy Kamwa et al. (2026), "Blast Design Optimization in a Fractured Marble Quarry Using Kuz-Ram Modeling and SHOTPlus Simulation: A Case Study from Cameroon (Northern Region)", Modern Mechanical Engineering 16(3), 33–66, doi 10.4236/mme.2026.163003 — [SCIRP PDF](https://www.scirp.net/pdf/mme_1860625.pdf)
- [letto] Eq. (1) p. 41: `X50 = A × K^-0.8 × (Qe)^(1/6) × (115/RWS)^(19/30)`; esplosivo «bulk emulsion with a
  density of 1.03 g/cm3 and an RWS of 100»; n «calculated using Cunningham's updated formula» — **la formula
  di n non è stampata**. — [Ngamy Kamwa 2026](https://www.scirp.net/pdf/mme_1860625.pdf)
- [letto] **Costruzione di A** (§4.1.3 p. 46), forma di Lilly a cinque termini: `A = 0.06 × (RMD + JPS + JPA +
  RDI + HD)`; RMD = 30 («vertically foliated metamorphic rock with joint spacing less than 1.0 m»); JPS = 20
  («mean spacing between 0.1 m and 1.0 m»); JPA = 30 («dip between 60˚ and 90˚ relative to the blast face»);
  `RDI = 0.025 × ρr − 50 = 0.025 × 2750 − 50 = 18.75`; `HD = UCS/5 = 75/5 = 15`; «A = 0.06 × (30 + 20 + 30 +
  18.75 + 15) = 0.06 × 174.25 = 10.455». — idem
- [letto] Design ottimizzato, Tabella 4 p. 52–53: d 89 mm; H 10.0 m; hole length 10.7 m; subdrilling 0.7 m;
  B 3.2 m; S 3.6 m; drilling angle 5˚; «Drilling accuracy 0.1 m»; ρ 2.7 g/cm³; UCS 75 MPa; E 10.6 GPa;
  A 10.455; ρe 1.03 g/cm³; RWS 100 %; stemming 1.6 m; foot charge length LF 4.1 m; column LC 5.0 m; total
  Lt 9.1 m; QF 21.3 kg; QC 25.8 kg; Qt 47.0 kg; PF 157.3 g/t («approximately 0.42 kg/m3»). — idem
- [letto] Output Tabella 5 p. 53 (Calculated design / Optimized design, previsioni Kuz-Ram+SHOTPlus): PF
  183.6 / 157.3 g/t; oversize > 800 mm 4.50 / 3.80 %; fines < 5 mm 0.80 / 0.90 %; X50 0.400 / 0.420 m;
  n 1.74 / 1.80. Le colonne Blast 1–4 della stessa tabella sono **misure WipFrag**, non previsioni (X50
  0.373/0.309/0.240/0.257 m; n 1.72/1.86/2.30/2.27). — idem
- [dedotto] verifica: 47.0 / (3.2·3.6·10) = 0.408 kg/m³ (non 0.42). Con A = 10.455, Q = 47, RWS 100: K 0.42
  e 19/30 → 43,4 cm; K 0.408 e 19/30 → 44,5 cm; con 19/20 → 45,4 / 46,5 cm. **Nessuno dà 42,0 cm.** n con la
  formula 1987 (W = 0.1, BCL 4.1, CCL 5.0, L 9.1, H 10) ≈ 1,31, non 1,80. Esempio **non riproducibile**; è
  però una buona fonte stampata per la **costruzione di A** (somma 174.25 × 0.06 = 10.455 torna).

#### Esempio E — Gheibie, Aghababaei, Hoseinie, Pourrahimian (2009), "Modified Kuz–Ram fragmentation model and its use at the Sungun Copper Mine", IJRMMS 46(6), 967–973
- [seconda mano] A = 8.31 («confirms that the rock is hard») e n = 1.29 («moderately uniform»); la modifica
  proposta è descritta da altri autori in due modi diversi (prefattore 0.073 al posto di 0.06, oppure 1.22·A).
  Input non visti: PDF ResearchGate 403, ScienceDirect a pagamento. — [ResearchGate](https://www.researchgate.net/publication/208032337_Modified_Kuz-Ram_fragmentation_model_and_its_use_at_the_Sungun_Copper_Mine); [ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S1365160909000811); [DeepDyve](https://www.deepdyve.com/lp/elsevier/modified-kuz-ram-fragmentation-model-and-its-use-at-the-sungun-copper-7VeimObsw6)

### Inferences
- [dedotto] Per un test cifra-per-cifra oggi l'unico materiale pubblicato e coerente è: (a) Strelec 2011
  Tabella 1 per il passaggio (n, xc) → % passante; (b) Adebola 2016 Tabella 2 per la proporzionalità
  `X50 ∝ K^-0.8` a Q fisso (rapporti fra righe, non valori assoluti); (c) Ngamy Kamwa 2026 per la somma che
  costruisce A. Nessuno dei quattro permette di verificare **n** dalla geometria.
- [dedotto] Il segno ricorrente degli articoli applicativi: unità incoerenti (D in m in una formula che vuole
  mm; PF in g/t accanto a kg/m³), K dichiarato che non torna con Q/(B·S·H), formula di n non stampata. Un
  esempio di questo tipo va usato come **controesempio**: un'implementazione corretta NON deve riprodurlo.

### Gaps
- **Hustrulid (1999), Blasting Principles for Open Pit Mining, Vol. 1**: due fonti dicono che contiene
  «worked out examples» del Kuz-Ram (Adebola 2016 cita pp. 27–31, 854–855) — libro non accessibile qui. È
  probabilmente il miglior esempio da manuale esistente. — [seconda mano] via ricerca.
- **Ouchterlony (2005), "The Swebrec© function: linking fragmentation by blasting and crushing", Mining
  Technology 114, A29–A44**: uno snippet di ricerca dice che contiene un esempio con x50 ≈ 448 mm [seconda
  mano]; il PDF DiVA ha risposto 503 a quattro tentativi, quindi **nessun numero KCO completo letto**.
- López Jimeno, Persson–Holmberg–Lee, Bhandari: non trovate copie aperte; non so se contengano esempi.
- Agyei 2022 Tabelle 6–8 (Blast 2–4) non copiate per esteso (stessa forma della Tabella 5; disponibili nel
  file convertito in scratchpad).
- Derba (Etiopia, sapub 2021) e LTU thesis DiVA: 503 al momento della ricerca.

## 3. Quale versione delle equazioni usa ciascun esempio?

### Takeaway
Le fonti divergono su tre punti: esponente di RWS (19/20 in Cunningham; 19/30 = 0.633 in Adebola, Ngamy Kamwa
e nel KCO), forma di n (1983 senza BCL/CCL; 1987 con `(abs(BCL−CCL)/L + 0.1)^0.1 · (L/H)`; 2005 con `ns`,
`(2 − 30B/d)`, `(L/H)^0.3`, `C(n)`) e forma di A (Cunningham `0.06(RMD+RDI+HF)` con JF dentro RMD, contro la
somma di Lilly a cinque termini RMD+JPS+JPA+RDI+HF).

### Cited Findings
- Cunningham 2005: xm con `(115/RWS)^(19/20)` [letto], n 1987 eq. (3) e n 2005 eq. (14), A eq. (4)/(7) con
  `JF = JCF·JPS + JPA` come valore di RMD per roccia fratturata [letto]. — [Cunningham 2005](https://www.smctesting.com/documents/mine-to-mill/The%20kuz%20ram%20fragmentation%20model%2020%20years%20on.pdf)
- Strelec 2011: n «modified by Cunningham (1987)» [letto]; xm non stampato; RR con Xc caratteristico [letto]. — [Strelec 2011](https://hrcak.srce.hr/file/98636)
- Adebola 2016: X50 con esponente **0.633** e REE [letto]; n 1987 **moltiplicato per un "pattern factor" P =
  1.1** [letto] (fattore assente in Cunningham). — [Adebola 2016](https://www.iiste.org/Journals/index.php/JEES/article/download/30610/31442)
- Agyei 2022: Kuz-Ram con **19/20** e n 1987 [letto]; modified Kuz-Ram 2005 [letto]; KCO con **19/30**,
  Swebrec e `b = 2·ln2·ln(xmax/x50)·n`, xmax = spacing o burden [letto]. — [Agyei 2022](https://www.nijotech.com/index.php/nijotech/article/download/2823/1925/8267)
- Ngamy Kamwa 2026: X50 con **19/30** [letto]; A secondo Lilly 1986 a cinque termini con `RDI = 0.025ρ − 50`,
  `HD = UCS/5` [letto]; n non stampato. — [Ngamy Kamwa 2026](https://www.scirp.net/pdf/mme_1860625.pdf)
- [seconda mano] Spathis (2004, Fragblast) ha mostrato che chiamare xm «media» in un RR con 0,693 è
  incoerente: per n fra 0,8 e 2,2 le dimensioni caratteristiche del modello originale sarebbero in errore
  «approximately 179% and 105%» (snippet di ricerca); Cunningham 2005 lo riconosce a p. 209 («Spathis (2004)
  ... noticed that this author's use of the x50 term from Kuznetsov was at odds with the definition of the
  Rosin–Rammler 50% passing term») [letto]. — [ResearchGate Spathis](https://www.researchgate.net/publication/248906511_A_Correction_Relating_to_the_Analysis_of_the_Original_Kuz-Ram_Model); [Cunningham 2005](https://www.smctesting.com/documents/mine-to-mill/The%20kuz%20ram%20fragmentation%20model%2020%20years%20on.pdf)

### Inferences
- [dedotto] Fra 19/20 e 19/30 la differenza su xm è `(115/RWS)^(19/20 − 19/30)`: con RWS = 100 vale 1,15^0,317
  ≈ 1,045 (+4,5 %); con RWS = 83 vale 1,386^0,317 ≈ 1,109 (+11 %). Quindi un esempio con RWS ≈ 100 non
  distingue bene le due versioni, uno con esplosivo debole sì.
- [dedotto] Il fattore `(L/H)` della forma 1987 è lineare, quello 2005 è `(L/H)^0.3`: per L/H = 0,5 danno 0,50
  contro 0,81 — differenza grande, da dichiarare in qualunque implementazione.

### Gaps
- La forma esatta dei primi due fattori della eq. (14) di Cunningham 2005 (esponente su `2 − 30B/d` e su
  `(1+S/B)/2`) non è leggibile dal PDF convertito; Agyei 2022 la stampa con radice su tutti e due, la Table 1
  di Cunningham suggerisce radice solo sul fattore S/B (vedi Inferenze sez. 1). Va letta sull'originale a stampa.
- Nessuna fonte aperta stampa insieme input completi E x50, n, xc, b, xmax di un caso KCO.
