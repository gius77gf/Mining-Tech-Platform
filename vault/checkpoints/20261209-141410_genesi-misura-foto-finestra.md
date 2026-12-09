# Checkpoint — 2026-12-09T14:14:10Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
c7a26b60 — genesi: «Misura dalla foto»

## Cosa è stato completato
- Finestra «📷 Misura dalla foto» nel confronto previsto/reale di Genesi: carica foto, una o due
  misure di riferimento (cm), contorno dei blocchi a tocchi, diametro del cerchio di pari area,
  scala interpolata in altezza con due riferimenti, «Usa queste misure» → campo `#meas-in`.
- Funzioni pure nel modulo (`areaPoligono`, `misuraFotoFrammenti`) con 4 prove in run-kpi (commit precedente 5366193d).
- Banco `tests/browser/genesi-misura-foto.mjs` 12/12, controprova 6 KO; registrato in `tutti.mjs`.
- Prova sul sorgente: `x50DaMisure(` ora chiamata due volte (confronto e finestra), dichiarato.
- `_fotoPlur` tolto: si usa `plurale` di shared/.
- Decisione «misura assistita da foto» spuntata (porta 30→29). Decisioni 33, 66, 89 lasciate aperte
  per indicazione del fondatore («ignora le tre domande»).

## Verifiche
giro-node 47/0 (4691 asserzioni) · numeri-nei-documenti 45/0 · banco foto 12/12 + controprova OK.

## Prossimo passo atomico
Lanciare `node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-misura-foto` sulla copia del
committato e leggerne l'USCITA (sana 0, controprova 0). Poi: sul telefono la foto si vede intera e
i blocchi piccoli sono difficili da toccare → valutare uno zoom (due dita o bottoni +/−) nella finestra,
misurando con il banco a 320 px che il tocco cada dove si è toccato anche ingrandito.

## Blocchi
Nessuno. LAZ (decisione 34) resta in attesa del fondatore.
