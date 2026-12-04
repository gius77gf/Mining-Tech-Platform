# Checkpoint — 2026-12-04T18:58:53Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
2561c0d6 — Genesi: decisione 85, l'indice di uniformità della pezzatura contro la fonte

## Completato
- Indice di uniformità n (Kuz-Ram) confrontato con Jethro et al. 2016 (letto in casa, pdftotext). Delta: manca il
  fattore di maglia P, le edizioni 1987 e 2005 sono mescolate, il limite basso è 0,7 invece di 0,6.
  → decisione 85, contatori 73/56. Riga del 28/11 in RICERCA_CONTINUA_GENESI chiusa con un rimando.

## Prossimo passo atomico
Le righe di RICERCA_GENESI_CAD e RICERCA_CONTINUA sono chiuse o legate a decisioni. Prossimo fronte, punto 4 del
piano: «ogni bottone che produce un file premuto e il file aperto». Elencare i bottoni d'esportazione di Genesi
(`grep -n "download\|\.click()" apps/genesi/genesi.html | grep -i -E "csv|dxf|xml|json|pdf|png"`) e confrontarli
con i banchi che li premono (`grep -l "__scaricati\|download" apps/deepwork-id/tests/browser/genesi-*.mjs`). Per
ogni bottone senza banco, premerlo in un banco nuovo e aprire il file.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–85 e le precedenti; LAZ (34).
