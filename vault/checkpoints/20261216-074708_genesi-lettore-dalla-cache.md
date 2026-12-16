# Checkpoint — 2026-12-16T07:47:08Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è be0397ad)

## Completato
Banco nuovo `apps/deepwork-id/tests/browser/genesi-visore-lettore-cache.mjs` (porta 9408), registrato in tutti.mjs
con la sua controprova: con la pagina del visore aperta dalla cache e la rete lenta la nuvola si legge in 118 ms e
niente va in rete; senza l'eredità dell'origine nel service worker 8.076 ms e `pointcloud.js` in rete. Contatori:
680 esecuzioni, 313 file di banco, 4.866 asserzioni, 3.978 prove.

## Prossimo passo atomico
Quando `giro-genesi-26` ha passato `genesi-visore-lettore` (posizione ~651 di tutti.mjs; pid in
scratchpad/forzati/giro26.pid, registro scratchpad/forzati/giro-genesi-26.log): portare in `genesi-visore-lettore.mjs`
la prova del lavoratore fermato dal prototipo `scratchpad/fermato/proto.mjs` (difetto 3 = togliere
`if(_inAttesa.size) fermaLettore();`, ATTESA 300 ms, soglia (msGrande-ATTESA)/2; misurato 218 ms sano, 1.249 e 1.495
col difetto) e aggiornare l'intestazione. Finito il giro: leggerlo con leggi-giro.mjs.

## Blocchi
Nessuno.
