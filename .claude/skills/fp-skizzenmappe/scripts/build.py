# -*- coding: utf-8 -*-
import re, base64, io, html, sys, os
HERE=os.path.dirname(os.path.abspath(__file__)); SKILL=os.path.dirname(HERE)
WORK=sys.argv[1] if len(sys.argv)>1 else '.'  # Arbeitsordner mit content.py, img/s1.jpg.., img/logo.png
from PIL import Image
sys.path.insert(0, WORK)
from content import *
P=PALETTE; M=META; OUTNAME=M['dateiname']

TPL = open(os.path.join(SKILL,'assets','template.html'), encoding='utf-8').read()
E = html.escape
def b64(path_or_bytes, mime):
    data = open(path_or_bytes, 'rb').read() if isinstance(path_or_bytes, str) else path_or_bytes
    return f"data:{mime};base64," + base64.b64encode(data).decode()
def jpg_bytes(im, q=78):
    b = io.BytesIO(); im.convert('RGB').save(b, 'JPEG', quality=q, optimize=True); return b.getvalue()

# ---------- Assets ----------
comic = open(os.path.join(SKILL,'assets','comic.uri')).read()
kunde_logo = b64(os.path.join(WORK,'img','logo.png'), 'image/png')
sk_uri = {n: b64(os.path.join(WORK,'img',f's{n}.jpg'), 'image/jpeg') for n in SK}
th_uri = {}
for n in SK:
    im = Image.open(os.path.join(WORK,'img',f's{n}.jpg')); im = im.resize((520, round(im.height*520/im.width)), Image.LANCZOS)
    th_uri[n] = b64(jpg_bytes(im, 72), 'image/jpeg')
AR = {n: round(Image.open(os.path.join(WORK,'img',f's{n}.jpg')).width / Image.open(os.path.join(WORK,'img',f's{n}.jpg')).height, 4) for n in SK}

# ---------- Konsistenzprüfung ----------
for n, s in SK.items():
    for t in s['chips'] + [h[4] for h in s['hs']]:
        assert t in T, (n, t)
for q in QUIZ: assert len(q[5:6]) == 1

# ---------- Vorkommen ----------
occ = {t: [] for t in T}
for n, s in SK.items():
    for t in set(s['chips'] + [h[4] for h in s['hs']]):
        occ[t].append(n)
unused = [t for t in T if not occ[t]]
assert not unused, unused

# ---------- CSS ----------
css = TPL[TPL.find('<style>'):TPL.find('</style>')+8]
rep = [
 ("--lime:#DCC8FF;--lime-d:#4B00B0;--blue:#6F01F5;--blue-d:#2B0766;--blue-l:#8B3DFF;", f"--lime:{P['hell']};--lime-d:{P['text']};--blue:{P['text']};--blue-d:{P['nav']};--blue-l:{P['akzent']};"),
 ("rgba(111,1,245,.07)", "rgba({P['rgb']},.10)"),
 ("rgba(166,110,255,.30)", "rgba({P['rgb']},.30)"),
 ("rgba(166,110,255,.38)", "rgba({P['rgb']},.38)"),
 ("border-left:4px solid #6F01F5;background:#f6f0ff", "border-left:4px solid #5AA53C;background:#F3F9F0"),
 ("color:#2B0766}.slb ul", "color:#265859}.slb ul"),
 ("border-bottom:1px solid #DCC8FF", "border-bottom:1px solid #E1EFDC"),
 (".ft th{background:#2B0766", ".ft th{background:#265859"),
 ("background:#DCC8FF;color:#2B0766;border-color:#DCC8FF", "background:#E1EFDC;color:#265859;border-color:#E1EFDC"),
 (".tool .badge{background:#2B0766;color:#fff}", ".tool .badge{background:#265859;color:#fff}"),
 (".tool .badge{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;border-radius:10px;background:#DCC8FF;color:#2B0766;", ".tool .badge{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;border-radius:10px;background:#E1EFDC;color:#265859;"),
 (".dl{font:inherit;background:none;border:none;color:#6F01F5;", ".dl{font:inherit;background:none;border:none;color:#447E2D;"),
 (".acc.k{background:#FFE9B8;color:#5A3B00}", ".acc.k{background:#FFE9B8;color:#5A3B00}"),
 ("#haufeLogo{height:5rem;width:auto;display:block}", "#kundeLogo{height:5rem;width:auto;display:block}.logo-slot.tile{background:@@KACHEL;border-radius:.6rem;padding:.6rem .9rem}"),
]
for a, b in rep:
    assert a in css, a
    css = css.replace(a, b)
