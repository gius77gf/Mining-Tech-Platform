# Checkpoint — Esc nella misura dalla foto dice perché non chiude

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
(questo commit; il precedente è aa77b3df)

## Completato
- `apps/genesi/genesi.html`: con un blocco a metà nella misura dalla foto, Esc (che per scelta non chiude) manda il
  messaggio «Un blocco è a metà: chiudilo (Invio) o togli i suoi punti (Ctrl+Z), poi Esc chiude la finestra».
- `genesi-finestre-esc.mjs`: la prova pretende la frase; iniezione «guardie» riancorata. Sana 13/0, controprova OK.

## Prossimo passo atomico
Il giro 43 (PID 19840, `$S/forzati/giro-genesi-43.log`, su b3cf5052) gira: quando finisce leggerlo con `leggi-giro.mjs`,
scriverne la riga, poi lanciare il giro 44 sul commit di testa. Poi altre seconde passate su Genesi.

## Blocchi
Nessuno. Decisioni 44, 67, 88, 105, 107–112 attendono il fondatore.
