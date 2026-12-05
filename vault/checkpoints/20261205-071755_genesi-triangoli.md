# Checkpoint — 2026-12-05T07:17:55Z

## Tipo
unit-complete

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
8f9b34af — Genesi: una superficie si conta in triangoli, uguali in OBJ e GLB

## Completato
- Visore: le mesh contano i triangoli («Triangoli 3.360» in OBJ, GLB e OBJ con Z in alto); il rilievo salvato porta
  `triangoli` e la Home lo scrive come superficie. run-kpi 3348, visore 35/35 (controprova 28 cadute), docs 3.850.

## Prossimo passo atomico
Seconda passata sul DXF che Genesi ESPORTA, letto da un altro: rigenerare `campioni/dxf-nostro` (`node scrivi.mjs`)
e rileggerlo con ezdxf (`leggi.py`, venv con ezdxf==1.4.5), controllando che le entità di ogni livello (FORI,
PIEDI, FORI_3D, FRONTE, TESTI) tornino col numero e le coordinate attese, anche con una volata a fori inclinati.

## Blocchi
Decisioni del fondatore: 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
