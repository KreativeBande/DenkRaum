# -*- coding: utf-8 -*-
"""PDF mit Skizzenfotos -> img/s1.jpg … sN.jpg (Reihenfolge = Seitenreihenfolge).
Aufruf: python3 -I pdf_to_img.py datei.pdf ARBEITSORDNER
Hat jede Seite genau ein eingebettetes Bild, wird das Original-Foto extrahiert (volle Qualitaet).
Sonst wird die Seite gerendert (150 dpi)."""
import sys, os, subprocess, glob, tempfile, shutil
from PIL import Image
pdf, W = sys.argv[1], sys.argv[2]
out = os.path.join(W, 'img'); os.makedirs(out, exist_ok=True)
pages = int([l.split()[-1] for l in subprocess.run(['pdfinfo', pdf], capture_output=True, text=True).stdout.splitlines() if l.startswith('Pages')][0])
lst = subprocess.run(['pdfimages', '-list', pdf], capture_output=True, text=True).stdout.splitlines()[2:]
per_page = {}
for l in lst:
    c = l.split()
    if len(c) > 4 and c[2] == 'image': per_page[int(c[0])] = per_page.get(int(c[0]), 0) + 1
single = all(per_page.get(p) == 1 for p in range(1, pages + 1))
tmp = tempfile.mkdtemp()
if single:
    subprocess.run(['pdfimages', '-all', pdf, os.path.join(tmp, 'p')], check=True)
    files = sorted(glob.glob(os.path.join(tmp, 'p-*')))
    mode = 'Originalbilder'
else:
    subprocess.run(['pdftoppm', '-r', '150', '-jpeg', pdf, os.path.join(tmp, 'p')], check=True)
    files = sorted(glob.glob(os.path.join(tmp, 'p-*.jpg')))
    mode = 'gerenderte Seiten (150 dpi)'
assert len(files) == pages, (len(files), pages)
for i, f in enumerate(files, 1):
    Image.open(f).convert('RGB').save(os.path.join(out, f's{i}.jpg'), 'JPEG', quality=90)
shutil.rmtree(tmp)
print(f'OK {pages} Seiten als {mode} -> {out}/s1..s{pages}.jpg')
