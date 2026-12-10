# Checkpoint — 2026-12-10T15:51:14Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
90fa821b — Genesi: «Qualità ridotta» non copre più il messaggio che si sta leggendo

## Completato
- `toastQuandoLibero` nella pagina: la frase del regolatore di qualità aspetta che il messaggio a schermo sparisca
  (max 12 s, poi niente; una più nuova prende il posto di quella in attesa). Banco nuovo
  `genesi-qualita-non-copre.mjs` (porta 9869, a tempo 36 s, CPU ×8), controprova; registrato (610 passate, 282 file).
  Riancorata l'iniezione di `genesi-qualita-non-ferma`.
- Report con 180 fori stampato in PDF e guardato (5 pagine, testata ripetuta, firme in fondo): a posto.
- Gli import del Campo/onda/legge di sito già coperti dai loro banchi: niente da fare.

## Verifiche
giro-node 47/47, asserzioni 4734; numeri-nei-documenti 45/0; iniezioni-fresche pulito; genesi-qualita-non-ferma 22/22.

## Prossimo passo atomico
Un giro mirato del browser su HEAD per i banchi toccati da dbd70d44 in poi (prima di cominciare altro):
`node apps/deepwork-id/tests/browser/tutti.mjs --solo=genesi-import,genesi-innesco-xml,genesi-rilievo,genesi-qualita,genesi-documenti,genesi-tabella,genesi-tempo-foro,genesi-scheda-foro`
lanciato in background, con `leggi-giro.mjs` alla fine. Intanto: seconda passata sulla scheda volata (validatore)
con valori al limite delle caselle (5 kg, 200 kg, banco 6 e 18 m) — guardare le frasi.

## Blocchi
Nessuno. Decisioni 33, 34, 66, 76, 77, 78, 89, 90, 91, 92 intoccate. `/ca-contro.log` alla radice del disco va tolto a mano.
