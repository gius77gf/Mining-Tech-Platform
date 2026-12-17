# Checkpoint — 2026-12-17T03:51:47Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit — vedi `git log -1`; partenza 113e2969)

## Completato
- Genesi: incollando due righe sull'ultimo foro, quando il valore era già quello, il messaggio diceva «1 fori: carica
  già così» e taceva la riga rimasta fuori. Ora usa `_chiFori` («Foro 24» / «3 fori») e dice la riga avanzata.
- Banco `genesi-tabella-incolla`: caso nuovo (8 prove; controprova 6 KO). Verifica a difetto singolo in una worktree
  con la frase vecchia: il caso cade. Il banco era già passato nel giro 33 (passata e controprova), quindi modificarlo
  non tocca il giro in corso.
- Censimento dei plurali composti senza guardia nelle pagine di Genesi: nessun altro caso.
- giro-node 47/0, iniezioni-fresche 1299/1299, sintassi-pagine 34/0.

## Prossimo passo atomico
Leggere giro-genesi-33 con leggi-giro quando il pid 22569 muore (log in scratchpad/forzati/giro-genesi-33.log). Finché
gira non si toccano i banchi che non ha ancora eseguito (guardare il log prima). Nel frattempo seconde passate su
Genesi senza browser pesante.

## Blocchi
Nessuno.
