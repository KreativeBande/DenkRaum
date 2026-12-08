---
name: fp-skizzenmappe
description: Mit /fp starten. Stellt Fragen (Kunde, Termin, Thema, Ort, Dozent, Quellen, Logo, Kundenvorlage) und baut aus Fotos oder einem PDF mit Seminar-Skizzen beides: interaktive HTML-Skizzenmappe und PowerPoint-Fotoprotokoll in Kundenvorlage.
---

# /fp: Skizzenmappe (visuelles Fotoprotokoll)

Michaela gibt `/fp` ein. Du führst den Prozess aus: Fragen, bauen, testen, als lauffähige HTML-Datei zeigen. Nicht zu verwechseln mit dem Skill `fotoprotokoll` (Ergebnisprotokoll von Flipcharts).

## Im Paket
- `assets/template.html`: Vorlage (CSS, JavaScript, Markup), Bilder durch Platzhalter ersetzt
- `assets/comic.uri`: Comic-Logo (Base64) für oben rechts
- `scripts/build.py`: baut die Mappe aus `content.py` und den Bildern
- `assets/template.pptx`: PowerPoint-Vorlage (Master mit Kopf- und Fußzeile, Titelfolie)
- `scripts/build_pptx.py`: spielt die Fotos in Michaelas eigene PowerPoint-Vorlage (ohne Kundenvorlage)
- `scripts/build_pptx_kunde.py`: spielt die Fotos in die PowerPoint-VORLAGE DES KUNDEN (Titelfolie, Master, Logo bleiben)
- `scripts/pdf_to_img.py`: zerlegt ein PDF mit Fotos (bis ca. 40 Seiten) in `W/img/s1.jpg … sN.jpg`
- `scripts/test.py`: Browsertest (Playwright, `/usr/bin/google-chrome`)
- `references/content_beispiel_daw.py`: komplettes Beispiel (DAW, 8 Skizzen, 75 Begriffe, 12 Quizfragen)
- `references/content_beispiel_ibo.py`: Beispiel IBO (12 Skizzen, 110 Begriffe, Kundenvorlage, helle Logo-Kachel)

## 0. Ausgabe wählen
Standard: BEIDE Ausgaben in einem Durchlauf (HTML-Skizzenmappe und PowerPoint), mit denselben Kundenfarben. Die PowerPoint zuerst liefern (schnell), die HTML-Mappe danach; beides nur als Entwurf zeigen, nichts ins Repo.
Frage zuerst: HTML-Skizzenmappe, PowerPoint-Fotoprotokoll oder beides? Ohne Angabe beides anbieten. Die PowerPoint-Variante braucht nur Fotos, Termin und Ort (Abschnitt „PowerPoint“ unten).

## Fotos als PDF (wenn mehr als 20 Bilder)
Michaela kann pro Nachricht nur 20 Bilder hochladen, manchmal hat sie bis zu 40. Dann schickt sie ein PDF (eine Seite je Foto, Reihenfolge = Seitenreihenfolge; ggf. mehrere PDFs). Nach dem Upload: `python3 -I scripts/pdf_to_img.py datei.pdf W` legt `W/img/s1.jpg … sN.jpg` an. Hat jede Seite genau ein Bild, bleibt das Original erhalten, sonst werden die Seiten mit 150 dpi gerendert. Danach weiter wie üblich; die Vorstellungsrunde (Namen) aussortieren und `s`-Nummern lückenlos neu vergeben. Bei mehreren PDFs nacheinander einlesen und fortlaufend nummerieren (zweiter Aufruf in einen Unterordner, dann umbenennen).

## 1. Fragen (kurz, Deutsch, nur was fehlt)
Michaela tippt die Antworten direkt in den Chat (Formularfelder haben Antworten vertauscht).
1. Kunde
2. Termin (Jahr bestätigen lassen)
3. Thema / Seminartitel
4. Ort (online oder Stadt)
5. Dozent (Standard: Michaela Kühn)
6. Quellen und Marken (z. B. PMBOK®/PMI®, BABOK®, IREB®), nur wenn im Seminar vorkommend
7. Kundenvorlage (.pptx/.potx) vorhanden? Dann gilt sie für die PowerPoint, Logo und Farben für die HTML-Mappe daraus ableiten (Logo: Folie als Bild rendern, 300 dpi, zuschneiden).
8. E-Mail für die Titelfolie (Standard mk@michaela-kuehn.de)
9. Kundenlogo (Bild) und Fotos der Skizzen anhängen
Nichts erfinden (Thema, Ort, Dozent). Fehlendes nachfragen.

