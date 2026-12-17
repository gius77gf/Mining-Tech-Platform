# Checkpoint — 2026-12-17T13:17:06Z

## Tipo
unit-complete (prove)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit prima di questa unità
3af84644 (l'hash di questa unità è quello del commit che contiene questo file)

## Completato
- `apps/deepwork-id/tests/documenti-dimostrazione.mjs`: intestazione invecchiata corretta (scheda volata e foglio
  sono nel modulo dal 27–28/11); aggiunti i due file di Genesi che mancavano — `testoIlleggibili` (+ la frase della
  Home) e `testoRitaglio` di `pointcloud.js` — in sette vesti. Genesi 212 → 219 documenti, 7/0.
- Controprova in worktree: singolare del ritaglio tolto → cade «1 rilievi…»; `cp.nome` al posto di `cp.chiave` →
  cade «undefined». Fuori da Genesi: toccato solo questo file di prova, e solo per i documenti di Genesi.
- Nessuna modifica al prodotto: nessun giro del browser da lanciare (vale `giro-genesi-36`).

## Prossimo passo atomico
Le formule di previsione sono già tutte passate (tabella di inizio dicembre in `docs/RICERCA_CONTINUA_GENESI.md`):
non riaprirle. Seconda passata nuova: la nota del ritaglio in `nuvola-poc.html` (`#exportNota`) — si vede accanto al
bottone dopo l'esportazione? Aprire il visore con una nuvola più grande di MAXPTS (o MAXPTS abbassato via iniezione
nella risposta HTTP), premere «Esporta ritaglio», scatto a 390 px, e misurare con `elementFromPoint` chi le si dipinge
sopra. Al primo commit che tocca il prodotto, lanciare `giro-genesi-37`.

## Blocchi
Decisioni 44, 67, 88, 105, 107, 108, 109 in attesa del fondatore.
