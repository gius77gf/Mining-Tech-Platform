# Genesi — che cosa cambia davvero nello sparo simulato

*Misurato il 03/12 con `apps/deepwork-id/tests/browser/genesi-causa-effetto.mjs`, su richiesta del fondatore.*

## Perché

Il fondatore, 03/12: «impostando l'inclinazione a 30 gradi il foro fuoriesce dalla parete, quindi non arriva alla fine
del fronte, ma se si simula la volata il fronte salta esattamente come in ogni altra simulazione: che senso ha creare
un simulatore di volate se poi ogni singola volata prodotta è identica? Genesi non è e non dev'essere solo estetica, ma
dev'essere più di ogni cosa affidabile dal punto di vista scientifico».

Un esempio non dice quante leve sono scollegate. Il banco cambia **una leva alla volta** rispetto a una volata di
riferimento e confronta quello che la simulazione produce:
- dove atterrano i blocchi (gittata media e al 90 %);
- quanto si allarga il cumulo di lato;
- la velocità in avanti e quella verso l'alto;
- la pezzatura x50;
- il rigonfiamento del fronte;
- la durata.

Il seme del caso è fisso: due lanci della stessa volata danno numeri identici (il banco lo verifica a ogni giro).
Quindi ogni differenza viene dalla leva, non dal caso.

Riferimento: spalla 3 m, interasse 3,5 m, profondità 10 m, sottoperforazione 0,9 m, borraggio 2,2 m, 58 kg di ANFO,
diametro 102 mm, calcare, diagonale 42/84 ms, 2 file da 12 fori.

## La tabella, 03/12

