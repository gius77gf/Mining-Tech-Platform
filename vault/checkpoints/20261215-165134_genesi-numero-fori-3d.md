# Checkpoint — 2026-12-15T16:51:34Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
45235bd6

## Completato
- 3D: il «Numero fori» non sostituisce più la scena del progetto; «Genera volata» porta nei limiti il numero (6720c489).
- 6720c489 era rosso (commit sulla catena del giro node senza leggerne l'esito): corretto in 45235bd6, giro node 47/47.
- `genesi-griglie-limite`: 15/15, controprova 7/7 (due casi nel 3D aggiunti).
- In corso: `giro-mirato-19` su bbd0895c (104 passate: i file che giro-genesi-18 non ha raggiunto + i toccati oggi).
  pid in `scratchpad/giro19.pid`, registro `scratchpad/giro-mirato-19.log`. Cartella viva ferma a bbd0895c finché gira.

## Stato roadmap
Seconde passate su Genesi.

## Prossimo passo atomico
Quando `giro-mirato-19` finisce: leggi-giro (prima «non ho guardato», poi KO), riga in roadmap; poi portare avanti la
cartella viva e lanciare `tutti.mjs --solo=genesi-griglie-limite,genesi-pannello-3d,genesi-pannello-3d-limiti,
genesi-import-fuori-limite,genesi-3d-valori-assenti` (toccati dopo bbd0895c). Regola per me: MAI committare sulla
stessa riga del giro node — si legge l'esito, poi si committa.

## Blocchi
Decisioni aperte del fondatore: 100, 99, 98, 92, 81, 65/49/50/46/87/43, 34.
