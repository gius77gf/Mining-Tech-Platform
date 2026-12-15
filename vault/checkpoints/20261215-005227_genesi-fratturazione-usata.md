# Checkpoint — 2026-12-15T00:52:27Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
5d4c91db — genesi: «fratturazione sconosciuta = media» decisa in un posto solo

## Completato
- `fratturazioneUsata` (modulo), usata da `rocciaUsata` e `parametriSwebrec`. Copertura 341/341, condivisi 523/523.
  Giro node 47/0 sulla base giusta.
- ⚠️ Un incidente di metodo, raccontato perché non si ripeta: la copia di lavoro era stata ricreata dalla cartella
  viva (ferma a 40addd80) invece che dalla punta del ramo, quindi il commit nasceva su una base vecchia di quattro
  commit; il push è stato rifiutato, e il commit è stato riapplicato sulla punta (`cherry-pick`). Nello stesso giro
  lo script che aggiungeva la riga di roadmap era caduto su un'ancora che sulla base vecchia non c'era, e il giro di
  verifica era partito lo stesso: la riga è stata aggiunta e verificata con `grep` prima di rifare il commit.
  La copia di lavoro si ricrea da `FETCH_HEAD` del ramo, non da `HEAD` della cartella viva.

## Prossimo passo atomico
1. Leggere `giro-genesi-9` quando finisce; se 0 KO veri, portare avanti la cartella viva (`git fetch` +
   `git merge --ff-only FETCH_HEAD`).
2. Lanciare `genesi-parole-del-codice` sana e controprova sulla copia del commit nuovo (la sua iniezione è su
   `rocciaUsata`), se il giro-9 non l'ha già fatta.

## Blocchi
Decisioni del fondatore aperte: 98, 81, 65/49/50/46/87/43, 34.