## 2. Immer geltende Regeln
- Foto der Vorstellungsrunde (Namen) ist immer raus.
- Farben aus dem Kundenlogo (PIL, dominante Farben, WCAG): dunkelste Farbe = Navigation; `text` (Buttons, Links) mind. 4,5:1 auf Weiß; `akzent` nur dekorativ; `hell` und `flaeche` als helle Flächen. Werte in `PALETTE` in `content.py`.
- Oben rechts Comic-Logo, Link https://www.michaela-kuehn.com (.com).
- Navigation immer links. Glossar immer alphabetisch (macht build.py).
- Nie vorhandene Visualisierungen entfernen.
- Sprünge landen mit sichtbarer Überschrift und Erklärung, immer mit „← Zurück zu: …“ (Template-JS).
- Pro Skizze: Gruppenfrage mit Lösung und Beispielfragen für die Praxis.
- Quellen nur mit geprüftem Link (Web-Suche). Ohne geprüfte Quelle: kein Link, als Fachwissen aus dem Seminar lassen und melden.
- Hinweis auf fremde Rechte (Folien anderer) nur, wenn ein anderer Dozent benannt ist. Bei Michaela entfällt er; Folien-Bezug nur, wenn es Folien gibt (im Template manuell ergänzen).

## 3. Ablauf
1. Arbeitsordner anlegen (Fotos einzeln oder per PDF, siehe oben): `W/img/s1.jpg … sN.jpg` (Skizzen, auf ca. 1700 px Breite verkleinert, JPEG q≈80) und `W/img/logo.png` (Kundenlogo).
2. Farben aus dem Logo bestimmen.
3. Jede Skizze mit 10-%-Raster ansehen (PIL, rote Linien), Begriffe und Hotspot-Positionen (x, y, w, h in %) bestimmen.
4. `W/content.py` aus `references/content_beispiel_daw.py` ableiten: `PALETTE`, `META`, `CHAPTERS`, `SK`, `SRC`, `T`, `QUIZ`. Hotspots verweisen nur auf vorhandene Begriffe, jeder Begriff kommt mindestens einmal vor, richtige Quizantwort an wechselnder Position.
5. `python3 -I scripts/build.py W` erzeugt die HTML-Datei in `W`.
6. `python3 -I scripts/test.py x W/<datei>.html W/shots` prüft alle Ansichten, Popup, Zurück, Lösung, Beamer, Quiz, Konsolenfehler und erzeugt Screenshots (Hotspots und Footer ansehen).
7. Mappe mit SendUserFile (render) zeigen, Dateiname nur Buchstaben, Ziffern, Bindestrich. Erst nach dem OK ins Repo (Register, Kacheln, PR).
8. Am Ende melden: was enthalten ist, was unsicher war (unklare Handschrift, Deutungen, fehlende Quellenlinks).

## Footer und Urheberrecht (macht build.py aus META)
© Zeile, Seminarbox in Kundenfarben („Seminar „Titel“, Kunde, Datum, Ort“), Markenhinweis nur für genannte Quellen, Kundenlogo rechts auf Kachel in der Navigationsfarbe. Gleiche Angaben im Kopf-Kommentar und in den Meta-Tags.

## PowerPoint in der Kundenvorlage
`python3 -I scripts/build_pptx_kunde.py VORLAGE.pptx W AUSGABE.pptx "Titelzeile1|Titelzeile2" "Trainerin" "Datum" "Email" [Bildlayout]` behält Titelfolie (Texte werden ersetzt), Master und Logo, löscht alle anderen Vorlagenfolien und legt je Foto eine Folie im Bildlayout an (Standard `10_Notizen`; die Bildbox wird von der ersten Vorlagenfolie mit diesem Layout übernommen). Vorher Vorlage ansehen (soffice → pdftoppm), passendes Layout und die Läufe der Titelfolie prüfen. Danach rendern und Folien ansehen. Beim Logo der HTML-Mappe: `PALETTE['kachel']` auf `#FFFFFF` setzen, wenn das Logo dunkle Teile hat.

## PowerPoint-Fotoprotokoll (eigene Vorlage)
Vorlage: Michaelas „Visuelles Fotoprotokoll“ (Titelfolie mit Titelbild und Angaben, danach eine Folie pro Foto, Kopfzeile Michaela Kühn mit Comicfiguren und Fußzeile im Master).
1. Vorstellungsrunde raus. Fotos der Reihe nach als `W/img/s1.jpg … sN.jpg` ablegen: s1 = Titelbild (z. B. die Zeichnung zum Thema), s2… = je eine Folie. Reihenfolge mit Michaela abstimmen, wenn unklar.
2. `python3 -I scripts/build_pptx.py W "<Termin>" "<Ort>" ["<Trainerin>"] ["<Kontakt>"]` erzeugt `W/Fotoprotokoll.pptx`. Standard: Trainerin Michaela Kühn, Kontakt mk@michaela-kuehn.de.
3. Prüfen: mit soffice nach PDF und einige Folien ansehen. Bilder sind zentriert und ohne Verzerrung eingepasst.
4. Dateiname z. B. `Datum-Kunde-Thema-Fotoprotokoll.pptx` (nur Buchstaben, Ziffern, Bindestrich), mit SendUserFile liefern.
5. Fußzeile steht im Master („© Pragmatisches und visuelles Projektmanagement | …“). Ändert sich das Thema, den Master-Text in `assets/template.pptx` anpassen oder Michaela fragen.
