# Campioni del «Fronte 3D» di Genesi scritti DA UN ALTRO: trimesh, non il nostro codice (metodo del 26/11).
# Uso:  python3 genera.py <cartella di uscita>      (servono: pip install trimesh==4.4.0 numpy)
#
# Una parete di cava come la darebbe un rilievo: un foglio di triangoli verticale, largo 42 m, con la cresta che
# sale e scende (altezza 10 m ± 1,5 m) e la faccia che avanza e rientra di 0,8 m. Assi del glTF (Y in alto, il
# formato lo impone); l'OBJ è scritto con gli stessi assi. Escono:
#   fronte.obj, fronte.glb  — la stessa parete nei due formati
#   fronte-zalto.obj        — la stessa parete con Z in alto
#   verita.json             — larghezza, altezza della cresta a ogni foro che Genesi dovrebbe ricavare
# La verità la scrive QUESTO file, con la stessa funzione che costruisce la parete: Genesi non la calcola.
import json, math, sys, os
import numpy as np
import trimesh

out = sys.argv[1] if len(sys.argv) > 1 else "."
os.makedirs(out, exist_ok=True)
L, PASSO, INTERASSE = 42.0, 0.5, 3.5
H = lambda x: 10.0 + 1.5 * math.sin(2 * math.pi * x / L)     # quota della cresta lungo il fronte
Z = lambda x: 0.8 * math.sin(x / 6.0)                        # la faccia avanza e rientra
nx, ny = int(L / PASSO) + 1, 21
V, F = [], []
for i in range(nx):
    x = i * PASSO
    for j in range(ny):
        y = H(x) * j / (ny - 1)
        V.append((x, y, Z(x) - 0.05 * y))                    # leggera inclinazione della faccia verso il monte
for i in range(nx - 1):
    for j in range(ny - 1):
        a, b, c, d = i * ny + j, (i + 1) * ny + j, (i + 1) * ny + j + 1, i * ny + j + 1
        F += [(a, b, c), (a, c, d)]
m = trimesh.Trimesh(vertices=np.array(V), faces=np.array(F), process=False)
m.export(os.path.join(out, "fronte.obj"))
m.export(os.path.join(out, "fronte.glb"))
# La stessa parete con Z in alto, come escono spesso i rilievi da fotogrammetria (coordinate di cantiere): l'OBJ non
# impone un asse verticale, quindi chi legge non può saperlo dal file.
mz = m.copy(); mz.apply_transform(trimesh.transformations.rotation_matrix(math.pi / 2, [1, 0, 0]))
mz.export(os.path.join(out, "fronte-zalto.obj"))
n = max(6, min(30, round(L / INTERASSE)))
verita = {
    "generatore": "trimesh " + trimesh.__version__,
    "larghezza_m": L,
    "fori_attesi": n,
    "creste_m": [round(H(i * INTERASSE + INTERASSE / 2), 3) for i in range(n)],
    "nota": "fori e quote come li ricava Genesi da una parete larga L con interasse 3,5 m; quote fra 5 e 20 m",
}
json.dump(verita, open(os.path.join(out, "verita.json"), "w"), indent=1, ensure_ascii=False)
print("scritti fronte.obj, fronte.glb, verita.json —", len(V), "vertici,", len(F), "triangoli")
