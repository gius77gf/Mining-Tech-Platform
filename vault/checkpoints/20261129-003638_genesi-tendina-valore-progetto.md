# Checkpoint — 20261129-003638 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
dbf47ff4 (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**Genesi — una tendina mostra il valore del progetto anche se non è fra le sue voci.**
- Misurato dal percorso vero (volata salvata → Home → «Apri»): con un ritardo
  di 30 ms la tendina «Ritardo foro» (voci 17/25/42/65) restava VUOTA mentre
  il progetto contava con 30. Curato con `selMostra` nella pagina (2D e
  pannello del 3D): la voce mancante si aggiunge.
- Misurato e NON toccato: un diametro 101,6 mm (4 pollici) diventa 102 al
  primo tocco su un altro campo. È una scelta di prodotto → **decisione 39**
  in `docs/DECISIONI_WEEKEND.md`.
- Prove: `genesi-campo-riletto` 10 → 12 asserzioni (controprova 3/3
  iniezioni, 7/7 righe mirate; `--controprova=derivato` 1/1); `run-kpi`
  3298 → 3299. Giro `node`: 47 comandi a posto, 4576 asserzioni. Banchi
  vicini di Genesi: 28 su 28 a posto.
- Numeri: 3.801 prove senza rete; pagina di Genesi 161 funzioni (una in più
  fra «da tre a cinque»); banchi del browser invariati (493 da 226 file).

## Stato roadmap
Voce chiusa aggiunta. Aperte e ferme al fondatore: decisioni 28, 33–39;
«Numero fori» nel pannello 3D; piano CSV Genesi→Campo (fuori mandato).

## Prossimo passo atomico
1. Leggere `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/wt69-esito.txt` (spazzata dei 66 banchi su dbf47ff4) e
   lanciare la spazzata sul commit di questa unità (`wt70`).
2. Stessa famiglia, posto successivo: scheda del foro e tabella dei fori
   scrivono i valori con `perCampo(…,2)` (tre punti in `genesi.html`:
   `_valForoTx`, il campo della scheda, la cella `ft-`). Misurare dal
   percorso vero se un valore con tre decimali (es. profondità 12,125)
   viene arrotondato nel campo e poi riletto → se sì, usare
   `decimaliFedeli` come in `gsv`.
3. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