_map={'#265859':'@@NAV','#E1EFDC':'@@HELL','#447E2D':'@@TEXT','#5AA53C':'@@AKZ','#F3F9F0':'@@FL','90,165,60':'@@RGB'}
for a,b in _map.items(): css=css.replace(a,b)
css=css.replace('@@KACHEL',P.get('kachel',P['nav']))
for b,k in [('@@NAV','nav'),('@@HELL','hell'),('@@TEXT','text'),('@@AKZ','akzent'),('@@FL','flaeche'),('@@RGB','rgb')]: css=css.replace(b,P[k])
assert not re.search(r'#6F01F5|#2B0766|#DCC8FF|111,1,245|166,110,255', css, re.I), re.findall(r'#6F01F5|#2B0766|#DCC8FF|111,1,245|166,110,255', css, re.I)

# ---------- Script ----------
script = TPL[TPL.find('<script>'):TPL.find('</script>')+9]
assert '· RE Online' in script
script = script.replace('· RE Online', '· '+M['kurz'])

# ---------- Head ----------
HEAD = '''<!DOCTYPE html>
<!--
  Urheberrechtshinweis / Copyright notice
  © 2026 Michaela Kühn · Visuelle Lernreisen. Alle Rechte vorbehalten. All rights reserved.
  Skizzen (Sketchnotes), Texte, Glossar, Quizfragen, Struktur und Quelltext dieser Datei sind urheberrechtlich geschützt (UrhG).
  Weitergabe, Vervielfältigung, Veränderung und Veröffentlichung nur mit schriftlicher Zustimmung der Urheberin.
  Sketchnotes, texts, glossary, quiz questions, structure and source code of this file are protected by copyright.
  Passing on, copying, modifying and publishing only with the written consent of the author.
  Erstellt für das Seminar "'''+M['titel']+'''", '''+M['kunde_lang']+''', '''+M['termin']+''', '''+M['ort']+'''.
'''+M['marken_kommentar']+'''
-->
<html lang="de"><head><meta charset="utf-8">
<meta name="author" content="Michaela Kühn">
<meta name="copyright" content="© 2026 Michaela Kühn · Visuelle Lernreisen. Alle Rechte vorbehalten.">
<meta name="rights" content="Alle Rechte vorbehalten. Weitergabe und Vervielfältigung nur mit schriftlicher Zustimmung.">
<meta name="dcterms.rightsHolder" content="Michaela Kühn">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>'''+M['titel']+''' · Skizzenmappe</title>
'''

# ---------- Nav ----------
def nav_item(n): return f'<li><a class="nav" href="#img-{n}" data-nav="img-{n}"><b>{n:02d}</b> {E(SK[n]["short"])}</a></li>'
nav = '<nav><a class="nav" href="#home" data-nav="home">Start</a>\n'
for cid, ctitle, ns in CHAPTERS:
    nav += f'<details class="chap" data-ch="{cid}"><summary>{E(ctitle)}</summary><ul>' + ''.join(nav_item(n) for n in ns) + '</ul></details>\n'
nav += ('<a class="nav" href="#glossar" data-nav="glossar">Glossar</a>\n<a class="nav" href="#quiz" data-nav="quiz">Quiz zu den Skizzen</a>\n'
        '<a class="nav" href="#quellen" data-nav="quellen">Quellen</a></nav>')

# aus Template: Toolbar-Block unverändert übernehmen
tools = TPL[TPL.find('<div class="tools"'):TPL.find('<nav>')]
body_start = (f'<body>\n<a class="sig" href="https://www.michaela-kuehn.com" target="_blank" rel="noopener" aria-label="Michaela Kühn"><img src="{comic}" alt=""><span>Michaela Kühn</span></a>\n'
 '<button type="button" id="menuBtn" class="menubtn" aria-label="Menü" aria-expanded="false">☰ Menü</button>\n'
 '<aside id="side" aria-label="Navigation">\n' + tools + nav + '\n</aside>\n')
