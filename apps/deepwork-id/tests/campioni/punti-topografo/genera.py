# Campioni di PUNTI DEL TOPOGRAFO, scritti da noi secondo la forma documentata (non da un altro programma: Civil 3D e le
# stazioni GNSS qui non ci sono). Uso:  python3 genera.py <cartella di uscita>      (solo la libreria standard)
#
# 19/12 — la forma PNEZD di Civil 3D: numero del punto, nord, est, quota, descrizione, separati da virgole (help Autodesk
# «About Point File Formats», letto nei risultati di ricerca: [seconda mano]). Escono:
#   pnezd_con_nomi.csv     — con la riga dei nomi in inglese, e una descrizione con gli spazi
#   pnezd_senza_nomi.csv   — la stessa senza riga dei nomi, come la esporta Civil 3D: l'ordine non si può indovinare
#   punti_italiano.csv     — «Punto;Est;Nord;Quota;Codice» col punto e virgola e i decimali con la virgola
#   virgola_spazio.xyz     — «est, nord, quota» con la virgola seguita da uno spazio
#   verita.json            — il primo punto, e le dimensioni est × nord × quota della nuvola
import sys, os, math, json
out = sys.argv[1] if len(sys.argv) > 1 else "."
os.makedirs(out, exist_ok=True)
P = [(i + 1, 4500000 + 40 * math.sin(i / 7) + i * 0.3, 500000 + i * 0.5, 300 + 5 * math.cos(i / 5)) for i in range(400)]
def scrivi(nome, testo):
    with open(os.path.join(out, nome), "w", encoding="utf-8", newline="\n") as f: f.write(testo)
scrivi("pnezd_con_nomi.csv", "Point,Northing,Easting,Elevation,Description\n" + "".join(f"{p},{n:.3f},{e:.3f},{z:.3f},Ciglio fronte\n" for p, n, e, z in P))
scrivi("pnezd_senza_nomi.csv", "".join(f"{p},{n:.3f},{e:.3f},{z:.3f},CF\n" for p, n, e, z in P))
it = lambda v: f"{v:.3f}".replace(".", ",")
scrivi("punti_italiano.csv", "Punto;Est;Nord;Quota;Codice\n" + "".join(f"{p};{it(e)};{it(n)};{it(z)};CF\n" for p, n, e, z in P))
scrivi("virgola_spazio.xyz", "".join(f"{e:.3f}, {n:.3f}, {z:.3f}\n" for p, n, e, z in P))
r3 = lambda v: round(v, 3)
es, ns, zs = [r3(e) for _, _, e, _ in P], [r3(n) for _, n, _, _ in P], [r3(z) for _, _, _, z in P]
json.dump({"punti": len(P), "primo": {"est": es[0], "nord": ns[0], "quota": zs[0]},
           "dimensioni_m": {"est": round(max(es) - min(es), 3), "nord": round(max(ns) - min(ns), 3), "quota": round(max(zs) - min(zs), 3)},
           "nota": "PNEZD = Point#, Northing, Easting, Elevation, Description (Autodesk Civil 3D, seconda mano)"},
          open(os.path.join(out, "verita.json"), "w"), indent=1, ensure_ascii=False)
print("scritti 4 file di punti e verita.json —", len(P), "punti")
