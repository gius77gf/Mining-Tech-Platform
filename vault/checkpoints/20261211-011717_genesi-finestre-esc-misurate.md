# Checkpoint — Genesi: Esc nelle sei finestre misurato, e una data girata a mano tolta

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; base 021fdf15, giro node 47/0 su quel commit)

## Che cosa è stato fatto
- Il passo del checkpoint precedente, misurato premendo nelle sei finestre (confronto A/B, riconciliazione,
  Signature-hole, misura dalla foto, legge di sito, volata per Sentinella): per ognuno dei loro 12 campi di testo,
  scritto «7» e premuto Esc, la finestra si chiude e NIENTE viene applicato al progetto; il testo resta nel modulo
  come bozza, riaprendo lo si ritrova. Unica scrittura: la finestra per Sentinella ricorda data e fronte come bozza
  (`genesiSent`, al `change`), ed è voluto — non manda niente. Niente da correggere.
- Nella stessa finestra la data della riga «File pronto» era girata a mano (`split('-').reverse()`): ora `gdata`,
  la funzione di casa. La data lì è già controllata con `dataISOEsiste`, quindi il testo è identico — misurato
  premendo «Esporta»: «volata del 15/12/2026». Era l'unico punto della pagina con quella forma.
- Vicini: ponte-genesi-sentinella 30/0, sintassi delle pagine 34/0.

## Stato roadmap
Riga nella voce del 10/12.

## Prossimo passo atomico
Seconde passate su Genesi: il 3D sul telefono con la volata da 180 fori (30 × 6) a 390 px col tocco — premere
Simula, far partire lo sparo, trascinare la barra del tempo col dito, guardare gli scatti (fori leggibili? la barra
in basso copre la barra del tempo?). Prima leggere i banchi `genesi-tasti-3d`, `genesi-pannello-3d` e quelli della
barra del tempo per non rifare domande già fatte.

## Blocchi
Nessuno.
