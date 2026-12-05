# Checkpoint — 2026-12-05T10:52:30Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
c7ebcf0d — Genesi 3D: la scheda del singolo foro dice i valori di quel foro (F5)

## Completato
- `schedaForo3D` (modulo): la scheda del foro nella vista raggi-X usa i valori propri del foro (◆ suo) e dichiara
  il foro tipo; senza valori propri identica a prima. run-kpi 3350; iniezione di genesi-timing-nominale spostata sul
  modulo; docs 3.852 / 457 / 283; giro 4674.

## Prossimo passo atomico
Cercare gli altri posti della scena 3D che mostrano un valore di un SINGOLO foro leggendo il progetto: etichette dei
fori, tooltip (`d.title`), legenda raggi-X (colonna d'acqua, carica ambra), barra del borraggio grigia. Per ognuno:
legge `f.suoi` o `P.kg`/`D2.stem`? Se descrive un foro e legge il progetto, stessa cura (valore suo segnato).

## Blocchi
Decisioni del fondatore: 33, 65, 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
