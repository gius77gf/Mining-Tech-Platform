# Campioni del «Fronte 3D» di Genesi scritti DA UN ALTRO: trimesh, non il nostro codice (metodo del 26/11).
# Uso:  python3 genera.py <cartella di uscita>      (servono: pip install trimesh==4.4.0 numpy)
#
# Una parete di cava come la darebbe un rilievo: un foglio di triangoli verticale, largo 42 m, con la cresta che
# sale e scende (altezza 10 m ± 1,5 m) e la faccia che avanza e rientra di 0,8 m. Assi del glTF (Y in alto, il
# formato lo impone); l'OBJ è scritto con gli stessi assi. Escono:
#   fronte.obj, fronte.glb  — la stessa parete nei due formati
#   fronte-zalto.obj        — la stessa parete con Z in alto
#   utm-nel-nodo.glb        — (19/12) la stessa parete in coordinate UTM, con lo spostamento nel NODO (doppia precisione)
#   utm-nei-vertici.glb     — (19/12) la stessa parete coi vertici GIÀ in UTM: il glTF li tiene a 32 bit, e a cinque
#                             milioni di metri il passo è di mezzo metro — la forma della parete nel file è già persa
#   fronte-mm.obj           — (19/12) la stessa parete in millimetri: larga 42.000 «unità»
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
# 19/12 — in coordinate UTM (un punto inventato del fuso 32 Nord). glTF ha Y in alto: est = X, quota = Y, nord = −Z.
E, N, Q = 512345.678, 5012345.678, 312.5
T = np.eye(4); T[:3, 3] = [E, Q, -N]
sc = trimesh.Scene(); sc.add_geometry(m, transform=T, node_name="fronte"); sc.export(os.path.join(out, "utm-nel-nodo.glb"))
mu = m.copy(); mu.apply_translation([E, Q, -N]); mu.export(os.path.join(out, "utm-nei-vertici.glb"))
verita["utm"] = {"est": E, "nord": N, "quota": Q, "passo_nei_vertici_m": 0.5,
                 "nota": "utm-nei-vertici.glb: posizioni a 32 bit; a 5.012.345 m il passo è 2^(22-23) = 0,5 m sul nord (asse Z del glTF)"}
# 19/12 — la stessa parete in MILLIMETRI, come la esportano molti programmi di disegno: larga 42.000 «unità».
mm = m.copy(); mm.apply_scale(1000.0); mm.export(os.path.join(out, "fronte-mm.obj"))
verita["mm"] = {"file": "fronte-mm.obj", "scala": 1000, "larghezza_unita": L * 1000}
json.dump(verita, open(os.path.join(out, "verita.json"), "w"), indent=1, ensure_ascii=False)
print("scritti fronte.obj, fronte.glb, verita.json —", len(V), "vertici,", len(F), "triangoli")
