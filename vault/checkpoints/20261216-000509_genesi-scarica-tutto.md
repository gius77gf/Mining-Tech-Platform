# Checkpoint — 2026-12-16T00:05:09Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
db752059 (il commit di questa unità contiene anche questo file)

## Completato
- «Scarica tutto (JSON)» nella Home di Genesi (`lettureGenesi`, `fraseScaricaTutto` nel modulo; `esportaTutto` e
  `nomeFileEsportaTutto` condivise; `orgId` nel modo live). Prove asincrone in run-kpi (21 aspettate). Premuto nel
  browser, file aperto.
- `[hidden]{display:none!important}`: «Porta nell'organizzazione» non compare più sul dispositivo. Il banco
  genesi-nomi-comandi chiede anche «nascosto ma visualizzato» (controprova OK).
- Funzioni 543/543 (genesi 361). Giro node 47/47.

## Prossimo passo atomico
Giro mirato del browser sulla copia del commit: `tutti.mjs --solo=genesi-nomi-comandi,genesi-locale,genesi-home-volate,
genesi-home-ponti-frasi,genesi-colonna-progetto,genesi-bersagli-misura` (la Home ha un bottone in più: bersagli, colonna,
fuori schermo a 320 px). Poi: `fuori-schermo.mjs <porta> --solo="genesi"` con un server alzato a mano.

## Blocchi
Nessuno.