ns_m = re.search(r'<noscript>.*?</noscript>', TPL, re.S)
noscript = ('<noscript><p style="margin:1rem;padding:1rem;border:2px solid '+P['text']+';background:'+P['flaeche']+'"><b>JavaScript ist aus.</b> Die Navigation und die Hotspots brauchen JavaScript. Bitte die Datei herunterladen und direkt im Browser (Chrome, Safari, Edge) öffnen, nicht in einer Vorschau.</p></noscript>')
print('NOSCRIPT:', noscript[:300])

# ---------- Home ----------
howto = '''<div class="howto"><h2>So nutzt du die Mappe</h2><ul>
<li>Öffne eine Skizze. Jedes Feld mit gestricheltem Rand ist antippbar und erklärt den Begriff.</li>
<li>Unter jeder Skizze steht eine Frage für die Gruppe, die Lösung lässt sich aufdecken. Dazu gibt es Beispielfragen für die Praxis.</li>
<li>Das Glossar sammelt alle Begriffe alphabetisch mit Quellen, das Quiz fragt die Skizzen ab.</li>
<li>Symbol Projektor: stellt die Darstellung in drei Stufen größer (Beamer). Die Zahl zeigt die Stufe.</li>
<li>Symbol Pfeile: passt die Skizze der Fensterhöhe an, sodass sie ganz sichtbar ist. Ein zweiter Tipp nutzt die volle Breite, dann scrollst du.</li>
<li>Symbol Markierung: zeigt oder verbirgt auf den Skizzen die gestrichelten Hotspots, hinter denen Erklärungen und Links liegen.</li>
<li>Symbol Ebenen: schaltet die Vertiefung zu. Dann erscheinen unter jeder Skizze die Begriffe mit Erklärung und die Beispielfragen für die Praxis.</li></ul></div>'''
cards = ''
for cid, ctitle, ns in CHAPTERS:
    cards += f'<section class="card"><h2>{E(ctitle)}</h2><div class="thumbs">' + ''.join(
        f'<a class="thumb" href="#img-{n}" data-go><img alt="" src="{th_uri[n]}"><span><b>{n:02d}</b> {E(SK[n]["short"])}</span></a>' for n in ns) + '</div></section>'
home = (f'<section class="view" id="v-home" data-title="Start">\n<h1>'+E(M['titel'])+'</h1>\n'
        f'<p class="lead">Interaktive Skizzenmappe zum Seminar bei '+E(M['kunde_kurz'])+', '+E(M['termin'])+', '+E(M['ort'])+f'.</p>\n{howto}\n{cards}</section>\n')

# ---------- Skizzen-Views ----------
order = [n for _, _, ns in CHAPTERS for n in ns]
chap_of = {n: (ct) for _, ct, ns in CHAPTERS for n in ns}
def pn(n):
    i = order.index(n); a = ''
    if i > 0: a += f'<a href="#img-{order[i-1]}" data-nav="img-{order[i-1]}" class="btn">‹ Vorherige</a>'
    if i < len(order)-1: a += f'<a href="#img-{order[i+1]}" data-nav="img-{order[i+1]}" class="btn">Nächste ›</a>'
    return f'<div class="pn">{a}</div>'
views = ''
for n in order:
    s = SK[n]
    chips = ''.join(f'<button type="button" class="chip" data-term="{t}">{E(T[t][0])}</button>' for t in s['chips'])
    hs = ''.join(f'<button type="button" class="hs" style="left:{x:.3f}%;top:{y:.3f}%;width:{w:.3f}%;height:{h:.3f}%" data-term="{t}" aria-label="{E(T[t][0])}"></button>' for x, y, w, h, t in s['hs'])
    dfl = ''.join(f'<li><button type="button" class="dl" data-term="{t}"><b>{E(T[t][0])}</b></button>: {E(T[t][1])}</li>' for t in s['chips'])
    ex = ''.join(f'<li>{E(e)}</li>' for e in s['ex'])
    views += f'''<section class="view" id="v-img-{n}" data-title="Skizze {n}: {E(s['short'])}" hidden>
<p class="crumb">Kapitel {E(chap_of[n])} · Skizze {n}</p>
<h1>{E(s['title'])}</h1>
{pn(n)}
<p class="sum">{E(s['sum'])}</p>
<div class="chips"><span class="cl">Begriffe auf der Skizze:</span>{chips}</div>
<div class="sk" style="--ar:{AR[n]}"><img src="{sk_uri[n]}" alt="{E(s['title'])}">{hs}</div>
<div class="slb deep"><h3>Begriffe im Überblick</h3><ul class="dfl">{dfl}</ul></div>
<div class="gq"><h2>Frage an die Gruppe</h2>
<p class="qt">{E(s['q'])}</p>
<button type="button" class="reveal" aria-expanded="false"><span class="s1">Lösung zeigen</span><span class="s2" hidden>Lösung ausblenden</span></button>
<div class="sol" hidden><b>Lösung:</b> {E(s['sol'])}</div>
<div class="deep"><h3>Beispielfragen für die Praxis</h3><ul class="ex">{ex}</ul></div></div>
{pn(n)}
</section>
'''

