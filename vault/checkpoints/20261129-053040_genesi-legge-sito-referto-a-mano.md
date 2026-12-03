# Checkpoint — 20261129-053040 (UTC)

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Commit di partenza
ac259ce5 (questo checkpoint entra col commit dell'unità: l'hash è quello in cima a `git log`)

## Completato
**⛔ Genesi — nella Legge di sito una distanza «1.250» m entrava come 1,25 m.**
- `sitoAggiungi` leggeva i tre campi con `+String(v).replace(',','.')`: una
  copia più debole del lettore di casa. «1.250» → 1,25 m, «Referto aggiunto».
  È la legge che calibra la PPV prevista.
- Cura: `gLeggi(id,{positivo:true})` + `messaggioNumero` col nome del campo e
  i limiti; su «1.250» chiede; il cursore torna sul campo. NESSUNA soglia o
  formula toccata: cambia solo come si legge quello che l'utente scrive.
- NON toccato: il lettore dell'importazione da file (già misurato e lasciato).
- Banco nuovo `genesi-legge-sito-referto` (8 asserzioni digitando davvero;
  controprova 1/1 iniezione, 2/2 righe mirate). Giro `node`: 47 comandi,
  4590 asserzioni. Vicini: 9 su 9.
- Numeri: 516 esecuzioni del browser da 237 file; prove senza rete 3.804;
  tabella del cantiere 25/47/23/22/45 (162 funzioni, estraibili 56).

## Stato roadmap
Voce chiusa aggiunta (⛔). Aperte e ferme al fondatore: decisioni 28, 33–40.

## Prossimo passo atomico
1. Leggere `/tmp/claude-0/-home-user-Mining-Tech-Platform/8471a4d7-a423-5b36-b634-0bf0fc697c14/scratchpad/wt78-esito.txt` (76 banchi su ac259ce5) e lanciare la
   spazzata sul commit di questa unità (`wt79`, 77 banchi).
2. STESSA FAMIGLIA, CENSITA: ogni posto della pagina che legge un numero
   scritto a mano con `+…replace(',','.')` o `parseFloat(…replace(',','.'))`
   invece di `gIn`/`gEsito`/`gLeggi`. Comando:
   `grep -n "replace(',','.')" apps/genesi/genesi.html` — per ognuno:
   è un campo digitato o una cella di file? (i file sono già stati giudicati;
   i campi no) e digitare «1.250».
3. La «Signature-hole» (`#sigModal`): senza file e con un CSV di tre righe
   (leggere PRIMA la destrutturazione del lettore).
4. Poi B3: `node apps/deepwork-id/tests/genesi-estraibili.mjs --dimmi`.

## Blocchi
Nessuno tecnico.
