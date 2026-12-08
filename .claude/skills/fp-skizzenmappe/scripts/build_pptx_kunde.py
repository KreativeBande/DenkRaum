# -*- coding: utf-8 -*-
"""Fotoprotokoll in der PowerPoint-VORLAGE DES KUNDEN.
Aufruf: python3 -I build_pptx_kunde.py VORLAGE.pptx ARBEITSORDNER AUSGABE.pptx "Titel" "Trainerin" "Datum" "Email" [Bildlayout]
Eingabe: ARBEITSORDNER/img/s1.jpg … sN.jpg (je eine Folie, Reihenfolge = Folienreihenfolge).
Titelfolie = Folie 1 der Vorlage (Texte werden ersetzt, Formatierung bleibt). Alle anderen Vorlagenfolien entfallen.
Bildfolien: Layout 'Bildlayout' (Standard '10_Notizen'); Bildbox = Position des ersten Bildes auf der 3. Vorlagenfolie
(sonst Standardbox). Bilder werden unverzerrt eingepasst und zentriert."""
import sys, os, glob, io
from pptx import Presentation
from pptx.util import Emu
from PIL import Image
tpl, W, out, title, trainer, datum, email = sys.argv[1:8]
lay_name = sys.argv[8] if len(sys.argv) > 8 else '10_Notizen'
p = Presentation(tpl)
lay = [l for m in p.slide_masters for l in m.slide_layouts if l.name == lay_name][0]
# Bildbox aus der ersten Vorlagenfolie mit Bild im gewaehlten Layout
box = None
for s in p.slides:
    if s.slide_layout.name == lay_name:
        pics = [x for x in s.shapes if x.shape_type == 13]
        if pics: box = (pics[0].left, pics[0].top, pics[0].width, pics[0].height); break
if not box: box = (int(p.slide_width*0.08), int(p.slide_height*0.1), int(p.slide_width*0.84), int(p.slide_height*0.78))
# Titelfolie bearbeiten
s1 = p.slides[0]
t = s1.shapes.title.text_frame.paragraphs[0]
runs = t.runs
runs[0].text = title.split('|')[0]
if len(title.split('|')) > 1:
    runs[-1].text = title.split('|')[1]
    for r in runs[1:-1]: r.text = ''
else:
    for r in runs[1:]: r.text = ''
sub = [sh for sh in s1.placeholders if sh.placeholder_format.idx != s1.shapes.title.placeholder_format.idx][0].text_frame.paragraphs
sub[0].runs[1].text = '\t' + trainer
sub[1].runs[1].text = '\t' + datum
sub[2].runs[1].text = email
# alle anderen Folien entfernen
ids = p.slides._sldIdLst
for sid in list(ids)[1:]:
    p.part.drop_rel(sid.rId); ids.remove(sid)
import tempfile
_t = os.path.join(tempfile.mkdtemp(), 'x.pptx'); p.save(_t); p = Presentation(_t)   # nur erreichbare Teile behalten, Teilenamen neu
lay = [l for m in p.slide_masters for l in m.slide_layouts if l.name == lay_name][0]
from pptx.opc.packuri import PackURI
_k = 1000                                   # Namenskonflikt mit neuen Folien vermeiden (Layouts verweisen auf Altfolien)
for _pt in list(p.part.package.iter_parts()):
    _n = str(_pt.partname)
    if _n.startswith('/ppt/slides/slide') and _n.endswith('.xml'):
        _pt.partname = PackURI('/ppt/slides/slide%d.xml' % _k); _k += 1
def fit(bx, ar):
    x, y, w, h = bx
    if w / h > ar: nw, nh = int(h * ar), h
    else: nw, nh = w, int(w / ar)
    return x + (w - nw) // 2, y + (h - nh) // 2, nw, nh
files = sorted(glob.glob(os.path.join(W, 'img', 's[0-9]*.jpg')), key=lambda f: int(os.path.basename(f)[1:-4]))
for f in files:
    im = Image.open(f).convert('RGB')
    if im.width > 2400: im = im.resize((2400, int(im.height * 2400 / im.width)), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=88); b.seek(0)
    s = p.slides.add_slide(lay)
    for ph in list(s.placeholders):
        if ph.placeholder_format.type is not None and ph.has_text_frame and not ph.text_frame.text: ph._element.getparent().remove(ph._element)
    x, y, w, h = fit(box, im.width / im.height)
    s.shapes.add_picture(b, x, y, w, h)
p.save(out)
print('OK', len(files), 'Bildfolien ->', out)
