# Checkpoint — 2026-12-02T03:49:12Z

## Tipo
unit-complete (correzione del checkpoint precedente)

## Branch
claude/scheduled-tasks-remote-control-bk4ap6

## Ultimo commit
5099e3d9 (il checkpoint qui corretto) · 6bb648d7 (decisione 65)

## Perché esiste
Il checkpoint `..._genesi-passata-3d.md` è stato scritto con un heredoc NON quotato: la shell ha preso per comandi
i nomi fra apici inversi e il «Prossimo passo atomico» è uscito con dei buchi. I checkpoint non si sovrascrivono,
quindi la versione giusta è questa (CLAUDE.md: «gli heredoc si quotano»).

## Completato
- Seconda passata sulla scena 3D (genesi-scatti-sparo, qualità Piena, pc e tel, 0/0,9/3,5 s): riconfermato
  «Numero fori» = fori per fila → decisione 65. Le pareti a pannelli a 0,9 s sono estetica del 3D, ferma sulle
  decisioni 47 e 52.
- In corso: ricerca «Frequenza dominante delle vibrazioni».

## Prossimo passo atomico
Leggere research_notes/Frequenza dominante delle vibrazioni/frequenza.md quando arriva; confrontare col meccanismo
(`D2.recFreq` di partenza 25 Hz, `ppvLimit(norma, f)`, `ppvSenzaSoglia`); se il 25 Hz di partenza è più largo di
quanto le misure di cava suggeriscono alle distanze tipiche, scrivere una decisione (dato di partenza sensibile: non
si tocca da soli).

## Blocchi
LAZ: decisione 34. Decisioni 42–65 al fondatore; PR #345 non si unisce senza OK.