# ---------- Glossar ----------
def key(name):
    k = name.lower().replace('ä','a').replace('ö','o').replace('ü','u').replace('ß','ss')
    return re.sub(r'[^a-z0-9 ]', '', k)
terms_sorted = sorted(T.items(), key=lambda kv: key(kv[1][0]))
letters = sorted({key(v[0])[0].upper() for _, v in terms_sorted})
letter_nav = ' '.join(f'<a href="#gl-{l}" class="letter" data-letter="{l}">{l}</a>' for l in letters)
gl = f'<section class="view" id="v-glossar" data-title="Glossar" hidden>\n<h1>Glossar</h1>\n<p class="lead">Alle Begriffe der Skizzen, alphabetisch. Ein Klick öffnet Erklärung, Quellen und die Skizzen, auf denen der Begriff vorkommt.</p>\n<p class="letters">{letter_nav}</p>\n'
cur = None
for tid, (name, d, srcs) in terms_sorted:
    L = key(name)[0].upper()
    if L != cur:
        if cur: gl += '</dl>'
        gl += f'<h2 class="gl-l" id="gl-{L}">{L}</h2><dl>'; cur = L
    gl += f'<dt><a href="#term-{tid}" data-go>{E(name)}</a></dt><dd>{E(d)}</dd>'
gl += '</dl></section>\n'

def srcli(k):
    t, u, paid = SRC[k]
    return f'<li><a href="{u}" target="_blank" rel="noopener">{E(t)}</a>' + ('<span class="acc k">kostenpflichtig</span>' if paid else '') + '</li>'
tv = ''
for tid, (name, d, srcs) in terms_sorted:
    s_html = f'<div class="t-srcbox"><h2>Quellen</h2><ul class="t-src">{"".join(srcli(k) for k in srcs)}</ul></div>\n' if srcs else ''
    oc = ''.join(f'<li><a href="#img-{n}" data-go>Skizze {n}: {E(SK[n]["short"])}</a></li>' for n in sorted(occ[tid]))
    tv += f'''<section class="view" id="v-term-{tid}" data-title="{E(name)}" hidden>
<p class="crumb">Begriff</p>
<h1 class="t-name">{E(name)}</h1>
<p class="t-def">{E(d)}</p>
{s_html}<div class="t-occ"><h2>Vorkommen in den Skizzen</h2><ul>{oc}</ul></div>
</section>
'''