| leva | effetto misurato sulla simulazione | in cava ci si aspetterebbe (da verificare con la ricerca) |
|---|---|---|
| ✅ **inclinazione 0° → 30°** (il foro esce dalla parete) — **collegata il 03/12** | prima: nessuno. Ora: la scheda dice in rosso «Fori che escono dalla parete» (dopo 6,0 m di foro, a 5,2 m); restano in piedi 4,8 m di gradino non rotto; i blocchi lanciati scendono da 2.400 a 1.261; la gittata media passa da 6,4 a 25,9 m (la roccia sopra l'uscita ha una spalla sottile) | foro che sfora la faccia: il gas sfoga, il piede non si rompe, proiezioni dalla parete |
| **sottoperforazione 0,9 → 0 m** | **nessuno** — e resta così finché non c'è una legge con i numeri: le fonti lette danno solo statistiche di area (a Kevitsa, con la sottoperforazione da 1,5 a 1,0 m la quota di piano con il piede sale, per esempio da 0,2 a 0,7 %) e la regola 0,2–0,5·spalla, nessuna altezza del gradino. La scheda avvisa già «sottoperf. scarsa → rischio toe» | piede non rotto, gradino al piede |
| ✅ **borraggio 2,2 → 4,0 m** — **collegato il 03/12** | prima: nessuno. Ora i sassi dalla bocca salgono a 9 m/s invece di 20 (la massa della volata non cambia) | meno proiezioni dall'alto, testa del gradone più grossa |
| ✅ **borraggio 2,2 → 0,8 m** — **collegato il 03/12** | prima: nessuno. Ora i sassi dalla bocca salgono a 74 m/s invece di 20 | cratere e proiezioni verso l'alto |
| ✅ **diametro 102 → 140 mm** (stessa carica) | dal 03/12, tramite il borraggio: cambia la carica per metro e quindi i sassi dalla bocca. La massa non cambia ancora (decisione 80) | a carica fissa la colonna diventa più corta e concentrata in basso |
| carica 58 → 90 kg | solo la pezzatura (x50 −25 %); **gittata e velocità identiche**: tetto sul consumo specifico, **decisione 80** | più energia: gittata e velocità più alte |
| calcare → granito | solo la pezzatura (x50 +7 %); **gittata identica**: la densità non entra nella velocità, **decisione 80** | roccia più densa e dura: meno gittata |
| spalla 3 → 4 m | gittata −21 %, velocità −4 %, x50 +25 %, rigonfiamento −17 % | verso giusto |
| interasse 3,5 → 4,5 m | gittata −16 %, velocità −11 %, x50 +21 %, allargamento +29 % | verso giusto |
| profondità 10 → 14 m | gittata +7 %, velocità −11 %, x50 +32 % | da verificare |
| ANFO → emulsione | gittata −23 %, x50 +18 % | ✅ **verso verificato il 03/12: è giusto.** A parità di CHILI l'emulsione del catalogo ha meno energia per chilo dell'ANFO (RWS 77 contro 100), e Kuznetsov dà blocchi più grossi. In cava però si riempie lo stesso foro, e l'emulsione è più densa (1,20 contro 0,82): nello stesso foro entrano circa il 46 % di chili in più, e allora i blocchi vengono più fini. La prova della tabella teneva fissi i chili: era sbagliata l'aspettativa, non il modello |
| ritardo fra fori 42 → 17 ms | gittata −10 %, durata −51 % | da verificare |
| ritardo fra file 84 → 150 ms | gittata **−8 %** | con più ms/m la seconda fila dovrebbe lanciare di più in avanti: **verso da verificare**. ⚠️ Le fonti non sono d'accordo: la scheda chiama «ben disteso» 8–14 ms/m senza fonte, una dispensa del 1994 (che si dichiara non revisionata) dà minimo ~33 e ottimo ~49 ms/m. ✅ **Ricerca chiusa il 03/12**: tutte le fonti danno il verso opposto (più ritardo → cumulo più basso e più avanti); la tabella 6.7 di Konya (letta) dà il cumulo sparso a 13–20 ms/m. Quindi il modello sbaglia il verso: **decisione 81** |
| diagonale → riga per riga | gittata −12 %, durata +78 % | da verificare |
| fori bagnati (ANFO) | gittata −52 %, x50 +114 % | verso giusto, misura da verificare |
| 2 → 3 file | gittata media −24 % | da verificare |

Sopra tutte le leve, una cosa non cambia mai: **la velocità massima verso l'alto (14,68 m/s)**. Viene dai pochi
«sassi volanti» estetici di ogni foro, che partono con un intervallo fisso qualunque cosa si scelga, anche col borraggio
a 0,8 m.

## Perché succede, letto nel codice

La velocità di ogni blocco (`buildSim`, `vz`) è un intervallo fisso (`CAL.distacco.vzM_s`), moltiplicato soltanto per:
- il consumo specifico, **limitato a 1,5 volte il tipico**: la volata di riferimento ha già 0,55 kg/m³, cioè è già al
  tetto, ed è per questo che aggiungere carica non cambia la gittata;
- il tipo di esplosivo (quota di gas);
- la sequenza.

Spalla, borraggio, sottoperforazione, diametro, inclinazione e roccia **non entrano** nella velocità né nella partenza
dei blocchi.

## Che cosa si fa

1. **La ricerca** sulle relazioni quantitative fra ogni leva e il risultato è in
   `research_notes/Causa ed effetto nella volata/` (in corso il 03/12).
2. **Una leva alla volta**, a partire dall'esempio del fondatore (il foro che sfora la faccia):
   - il collegamento si fa dal meccanismo, con la fonte scritta accanto;
   - la prova pretende che la simulazione risponda nel **verso** giusto e nella **misura** pubblicata;
   - la riga di questa tabella si aggiorna.
3. Le formule di fisica e le soglie di sicurezza non si cambiano da soli. Dove la ricerca dà più strade, la scelta va
   fra le decisioni del fondatore. Qui è il fondatore stesso a chiedere che la simulazione diventi causa-effetto.

## Leve collegate

### Inclinazione e spalla lungo il foro (03/12)

**Come funziona.** Per ogni foro, `spallaLungoIlForo` (in `genesi-data.js`, provata in `run-kpi.mjs`) calcola la
spalla a ogni profondità, `b(z) = B − z·tanθ`. È la formula del burden al piede della guida Dyno Nobel 2010, con la
faccia verticale. Da lì ricava se e dove il foro esce dalla parete, e quanta parte del gradone nessun foro raggiunge.

**Che cosa cambia nella simulazione** (`buildSim` / `buildScene`):
- la roccia non raggiunta resta in piedi come gradino non rotto;
- la velocità di ogni blocco si moltiplica per la spalla di progetto divisa per la spalla alla sua quota (velocità ≈
  1/spalla, Roth 1979). Il fattore massimo è 4: è una guardia numerica, perché a spalla zero la legge darebbe
  infinito.

**Che cosa cambia nella scheda di verifica:**
- «Fori che escono dalla parete», in rosso;
- «Piede non raggiunto», in giallo.

**Cosa resta uguale.** Un foro verticale che arriva al piazzale ha fattore 1 e nessun gradino, quindi le volate
verticali sono identiche a prima (provato).

**Banco:** `genesi-foro-esce-parete.mjs`, 8 prove, con la controprova che rimette i 4 difetti.

**Limiti dichiarati:**
- quando il gas sfoga dalla faccia, nella realtà la spinta sul resto della roccia cala. Il modello di Roth vale per
  la carica confinata, e questo calo non è rappresentato;
- la gittata di 25,9 m è quindi un tetto, non una previsione.

### Borraggio e sassi dalla bocca del foro (03/12)

**Prima.** I sassi volanti di ogni foro partivano verso l'alto fra 8 e 15 m/s, qualunque fosse il borraggio.

**Come funziona adesso.** Partono con la velocità del cratering di Richards & Moore, `v = kf·(√q/borraggio)^1,3`.
È la stessa riga da cui `stimaGittata` ricava la gittata e quindi gli anelli di sgombero: v²/g è proprio quella
gittata, e il modulo la restituisce come `vColletto`. Così la scena 3D e gli anelli di sgombero raccontano lo stesso
borraggio.

**Dettagli del lancio:**
- l'alzata è fissa per sasso, fra 52° e 68°, perché il cratering lancia verso l'alto;
- l'estrazione del caso è la stessa di prima, quindi la massa della volata è identica alla cifra (provato);
- senza i dati per la stima (carica, borraggio, diametro illeggibili) restano gli 8–15 m/s di prima. La scheda dice
  già perché la stima non si calcola.

**Banco:** `genesi-borraggio-proiezioni.mjs`, con la controprova.

**Che cosa NON fa ancora.** Un borraggio lungo in cava lascia anche una testa del gradone meno rotta (blocchi più
grossi in alto). La pezzatura per quota non è nel modello.
