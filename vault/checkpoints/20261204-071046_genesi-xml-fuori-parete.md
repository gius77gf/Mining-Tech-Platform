# Checkpoint — 2026-12-04T07:10:46Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
1023b253 — il piano d'innesco XML avvisa dei fori fuori parete; decisione 82 sul piano di carico CSV

## Completato
Fori fuori parete detti in scheda, foglio e XML con la stessa funzione. Campioni XML rigenerati e riletti da expat.

## Prossimo passo atomico
Il DXF (`dxfPianoFori`): porta già i fori come segmenti 3D (FORI_3D) con l'inclinazione, quindi chi lo apre VEDE il
foro uscire? Verificarlo aprendo il file con il lettore indipendente (tests/dxf-da-cad.mjs ha l'oracolo ezdxf) — se
sì, nessun avviso serve (il disegno è il dato). Poi la scena 3D a 320 px (scatti genesi-scatti-sparo --viste=mini).
Decisioni 66 (sicurezza), 80, 81, 82 in attesa del fondatore.

## Blocchi
Decisioni del fondatore (29–40, 42–82; la 66 è di sicurezza); LAZ (34).
