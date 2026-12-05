# Checkpoint — 2026-12-05T07:19:33Z

## Tipo
unit-complete (verifica, nessun codice)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
2e3eb705

## Completato
- DXF che Genesi esporta: `campioni/dxf-nostro` rigenerato (`node scrivi.mjs`) e riletto con ezdxf 1.4.5
  (`leggi.py`): file e `letto-da-ezdxf.json` IDENTICI a quelli committati. Coperto, niente da fare.
- «Numero fori» nel pannello 3D (mostra i fori per fila, 12 su 24): è già la **decisione 65**, aperta. Non toccato.

## Prossimo passo atomico
Seconda passata sull'XML del piano d'innesco letto da un altro: `campioni/xml-nostro` (`node scrivi.mjs`,
`python3 -I leggi.py .`) — rigenerare e confrontare con `letto-da-python.json`. Se identico, passare alla
scena 3D sul telefono a 390×844 durante lo sparo (t = 900 ms), guardando lo scatto.

## Blocchi
Decisioni del fondatore: 65, 66 (gradini DIN, sicurezza), 80–86 e le precedenti; LAZ (34).
