# Checkpoint — 2026-12-01T10:24:14Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
vedi il commit che porta questo file (parte da f9144dcd)

## Completato
- **Fori che si toccano** (voce aperta dal 14/09 in RICERCA_CONTINUA_GENESI, ora annotata come fatta):
  - modulo `foriCheSiToccano(holes, progetto)` → `{coppie, senzaPosizione, senzaDiametro}`: due fori si toccano
    al colletto quando la distanza fra i centri è minore della somma dei raggi (diametro proprio o del progetto,
    `valoreDiForo`); stesso punto = si toccano anche senza diametro; chi non si può confrontare si CONTA.
    Nessuna soglia di sicurezza: è un fatto geometrico.
  - scheda volata: riga rossa «Fori che si toccano · N coppie · fori a–b» solo quando c'è; «non calcolabile»
    se qualche foro non ha posizione o diametro leggibili; una maglia sana non guadagna righe (i conti della
    dimostrazione non cambiano);
  - scheda del foro scelto: «⚠ si tocca con il foro N … Togline uno o spostalo».
  - Prove run-kpi +2 (3334), tre iniezioni sul modulo ognuna con la sua prova che cade.
  - Banco nuovo `genesi-fori-che-si-toccano.mjs` (registrato in tutti.mjs, sana + controprova): trascina col
    mouse vero il secondo foro sopra il primo; 6/6, controprova 2 KO voluti uscita 0; scatto guardato.
  - Non guardato, dichiarato: due fori INCLINATI che si incontrano in profondità.
- Numeri: 3.836 prove, 539 banchi da 248 file, condivisi 443/443, genesi-data 269/269.

## Prossimo passo atomico
Le voci rimaste della lettura di RICERCA_CONTINUA_GENESI non sono fattibili senza il fondatore o una fonte
primaria (1 promemoria normativo sul colpo cieco: verificare il testo della norma alla fonte prima di
proporlo; 2/7/9 numeri di sicurezza; 13 ottimizzatore = cantiere di prodotto). Prossima seconda passata:
la tabella dei fori (`#d2-tabella`) a 320 px con 24 fori — si legge, si scrive, si scorre?

## Blocchi
Nessuno. Decisioni aperte 42–50.
