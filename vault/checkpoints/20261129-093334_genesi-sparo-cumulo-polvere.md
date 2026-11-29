# Checkpoint — 2026-11-29T09:33:34Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
e03d65e7

## Richiesta
Il fondatore (29/11): «bisogna lavorare sull'estetica delle volate»; alla domanda su quale parte ha scelto
**«Lo sparo nel 3D»**. Formule della fisica escluse: si cambia solo come appare.

## Completato
**Estetica dello sparo, prima parte: il cumulo e la nuvola** (solo `apps/genesi/genesi.html`, solo disegno):
- celle del cumulo senza materiale sotto il piazzale (prima: a quota 0, lastra rettangolare vista dal drone);
- cumulo a ombreggiatura morbida e trama in coordinate di mondo (prima: faccette e una trama stirata);
- sbuffi della nuvola come palle (`sbuffoComePalla`: profondità spostata lungo il raggio di 0,6 × raggio, e
  dissolvenza verso il suolo da 9 m) — prima: pannelli tagliati di netto dal cumulo, «montagne di carta».
  Provato e scartato `depthTest:false` (copriva tutto). Poi provata la dissolvenza a 3 m (cumulo ancora coperto),
  tenuta a 9 m.
- ponte di sola lettura `__genesi.scena3d` per il banco.

Banco nuovo `genesi-sparo-cumulo-polvere.mjs` (porta 9019): 6 prove; prende anche uno shader rotto (provato);
controprova 3/3, 3 righe su 3. Censimento della pagina: 163 funzioni (`sbuffoComePalla` nello scaglione «una o due»,
47→48; 57 su 163), aggiornato in DEVELOPMENT.

Strumento di misura (scratchpad, da portare nei test se serve ancora): `<scratch>/est/piena.mjs <radice> <porta> <out>
<tag> "pc:1366x860,tel:390x844" "<ms,…>" "<camere>"` — scatti in qualità piena a tempo fermo.

## Verifiche
- copia pulita: sintassi-pagine 34/0, run-kpi 3305/0, run-stile 330/0, classi-orfane 2/0;
- vicini sul vero (tutti i banchi del 3D): qualita-non-ferma 22/0, qualita-solo-nel-3d 5/0, pannello-3d 48/0,
  timeline-play-scrub 13/0, camere-3d 12/0, mediana-nel-3d 19/0, trasparenza-xray 7/0, modella-fronte-3d 13/0,
  selezione-foro-3d 10/0; controprove di sparo-cumulo-polvere e qualita-non-ferma OK;
- numeri-nei-documenti 43/0 (530 banchi), iniezioni-fresche 988/988, giro node 47 comandi a posto (4600).

## Numeri
3.807 prove senza rete · giro 4600 · 530 esecuzioni nel browser da 244 file · pagina 163 funzioni.

## Prossimo passo atomico
**I getti di polvere dai colletti** (colonne di puntini identici sopra il fronte, ben visibili a 0,9 s): in `buildSim`
ogni particella dei getti ha GIÀ `size` (0,5–1,8) e `dark` (una su otto), e la gonna basale ha `size` (1,8–5,0),
ma `PointsMaterial` li disegna tutti alla stessa misura e allo stesso colore. Cura (solo disegno): `onBeforeCompile`
sui due `PointsMaterial` con attributi `aSize` (= size × crescita con l'età) e `aAlpha` (dissolvenza con l'età),
colore per vertice dai `dark`; scrivere gli attributi nei due cicli di `renderSim`. Scatti a 350/900/1800 ms, da
terra e dal drone, pc e telefono; poi un'asserzione in `genesi-sparo-cumulo-polvere` (le misure non sono tutte uguali).
Poi: le giunture verticali del fronte prima dello sparo.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
