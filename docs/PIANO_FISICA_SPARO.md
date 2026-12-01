# Genesi — come far muovere la roccia come in una volata vera

*Scritto il 30/11 sera, dopo le due ricerche chieste dal fondatore lo stesso giorno
(`reports/Fisica reale delle volate in cava.md` e `reports/Modelli di simulazione open source.md`).
Qui c'è il **delta**: che cosa dice la realtà, che cosa fa Genesi oggi (misurato sulla scena, non
dedotto), che cosa cambierei e in che ordine. Niente è ancora cambiato: le scelte sono del fondatore
(decisione 47 in `docs/DECISIONI_WEEKEND.md`).*

## Come è stato misurato «Genesi oggi»

Volata d'esempio (gradone 10 m, spalla 3 m, interasse 3,5 m, ANFO, 12 fori × 2 file), le quattro
sequenze, letta dalla scena con `__genesi.SIM` (velocità di ogni blocco alla partenza, istante di
partenza, punto d'arrivo). Strumento: `apps/deepwork-id/tests/browser/genesi-misura-lancio.mjs` (riga · diagonale · V · box):

| | riga | diagonale | V | box |
|---|---|---|---|---|
| velocità in avanti, fascia bassa / media / alta del fronte | 9,2 / 9,1 / 9,0 m/s | 10,0 / 9,9 / 9,8 | 8,3 / 8,2 / 8,1 | 9,2 / 9,1 / 9,0 |
| la roccia parte dopo lo scoppio del suo foro | 450 ms | 450 ms | 450 ms | 450 ms |
| lancio mediano dei blocchi (dal posto al punto d'arrivo) | 8,4 m = 0,84·H | 9,1 m = 0,91·H | 7,5 m = 0,75·H | 8,4 m = 0,84·H |
| velocità dei sassi lanciati lontano | 14,5 m/s | 15,1 | 14,0 | 14,5 |
| **la scheda del 2D, riga «Forma cumulo»: «baricentro avanzato ~…»** (aggiunto il 01/12) | **19 m = 1,90·H** | 22 m = 2,20·H | 22 m = 2,20·H | 22 m = 2,20·H |
| **spostamento orizzontale mediano, metà bassa / metà alta del fronte** (aggiunto il 01/12) | **6,0 / 10,3 m = 0,58** | 6,6 / 11,2 = 0,58 | 5,4 / 9,3 = 0,58 | 6,0 / 10,3 = 0,58 |

## ⚠️ La misura del 01/12 che cambia il punto 3

Oggi la **metà bassa** del fronte si sposta **0,58 volte** la metà alta (6,0 contro 10,3 m), in tutte e
quattro le sequenze. Il dato che la ricerca riporta dai sensori sepolti dice il contrario — la metà bassa
circa **il doppio** dell'alta — e la ricerca del 01/12 l'ha **verificato sui testi**: in sette misure su sette coi
sensori sepolti la metà alta finisce a **0,51–0,71** volte la bassa (brevetto US 7,490,507 letto; Adamus, Ghana,
letto); il massimo della velocità della faccia sta davanti alla colonna di carica, e borraggio e piede trattenuto
restano indietro (Lee Ranch 1994, letto). Rapporto: `reports/Movimento della roccia lungo il gradone.md`.
La ragione nel modello è strutturale, non un numero di taratura: un blocco parte dalla sua quota e vola in
parabola, quindi chi parte dal piede **atterra subito** e niente lo spinge lungo il piano. Un profilo di
velocità lungo l'altezza (punto 3) da solo **non basta** a ribaltarlo: serve anche che il piede scivoli in
avanti sul piano. Quindi la correzione giusta ha due pezzi: il profilo di velocità lungo l'altezza **e** lo scivolamento del
piede in avanti sul piano. Prova da pretendere: con `genesi-misura-lancio` la metà alta deve finire fra 0,5 e
0,75 volte la bassa, e il lancio mediano restare fra 0,8 e 1,4 volte l'altezza del gradone.

## Il confronto, punto per punto

| | Volata vera (dalla ricerca) | Genesi oggi | Che cosa cambierei |
|---|---|---|---|
| **1. Quando parte la roccia** | la parete si muove 3–18 ms per metro di spalla dopo lo scoppio, di solito ~5,5 ms/m (letto: dispense Quarry Academy 2005; modello Onederra–Esen del tempo di risposta). Con 3 m di spalla: ~17 ms (9–54) | **450 ms** dopo il foro, uguale per qualunque spalla; il rigonfiamento comincia a 200 ms | il ritardo di partenza **dipende dalla spalla** (più spalla, più tardi), nell'ordine delle decine di ms |
| **2. Quanto è veloce la parete** | 15–20 m/s tipici, forchetta 6–25 (letto) | 8–10 m/s | portare la velocità nella forchetta misurata, legata alla carica specifica (la velocità cresce con la radice della carica, oltre una soglia: Roth 1979, letto) |
| **3. Come si muove lungo l'altezza** | la metà **bassa** del gradone avanza circa il **doppio** di quella alta (9,3 m contro 4,7 m, sensori sepolti BMM, seconda mano); la parete va più veloce davanti alla colonna di carica e piano davanti al borraggio (letto); minimo in cresta e al piede, massimo a metà (El Aljibe, seconda mano) | **uguale a tutte le altezze** (9,2 / 9,1 / 9,0 m/s): il fronte parte come un muro rigido | un **profilo di velocità lungo l'altezza**: forte davanti alla carica, debole nel tratto del borraggio — così il fronte si «gonfia» e cade in avanti dal basso, come nelle riprese ad alta velocità |
| **4. Direzione** | perpendicolare alle linee di uguale tempo d'innesco (letto + seconda mano, R² > 0,9) | già così per la diagonale (29/11); V converge, box diverge | resta; da allargare alla regola generale «perpendicolare alle isocrone» invece di una regola per sequenza — misurato il 01/12 sulla diagonale: la **scena devia di 10,2°** (la spinta laterale è una costante, 0,18 di quella in avanti), la **scheda dice ~23°**, e la regola delle isocrone con questi ritardi dà **23,2°** (atan(B·t_foro / (S·t_fila))). Qui ha ragione la scheda: è la scena da allineare |
| **5. Quanto lontano va il cumulo** | lancio del baricentro 4,9–12,6 m su gradoni 6–11 m, cioè ~0,8–1,4·H (Sharma 2019, letto, quarzite) | 0,75–0,91·H | **già nella forchetta**: non si tocca |
| **6. Sassi lanciati lontano** | 21–104 m/s misurati (Roth 1979, letto) | ~15 m/s | più veloci e più rari, partendo dal colletto e dalla faccia — ⚠️ con un limite (01/12): oggi nella scena atterrano a 20 m di mediana e 44–48 m al massimo, mentre la scheda dà la **gittata massima di progetto** (101 m, da cui lo sgombero 202/404 m): non si contraddicono — massimo contro tipico — ma i sassi più veloci **non devono mai superare la gittata della scheda**, che è un valore di sicurezza e non si tocca |
| **7. Polvere** | viene soprattutto dal materiale lanciato e dall'impatto, non dai fori; non sale a fungo: si allarga, si assottiglia e va col vento; 1–4 minuti a ~290 m (letto, WVU); fumo arancio solo con reazioni cattive (NOx, AEISG) | getti dai colletti, gonna alla base, nuvola da 2 s che dura 45 s | la nuvola nasce **dove la roccia atterra**, sale poco e deriva; i getti dai colletti restano ma più brevi (è la decisione 42 vista dalla fisica) |
| **8. Fine** | roccia ferma 2–4 s dopo il primo foro (dedotto) | volo finito a 2,5 s dopo il foro, scena 15–16 s | coerente; resta |
| **9. Tecnica** | i simulatori seri danno a ogni foro una velocità iniziale e un istante, poi seguono il volo (letto: PFC, SABREX, Lamont 2025); nel browser ~1.000–3.000 corpi rigidi in tempo reale (dedotto), 28.800 sassi si disegnano a 60 fps (letto, blast-viewer) | stesso approccio (balistico per foro, precalcolato), senza urti fra blocchi | **stesso approccio**, con i numeri giusti dei punti 1–3; gli urti veri (motore a corpi rigidi come Rapier) solo dopo, se serve |

## ⚠️ E la scheda del 2D dice un'altra cosa ancora (01/12)

La riga «Forma cumulo» della scheda volata scrive «baricentro avanzato ~19–22 m», cioè **1,9–2,2 volte
l'altezza del gradone**: più del doppio di quanto la scena 3D fa andare la roccia (0,75–0,91·H) e **sopra** la
forchetta misurata (~0,8–1,4·H, Sharma 2019, letto). Il numero viene da una formula di lancio nella pagina
(`muckShape`): **un solo proiettile** a 42° che parte da metà parete a 12–13 m/s. Ma il baricentro di un cumulo
non vola come un sasso: la massa si gonfia e cade in avanti, e la parte bassa — quella che si sposta di più —
non vola quasi per niente. Le formule fisiche non si cambiano di iniziativa: entra nella decisione 47, e la
prova da pretendere è che **scheda e scena dicano lo stesso numero**, dentro la forchetta misurata.

## Che cosa NON si tocca, e perché

- **I valori di taratura attuali** (`apps/genesi/calibrazione.json`, blocchi `bulge`, `distacco`,
  `gettoColletto`, `polvereNuvola`) sono marcati **«osservato»**: per regola non si cambiano senza il fondatore.
  I punti 1, 2, 6 e 7 li cambiano: per questo è una decisione, non un lavoro di iniziativa.
- Le **formule** del motore fisico della scheda (frammentazione, vibrazioni, flyrock della scheda) non
  c'entrano: qui si parla solo di come la scena 3D fa muovere la roccia.

## L'ordine che propongo (se il fondatore dice sì)

1. **Profilo lungo l'altezza** (punto 3) — è la differenza che si vede di più e non contraddice nessun
   numero di taratura: cambia *come* la velocità si distribuisce, non quanto vale in media. Prova: la
   fascia bassa del fronte deve avanzare almeno 1,5 volte quella alta, misurato sulla scena.
2. **Partenza legata alla spalla** (punto 1) e **velocità della parete** (punto 2) — sostituiscono due
   valori «osservato» con valori dalla letteratura, marcati «teorico» con la fonte.
3. **Polvere dall'impatto** (punto 7) — chiude anche la decisione 42.
4. **Sassi lanciati** (punto 6).
5. Solo dopo, e solo se gli scatti lo chiedono: **urti fra blocchi** con un motore a corpi rigidi.

Ogni passo: misura sulla scena prima e dopo, scatti affiancati al computer e al telefono, banco nel
browser con la sua controprova.

## Parte 2 — la resa grafica, confrontata con `reports/Realismo visivo dello sparo 3D.md` (01/12)

La ricerca mette in cima alla classifica del realismo **le cose di fisica e di tempi** (tempi veri col rallentatore
scritto, la parete che si gonfia e scivola come un corpo, frammenti di misure diverse con pochi sassi isolati,
polvere bassa che nasce dal cumulo) e **dopo** quelle di resa. Le prime quattro sono già nella decisione 47.
Sulla resa, lo stato della scena letto nel codice:

| Voce della classifica | Genesi oggi | Che cosa manca |
|---|---|---|
| colori gestiti e curva per le luci forti | uscita sRGB e curva **ACES** (`renderer.toneMapping`) | niente di grave: ACES sposta un po' le tinte; provate **AgX** e **Neutral** sulla stessa volata (scatti affiancati mandati al fondatore il 01/12): AgX schiarisce e spegne i colori, Neutral è vicina ad ACES ma più fredda. **Differenza piccola**: non è lì il problema |
| sole e cielo veri | sole direzionale + luce emisferica + ambiente generato al volo (`PMREMGenerator`) | un cielo fotografico (HDRI CC0 di Poly Haven) — guadagno modesto |
| ombre | ombre morbide del sole (`PCFSoftShadowMap`), spente in qualità Base | ombre di contatto / occlusione ambientale (N8AO: 0,7–2 ms su un computer di fascia alta, nessuna misura su telefono) |
| roccia con materiale fotografico | trama generata dal programma (`CanvasTexture`) | trame fotografiche CC0 (ambientCG), con il colore preso dalle foto della cava del cliente: la ricerca dice che la roccia appena rotta non è sempre più chiara, dipende dalla roccia |
| polvere che sfuma dove tocca le superfici | punti con uno sprite morbido (`PointsMaterial`), senza dissolvenza sulla profondità; gli sbuffi della nuvola però sono già **spinti verso chi guarda** e **svaniscono sotto i 9 m** (`sbuffoComePalla`, 29/11) | ✅ **misurato il 01/12: oggi il bordo netto NON si vede.** 18 scatti in qualità Piena con `genesi-scatti-sparo.mjs` (da terra, drone, laterale × 0,5 · 0,9 · 1,3 · 2,2 · 3,5 · 8 s): nessun taglio della polvere contro suolo o roccia. La dissolvenza vera chiederebbe un secondo disegno della scena per fotogramma, e oggi non ha un difetto da togliere: **non è un lavoro da fare**. Quello che negli scatti non sembra vero è un'altra cosa: (a) a 0,5 s i getti dai colletti salgono come una **fila di sbuffi tondi uguali** in diagonale; (b) fra 1 e 3 s la roccia atterra e **dove atterra non nasce polvere**; (c) a 8 s una **coltre crema uniforme** copre il cumulo. (a) è la decisione 42, (b) il punto 7 della parte 1, (c) tocca `polvereNuvola`, taratura «osservato»: tutte e tre aspettano il fondatore |

**Lettura onesta**: la differenza che il fondatore non trova soddisfacente non sta nella curva di colore — gli
scatti affiancati lo mostrano. Sta nel **movimento** (decisione 47: la parete che parte tardi, lenta e tutta
insieme; i sassi tondi tutti uguali sospesi in aria a 1,8 s) e poi nella **polvere**. L'ordine resta: prima la
decisione 47, poi la polvere che nasce dal cumulo (decisione 42; lo «sfumare» è misurato e non serve), poi la roccia fotografica, per ultimi cielo e ombre di
contatto.