# ---------- Quiz ----------
nq = len(QUIZ); qh = ''
for i, (sn, (cx, cy, cw, ch), frage, ok, wrong, pos, expl) in enumerate(QUIZ):
    im = Image.open(os.path.join(WORK,'img',f's{sn}.jpg')); W, H = im.size
    box = (int(W*cx/100), int(H*cy/100), int(W*(cx+cw)/100), int(H*(cy+ch)/100))
    crop = im.crop(box);
    if crop.width > 900: crop = crop.resize((900, round(crop.height*900/crop.width)), Image.LANCZOS)
    uri = b64(jpg_bytes(crop, 78), 'image/jpeg')
    opts = list(wrong); opts.insert(pos, ok)
    ob = ''.join(f'<button type="button" class="opt" data-ok="{1 if o == ok else 0}"><span class="mk" aria-hidden="true"></span>{E(o)}</button>' for o in opts)
    last = i == nq-1
    qh += f'''<div class="q" data-i="{i}"{' hidden' if i else ''}>
<p class="qc">Frage {i+1} von {nq}</p>
<img class="qimg" src="{uri}" alt="Ausschnitt aus Skizze {sn}">
<p class="qt">{E(frage)}</p>
<div class="opts">{ob}</div>
<div class="fb" hidden><p class="fb-ok" hidden><b>✔ Richtig.</b></p><p class="fb-no" hidden><b>✘ Nicht ganz.</b></p>
<p><b>Richtig ist:</b> {E(ok)}</p><p>{E(expl)}</p></div>
<div class="qnav"><button type="button" class="btn qprev"{' disabled' if i == 0 else ''}>‹ Zurück</button><button type="button" class="btn qnext">{'Auswertung ›' if last else 'Weiter ›'}</button></div>
</div>
'''
quiz = f'''<section class="view" id="v-quiz" data-title="Quiz" hidden>
<h1>Quiz zu den Skizzen</h1>
<p class="lead">Ein Ausschnitt, eine Frage. Nach der Antwort siehst du die richtige Lösung mit Erklärung und gehst selbst weiter.</p>
<div id="quizbox">{qh}<div class="qres" hidden><h2>Auswertung</h2><p class="score"><span id="qscore">0</span> / {nq}</p><button type="button" class="btn" id="qrestart">Noch einmal</button></div></div>
</section>
'''

# ---------- Quellen ----------
used = [k for k in SRC if any(k in v[2] for v in T.values())]
free = ''.join(srcli(k) for k in used if not SRC[k][2]); paid = ''.join(srcli(k) for k in used if SRC[k][2])
quellen = f'''<section class="view" id="v-quellen" data-title="Quellen" hidden>
<h1>Quellen</h1>
<p class="lead">Die Definitionen im Glossar stützen sich auf diese Werke und Seiten. Die Skizzen selbst stammen aus dem Seminar von Michaela Kühn. Begriffe ohne Quellenangabe sind Fachwissen aus dem Seminar.</p>
<div class="srcgrp"><h2>Öffentlich zugänglich</h2><ul class="srcs">{free}</ul></div>
<div class="srcgrp"><h2>Kostenpflichtig oder nur für Mitglieder</h2><ul class="srcs">{paid}</ul></div>
</section>
'''

# ---------- Footer / Pop ----------
foot = f'''<footer class="foot">
<div class="foot-txt">
<p><b>© 2026 Michaela Kühn · Visuelle Lernreisen</b> · Alle Rechte vorbehalten. Skizzen, Texte und Aufbau dieser Mappe sind urheberrechtlich geschützt. Weitergabe, Vervielfältigung und Veröffentlichung nur mit schriftlicher Zustimmung.</p>
<p class="seminar">Seminar „{E(M['titel'])}“, {E(M['kunde_kurz'])}, {E(M['termin'])}, {E(M['ort'])}</p>
<p class="tm">{E(M['marken_footer'])}</p>
</div>
<div class="logo-slot tile"><img id="kundeLogo" alt="{E(M['kunde_lang'])}" src="{kunde_logo}"></div>
</footer>
'''
pop = TPL[TPL.find('<div id="pop"'):TPL.find('<script>')]

out = (HEAD + css + '\n</head>\n' + body_start + noscript + '\n<main id="main" tabindex="-1">\n<div id="backbar" hidden><button type="button" id="backbtn" class="btn"></button></div>\n'
       + home + views + gl + tv + quiz + quellen + foot + '</main>\n' + pop + script + '\n</body></html>\n')
chk=out.replace('Haufe Akademie: Das magische','').replace('haufe-akademie.de','')
for _k,_v in SRC.items(): chk=chk.replace(_v[0],'').replace(_v[1],'')   # echte Quellen (auch von Haufe) sind erlaubt
assert 'Haufe' not in chk and 'haufe' not in chk.lower().replace('haufe-akademie',''), [m.start() for m in re.finditer('haufe',chk.lower())][:5]
assert not re.search(r'#6F01F5|#2B0766|#DCC8FF|Folien',out), re.findall(r'.{30}(?:#6F01F5|#2B0766|#DCC8FF|Folien).{20}',out)[:5]
open(os.path.join(WORK,OUTNAME), 'w', encoding='utf-8').write(out)
print('OK', len(out)//1024, 'KB;', len(T), 'Begriffe;', nq, 'Quizfragen')
