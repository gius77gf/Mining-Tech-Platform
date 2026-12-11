# Checkpoint — 2026-12-11T08:43:38Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
6308e464

## Completato
**Il service worker di Genesi col segnale debole.** La cura del commit `750310fb` (rete prima per tutto il codice)
era lenta in cava: misurato con ogni file in ritardo di 4 s, 22,3 s contro i 6,3 del worker vecchio. Adesso
(`apps/genesi/genesi-sw.js`): la pagina si chiede alla rete per al massimo 3 s (`ATTESA`), e i suoi moduli vengono
dallo stesso posto (`origine` per scheda): 5,6 s, sempre una versione sola; la pagina arrivata dalla rete dopo aver
perso la corsa NON entra nella cache. Banco `genesi-aggiornamento` a 6 prove, con 4 controprove a parte (rete,
ricarica, attesa, corsa), ognuna 1 KO sulla sua riga (provate prima su una worktree col prototipo). Ricerca in
sottofondo: `research_notes/Aggiornamento e rete debole/` (il canonico è il precache versionato in pubblicazione: qui
non c'è quel passo). Il giro di Genesi lanciato sul commit `750310fb` è stato spento al 10% (attestava il worker
sostituito). Contatori: 649 esecuzioni. giro-node 47/0, vicini 5/5.

## Prossimo passo atomico
Rilanciare il giro dei banchi di Genesi su questo commit (`tutti.mjs --solo=genesi-`, in sottofondo, con
`timeout` massimo e, se si ferma, `--da=`), e mentre gira NON toccare né i banchi né i file di Genesi. Poi leggerlo con
`leggi-giro.mjs`. Restano in attesa del fondatore: permesso per `numeroScritto` in shared/, decisione 96, il file
`/ca-contro.log` alla radice del disco.

## Blocchi
Nessuno nuovo.
