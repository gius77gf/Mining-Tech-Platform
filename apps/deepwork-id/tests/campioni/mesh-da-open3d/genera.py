# Campioni di una SUPERFICIE scritti DA UN ALTRO: Open3D, non il nostro codice (metodo del 26/11).
# Uso:  python3 genera.py <cartella di uscita>      (servono: pip install open3d-cpu numpy)
#
# 19/12 — la parete di `../mesh-da-trimesh` (larga 42 m, cresta 10 m ± 1,5 m, faccia che avanza e rientra di 0,8 m),
# con Z in alto e in coordinate UTM (un punto inventato del fuso 32 Nord). Open3D scrive:
#   utm.obj  — l'OBJ in testo a SEI cifre significative: il nord «5.01235e+06» è a passi di 10 m, e la parete — che
#              avanza e rientra di meno di un metro — nel file è piatta. Lo spostamento in doppia precisione del visore
#              non ridà cifre che il file non ha: va DICHIARATO.
#   utm.glb  — il GLB coi vertici in UTM a 32 bit: a cinque milioni di metri il passo è mezzo metro.
#   verita.json
import sys, os, math, json
import numpy as np, open3d as o3d
out = sys.argv[1]
L, PASSO = 42.0, 0.5
H = lambda x: 10.0 + 1.5 * math.sin(2 * math.pi * x / L)
Z = lambda x: 0.8 * math.sin(x / 6.0)
nx, ny = int(L / PASSO) + 1, 21
V, F = [], []
for i in range(nx):
    x = i * PASSO
    for j in range(ny):
        z = H(x) * j / (ny - 1)
        V.append((x + 512345.678, 5012345.678 + Z(x) - 0.05 * z, 312.5 + z))   # Z in alto, coordinate UTM
for i in range(nx - 1):
    for j in range(ny - 1):
        a, b, c, d = i * ny + j, (i + 1) * ny + j, (i + 1) * ny + j + 1, i * ny + j + 1
        F += [(a, b, c), (a, c, d)]
m = o3d.geometry.TriangleMesh(o3d.utility.Vector3dVector(np.array(V)), o3d.utility.Vector3iVector(np.array(F)))
o3d.io.write_triangle_mesh(os.path.join(out, "utm.obj"), m)
o3d.io.write_triangle_mesh(os.path.join(out, "utm.glb"), m)
json.dump({"generatore": "open3d " + o3d.__version__, "passo_obj_m": [1, 10], "passo_glb_m": 0.5,
           "nota": "utm.obj: x a 6 cifre (512346: 1 m), nord a 6 cifre (5.01235e+06: 10 m); utm.glb: float32 a 5.012.345 m = 0,5 m"},
          open(os.path.join(out, "verita.json"), "w"), indent=1, ensure_ascii=False)
print("scritti utm.obj, utm.glb, verita.json — open3d", o3d.__version__)
