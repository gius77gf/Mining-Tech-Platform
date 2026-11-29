# Checkpoint — 2026-11-29T21:48:53Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
64f21815

## Completato
**I sassi lanciati lontano non versano più una montagnola.** Trovato fotografando le quattro modalità di sparo
(`<scratch>/est/modi/griglia-c0.png`, `griglia-c1.png`). In `buildSim`, prima del deposito:
- si conta quanti altri sassi atterrano entro `RAGGIO_ISOLATO` = 5 celle (2,5 m), con una tabella di somme cumulate;
- chi ne ha meno di `VICINI_MIN` = 4 è isolato: resta disegnato dove cade (`c.cella`, `c.rest`, `c.isolato`) e versa
  il suo volume nel punto d'atterraggio non isolato più vicino (`versaIn`).

Misure (`<scratch>/est/talpe.mjs`), montagnole staccate:

| qualità | prima | dopo |
|---|---|---|
| Piena | 10 | 0 |
| Media | 9 | 0 |
| Base | 7 | 0 |

Il volume resta 3528 m³. La pendenza resta entro l'angolo di riposo: Media ha una coppia a 37,5°, dentro la
tolleranza del banco.

- Getter: `cumulo.staccate`, `volStaccate`, `sassiIsolati`.
- Banco `genesi-sparo-cumulo-polvere`: 23 prove, una riga nuova («talpe»), controprova 19/19.
- L'iniezione del deposito vecchio è riancorata alle righe nuove.

## Verifiche
- Giro mirato (3D + tempi, 30 banchi) sul prodotto di bc15e6f1: 30/30, 0 KO veri.
- Banco sano 23/0; controprova OK; sola iniezione (`VICINI_MIN = 0`) → cade solo «talpe».
- giro-node 47/0 letto prima del commit.

## Da chiedere al fondatore
A fine sparo la nuvola di polvere copre il cumulo: calibrazione «osservata» (vita 45 s) contro una linea del tempo che
finisce 15 s dopo l'ultimo foro. Le strade possibili:
- allungare la linea del tempo;
- lasciare com'è (il livello «Polvere» si può spegnere);
- altro.

Non toccata.

## Prossimo passo atomico
1. Chiedere al fondatore della polvere a fine sparo, con lo scatto.
2. Modalità di sparo: il bordo del cumulo dal drone è a lobi, uno per sasso del margine. Misurarlo prima
   (quanti lobi, quanto profondi) e decidere se è un difetto.
3. Le tre funzioni pure (`_dxfBilancioHtml`, `_borraggioTroppoLungo`, `badge`) possono salire nel modulo.

## Blocchi
Decisioni 28, 33–40 del fondatore (docs/DECISIONI_WEEKEND.md). Nessuno tecnico.
