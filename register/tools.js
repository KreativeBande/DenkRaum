/*
 * DenkRaum Tool-Register — führende Quelle für alle Angaben ÜBER die Tools.
 * Pflege-Regeln und Feldbeschreibung: register/README.md
 * Als Skript-Datei (nicht .json), damit sie auch offline per file:// lädt.
 */
window.DENKRAUM_REGISTER = {
  "stand": "2026-12-08",
  "denkraeume": [
    {
      "id": "moeglichkeit",
      "icon": "💡",
      "name": "Horizontraum",
      "leitfrage": "Impuls wahrnehmen",
      "name_en": "Horizon room",
      "leitfrage_en": "Perceive the impulse"
    },
    {
      "id": "analyse",
      "icon": "🔍",
      "name": "Analyseraum",
      "leitfrage": "Warum verstehen",
      "name_en": "Analysis room",
      "leitfrage_en": "Understand the why"
    },
    {
      "id": "loesung",
      "icon": "🎯",
      "name": "Lösungsraum",
      "leitfrage": "Was definieren",
      "name_en": "Solution room",
      "leitfrage_en": "Define the what"
    },
    {
      "id": "umsetzung",
      "icon": "⚙️",
      "name": "Umsetzungsraum",
      "leitfrage": "Wie realisieren",
      "name_en": "Implementation room",
      "leitfrage_en": "Realise the how"
    },
    {
      "id": "stoer",
      "icon": "🚨",
      "name": "Störraum",
      "leitfrage": "Was verändert sich",
      "name_en": "Disruption room",
      "leitfrage_en": "What changes"
    },
    {
      "id": "rundreise",
      "icon": "🔄",
      "name": "Rundreise",
      "leitfrage": "Führt durch alle fünf Räume",
      "name_en": "Round trip",
      "leitfrage_en": "Leads through all five rooms"
    },
    {
      "id": "basislager",
      "icon": "🏕️",
      "name": "Basislager",
      "leitfrage": "Nachschlagen, Fallwelten, Prüfungsvorbereitung",
      "name_en": "Base camp",
      "leitfrage_en": "Reference works, case worlds, exam preparation"
    }
  ],
  "faeden": [
    {
      "id": "re",
      "name": "Requirements Engineering",
      "name_en": "Requirements engineering"
    },
    {
      "id": "ba",
      "name": "Business-Analyse",
      "name_en": "Business analysis"
    },
    {
      "id": "ki",
      "name": "KI & Prompting",
      "name_en": "AI & prompting"
    },
    {
      "id": "pm",
      "name": "Agil & Projektmanagement",
      "name_en": "Agile & project management"
    }
  ],
  "seminare": [
    {
      "nr": "9368",
      "kurz": "RE · Moderne Anforderungsanalyse",
      "titel": "Requirements Engineering: Moderne Anforderungsanalyse für die IT",
      "datei": "kurse/requirements-engineering-it.html",
      "kurz_en": "RE · Modern requirements analysis"
    },
    {
      "nr": "31693",
      "kurz": "RE · Projekte erfolgreich starten",
      "titel": "Requirements Engineering: Projekte erfolgreich starten",
      "datei": "kurse/requirements-engineering-projekte-starten.html",
      "kurz_en": "RE · Starting projects successfully"
    },
    {
      "nr": "3744",
      "kurz": "Agile Business Analyst:in",
      "titel": "Der:Die Agile Business Analyst:in",
      "datei": "kurse/agile-business-analyst.html",
      "kurz_en": "Agile business analyst"
    },
    {
      "nr": "41851",
      "kurz": "KI-Prompting in RE & BA",
      "titel": "KI-Prompting im Requirements Engineering und in der Business Analyse",
      "datei": "kurse/ki-prompting-re-ba.html",
      "kurz_en": "AI prompting in RE & BA"
    },
    {
      "nr": "8932",
      "kurz": "PM Basiswissen",
      "titel": "Projektmanagement Basiswissen",
      "datei": "kurse/projektmanagement-basiswissen.html",
      "kurz_en": "PM basics"
    },
    {
      "nr": "5453",
      "kurz": "Kleinere Projekte",
      "titel": "Handwerkszeug für kleinere Projekte",
      "datei": "kurse/handwerkszeug-kleinere-projekte.html",
      "kurz_en": "Smaller projects"
    },
    {
      "nr": "34000",
      "kurz": "Agile Projekte aufsetzen",
      "titel": "Agile Projekte richtig aufsetzen und steuern",
      "datei": "kurse/agile-projekte-aufsetzen.html",
      "kurz_en": "Setting up agile projects"
    },
    {
      "nr": "3525",
      "kurz": "Agiles PM für Fortgeschrittene",
      "titel": "Agiles Projektmanagement für Fortgeschrittene",
      "datei": "kurse/agiles-pm-fortgeschrittene.html",
      "kurz_en": "Advanced agile PM"
    },
    {
      "nr": "2929",
      "kurz": "Hybrides PM II",
      "titel": "Hybrides Projektmanagement II",
      "datei": "kurse/hybrides-projektmanagement-2.html",
      "kurz_en": "Hybrid PM II"
    },
    {
      "nr": "34002",
      "kurz": "OKR · Agiles Teammanagement",
      "titel": "Objectives and Key Results: Agiles Teammanagement",
      "datei": "kurse/okr-agiles-teammanagement.html",
      "kurz_en": "OKR · Agile team management"
    }
  ],
  "tools": [
    {
      "id": "agile-project-maturity-navigator",
      "datei": "tools/agile-project-maturity-navigator.html",
      "titel": "Agile Project Maturity Navigator",
      "kurztitel": "Agile Maturity Navigator",
      "kurz": "Growth Wheel × Reifegrad: Ein interaktives 4-Sektoren-Rad (Menschen, Kultur, Prozess, Organisation + „Kenne dich selbst\") zeigt, wo ein Projekt wirken muss; sechs Reifegradspuren mit je fünf Stufen zeigen, wie souverän es dort bereits handelt. Zusätzlich: 12 Praxisprobleme mit direkter Diagnose zur passenden Spur.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Agilität",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas",
        "Demonstrator"
      ],
      "denkraum": "analyse",
      "faeden": [
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "3525",
        "2929",
        "34002"
      ],
      "einsatzkontext": [
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [],
      "standards": [
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-31",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Mehr Meetings machen uns noch nicht agil",
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/okr-kaskade.html",
        "tools/pmp-eco-kombitool.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ai-engineering-studio",
      "datei": "tools/ai-engineering-studio.html",
      "titel": "AI Engineering Studio",
      "kurztitel": "AI Engineering Studio",
      "kurz": "Sieben Module vom Unterschied zwischen GPT, Agent und Multi-Agent-System bis zur Live-Simulation eines Requirements Agent: Agentenrollen bauen, Workflows verketten, Werkzeuge zuschalten, Freigabepunkte setzen, Governance-Leitplanken klären — durchgehend am Fall der digitalen Studierendenakte.",
      "rubrik": "KI Tools",
      "bereich": "KI-Systeme bauen & steuern",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Hochschule Nordwest"
      ],
      "themen": [
        "KI-Governance"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-02",
        "auditZeileImTool": "03.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/cpmai-prozess-board.html",
        "tools/vom-prompt-zum-agenten.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ai-governance-framework",
      "datei": "tools/ai-governance-framework.html",
      "titel": "AI Governance Framework",
      "kurztitel": "AI Governance Framework",
      "kurz": "Workshop-Canvas mit zwölf Bausteinen, um für ein Unternehmen einen eigenen Governance-Rahmen für KI-Systeme zu skizzieren — von Geltungsbereich und Rollen über die Risikoklassifikation nach EU AI Act bis zu Human Oversight, Monitoring und Schulung. Optional vier bekannte Szenarien wählbar, die Feld für Feld ein Beispiel einblenden. Jedes Feld mit Leitfrage, Eingaben bleiben im Browser gespeichert.",
      "rubrik": "KI Tools",
      "bereich": "Governance, Recht & Sicherheit",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas"
      ],
      "denkraum": "stoer",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Governance"
      ],
      "standards": [
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-19",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/eu-ai-act-framework.html",
        "tools/guardrails-governance-assurance.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ai4re-quizzmaschine",
      "datei": "tools/ai4re-quizzmaschine.html",
      "titel": "AI4RE Quizzmaschine",
      "kurztitel": "AI4RE Quizzmaschine",
      "kurz": "Lernsimulator zur IREB AI4RE Micro-Credential Prüfungsvorbereitung: Cockpit mit Fortschritt pro Wissensgebiet, Lernmodus mit Sofort-Erklärung, zeitlimitierter Prüfungsmodus, Szenario-Trainer, Terminologie-Karten und eine persönliche Fehlerliste — über AI Basics, LLMs, Prompting, Risiken und RE Use Cases hinweg.",
      "rubrik": "KI Tools",
      "bereich": "KI-Systeme bauen & steuern",
      "aufStartseite": true,
      "zweck": [
        "Prüfungsvorbereitung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "ki",
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "Prompting",
        "KI-Modelle",
        "Prüfungsvorbereitung"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": "09.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": null,
      "verwandt": [
        "tools/cpmai-prozess-board.html",
        "tools/vom-prompt-zum-agenten.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "anforderungsboard-iso",
      "datei": "tools/anforderungsboard-iso.html",
      "titel": "Anforderungs-Board · ISO 25010 & ISO 27001",
      "kurztitel": "Anforderungs-Board ISO",
      "kurz": "Klassifiziert 17 Anforderungskarten aus einem Kundenportal-Fall live nach FA, NFR (ISO/IEC 25010:2023), ISMS-Maßnahme (ISO/IEC 27001:2022 Anhang A) oder Normvorgabe — inklusive einer bewussten Falle (Norm vs. risikobasierte Maßnahme) und Live-Dashboard.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "ISO & Compliance",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "ISO 25010"
      ],
      "standards": [
        "ISO 25010:2023",
        "ISO 27001:2022"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-13",
        "auditZeileImTool": "03.08.2026",
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/fa-nfa-rollen-spuren.html",
        "tools/iso-25010-kompendium.html",
        "tools/re-waschmaschine.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "anforderungsreise",
      "datei": "tools/anforderungsreise.html",
      "titel": "Anforderungs-Reise durch die Räume (Lindenfeld Lunch)",
      "kurztitel": "Anforderungs-Reise",
      "kurz": "Ein Demo-Tool am Fall Lindenfeld Lunch: Eine einzelne Anforderung wandert vom Horizontraum bis in den Testraum: Idee mit Geschäftsziel GZ-1 bis GZ-4 → Problem → Lösung mit FA/NFA und User Story → Messkriterien/Grenzwerte → Testfälle. Drei Beispiele aus dem Case (Lieferung ins Büro, Allergene, Lohnabzug), am Ende ein exportierbares Reise-Log.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "FA/NFA",
        "User Story",
        "Akzeptanzkriterien",
        "Testfälle",
        "Rückverfolgbarkeit"
      ],
      "standards": [
        "ISO 25010:2023",
        "IREB",
        "ISTQB"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1–K22 geprüft. Seit 10.11.2026: Fallwelt Lindenfeld Lunch, Comic entfernt, Schrift-Ebenen als Variablen, Beamer vierstufig, Footer mit vier Boxen plus Glossar, Sprecher-Skript."
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-re-case-lindenfeld-lunch.html",
        "tools/lindenfeld-lunch-steckbrief.html",
        "tools/iso-25010-kompendium.html",
        "tools/user-story-puzzle.html"
      ],
      "geprueft": false,
      "notiz": "Fünfter Raum heißt im Tool weiterhin Testraum (nicht Störraum wie im Denkräume OS); bewusst unverändert, Entscheidung offen."
    },
    {
      "id": "ba-lifecycle-lernreise",
      "datei": "tools/ba-lifecycle-lernreise.html",
      "titel": "🧭 BA-Lifecycle-Lernreise",
      "kurztitel": "BA-Lifecycle-Lernreise",
      "kurz": "Die sechs Wissensbereiche des BABOK® Guide v3 als Stationenweg — dieselbe Struktur, drei völlig unterschiedliche Fälle (Hochrisiko-KI-Recruiting, Verwaltungsdigitalisierung, agiler Börsenhandel). Je Station fünf Artefakte (eines je BABOK-Teilaufgabe), Klassisch-vs.-Agil-Vergleich, Dokumenten-Glossar und Traceability-Faden über alle sechs Stationen.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "2929"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Hochschule Nordwest",
        "NovaTrade Pulse"
      ],
      "themen": [
        "Lebenszyklus"
      ],
      "standards": [
        "BABOK",
        "IREB",
        "PMBOK",
        "IEEE 29148",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-22",
        "auditZeileImTool": "22.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/ba-steckbrief-business-case.html",
        "tools/babok-kompendium.html",
        "tools/hochschule-nordwest-steckbrief.html",
        "tools/novatrade-pulse-steckbrief.html",
        "tools/priorisierungslabor.html",
        "tools/talentmatch-ai-sufficiency-gate.html",
        "tools/user-story-puzzle.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ba-rollenwandel-explorer",
      "datei": "tools/ba-rollenwandel-explorer.html",
      "titel": "BA-Rollenwandel-Explorer",
      "kurztitel": "BA-Rollenwandel-Explorer",
      "kurz": "Vom Anforderungssammler zum Value Architect: die neue Rolle des Business Analysts nach IREB & IIBA (2026) entlang eines 6-Stufen-Modells (WARUM → WARUM GENAU → WAS → WIE → STÖRUNGEN → WIRKUNG), erfahrbar am Fallbeispiel Talent Match AI / Vantera Systemtechnik GmbH mit Ela, Lars, Petra und Herrn Bachmeier — jede Stufe zusätzlich mit realen Artefakten aus dem internen RE/BA-Trainingsprojekt TMAI vertieft.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "KI-Modelle"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-09",
        "auditZeileImTool": "09.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ba-lifecycle-lernreise.html",
        "tools/ba-steckbrief-business-case.html",
        "tools/babok-kompendium.html",
        "tools/fallstudie-qualitaetssystem.html",
        "tools/ki-architektur-glossar-reba.html",
        "tools/priorisierungslabor.html",
        "tools/re-ba/knowledge-zoom-navigator-re-ba.html",
        "tools/talentmatch-ml-paradigmen.html",
        "tools/vantera-talentmatch-steckbrief.html",
        "tools/ba-auspraegungen.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ba-steckbrief-business-case",
      "datei": "tools/ba-steckbrief-business-case.html",
      "titel": "BA-Steckbrief & Business Case",
      "kurztitel": "BA-Steckbrief & Business Case",
      "kurz": "Zwei Reiter: ein ausfüllbarer Selbstreflexions-Steckbrief zu unterschiedlichen BA-Rollentypen (IT/Systemanalyse, Agile, Fachbereich, Regulatory/Risk) mit Musterlösung, plus ein quantifizierter Vorher/Nachher-Business-Case zum Wertbeitrag des BA — am Fallbeispiel Velaris Clearing AG (fiktives Clearinghaus, EMIR/REMIT-Kontext).",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Velaris Clearing"
      ],
      "themen": [],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-01",
        "auditZeileImTool": "01.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-lifecycle-lernreise.html",
        "tools/ba-rollenwandel-explorer.html",
        "tools/babok-kompendium.html",
        "tools/ba-auspraegungen.html"
      ],
      "geprueft": false,
      "notiz": "Sketchnote zum Business Case im Reiter Business Case (22.10.2026, eigener Bild-Zoom, Alt-Text DE/EN)."
    },
    {
      "id": "babok-kompendium",
      "datei": "tools/babok-kompendium.html",
      "titel": "BABOK® Kompendium",
      "kurztitel": "BABOK® Kompendium",
      "kurz": "Nachschlagewerk zu den Kernaussagen des BABOK® Guide v3 (IIBA): sechs Wissensbereiche mit allen 30 Tasks (optional mit Input/Techniken/Output je Task), das BACCM-Kernkonzeptmodell, die vierstufige Anforderungsklassifikation inkl. Marmorkuchen-Prinzip, elf Stakeholder-Rollen, sechs Kompetenzkategorien, fünf Perspektiven und das 50-Techniken-Register — mit vollständigem Sprachumschalter Deutsch/Englisch.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "GPM-Konferenz"
      ],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [
        "Stakeholder"
      ],
      "standards": [
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-03",
        "auditZeileImTool": "03.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ba-lifecycle-lernreise.html",
        "tools/ba-rollenwandel-explorer.html",
        "tools/ba-steckbrief-business-case.html",
        "tools/ireb-kompendium.html",
        "tools/user-story-puzzle.html",
        "tools/ba-auspraegungen.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "bpmn-anwenderkompendium",
      "datei": "tools/bpmn-anwenderkompendium.html",
      "titel": "BPMN 2.0 in der Praxis",
      "kurztitel": "BPMN 2.0 in der Praxis",
      "kurz": "Anwender-Leitfaden zu BPMN 2.0.2 (ISO/IEC 19510): 7 Stationen zu Diagrammwahl, Scope/Detailtiefe, Modellierungsregeln, Pool/Swimlane, weiteren Artefakten, der Verortung von BPMN im Methodenkontext (PMP/PMBOK, BABOK, IREB, IPMA, LEAN, PM², PRINCE2, Scrum) und — neu — einem bebilderten Diagrammverzeichnis mit 14 Prozessdarstellungsformen als Inline-SVG-Skizze samt Typische-Tools-Angabe, inklusive EPK/EPC. Mit optionalem Vertiefungs-Toggle (kurz/voll) pro Station und verankert im Fallbeispiel TalentMatch AI.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "Prozessmodellierung",
        "KI-Modelle"
      ],
      "standards": [
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-23",
        "auditZeileImTool": "23.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/babok-kompendium.html",
        "tools/ireb-kompendium.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "chatbox-workflow-opener",
      "datei": "tools/chatbox-workflow-opener.html",
      "titel": "Von der Chatbox zum Workflow · Opener",
      "kurztitel": "Chatbox → Workflow (Opener)",
      "kurz": "Workshop-Einstieg: Basic Use (Prompt → Antwort → Schließen) im Kontrast zum Full Workflow mit sechs Stationen (Denken, Erinnern, Verbinden, Recherchieren, Bauen, Ausführen) — jede Station anklickbar mit Funktionsbeschreibung und RE/BA-Bezug.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Opener"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-19",
        "auditZeileImTool": "19.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ai-engineering-studio.html",
        "tools/vom-prompt-zum-agenten.html",
        "tools/vom-rateversuch-zur-belegten-antwort.html",
        "tools/vom-tool-chaos-zum-mcp-handshake.html",
        "tools/zettelkasten-prompt-engineering-re.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "claude-feature-navigator",
      "datei": "tools/claude-feature-navigator.html",
      "titel": "Claude-Feature-Navigator",
      "kurztitel": "Claude-Feature-Navigator",
      "kurz": "Sechs Bausteine des Claude-Ökosystems (Chat, Projects, Artifacts, Skills, Claude Code, Cowork) als Split-Screen-Navigator mit Analogie, typischem Einsatz, Anfänger-Fehler und RE/BA-Bezug, plus Szenario-Finder. Dazu ein zweites Modul: Begriffslexikon mit 40 Fachbegriffen rund um Claude, agentische KI und MCP, nach Kategorie und Volltext filterbar.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Modelle"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": null,
        "auditZeileImTool": "19.08.2026",
        "offen": "Formelles Audit steht aus."
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/chatbox-workflow-opener.html",
        "tools/ki-einsatzmuster-explorer.html",
        "tools/vom-prompt-zum-agenten.html",
        "tools/vom-tool-chaos-zum-mcp-handshake.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "cpmai-prozess-board",
      "datei": "tools/cpmai-prozess-board.html",
      "titel": "CPMAI-Prozess-Board",
      "kurztitel": "CPMAI-Prozess-Board",
      "kurz": "PMI-CPMAI™-Prüfungsvorbereitung: 21 Aufgaben-Karten rund um einen XYZ-Company-Chatbot per Drag-and-Drop den sechs CPMAI-Phasen zuordnen — von Business Understanding bis Model Operationalization, plus einer Querschnitts-Zone „Governance & Ethik\", die in jeder Phase gilt.",
      "rubrik": "KI Tools",
      "bereich": "KI-Systeme bauen & steuern",
      "aufStartseite": true,
      "zweck": [
        "Prüfungsvorbereitung",
        "Übung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "pm",
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Governance",
        "Prüfungsvorbereitung"
      ],
      "standards": [
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-01",
        "auditZeileImTool": "01.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ai-engineering-studio.html",
        "tools/ai4re-quizzmaschine.html",
        "tools/vom-prompt-zum-agenten.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "denkraeume-navigator",
      "datei": "tools/denkraeume-navigator.html",
      "titel": "Denkräume-Navigator",
      "kurztitel": "Denkräume-Navigator",
      "kurz": "Workshop-Moderationswerkzeug für Full-Day-Trainings: führt bewusst durch alle fünf Denkräume, mit fünf SCOPE-Dimensionen pro Raum und vier HALT-Fragen an jeder der vier Schleusen dazwischen. Entscheidungen wandern als Governance-Spur ins Souveränitäts-Ticket — per vorbefülltem Fallbeispiel oder live mit der Gruppe.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas",
        "Demonstrator"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": "Ganztag",
      "haufeSeminare": [
        "3744"
      ],
      "einsatzkontext": [
        "Workshop",
        "IT-Tage"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "KI-Governance"
      ],
      "standards": [
        "IREB",
        "ISO 25010:2023",
        "BABOK",
        "EU-CSF",
        "BSI C3A"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-22",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Die Abkürzung durch die Wand",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/denkraum_v3_adaptive_engine.html",
        "tools/okr-denkraum-check.html",
        "tools/talentmatch-ai-sufficiency-gate.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "denkraum_v3_adaptive_engine",
      "datei": "tools/denkraum_v3_adaptive_engine.html",
      "titel": "Adaptive Denkraum Engine",
      "kurztitel": "Adaptive Denkraum Engine",
      "kurz": "Eine interaktive Denkraum-App mit adaptiver Engine, die aus einer Problemstellung automatisch das passende Level, Denkmuster und die relevanten Räume ableitet. Am Ende steht ein klares Canvas mit Übersetzung, Werkzeugen, Normen und Handlungsempfehlungen.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Workshop-Canvas"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "31693"
      ],
      "einsatzkontext": [],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/anforderungsreise.html",
        "tools/fragenautomat.html",
        "tools/klarheits-sprint/index.html",
        "tools/denkraeume-navigator.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "der-eisberg-des-promptens",
      "datei": "tools/der-eisberg-des-promptens.html",
      "titel": "Der Eisberg des Promptens",
      "kurztitel": "Eisberg des Promptens",
      "kurz": "Drei Ebenen der KI-Steuerung als anklickbarer Split-Screen: von der sichtbaren Oberfläche (Frage tippen, Beispiel geben) über die Ebene, auf der IREB-Qualitätsmerkmale den eigentlichen Unterschied machen, bis zum Tiefenkörper aus wiederholbaren, governten Prozessen. Opener für Modul 2/3 der Prompt-Schule.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Opener"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851",
        "9368"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-10-02",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Oben tippen, unten klären",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/prompt-builder.html",
        "tools/vom-prompt-zum-agenten.html"
      ],
      "geprueft": false,
      "notiz": "02.10.2026: K21-Signatur-Fallback entfernt, Design-System-Tokens (Radius/Schatten) nachgezogen, Eisberg-Illustration mit Stichwort-Pills in die linke Spalte eingebaut (PR #177, gemergt). Nachtrag selber Tag: K20 (Sprach-Toggle DE/EN, data-i18n/data-en auf allen sichtbaren Textknoten inkl. aller vier Footer-Boxen) und K22 (Vertiefungs-Toggle, .vertiefung-block je Ebene) ergänzt — rechtes Panel dafür von dynamischem innerHTML-Aufbau auf drei statische Panels umgebaut. K22 ist für Opener-Tools eigentlich optional, auf Wunsch trotzdem umgesetzt."
    },
    {
      "id": "diagramm-kompass-re-ba",
      "datei": "tools/diagramm-kompass-re-ba.html",
      "titel": "Diagramm-Kompass für RE/BA",
      "kurztitel": "Diagramm-Kompass",
      "kurz": "12 Diagrammtypen (Bar Plot bis Bubble Chart), zugeordnet zu konkreten RE/BA-Fragen aus dem Projektalltag — mit Framework-Bezug zu IREB, BABOK® und PMBOK® sowie Beispielen aus der TalentMatch-AI-Fallstudie, filterbar nach fünf Phasen von Erhebung bis Tracking.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ba",
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "9368"
      ],
      "einsatzkontext": [],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "Prozessmodellierung"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-24",
        "auditZeileImTool": "24.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/iso-25010-kompendium.html",
        "tools/ki-architektur-glossar-reba.html",
        "tools/priorisierungslabor.html",
        "tools/vantera-talentmatch-steckbrief.html",
        "tools/excel-lab-re-ba.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ebike-anforderungssimulator",
      "datei": "tools/ebike-anforderungssimulator.html",
      "titel": "Anforderungssimulator: E-Bike-Beschaffung",
      "kurztitel": "E-Bike-Anforderungssimulator",
      "kurz": "Fünf Fachbereiche einer Kommune bringen Anforderungen zu einer E-Bike-Flotten-Beschaffung ein — jede Auswahl (inkl. nicht abwählbarer Norm-Mittel ⚖) wirkt live auf einen Schwellenwert-Rechner, der zeigt, wann das Vergabeverfahren von national (UVgO) zu EU-weit (GWB/VgV) kippt. Mit automatisch abgeleitetem Leistungsverzeichnis und editierbarer Wertungsmatrix.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [],
      "standards": [
        "IREB",
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-20",
        "auditZeileImTool": "20.07.2026",
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/anforderungsboard-iso.html",
        "tools/pflichtenheft-generator.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ein-fall-35-blickwinkel",
      "datei": "tools/ein-fall-35-blickwinkel.html",
      "titel": "Ein Fall, 35 Blickwinkel",
      "kurztitel": "Ein Fall, 35 Blickwinkel",
      "kurz": "Begleit-Tool zum Prozessmodellierungs-Kompendium: ein einziges, einfaches Fallbeispiel (Einführung eines digitalen Reklamationsportals) läuft durch alle 35 Diagrammarten hindurch — als Live-SVG statt fester Bildgrafik, damit auch die Diagrammbeschriftungen vollständig zweisprachig sind. Jede Ansicht benennt explizit, was sie in den Vordergrund stellt und was sie ausblendet — zeigt, dass nicht die Notation entscheidet, was „wahr\" ist, sondern die Frage, die gerade beantwortet werden soll.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "IT-Tage"
      ],
      "fallwelten": [],
      "themen": [
        "Prozessmodellierung"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-24",
        "auditZeileImTool": "24.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/bpmn-anwenderkompendium.html",
        "tools/prozessmodellierung-diagramm-kompendium.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "escape-room-ki-prompting",
      "datei": "tools/escape-room-ki-prompting.html",
      "titel": "Escape Room: KI-Prompting",
      "kurztitel": "Escape Room KI-Prompting",
      "kurz": "Sieben Türen, ein Systemprompt: von der Rolle über Kontext, Aufgabe, Format und Kriterien bis zur Risikoklassifikation nach dem Prompt-Governance-Canvas — spielerisch zur freigabereifen Systemprompt-Vorlage für die Hochschule Nordlicht. Mit Punkte-HUD, Hinweis-System, vierstufigem Beamer-Modus und vollständigem Sprachumschalter Deutsch/Englisch.",
      "rubrik": "Übungen",
      "bereich": "Spiele",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Hochschule Nordlicht"
      ],
      "themen": [
        "KI-Governance",
        "Prompting"
      ],
      "standards": [
        "IREB",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-29",
        "auditZeileImTool": "29.09.2026",
        "offen": "K11 (Cross-Tool Hex-Konsistenz)"
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/prompt-builder.html",
        "tools/prompt-engineering-academy.html",
        "tools/prompt-injection-demo.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "eu-ai-act-framework",
      "datei": "tools/eu-ai-act-framework.html",
      "titel": "EU AI Act Framework",
      "kurztitel": "EU AI Act Framework",
      "kurz": "Workshop-Canvas mit zwölf Bausteinen, um ein konkretes KI-System durch die rechtlichen Pflichten des EU AI Act zu führen — Rolle in der Wertschöpfungskette, Verbotene-Praktiken-Check, Risikoklassifikation, Hochrisiko-Pflichten (Art. 9–15), Konformitätsbewertung/CE-Kennzeichnung, GPAI-Pflichten, Zeitplan und Sanktionsrisiko. Vier bekannte Szenarien mit Beispielantworten einzeln einblendbar.",
      "rubrik": "KI Tools",
      "bereich": "Governance, Recht & Sicherheit",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas"
      ],
      "denkraum": "stoer",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Governance"
      ],
      "standards": [
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-19",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ai-governance-framework.html",
        "tools/guardrails-governance-assurance.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "excel-lab-re-ba",
      "datei": "tools/excel-lab-re-ba.html",
      "titel": "Excel Lab für Requirements Engineering & Business Analyse",
      "kurztitel": "Excel Lab RE & BA",
      "kurz": "24 kuratierte Excel-Funktionen (Lookup, Logik, Text, Statistik, Datum, Priorisierung/Dynamic Arrays) mit Live-Beispiel am Fallbeispiel Vantera Connect — jede Funktion mit Syntax, RE/BA-Anwendungsfall und Bezug zu IREB, BABOK oder PMBOK. Selbstlern-Modus zum Filtern/Suchen, Workshop-Modus als linearer Stepper.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Übung"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ba",
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-26",
        "auditZeileImTool": "26.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/diagramm-kompass-re-ba.html",
        "tools/iso-25010-kompendium.html",
        "tools/priorisierungslabor.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "fa-nfa-rollen-spuren",
      "datei": "tools/fa-nfa-rollen-spuren.html",
      "titel": "FA → NFA / Rollen: Die Spuren einer Anforderung",
      "kurztitel": "FA → NFA / Rollen-Spuren",
      "kurz": "Eine funktionale Anforderung, zwei Betrachtungsmodi: Normen-Spuren zerlegt sie in nicht-funktionale Anforderungen über sechs Rechts- und Qualitätsspuren, Rollen-Spuren zeigt, wie Team-, Organisations- und Entscheidungsrollen dieselbe Anforderung unterschiedlich lesen. Zwei Szenarien von Marmorkuchen bis Bürgeramt-KI-Chatbot.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3525",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "IT-Tage",
        "GPM-Konferenz"
      ],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [],
      "standards": [
        "IREB",
        "ISO 27001:2022",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-13",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Bestellen geht. Aber wie gut?",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/anforderungsboard-iso.html",
        "tools/iso-25010-kompendium.html",
        "tools/re-waschmaschine.html",
        "tools/re-szenensammlung.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "fallstudie-qualitaetssystem",
      "datei": "tools/fallstudie-qualitaetssystem.html",
      "titel": "Fallstudie: Von der Idee zum Qualitätssystem",
      "kurztitel": "Fallstudie Qualitätssystem",
      "kurz": "Sieben reale Stationen zeigen, wie aus einzelnen Trainingswerkzeugen ein belastbares Qualitätssystem (K1–K19) entstanden ist — inklusive eines echten Fehlers und der Frage, die daraus ein neues Kriterium machte. Mit Petra-Coaching-Fragen, Standard-Bezügen (IREB, BABOK, ISO 25010) und abschließender Transfer-Übung aufs eigene Projekt.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Fallstudie",
      "aufStartseite": true,
      "zweck": [
        "Lernreise"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "ISO 25010"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "ISO 25010:2023",
        "BSI C3A"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-01",
        "auditZeileImTool": "01.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/iso-25010-kompendium.html",
        "tools/klarheits-sprint/index.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "fragenautomat",
      "datei": "tools/fragenautomat.html",
      "titel": "Fragenautomat",
      "kurztitel": "Fragenautomat",
      "kurz": "Extrahiert schrittweise, regelbasiert Klärungsfragen aus einem Lastenheft — nach den vier Nebel-Typen des Denkraum-Modells, kombiniert mit der klassischen Lastenheft-Gliederung. Eigenes Lastenheft hochladen oder Beispieltext nutzen.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "analyse",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851",
        "9368",
        "31693"
      ],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "KI-Modelle"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "comic": "Ein Lastenheft voller Nebel",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/denkraum_v3_adaptive_engine.html",
        "tools/klarheits-sprint/index.html",
        "tools/pflichtenheft-generator.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "guardrails-governance-assurance",
      "datei": "tools/guardrails-governance-assurance.html",
      "titel": "Guardrails × Governance × Assurance",
      "kurztitel": "Guardrails × Governance",
      "kurz": "Ganztages-Workshop am Fall TalentMatch AI: vom Bedrohungsmodell (OWASP LLM Top 10 und Agentic Top 10, Ausgabe 2026) über sieben Guardrail-Kategorien (hart oder weich) und die Guardrails der Anbieter im Vergleich bis zu Governance (Inventar, Risikoklassen nach KI-VO, RACI, Kill Switch, Model Card) und Assurance (Tests, Fairness, Vorfallarbeit). Die Traceability-Werkstatt verbindet alles zur Kette Risiko → Anforderung → Kontrolle → Nachweis. Sieben Übungen, Deutsch/Englisch.",
      "rubrik": "KI Tools",
      "bereich": "Governance, Recht & Sicherheit",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas"
      ],
      "denkraum": "stoer",
      "faeden": [
        "ki"
      ],
      "dauer": "Ganztag",
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "KI-Governance",
        "KI-Modelle"
      ],
      "standards": [
        "EU AI Act",
        "ISO 25010:2023",
        "IEEE 29148",
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": "2026-10-01",
        "auditZeileImTool": null,
        "offen": "K18 (Beamer-Button-Label zeigt aktuellen Zustand statt nächster Aktion); formales Siegel-Audit K1–K21 steht noch aus"
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ai-governance-framework.html",
        "tools/eu-ai-act-framework.html",
        "tools/prompt-injection-demo.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "hochschule-nordwest-steckbrief",
      "datei": "tools/hochschule-nordwest-steckbrief.html",
      "titel": "Fallwelt-Steckbrief — Hochschule Nordwest / Digitale Studierendenakte",
      "kurztitel": "Fallwelt Hochschule Nordwest",
      "kurz": "Referenzseite (kein Übungstool) für die zweite feste Denkraum-Fallwelt: Prüfungsamt-Digitalisierung ohne KI als Kontrastfall zu Vantera/TalentMatch AI — 50-Jahres-Aufbewahrungsfrist, VwVfG/BITV/WCAG-Rahmen, Personas Kanzlerin Dr. Feldmann und Herr Öztürk, plus Business Case zur rechtzeitig korrigierten Aufbewahrungsfrist-Anforderung.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Fallwelt-Referenz"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Hochschule Nordwest",
        "Velaris Clearing",
        "Hochschule NOVA"
      ],
      "themen": [
        "Fallwelt"
      ],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-23",
        "auditZeileImTool": "23.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-lifecycle-lernreise.html",
        "tools/se-lifecycle-lernreise.html",
        "tools/stakeholder-management-kompendium-fachbuch.html",
        "tools/ba-auspraegungen.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ipma-icb4-kompendium",
      "datei": "tools/ipma-icb4-kompendium.html",
      "titel": "ICB4-Kompendium — Die Kernaussagen des Projektmanagements nach IPMA",
      "kurztitel": "ICB4-Kompendium",
      "kurz": "Nachschlagewerk zu allen 29 Kompetenzelementen der IPMA Individual Competence Baseline 4.0 in den drei gleichrangigen Bereichen Perspective, People und Practice — mit Stempelpass, Mini-Quiz je Station, Vertiefungs-Toggle und vollständigem Sprachumschalter Deutsch/Englisch, verankert im Fallbeispiel TalentMatch AI.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Projektmanagement",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Prüfungsvorbereitung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "2929",
        "8932"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [],
      "standards": [
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-13",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/babok-kompendium.html",
        "tools/pmp-eco-kombitool.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ireb-kompendium",
      "datei": "tools/ireb-kompendium.html",
      "titel": "IREB CPRE Foundation Level Kompendium",
      "kurztitel": "IREB CPRE Kompendium",
      "kurz": "Nachschlagewerk zu den Kernaussagen des aktuellen IREB CPRE Foundation Level Lehrplans (v3.3.0): alle sieben Lerneinheiten mit Original-Kapiteltiteln, Kognitionsstufen und Dauer, Stempel-Pass mit Mini-Quiz je Einheit, verankert im Fallbeispiel TalentMatch AI (Hochrisiko-KI-Recruiting nach EU AI Act) — plus Anhang mit EARS-Satzschablonen, User-Story- und Use-Case-Vorlagen und einer BABOK-Brücken-Box in LE6.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Prüfungsvorbereitung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "KI-Governance"
      ],
      "standards": [
        "IREB",
        "EU AI Act",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-02",
        "auditZeileImTool": "02.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/babok-kompendium.html",
        "tools/iso-25010-kompendium.html",
        "tools/klarheits-sprint/index.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": "Sketchnotes zu User Story, Use Case und Anforderungsdokumentation in LE 3 (22.10.2026, eigener Bild-Zoom, Alt-Text DE/EN)."
    },
    {
      "id": "iso-25010-banklabor",
      "datei": "tools/iso-25010-banklabor.html",
      "titel": "ISO-25010-Banklabor",
      "kurztitel": "ISO-25010-Banklabor",
      "kurz": "Ein einziger Fall — die SEPA-Überweisung einer Privatkundin — durch alle neun ISO/IEC-25010:2023-Merkmale und deren 40 Untermerkmale geführt: je Untermerkmal eine konkrete Anforderung, ein prüfbarer Baselinewert, ein Gherkin-Akzeptanzkriterium und ein ausführbarer Testfall zum Durchklicken.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "ISO & Compliance",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "ISO 25010"
      ],
      "standards": [
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-28",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/anforderungsboard-iso.html",
        "tools/iso-25010-kompendium.html",
        "tools/requirements-to-code-explorer.html",
        "tools/studierendenakte-qualitaet.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "iso-25010-kompendium",
      "datei": "tools/iso-25010-kompendium.html",
      "titel": "ISO/IEC 25010:2023 Kompendium",
      "kurztitel": "ISO 25010 Kompendium",
      "kurz": "Nachschlagewerk zu allen neun Qualitätsmerkmalen der aktuellen Edition (SQuaRE) — und zugleich Demonstrator: FA wählen, durch die neun Merkmale klicken und live sehen, wie daraus konkrete NFAs und User Stories mit Akzeptanzkriterium entstehen. Mit Vergleichstabelle 2011 → 2023.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "ISO & Compliance",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "ISO 25010"
      ],
      "standards": [
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-12",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/anforderungsboard-iso.html",
        "tools/fa-nfa-rollen-spuren.html",
        "tools/klarheits-sprint/index.html",
        "tools/re-waschmaschine.html",
        "tools/requirements-to-code-explorer.html",
        "tools/user-story-puzzle.html",
        "tools/iso-25010-banklabor.html",
        "tools/studierendenakte-qualitaet.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-architektur-glossar-reba",
      "datei": "tools/ki-architektur-glossar-reba.html",
      "titel": "Begriffslexikon: KI-Architektur für RE/BA",
      "kurztitel": "Begriffslexikon KI-Architektur",
      "kurz": "10 LLM-Grundkonzepte (Embeddings, RAG, Guardrails, Evals u.a.) als Klick-Lexikon in Anforderungs- und Business-Analyse-Sprache übersetzt — am Fallbeispiel TalentMatch AI, mit Persona-Zitat und Normbezug pro Begriff.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "RAG",
        "KI-Governance",
        "KI-Modelle"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "EU AI Act",
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-21",
        "auditZeileImTool": "21.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/re-ba/knowledge-zoom-navigator-re-ba.html",
        "tools/talentmatch-ml-paradigmen.html",
        "tools/vantera-talentmatch-steckbrief.html",
        "tools/vom-rateversuch-zur-belegten-antwort.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-black-box-simulator",
      "datei": "tools/ki-black-box-simulator.html",
      "titel": "KI Black-Box-Simulator",
      "kurztitel": "KI Black-Box-Simulator (ML)",
      "kurz": "Macht eine fiktive KI (Spam-Filter, Kredit-Score, Bewerbungs-Filter) nur über Ein- und Ausgabe erfahrbar. Erst nach eigenen Testreihen und einer Hypothese wird die Black Box geöffnet und mit der tatsächlichen — teils verzerrten — Entscheidungslogik verglichen.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "Prompt-Mechanik"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "comic": "Die Maschine wird schon wissen, warum",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ki-prompt-blackbox-simulator.html",
        "tools/vom-rateversuch-zur-belegten-antwort.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-einsatzmuster-explorer",
      "datei": "tools/ki-einsatzmuster-explorer.html",
      "titel": "KI-Einsatzmuster-Explorer",
      "kurztitel": "KI-Einsatzmuster-Explorer",
      "kurz": "10 interne Anthropic-Teams im Vergleich – vom Data-Infrastructure-Team bis Legal – übersetzt in Denkraum-Zonen (Sammeln/Strukturieren/Spezifizieren), Autonomiegrad (1–5) und konkreten RE/BA/PM-Transfer nach IREB, BABOK und PMBOK. Split-Screen mit Zonen-Filter, jeder Fall mit Kernmuster, Transfer-Satz und Trainings-Tipp.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-11",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-prompt-blackbox-simulator.html",
        "tools/vom-rateversuch-zur-belegten-antwort.html",
        "tools/vom-tool-chaos-zum-mcp-handshake.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-modelllandschaft-vergleich",
      "datei": "tools/ki-modelllandschaft-vergleich.html",
      "titel": "KI-Modelllandschaft im Vergleich: Claude vs. ChatGPT",
      "kurztitel": "KI-Modelllandschaft",
      "kurz": "Nachschlagewerk für Workshops: Claude- und ChatGPT-Modellfamilie Seite an Seite — verifizierte Kennzahlen (Kontextfenster, Preise, Wissensstand), Strukturvergleich Rolle für Rolle und eine Entscheidungshilfe für vier typische Aufgaben. Mit vollständigem Sprachumschalter Deutsch/Englisch.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Modelle"
      ],
      "standards": [],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-12",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/claude-feature-navigator.html",
        "tools/llm-markt-kompass.html",
        "tools/ki-werkbank.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-prompt-blackbox-simulator",
      "datei": "tools/ki-prompt-blackbox-simulator.html",
      "titel": "Prompt-Black-Box-Simulator",
      "kurztitel": "Prompt-Black-Box-Simulator",
      "kurz": "Zeigt live, wie ein Prompt Tokenisierung, Kontextgewichtung und Wahrscheinlichkeiten durchläuft. Macht anhand von Qualitätshebeln (Rolle, Kontext, Constraints, Output-Format, Prüfauftrag) sichtbar, wie RE-Denken die Antwortqualität einer KI steuerbar macht.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "Prompt-Mechanik",
        "Prompting"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ki-black-box-simulator.html",
        "tools/ki-einsatzmuster-explorer.html",
        "tools/wie-ki-durch-projekte-denkt.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-risiko-klassifikationsraum",
      "datei": "tools/ki-risiko-klassifikationsraum.html",
      "titel": "KI-Risiko-Klassifikationsraum",
      "kurztitel": "KI-Risiko-Klassifikationsraum",
      "kurz": "28 kuratierte KI-Risikofelder in fünf Kategorien (Daten, Modell, Agent, Sicherheit/Betrieb, Governance), jedes mit Normbezug inkl. Status und Datum. Sammeln (zehn Persona-Szenarien einzeln zuordnen), Strukturieren (filterbare Referenz-Übersicht mit Detailpanel) und Spezifizieren (Risiken auf ein Kundenservice-Agent-Szenario anwenden, mit Persona-Reaktionen).",
      "rubrik": "KI Tools",
      "bereich": "Governance, Recht & Sicherheit",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas"
      ],
      "denkraum": "stoer",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "KI-Governance",
        "KI-Modelle"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": "19.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": null,
      "verwandt": [
        "tools/vom-prompt-zum-agenten.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-steuern-mit-kompetenz",
      "datei": "tools/ki-steuern-mit-kompetenz.html",
      "titel": "Mit Kompetenz KI steuern, nicht hoffen",
      "kurztitel": "KI steuern mit Kompetenz",
      "kurz": "Live-Demonstrator für den Vortrag bei GPM Karlsruhe (AI4RE): führt einen schwachen und einen guten Prompt Schritt für Schritt durch Tokenisierung, Wahrscheinlichkeiten und Antwortgenerierung, erklärt die Websuche eines LLM und verankert jeden Schritt in ISO/IEC 25010:2023, ISO 27001, DSGVO und dem EU AI Act.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "GPM-Konferenz",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "ISO 25010",
        "Prompt-Mechanik",
        "KI-Governance",
        "Prompting",
        "KI-Modelle"
      ],
      "standards": [
        "EU AI Act"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "K11 (Cross-Tool Hex-Konsistenz)"
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/profile-engineering-lab.html",
        "tools/prompt-builder.html",
        "tools/prompt-engineering-academy.html",
        "tools/wie-ki-durch-projekte-denkt.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "ki-werkbank",
      "datei": "tools/ki-werkbank.html",
      "titel": "KI-Werkbank · Token, Prompt, Datenschutz",
      "kurztitel": "KI-Werkbank",
      "kurz": "ChatGPT, Claude, Copilot und Gemini im Praxisvergleich, elf Stationen: Token-Labor, Kontextfenster-Simulator, Prompt-Umbau in vier Verpackungen, Upload-Nadeltest, Ergebnisprüfung, Datenschutz-Ampel mit Anonymisierer, Art. 4 KI-VO, Vergleichsbogen und Checkliste. Jede Aussage mit Beleg-Abzeichen, am Fall TalentMatch AI, Deutsch/Englisch.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Marmorkuchen"
      ],
      "themen": [
        "Prompting",
        "KI-Modelle"
      ],
      "standards": [
        "EU AI Act",
        "IREB",
        "BABOK",
        "PMBOK",
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Formales Siegel-Audit ausstehend; K14 Audit-Status-Zeile fehlt; K17 Rechtsstände nicht gegen Primärquelle verifiziert"
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-modelllandschaft-vergleich.html",
        "tools/llm-markt-kompass.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "klarheits-sprint",
      "datei": "tools/klarheits-sprint/index.html",
      "titel": "Klarheits-Sprint",
      "kurztitel": "Klarheits-Sprint",
      "kurz": "Vom Rohsatz zur zertifizierten Anforderung — ein Live-Trainingstool für die Bühne, das einen vagen Anforderungssatz in vier Stationen zu einer IREB-/ISO-konformen Anforderung schärft.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851",
        "9368",
        "31693"
      ],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "beamer": "eigenes Muster",
      "sprecherSkript": false,
      "verwandt": [
        "tools/iso-25010-kompendium.html",
        "tools/pflichtenheft-generator.html",
        "tools/re-waschmaschine.html",
        "tools/fragenautomat.html",
        "tools/user-story-puzzle.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "llm-markt-kompass",
      "datei": "tools/llm-markt-kompass.html",
      "titel": "LLM-Markt-Kompass",
      "kurztitel": "LLM-Markt-Kompass",
      "kurz": "Sieben Anbieter (Claude, GPT, Gemini, Grok, Llama, Mistral, DeepSeek/Qwen/Phi) im Überblick — Stärken/Schwächen als SWOT-Karten, Direktvergleich zweier Modelle mit synchronisierten Kriterienzeilen, Vergleichstabelle und ein Einsatzleitfaden für RE, BA und PM. Mit vollständigem Sprachumschalter Deutsch/Englisch.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Modelle"
      ],
      "standards": [],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-13",
        "auditZeileImTool": "12.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-modelllandschaft-vergleich.html",
        "tools/ki-werkbank.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "notebooklm-masterprompt-bibliothek",
      "datei": "tools/notebooklm-masterprompt-bibliothek.html",
      "titel": "NotebookLM-Masterprompt-Bibliothek",
      "kurztitel": "NotebookLM-Masterprompts",
      "kurz": "Rund 60 einsatzbereite Masterprompts für NotebookLM – kuratiert aus mehreren Quellen (Studium, Recherche, Content-Repurposing, Personas u.a.), durchsuchbar und mit Framework-Badge (RTF/CO-STAR/RISEN/TRACE/PACT/APE). Eigene Kategorie für IREB-Gap-Analyse, INVEST-Check und weitere RE/BA/PM-Adaptionen.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-21",
        "auditZeileImTool": "21.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/prompt-builder.html",
        "tools/promptschule-trainingsleitfaden.html",
        "tools/zettelkasten-prompt-engineering-re.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "novatrade-pulse-steckbrief",
      "datei": "tools/novatrade-pulse-steckbrief.html",
      "titel": "Fallwelt-Steckbrief — NovaTrade Systems GmbH / NovaTrade Pulse",
      "kurztitel": "Fallwelt NovaTrade Pulse",
      "kurz": "Referenzseite (kein Übungstool) für die dritte feste Denkraum-Fallwelt: reguliertes FinTech mit agiler Entwicklung unter MiFID-II-/WpHG-Compliance-Gate — Bruchteilsaktien-Handel, Personas mit unveränderten NovaTrade-Rollen, plus Business Case zur REQ-033-Dokumentation (2 Tage statt 3 Wochen Wiedererschließung bei späterer Erweiterung).",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Fallwelt-Referenz"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Hochschule Nordwest",
        "NovaTrade Pulse",
        "Velaris Clearing"
      ],
      "themen": [
        "Fallwelt"
      ],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-24",
        "auditZeileImTool": "23.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-lifecycle-lernreise.html",
        "tools/sarahs-weg-zum-qualitaetskuchen.html",
        "tools/se-lifecycle-lernreise.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "lindenfeld-lunch-steckbrief",
      "datei": "tools/lindenfeld-lunch-steckbrief.html",
      "titel": "Fallwelt-Steckbrief — Lindenfeld Systemtechnik GmbH / Lindenfeld Lunch",
      "kurztitel": "Fallwelt Lindenfeld Lunch",
      "kurz": "Referenzseite (kein Übungstool) für die vierte feste Denkraum-Fallwelt: Cafeteria-App Lindenfeld Lunch der Lindenfeld Systemtechnik GmbH (1.150 Mitarbeitende) — vier messbare Ziele, neun Stakeholder mit Rolle und Interesse, Optionen A/B/C mit Kapitalwert und Break-even, plus Business Case zur Zielsteuerung mit Stage Gate.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Fallwelt-Referenz"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Business Case",
        "OKR",
        "Stakeholder"
      ],
      "standards": [
        "ISO 25010:2023",
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-10-22",
        "auditZeileImTool": null,
        "offen": "15.12.2026: Faktenstand an den Case vom 26.11. angeglichen, auf K18/K21/K23/K25 (Checkliste v2.6) umgebaut, Audit-Zeile entfernt. K17: alle zehn Normen am 15.12.2026 per Websuche geprüft. Z10: L-, ES-, G- und S-Kennungen über das gemeinsame Kürzel-Wörterbuch antippbar (G und S ohne Sprungziel). Kein neues Audit."
      },
      "beamer": "3-stufig (K18 v2.3)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/okr-kaskade.html",
        "tools/iso-25010-kompendium.html",
        "tools/user-story-puzzle.html",
        "tools/priorisierungslabor.html",
        "tools/stakeholder-management-kompendium-fachbuch.html",
        "tools/ba-steckbrief-business-case.html",
        "tools/lindenfeld-gateplan.html",
        "tools/ba-re-case-lindenfeld-lunch.html",
        "tools/lindenfeld-projektauftrag-pflichtenheft.html",
        "tools/anforderungsreise.html"
      ],
      "geprueft": false,
      "notiz": "Fall BA/RE-Case Lindenfeld Lunch, Projektauftrag und Pflichtenheft sowie der Gateplan liegen seit 21.10.2026 im Repo und sind unten verlinkt. K11 dauerhaft offen (Kann), daher kein Auszeichnungs-Siegel. Kürzel (GZ, FR, OP, R, ADR, M …) sind anklickbar und öffnen ein Kontextfenster (Titel, Art, Sprung zur Fundstelle); Wörterbuch und Modul in tools/gateplan-build/ (idx_extract.py, idx_build.py), nach Änderung an Tabellen neu bauen (23.10.2026). Stand 07.11.2026: Zeilen Vision 2050 (Annahme) und Leitplanken L-1 bis L-4 im Faktenraster; nur L-3 ist im Fall nummeriert. Audit-Status nicht neu erhoben."
    },
    {
      "id": "lindenfeld-comic",
      "datei": "tools/lindenfeld-comic.html",
      "titel": "Lindenfeld Lunch als Comic",
      "kurztitel": "Comic Lindenfeld Lunch",
      "kurz": "19 Comic-Tafeln entlang der Stationen des BA/RE-Case Lindenfeld Lunch: vom Problem über Ziele, Business Case, Anforderungen, Use Case, Stories und Tests bis zu Rückverfolgbarkeit, Änderung und Nutzen. Jede Tafel verlinkt zur Station im Case, der Case verlinkt zurück; auch als vierter Reiter im Gateplan.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Opener",
        "Demonstrator"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "31693",
        "2929",
        "3744",
        "8932"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Comic",
        "Sketchnote",
        "Rückverfolgbarkeit",
        "Business Case",
        "Use Case",
        "Grenzwerte"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "Use Case 3.0",
        "ISTQB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-10-24",
        "auditZeileImTool": "24.10.2026",
        "offen": [
          "K11 (Kann, dauerhaft offen)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-re-case-lindenfeld-lunch.html",
        "tools/lindenfeld-gateplan.html",
        "tools/lindenfeld-lunch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": "Audit-Protokoll: tools/Audit-Protokoll_Lindenfeld-Comic.md. Auf den Seminarseiten 31693, 2929 und 3744 verlinkt. Bilder sind von Michaela angeliefert (24.10.2026), als JPEG (1000 px, Qualität 62) eingebettet; in den Case sind sie nur verlinkt (iPad-Speicher). Abweichungen Bild/Fall stehen in den Bildunterschriften (GZ-4 fehlt in zwei Bildern, E3 bei FR-14, Kantinenleiter). Nicht verwendet: Drei Brillen und Anforderungs-Lupe (150 statt 210 Nutzende laut NFR-01). Comic-Tab im Gateplan: Seite ist eingebettet, Navigation per postMessage, Bauskripte in tools/gateplan-build/."
    },
    {
      "id": "okr-denkraum-check",
      "datei": "tools/okr-denkraum-check.html",
      "titel": "OKR-Board: Die Reise durch alle Räume",
      "kurztitel": "OKR-Board: Reise durch die Räume",
      "kurz": "Führt die komplette Kette von der Vision bis zum letzten ToDo als Board mit Tickets durch die 5 Denkräume — wie ein Product Backlog. Jedes Ticket zeigt Owner, Herkunft und Ziel, sodass die Nachverfolgung von ganz oben bis zum eigenen Schreibtisch sichtbar wird.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "OKR",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "34000",
        "34002"
      ],
      "einsatzkontext": [],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [
        "OKR"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/okr-kaskade.html",
        "tools/okr-team-board.html",
        "tools/okr-lab-strategie-wirkung.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "okr-kaskade",
      "datei": "tools/okr-kaskade.html",
      "titel": "OKR-Kaskade: Von der Vision zum ToDo",
      "kurztitel": "OKR-Kaskade",
      "kurz": "Spielt den kompletten Anforderungspfad einmal durch: Vision → Mission (Rooftop Shot & Moonshot) → Strategie → Initiative → OKRs auf drei Ebenen (Unternehmen, Team, Individuum) → User Story → ToDos. Drei fertige Beispiel-Durchläufe zum Umschalten.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "OKR",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "41851",
        "34002"
      ],
      "einsatzkontext": [],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [
        "OKR"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/okr-denkraum-check.html",
        "tools/okr-team-board.html",
        "tools/priorisierungslabor.html",
        "tools/okr-lab-strategie-wirkung.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "okr-lab-strategie-wirkung",
      "datei": "tools/okr-lab-strategie-wirkung.html",
      "titel": "🧪 OKR LAB – Von Strategie zu Wirkung",
      "kurztitel": "OKR LAB",
      "kurz": "Drei Live-Facilitation-Pfade durch OKR: der 15-Stationen-Hauptcase CALVERA (Vision → Mission → Strategie → Initiative → drei OKR-Ebenen → User Story → ToDo), ein Stand-alone-Team-OKR-Pfad und ein OKR-trifft-Agile-Transferpfad. One-Screen-pro-Station-Design mit Team-Modus, Vertiefungspanel, Ereignis-Zwischenfällen und vollständigem Sprachumschalter Deutsch/Englisch.",
      "rubrik": "Übungen",
      "bereich": "Simulationen & Labore",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas",
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "34000",
        "2929",
        "34002"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "CALVERA"
      ],
      "themen": [
        "OKR"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-07",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Alles erledigt. Ziel verfehlt?",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/okr-denkraum-check.html",
        "tools/okr-kaskade.html",
        "tools/okr-team-board.html",
        "tools/priorisierungslabor.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "okr-team-board",
      "datei": "tools/okr-team-board.html",
      "titel": "OKR-Team-Board: Aufgaben, die aufs Ziel einzahlen",
      "kurztitel": "OKR-Team-Board",
      "kurz": "Ein Projekt-Objective, drei Key Results, ein Team (Ela, Lars, Sarah, Petra, Herr Bachmeier). Aufgaben als erledigt markieren aktualisiert live die Fortschrittsbalken von Key Result und Objective sowie eine Team-Performance-Übersicht pro Person.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "OKR",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "34000",
        "3525",
        "34002"
      ],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "OKR"
      ],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1-K19-Checkliste geprüft."
      },
      "comic": "Alles erledigt. Ziel verfehlt?",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/okr-denkraum-check.html",
        "tools/okr-kaskade.html",
        "tools/okr-lab-strategie-wirkung.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "pflichtenheft-generator",
      "datei": "tools/pflichtenheft-generator.html",
      "titel": "Pflichtenheft-Generator",
      "kurztitel": "Pflichtenheft-Generator",
      "kurz": "Leitet aus einer echten Ausschreibung (Vergabeunterlage) in 15 transparenten, regelbasierten Schritten ein vorläufiges Pflichtenheft ab — jede Extraktionsregel wird vor der Anwendung gezeigt und bestätigt, jedes Ergebnis bleibt mit Zitat und Fundstelle belegt.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Hochschule Nordwest"
      ],
      "themen": [],
      "standards": [
        "IREB",
        "IEEE 29148",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "K11 (Cross-Tool Hex-Konsistenz)"
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/anforderungsboard-iso.html",
        "tools/klarheits-sprint/index.html",
        "tools/ebike-anforderungssimulator.html",
        "tools/lindenfeld-projektauftrag-pflichtenheft.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "pm-basics-lernreise",
      "datei": "tools/pm-basics-lernreise.html",
      "titel": "🧳 PM Basics: Lebenszyklus-Lernreise",
      "kurztitel": "PM Basics",
      "kurz": "Projektmanagement für Einsteigerinnen und Einsteiger in fünf Stationen (Grundlagen, Initiieren, Planen, Durchführen und Steuern, Abschließen), durchgängig am Fall Lindenfeld Lunch und jeweils mit der Anforderungs-Brille. Mit Werkzeugkasten-Board, Dokumentenfluss, Vertiefung „Reise 2: Änderungen“, Übung mit Einzelfrage-Stepper, Glossar und Sprachumschalter Deutsch/Englisch.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Projektmanagement",
      "aufStartseite": true,
      "zweck": [
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "pm",
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Lebenszyklus",
        "Projektmanagement",
        "Projektauftrag",
        "Änderungsmanagement"
      ],
      "standards": [
        "PMBOK",
        "ISO 21502",
        "ISO 25010:2023",
        "BABOK",
        "IREB"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": "28.10.2026",
        "offen": "Noch nicht gegen K1–K22/Z1–Z9 geprüft."
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [],
      "geprueft": false,
      "notiz": "Hochgeladen am 28.10.2026 und unverändert übernommen bis auf Zurück-Link zur Startseite und Signatur-Link (www.michaela-kuehn.com). Teilnehmenden-Version über ?tn=1. Noch keine Siegel-Prüfung; die Zeile im Tool-Footer ist ein Normen-Stand, keine Siegel-Zeile."
    },
    {
      "id": "projekt-werkzeugkoffer",
      "datei": "tools/projekt-werkzeugkoffer.html",
      "titel": "🧰 Projekt-Werkzeugkoffer",
      "kurztitel": "Werkzeugkoffer",
      "kurz": "Handwerkszeug für kleinere Projekte in zwölf Bausteinen: Auftrags-Navigator, Projektauftrag, Kompakt-Planer, Risiko-Check, Steuerungs-Cockpit, Führen ohne Weisung und Abschluss-Werkstatt, dazu Checker, Fall-Simulator, KI-Prompt-Werkstatt und Transferplan. Projektdaten einmal eintragen, daraus entstehen die wichtigsten Dokumente. Mit Sprachumschalter Deutsch/Englisch.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Projektmanagement",
      "aufStartseite": true,
      "zweck": [
        "Workshop-Canvas",
        "Übung"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "pm",
        "re"
      ],
      "dauer": "Ganztag",
      "haufeSeminare": [
        "5453"
      ],
      "einsatzkontext": [
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Lebenszyklus",
        "Projektmanagement",
        "Projektauftrag",
        "Kleine Projekte",
        "Schätzung",
        "Risikomanagement",
        "Statusbericht",
        "Stakeholder",
        "Projektabschluss",
        "Prompting"
      ],
      "standards": [
        "PMBOK",
        "ISO 21502",
        "ISO 31000",
        "EU AI Act"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht gegen K1–K22/Z1–Z9 geprüft. Footer hat Impressum und Normen-Register statt der vier Standard-Boxen (Systemprompt, Handbuch und Vortrags-Skript fehlen, K19)."
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [],
      "geprueft": false,
      "notiz": "Hochgeladen am 28.10.2026 (Trainer-Variante zum Haufe-Seminar Nr. 5453) und unverändert übernommen bis auf Zurück-Link zur Startseite und Signatur nach K21 (Name fett, kompakter auf Mobile). Beispielprojekt fiktiv (Raumbuchung), keine Denkraum-Fallwelt."
    },
    {
      "id": "pmp-eco-kombitool",
      "datei": "tools/pmp-eco-kombitool.html",
      "titel": "🎯 PMP ECO — Kombi-Tool",
      "kurztitel": "PMP ECO Kombi-Tool",
      "kurz": "26 ECO-Tasks aus drei Perspektiven zugleich: Domänen-Referenz (People/Process/Business Environment), Lifecycle entlang der fünf Prozessgruppen und eine Roadmap-Matrix Domäne × Phase mit Klick-Detailpanel. Ein Datensatz, gemeinsame Such-/Filterleiste, PMI-ECO-2026-Gewichtung (33/41/26 %).",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Projektmanagement",
      "aufStartseite": true,
      "zweck": [
        "Prüfungsvorbereitung",
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3525",
        "2929",
        "8932"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Lebenszyklus",
        "Prüfungsvorbereitung"
      ],
      "standards": [
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-24",
        "auditZeileImTool": "24.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/agile-project-maturity-navigator.html",
        "tools/okr-kaskade.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "priorisierungslabor",
      "datei": "tools/priorisierungslabor.html",
      "titel": "🧭 Priorisierungslabor",
      "kurztitel": "Priorisierungslabor",
      "kurz": "Artefakt-Kette und passende Priorisierungsmethoden spielbar gemacht: von Business Case bis Gherkin acht Ebenen durchspielen, dazu eigene Werkzeuge für MoSCoW, Wert-Aufwand, Kano, WSJF, RICE, Story-Point-Poker und Stakeholder-Konfliktfälle — mit Ela, Lars, Sarah, Petra & Herrn Bachmeier.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Priorisierung",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "3525",
        "2929",
        "34002",
        "9368",
        "31693",
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "IT-Tage"
      ],
      "fallwelten": [],
      "themen": [
        "Stakeholder"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "K11 (Cross-Tool Hex-Konsistenz)"
      },
      "comic": "Alles muss zuerst fertig sein!",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/okr-kaskade.html",
        "tools/user-story-puzzle.html",
        "tools/stoerfall-labor.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "profile-engineering-lab",
      "datei": "tools/profile-engineering-lab.html",
      "titel": "Profile Engineering Lab",
      "kurztitel": "Profile Engineering Lab",
      "kurz": "Fünf Personen, dieselbe Aufgabe (LinkedIn-Beitrag), fünf völlig unterschiedliche Ergebnisse: Live-Demonstration, wie Promptqualität mit Profiltiefe wächst — vom bloßen Namen bis zum vollständig profilierten Zielbild. Profil-Baukasten links, wachsender Prompt rechts, plus Finalseite mit vollständigem Masterprompt in zwölf Kapiteln und Wirkungs-Tabelle.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK",
        "ISO 25010:2023",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-19",
        "auditZeileImTool": "19.07.2026",
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-steuern-mit-kompetenz.html",
        "tools/prompt-builder.html",
        "tools/prompt-engineering-academy.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "prompt-builder-auslieferung",
      "datei": "tools/prompt-builder-auslieferung.html",
      "titel": "Prompt-Builder · Auslieferungsversion",
      "kurztitel": "Prompt-Builder (Teilnehmende)",
      "kurz": "Schlanke Teilnehmenden-Version des Prompt-Builders: Prompts Schritt für Schritt aus Rolle, Aufgabe, Kontext, Format und Eingrenzung zusammenbauen.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "IREB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-11",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/prompt-builder.html"
      ],
      "geprueft": false,
      "notiz": "Teilnehmenden-Version des Prompt-Builders, eigene Kachel auf der Startseite."
    },
    {
      "id": "prompt-builder",
      "datei": "tools/prompt-builder.html",
      "titel": "Prompt-Builder",
      "kurztitel": "Prompt-Builder",
      "kurz": "Fünf-Bausteine-Wizard nach dem Prompt-Governance-Canvas: Rolle → Kontext → Aufgabe → Format → Kriterien. Jeder Baustein mit Leitfrage und Beispielen, rechts wächst live die Prompt-Blaupause zum Kopieren. Inklusive kompakter, wasserzeichenversehener Auslieferungsversion für Teilnehmer:innen.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Governance",
        "Prompting"
      ],
      "standards": [
        "IREB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-11",
        "auditZeileImTool": null,
        "offen": "K11 (Cross-Tool Hex-Konsistenz)"
      },
      "comic": "Mach mal einen guten Bericht",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-steuern-mit-kompetenz.html",
        "tools/profile-engineering-lab.html",
        "tools/prompt-engineering-academy.html",
        "tools/der-eisberg-des-promptens.html",
        "tools/notebooklm-masterprompt-bibliothek.html",
        "tools/prompt-builder-auslieferung.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "prompt-engineering-academy",
      "datei": "tools/prompt-engineering-academy.html",
      "titel": "Prompt Engineering Academy · 12 Missionen",
      "kurztitel": "Prompt Engineering Academy",
      "kurz": "Ein vollständiger 2-Tages-Kurs als interaktives Training: 12 Missionen von der Funktionsweise generativer KI über Rolle, Kontext, Qualitätsziele und Leitplanken bis zur Engineering-Challenge, dazu ein Anhang mit Strukturbefehlen, Megaprompt-Bibliothek, Praxis-Mustern aus Anthropics eigener Prompt-Bibliothek, Checkliste, Glossar und Fahrplan. Drei austauschbare Unternehmensszenarien, erfüllt die Nachweispflicht zur KI-Kompetenz nach Art. 4 KI-VO.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Lernreise",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ki"
      ],
      "dauer": "2 Tage",
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "IREB",
        "ISO 25010:2023",
        "EU AI Act",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-19",
        "auditZeileImTool": "11.08.2026",
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/profile-engineering-lab.html",
        "tools/prompt-builder.html",
        "tools/zettelkasten-prompt-engineering-re.html",
        "tools/steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "prompt-injection-demo",
      "datei": "tools/prompt-injection-demo.html",
      "titel": "Prompt-Injection-Demo",
      "kurztitel": "Prompt-Injection-Demo",
      "kurz": "Zeigt an drei Szenarien (E-Mail-Assistent, Support-Bot, Bewerbungs-Screening), wie sich Anweisungen in Dokumenten verstecken lassen, die eine KI ungefiltert übernimmt — erst selbst die versteckte Anweisung aufspüren, dann ungeschützte und geschützte KI-Antwort vergleichen, dazu ein Baukasten für eigene Versuche. Rein regelbasierte Simulation, kein echter KI-Aufruf.",
      "rubrik": "KI Tools",
      "bereich": "Governance, Recht & Sicherheit",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "stoer",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "KI-Governance",
        "Prompting"
      ],
      "standards": [
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-27",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Der fremde Zettel im Dokument",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/escape-room-ki-prompting.html",
        "tools/prompt-builder.html",
        "tools/guardrails-governance-assurance.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "promptschule-trainingsleitfaden",
      "datei": "tools/promptschule-trainingsleitfaden.html",
      "titel": "PromptSchule · Trainingsleitfaden",
      "kurztitel": "PromptSchule Leitfaden",
      "kurz": "Sechs-Tab-Einsteigerkurs für KI-Prompting: KI-Grundlagen mit Bibliothekar-Analogie, sechs Frameworks (RTF, CO-STAR, RISEN, TRACE, PACT, APE) zum Durchklicken, 10 progressive Übungen mit Lösungsvorschlag, die 5 Goldregeln des Prompting und eine 15-teilige, kopierfertige Prompt-Bibliothek für den Arbeitsalltag.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Lernreise",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Prompting"
      ],
      "standards": [],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-19",
        "auditZeileImTool": "19.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-prompt-blackbox-simulator.html",
        "tools/prompt-builder.html",
        "tools/prompt-engineering-academy.html",
        "tools/zettelkasten-prompt-engineering-re.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "prozessmodellierung-diagramm-kompendium",
      "datei": "tools/prozessmodellierung-diagramm-kompendium.html",
      "titel": "Prozessmodellierungs- und Diagramm-Kompendium",
      "kurztitel": "Prozessmodellierungs-Kompendium",
      "kurz": "35 Profile zu Prozessmodellierungs- und Diagrammarten mit integrierten Beispieldiagrammen — von Unternehmensprozessmodell über BPMN, EPK, SIPOC, Wertstromanalyse und Makigami bis zu Managementansätzen (PRINCE2, PM², IPMA ICB4, Lean, Agile) und vier Varianten von Story Mapping als Prozess. Auswahlhilfe nach Frage statt nach Diagrammtyp, je Profil 14 Kriterien (Zweck, Zielgruppe, Owner, Qualität, Risiken u.a.), universeller Qualitäts-Check und Kompaktglossar.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "9368"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "IT-Tage"
      ],
      "fallwelten": [],
      "themen": [
        "Prozessmodellierung"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-24",
        "auditZeileImTool": "23.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/babok-kompendium.html",
        "tools/bpmn-anwenderkompendium.html",
        "tools/ein-fall-35-blickwinkel.html",
        "tools/ipma-icb4-kompendium.html",
        "tools/ireb-kompendium.html",
        "tools/story-mapping-kundenperspektiven.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "re-ba-knowledge-zoom-navigator-re-ba",
      "datei": "tools/re-ba/knowledge-zoom-navigator-re-ba.html",
      "titel": "Knowledge Zoom Navigator · RE & BA",
      "kurztitel": "Knowledge Zoom Navigator",
      "kurz": "Wissenslandkarte mit fünf Zoom-Ebenen (Welt → Kontinent → Land → Stadt → Haus): 32 Wissenszettel zu Requirements Engineering und Business Analyse, ein roter Marker führt als Wegfindungs-Übung zu einem zufälligen Ziel-Zettel. Mit Trainer-Modus und Wissensnetz-Übersicht.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Demonstrator"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-26",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/re-ba/zettelkasten-reba.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "re-ba-zettelkasten-reba",
      "datei": "tools/re-ba/zettelkasten-reba.html",
      "titel": "Zettelkasten · RE & BA",
      "kurztitel": "Zettelkasten RE & BA",
      "kurz": "Fortsetzung des Knowledge Zoom Navigators als vernetzter Zettelkasten: Dateien-Browser nach Wissensbereich, interaktiver Beziehungsgraph und Kartenansicht mit Tag-Filtern. Eigene Zettel und Verknüpfungen lassen sich anlegen, exportieren und importieren.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Demonstrator"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "Coaching"
      ],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [
        "Zettelkasten"
      ],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-26",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/re-ba/knowledge-zoom-navigator-re-ba.html",
        "tools/zettelkasten-marmorkuchen-technik.html",
        "tools/zettelkasten-prompt-engineering-re.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "re-kompendium",
      "datei": "tools/re-kompendium.html",
      "titel": "RE-Kompendium — IREB, BABOK v3 & ISO/IEC/IEEE 29148 im Vergleich",
      "kurztitel": "RE-Kompendium",
      "kurz": "Zehn Kapitel Split-Screen-Nachschlagewerk, das die drei Standards nebeneinander statt nacheinander erklärt — von Grundlagen und Anforderungsarten über Elicitation, Analyse, Spezifikation und Qualitätskriterien bis zum Normen-Mapping (wo sich IREB/BABOK/29148 NICHT decken) und einer Dokumentenketten-Vorlage mit Klick-Karussell. Fallbeispiel TalentMatch AI, Kurz-/Vollversion je Kapitel.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [],
      "standards": [
        "IREB",
        "IEEE 29148",
        "BABOK",
        "ISO 25010:2023",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-16",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/bpmn-anwenderkompendium.html",
        "tools/ireb-kompendium.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "re-crash-course",
      "datei": "tools/re-crash-course.html",
      "titel": "RE Crash Course — Requirements Engineering von Foundation bis Advanced in 15 Modulen",
      "kurztitel": "RE Crash Course",
      "kurz": "Eine Tafel mit 15 Kacheln führt durch die IREB-Handbücher: zehn Module Foundation Level, je eines zu Modellierung, Priorisieren und Änderungsmanagement sowie zwei zu RE@Agile. Jedes Modul hat Skizze, Kernabsatz (kurz oder voll), Belege mit Handbuch, Kapitel, Seite und Link, Fragen an die Gruppe mit Lösung. Beispiele am Bewerbungsportal, Sprachschalter DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Lernreise",
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Requirements Engineering Grundlagen",
        "IREB Foundation Level",
        "IREB Advanced Level",
        "Priorisieren",
        "Verfolgbarkeit",
        "User Storys"
      ],
      "standards": [
        "IREB",
        "IEEE 29148"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-26",
        "auditZeileImTool": "2026-11-26",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/re-kompendium.html",
        "tools/ireb-kompendium.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 26.11.2026. Beispielfall Bewerbungsportal (keine eigene Fallwelt, fallwelten bewusst leer, Michaela entscheidet). Jede Fachaussage mit Handbuch, Version, Kapitel, Seite und IREB-Link; Handbücher Foundation Level 1.3.3, Requirements Modeling 2.2, Requirements Management 2.1, RE@Agile 2.2. K22 per Kurz-/Voll-Paar. Fragen an die Gruppe sind offene Impulse mit aufklappbarer Lösung, keine Auswahlfragen, daher entfallen Z1 bis Z4."
    },
    {
      "id": "re-pausenspiel",
      "datei": "tools/re-pausenspiel.html",
      "titel": "RE-Pausenspiel — Techniken des Requirements Engineering raten und nachschlagen",
      "kurztitel": "RE-Pausenspiel",
      "kurz": "Fünfzehn RE-Techniken auf einem Spielfeld: Spotlight, Pause und Raten-Modus, bei dem nur die Skizze zu sehen ist. Jede Technik mit Kernabsatz (kurz oder voll), Belegen mit Handbuch, Kapitel, Seite und Link, Fragen, die man stellen könnte, und Lösung. Beispiele am Bewerbungsportal, Sprachschalter DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re"
      ],
      "dauer": "10 min",
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Requirements Engineering Techniken",
        "Pausenspiel",
        "Stakeholder-Analyse",
        "Priorisieren",
        "Akzeptanzkriterien",
        "User Storys"
      ],
      "standards": [
        "IREB",
        "IEEE 29148"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-28",
        "auditZeileImTool": "2026-11-28",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/re-crash-course.html",
        "tools/ireb-kompendium.html",
        "tools/re-begriffe-memory.html",
        "tools/ba-pausenspiel.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 26.11.2026, erstes Spiel im Regal Spiele auf der Startseite. Beispielfall Bewerbungsportal (fallwelten bewusst leer, Michaela entscheidet). Jede Fachaussage mit Handbuch, Version, Kapitel, Seite und IREB-Link. K22 per Kurz-/Voll-Paar. Fragen sind offene Impulse mit aufklappbarer Lösung, daher entfallen Z1 bis Z4. Überschneidung mit RE Crash Course, RE-Kompendium und IREB-Kompendium bekannt; Pausenform mit Spotlight und Raten-Modus. 28.11.2026: Raten-Modus bleibt beim Wechsel zum Spielfeld gesetzt, Begriffs-Kontextfenster, Navigation oben in der Karte."
    },
    {
      "id": "re-begriffe-memory",
      "datei": "tools/re-begriffe-memory.html",
      "titel": "RE-Begriffe-Memory — 24 Begriffe des Requirements Engineering zuordnen",
      "kurztitel": "RE-Begriffe-Memory",
      "kurz": "Memory mit 24 Paaren aus Begriff und Kurzerklärung des Requirements Engineering, auch als Teamspiel mit Punktestand. Jedes Paar mit Handbuch, Kapitel, Seite und Link, Sprachschalter DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Übung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re"
      ],
      "dauer": "10 min",
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Requirements Engineering Begriffe",
        "Memory",
        "Pausenspiel",
        "Glossar"
      ],
      "standards": [
        "IREB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-28",
        "auditZeileImTool": "2026-11-28",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/re-pausenspiel.html",
        "tools/wissensuniversum-re-ba.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 28.11.2026. Beispiele ohne eigene Fallwelt (fallwelten bewusst leer, Michaela entscheidet). Begriffe aus dem Glossar der IREB-Handbücher mit Fundstelle. Bei Spielen mit Auswahl entfallen K22 und Z1 bis Z4 nicht pauschal; Kurzerklärung je Paar statt Fließtext."
    },
    {
      "id": "re-anforderung-einordnen",
      "datei": "tools/re-anforderung-einordnen.html",
      "titel": "RE-Anforderung einordnen — funktional, Qualität oder Randbedingung?",
      "kurztitel": "Anforderung einordnen",
      "kurz": "Zwölf Anforderungen werden als funktional, Qualitätsanforderung oder Randbedingung eingeordnet, mit Feedback, richtiger Antwort und Erklärung samt Fundstelle im IREB-Handbuch. Sprachschalter DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Übung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re"
      ],
      "dauer": "10 min",
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Funktionale Anforderungen",
        "Qualitätsanforderungen",
        "Randbedingungen",
        "Pausenspiel"
      ],
      "standards": [
        "IREB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-28",
        "auditZeileImTool": "2026-11-28",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/re-pausenspiel.html",
        "tools/re-begriffe-memory.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 28.11.2026. Fundstelle: Handbuch Foundation Level 1.3.3, Kap. 1.1, S. 11. Beispielsätze erfunden, ohne Fallwelt."
    },
    {
      "id": "re-nebel-detektiv",
      "datei": "tools/re-nebel-detektiv.html",
      "titel": "RE-Nebel-Detektiv — Formulierungsfallen in Anforderungen aufspüren",
      "kurztitel": "Nebel-Detektiv",
      "kurz": "Zwölf Anforderungssätze, in denen Formulierungsfallen wie unklare Begriffe, Passiv oder Wunschwörter stecken. Spieler erkennen die Falle, bekommen die Lösung und die Fundstelle im IREB-Handbuch. Sprachschalter DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Übung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re"
      ],
      "dauer": "10 min",
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Formulierungsfallen",
        "Anforderungen formulieren",
        "Pausenspiel"
      ],
      "standards": [
        "IREB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-28",
        "auditZeileImTool": "2026-11-28",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/re-pausenspiel.html",
        "tools/re-anforderung-einordnen.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 28.11.2026. Fundstellen: Handbuch Foundation Level 1.3.3, Kap. 3.2, S. 45 und 46 sowie Kap. 3.1.4, S. 41. Beispielsätze erfunden, ohne Fallwelt."
    },
    {
      "id": "ba-pausenspiel",
      "datei": "tools/ba-pausenspiel.html",
      "titel": "BA-Pausenspiel — Techniken der Business-Analyse raten und nachschlagen",
      "kurztitel": "BA-Pausenspiel",
      "kurz": "Zwölf BA-Techniken aus dem BABOK Guide auf einem Spielfeld: Spotlight, Pause und Raten-Modus, Belege mit Kapitel, Seite und Link, Begriffe mit Kontextfenster, Fragen und Lösung. Sprachschalter DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "ba"
      ],
      "dauer": "10 min",
      "haufeSeminare": [
        "3744",
        "9368"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Business-Analyse Techniken",
        "BABOK",
        "Pausenspiel",
        "Stakeholderliste",
        "Priorisierung"
      ],
      "standards": [
        "BABOK v3"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-28",
        "auditZeileImTool": "2026-11-28",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/babok-kompendium.html",
        "tools/re-pausenspiel.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 28.11.2026. Beispielfall Seminar-Buchungsportal (fallwelten bewusst leer, Michaela entscheidet). BABOK Guide v3, Kap. 10, jede Aussage mit Seite und Link."
    },
    {
      "id": "pm-pausenspiel",
      "datei": "tools/pm-pausenspiel.html",
      "titel": "PM-Pausenspiel — Grundsätze und Leistungsbereiche des Projektmanagements",
      "kurztitel": "PM-Pausenspiel",
      "kurz": "Sechs Grundsätze und sieben Leistungsbereiche des PMBOK Guide, 8. Auflage, auf einem Spielfeld: Spotlight, Pause und Raten-Modus, Filter, Belege mit Teil, Kapitel und Seite, Fragen und Lösung. Sprachschalter DE/EN.",
      "rubrik": "Projektmanagement",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "pm"
      ],
      "dauer": "10 min",
      "haufeSeminare": [
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [],
      "themen": [
        "Projektmanagement Grundsätze",
        "Leistungsbereiche",
        "PMBOK",
        "Pausenspiel"
      ],
      "standards": [
        "PMBOK Guide 8"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-28",
        "auditZeileImTool": "2026-11-28",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-pausenspiel.html",
        "tools/re-pausenspiel.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 28.11.2026. Beispielfall Seminar-Buchungsportal (fallwelten bewusst leer, Michaela entscheidet). Seitenzahlen je Teil (Standard bzw. Guide); an Seitenwechseln nennt der Beleg beide Seiten (Finanzen S. 58–59, Risiko S. 92–93)."
    },
    {
      "id": "wissensuniversum-re-ba",
      "datei": "tools/wissensuniversum-re-ba.html",
      "titel": "Wissensuniversum RE & BA — das Begriffsnetz von IREB, BABOK v3 & ISO 29148",
      "kurztitel": "Wissensuniversum RE & BA",
      "kurz": "Interaktive Landkarte mit 185 Begriffen aus IREB, BABOK v3 und ISO/IEC/IEEE 29148: Brücken zeigen, welche Wörter in beiden Welten dasselbe meinen, die Suche zeigt Begriffe im gleichen Muster, Der Weg führt in zehn Stationen mit Lösung und Beispielfragen von Stakeholdern bis zur Änderung. Kurztour für Neulinge, Sprachschalter DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Lernreise"
      ],
      "denkraum": "basislager",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": "15 min",
      "haufeSeminare": [
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Begriffe IREB und BABOK",
        "Wording-Brücken",
        "Wissensgraph"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "IEEE 29148"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Noch nicht auditiert. Inhalte nach IREB-Lehrplan v3.2, Abgleich mit v3.3.0 offen; Aufgabe-Technik-Zuordnung gegen BABOK Kapitel 10 prüfen."
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/re-kompendium.html",
        "tools/ireb-kompendium.html",
        "tools/babok-kompendium.html"
      ],
      "geprueft": false,
      "notiz": "Explorer-Tool: K22 entfällt (im Handbuch begründet)."
    },
    {
      "id": "re-szenensammlung",
      "datei": "tools/re-szenensammlung.html",
      "titel": "RE-Szenensammlung — Eine Anforderung, drei Rollen",
      "kurztitel": "RE-Szenensammlung",
      "kurz": "Sechs firmenneutrale Alltagsszenen (Statusübersicht, Rechnungsfreigabe, Suchfeld, Rückfragen, Formular, Onboarding), jede als Stopp-für-Stopp-Reise vom ersten unscharfen Satz bis zur passenden Lösung — Szene 1 komplett bis zu Code/Test, die übrigen mit eigenem Schwerpunkt (Zielkonflikt, Elicitation-Technik, vergessener Stakeholder, Anforderungsqualität, Spezifikationsformat).",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": true,
      "zweck": [
        "Lernreise"
      ],
      "denkraum": "analyse",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Stakeholder"
      ],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-16",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/fa-nfa-rollen-spuren.html",
        "tools/requirements-to-code-explorer.html",
        "tools/stakeholder-memory.html",
        "tools/ba-auspraegungen.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "re-waschmaschine",
      "datei": "tools/re-waschmaschine.html",
      "titel": "RE-Waschmaschine",
      "kurztitel": "RE-Waschmaschine",
      "kurz": "Wäscht eine funktionale Anforderung durch: leitet nicht-funktionale Anforderungen nach ISO/IEC 25010:2023 und Sicherheitsmaßnahmen nach ISO/IEC 27001:2022 Anhang A ab, deckt blinde Flecken auf und zeigt vereinfacht, wie eine KI den Satz tokenisiert.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "ISO & Compliance",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "ISO 25010"
      ],
      "standards": [
        "ISO 25010:2023",
        "ISO 27001:2022",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-13",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Bitte einmal durchwaschen!",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/anforderungsboard-iso.html",
        "tools/fa-nfa-rollen-spuren.html",
        "tools/iso-25010-kompendium.html",
        "tools/requirements-to-code-explorer.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "requirements-to-code-explorer",
      "datei": "tools/requirements-to-code-explorer.html",
      "titel": "Requirements-to-Code Explorer",
      "kurztitel": "Requirements-to-Code Explorer",
      "kurz": "Eine einzelne Anforderung wandert in 9 Stufen vom unscharfen Wunsch über Stakeholder-Kontext, ISO 25010 und ISO 27001 bis zur messbaren Gesamtanforderung, Gherkin-Akzeptanzkriterien und der Entwicklerübergabe. Die letzte Stufe zeigt HTML, JavaScript und Python im Terminal-Look mit farbcodierten Codezeilen und Traceability-Tabelle bis zum Test.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re"
      ],
      "dauer": "30 min",
      "haufeSeminare": [
        "41851",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "ISO 25010",
        "ISO 27001",
        "Stakeholder",
        "FA/NFA",
        "Akzeptanzkriterien",
        "Gherkin",
        "Traceability"
      ],
      "standards": [
        "ISO 25010:2023",
        "ISO 27001:2022",
        "IREB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-10",
        "auditZeileImTool": "2026-11-10",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/iso-25010-kompendium.html",
        "tools/re-waschmaschine.html",
        "tools/user-story-puzzle.html",
        "tools/re-szenensammlung.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "sarahs-weg-zum-qualitaetskuchen",
      "datei": "tools/sarahs-weg-zum-qualitaetskuchen.html",
      "titel": "🎂 Sarahs Weg zum Qualitätskuchen",
      "kurztitel": "Sarahs Weg zum Qualitätskuchen",
      "kurz": "Zweitägiges Erzähltool: Sarah durchläuft ein reales RE-Projekt von der vagen Anfrage bis zum vollständigen Anforderungsdatensatz (Tag 1) und übersetzt „gut\" in die neun Merkmale der ISO/IEC 25010:2023 samt Qualität-in-Nutzung nach ISO/IEC 25019:2023 (Tag 2). Vier austauschbare Szenarien (Bäckerei, Studienakte, TalentMatch AI, NovaTrade Pulse) mit Quiz, Reflexionsaufgaben und interaktivem 9-Merkmale-Grid.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Fallstudie",
      "aufStartseite": true,
      "zweck": [
        "Lernreise"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": "2 Tage",
      "haufeSeminare": [
        "2929",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "NovaTrade Pulse",
        "Marmorkuchen"
      ],
      "themen": [
        "ISO 25010"
      ],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-23",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/fallstudie-qualitaetssystem.html",
        "tools/iso-25010-kompendium.html",
        "tools/novatrade-pulse-steckbrief.html",
        "tools/priorisierungslabor.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "se-lifecycle-lernreise",
      "datei": "tools/se-lifecycle-lernreise.html",
      "titel": "🧭 SE-Lifecycle-Lernreise",
      "kurztitel": "SE-Lifecycle-Lernreise",
      "kurz": "Elf Wissensbereiche des SWEBOK® Guide V4.0a als Stationenweg — dieselbe Struktur wie die BA-Lifecycle-Lernreise, aber für Software Engineering statt Business-Analyse, inklusive drei neuer Kapitel (Architecture, Operations, Security). Drei Fälle (Hochrisiko-KI-Recruiting, agiles FinTech, klassische Verwaltungsdigitalisierung), je Station fünf Artefakte, Klassisch-vs.-Agil-Vergleich, ISO/IEC-25010:2023-Mapping und Traceability-Faden über alle elf Stationen.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Software Engineering",
      "aufStartseite": true,
      "zweck": [
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "2929"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Hochschule Nordwest",
        "NovaTrade Pulse"
      ],
      "themen": [
        "ISO 25010",
        "Lebenszyklus"
      ],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "EU AI Act",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-23",
        "auditZeileImTool": "23.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-lifecycle-lernreise.html",
        "tools/hochschule-nordwest-steckbrief.html",
        "tools/iso-25010-kompendium.html",
        "tools/novatrade-pulse-steckbrief.html",
        "tools/sarahs-weg-zum-qualitaetskuchen.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "stakeholder-management-kompendium-fachbuch",
      "datei": "tools/stakeholder-management-kompendium-fachbuch.html",
      "titel": "Stakeholder Management Kompendium",
      "kurztitel": "Stakeholder-Kompendium",
      "kurz": "Interaktives Fachbuch in 16 Kapiteln von Grundlagen über Identifikation, Analyse-Matrizen (Mendelow, Salience Model) und Interessen bis Governance, Ethik und Konfliktarbeit — mit Lesen/Trainieren-Modus, Volltextsuche, Merkliste, Lernfortschritt und vollständigem Sprachumschalter Deutsch/Englisch. Durchgängiges Fallbeispiel Hochschule Nordwest.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ba",
        "re",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "3525",
        "2929",
        "34002",
        "9368",
        "31693",
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Hochschule Nordwest"
      ],
      "themen": [
        "Stakeholder",
        "KI-Governance"
      ],
      "standards": [
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-04",
        "auditZeileImTool": "04.09.2026",
        "offen": "K18 (Beamer-Schriftgrößen unter Floor, Label-Konvention); kein formales Audit-Protokoll gegen v1.9"
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/babok-kompendium.html",
        "tools/hochschule-nordwest-steckbrief.html",
        "tools/ireb-kompendium.html",
        "tools/priorisierungslabor.html",
        "tools/stakeholder-memory.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "stakeholder-memory",
      "datei": "tools/stakeholder-memory.html",
      "titel": "Stakeholder Memory",
      "kurztitel": "Stakeholder Memory",
      "kurz": "Memory-Spiel zum Nebel-Typ Stakeholder: sechs Personas (Herr Bachmeier, Ela, Lars, Sarah, Petra, Meike) gegen ihre Zitate matchen — jedes Match öffnet eine Detailkarte mit echtem Bedürfnis, Macht-Interesse-Einordnung und Nebel-Typ. Grundlagen-Modus mit Quadrant-Hinweis, Profi-Modus ohne, plus Debrief-Recap am Ende.",
      "rubrik": "Übungen",
      "bereich": "Spiele",
      "aufStartseite": true,
      "zweck": [
        "Spiel"
      ],
      "denkraum": "analyse",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "3525",
        "34002",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Stakeholder"
      ],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-29",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/priorisierungslabor.html",
        "tools/re-szenensammlung.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "steckbrief",
      "datei": "tools/steckbrief.html",
      "titel": "Steckbrief · Michaela Kühn",
      "kurztitel": "Steckbrief Michaela Kühn",
      "kurz": "Kompetenzprofil und Positionierung: Requirements Engineering, Business-Analyse und KI-gestützte Anforderungsarbeit in zwölf Bausteinen — von der Anforderungsdeklination bis zur Entscheidungsarchitektur.",
      "rubrik": "Über mich",
      "bereich": null,
      "aufStartseite": true,
      "zweck": [
        "Über mich"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [],
      "standards": [],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": null,
      "verwandt": [
        "tools/prompt-engineering-academy.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "stoerfall-labor",
      "datei": "tools/stoerfall-labor.html",
      "titel": "Störfall-Labor · Störung im Betriebsablauf",
      "kurztitel": "Störfall-Labor",
      "kurz": "Mitten im Projekt kippt eine Annahme: drei Störfälle aus bekannten Fallwelten (Hochschule Nordwest, NovaTrade, Vantera) in sechs Stationen bearbeiten, vom Signal bis zum Änderungsantrag und zur Lehre für die Schleusen. Mit Best-Practice-Regeln und Protokoll zum Herunterladen.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Priorisierung & Änderungen",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Workshop-Canvas"
      ],
      "denkraum": "stoer",
      "faeden": [
        "re",
        "ba",
        "pm"
      ],
      "dauer": "45–60 min (Kurzfassung 15 min)",
      "haufeSeminare": [
        "9368",
        "31693",
        "34000",
        "3525",
        "2929",
        "34002",
        "3744",
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "Hochschule Nordwest",
        "NovaTrade Pulse",
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "Änderungsmanagement",
        "Störraum",
        "Stakeholder",
        "KI-Governance"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK",
        "EU AI Act"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Formales Siegel-Audit steht aus; Selbstprüfung beim Bau (01.10.2026): Muss-Kriterien erfüllt, Vertiefungs-Toggle (K22) umgesetzt; Z9 Teilnehmenden-Version fehlt (Kann)."
      },
      "comic": "Es ist doch nur eine kleine Änderung",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/denkraeume-navigator.html",
        "tools/requirements-to-code-explorer.html",
        "tools/priorisierungslabor.html",
        "tools/stakeholder-management-kompendium-fachbuch.html",
        "tools/vom-impuls-zur-anforderung.html"
      ],
      "geprueft": false,
      "notiz": "Gebaut nach konzepte/stoerfall-labor.md, schließt die Störraum-Lücke im Fahrplan auf RE, BA und Agil/PM."
    },
    {
      "id": "story-mapping-kundenperspektiven",
      "datei": "tools/story-mapping-kundenperspektiven.html",
      "titel": "🗺️ Story Mapping — Kundenperspektiven",
      "kurztitel": "Story Mapping",
      "kurz": "Vier Kundenperspektiven (Einkäufer, Servicetechniker, Geschäftsführung, Neukunde) über dieselbe Backbone-Kundenreise eines B2B-Kundenportals — mit Release-Slicing (MVP/Release 2/Backlog), Drag-and-Drop-Priorisierung und Vergleichsmodus, der zeigt, wie dieselbe Aktivität für unterschiedliche Rollen gegensätzliche Priorität hat.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "3525",
        "2929",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-03",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Dieselbe Reise, vier verschiedene Karten",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/requirements-to-code-explorer.html",
        "tools/user-story-puzzle.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "studierendenakte-qualitaet",
      "datei": "tools/studierendenakte-qualitaet.html",
      "titel": "Digitale Studierendenakte — Qualität systematisch denken",
      "kurztitel": "Digitale Studierendenakte",
      "kurz": "Zehn-Kapitel-Nachschlagewerk entlang eines einzigen durchgängigen Falls (Hochschule NOVA, fehlzugeordneter Anerkennungsbescheid): alle neun ISO/IEC-25010:2023-Merkmale, ISO 25019/25012, elf Projektrollen mit Konfliktmatrix und zwei vollständig klickbar rückverfolgbare Artefaktketten von Hochschulziel bis Abnahmeentscheidung — plus Exkurs zu klassischem, agilem und use-case-basiertem Anforderungsweg.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "ISO & Compliance",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Hochschule Nordwest",
        "Hochschule NOVA"
      ],
      "themen": [
        "ISO 25010"
      ],
      "standards": [
        "ISO 25010:2023",
        "IREB",
        "BABOK",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-27",
        "auditZeileImTool": "26.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ba-lifecycle-lernreise.html",
        "tools/fallstudie-qualitaetssystem.html",
        "tools/iso-25010-kompendium.html",
        "tools/sarahs-weg-zum-qualitaetskuchen.html",
        "tools/iso-25010-banklabor.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "talentmatch-ai-sufficiency-gate",
      "datei": "tools/talentmatch-ai-sufficiency-gate.html",
      "titel": "TalentMatch AI vor dem Sufficiency-Gate",
      "kurztitel": "TalentMatch Sufficiency-Gate",
      "kurz": "Die Vantera-Fallstudie trifft RSGA (Requirements-Sufficiency-Gated Automation, IEEE RE 2026): vierstufige Szenario-Simulation mit bewusstem Aha-Moment, was ein Recruiting-Prompt ohne Vollständigkeits-Gate an Diskriminierungs-, Datenschutz- und Bußgeldrisiko auslösen würde — und wie der nachgebesserte, gegatete Prompt aussieht.",
      "rubrik": "KI Tools",
      "bereich": "Governance, Recht & Sicherheit",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Lernreise"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki",
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "PMBOK",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-21",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Stopp vor dem Startknopf",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/ki-architektur-glossar-reba.html",
        "tools/ki-risiko-klassifikationsraum.html",
        "tools/talentmatch-ml-paradigmen.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "talentmatch-ml-paradigmen",
      "datei": "tools/talentmatch-ml-paradigmen.html",
      "titel": "TalentMatch AI — Vier ML-Paradigmen im RE/BA-Blick",
      "kurztitel": "TalentMatch ML-Paradigmen",
      "kurz": "Supervised, Unsupervised, Semi-Supervised und Reinforcement Learning nicht als ML-Erklärung, sondern als vier RE/BA-Analyseaufgaben an einem Fall (Vantera Systemtechnik GmbH): je Baustein Verstehen → Arbeiten → Transfer mit ISO-25010-Badges, Requirements-Kette und Prompt-Beispiel, plus Synthese-Vergleich aller vier Paradigmen.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Wissen & Nachschlagen",
      "aufStartseite": true,
      "zweck": [
        "Lernreise"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ki",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "ISO 25010",
        "Prompting"
      ],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "EU AI Act",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-30",
        "auditZeileImTool": "30.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/ki-architektur-glossar-reba.html",
        "tools/talentmatch-ai-sufficiency-gate.html",
        "tools/vantera-talentmatch-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "user-story-puzzle",
      "datei": "tools/user-story-puzzle.html",
      "titel": "User Story Puzzle",
      "kurztitel": "User Story Puzzle",
      "kurz": "Erkunde zuerst ein anklickbares Beispiel-Backlog mit drei fertigen User Stories, dann baue selbst aus einzelnen Bausteinen korrekte User Stories zusammen — fünf Level von der Grundformel über INVEST-konforme Formulierung und Gherkin-Akzeptanzkriterien bis zu Business Value und MoSCoW-Priorität, mit fachlich begründeten Distraktoren nach IREB, INVEST und BABOK v3.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": true,
      "zweck": [
        "Spiel",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "3744",
        "34000",
        "3525",
        "9368",
        "31693"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [],
      "standards": [
        "IREB",
        "BABOK",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-11",
        "auditZeileImTool": "11.08.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/babok-kompendium.html",
        "tools/iso-25010-kompendium.html",
        "tools/requirements-to-code-explorer.html",
        "tools/story-mapping-kundenperspektiven.html",
        "tools/klarheits-sprint/index.html"
      ],
      "geprueft": false,
      "notiz": "Sketchnote zur User Story vor dem Backlog-Explorer (22.10.2026, eigener Bild-Zoom)."
    },
    {
      "id": "vantera-talentmatch-steckbrief",
      "datei": "tools/vantera-talentmatch-steckbrief.html",
      "titel": "Fallwelt-Steckbrief — Vantera Systemtechnik GmbH / TalentMatch AI",
      "kurztitel": "Fallwelt Vantera / TalentMatch AI",
      "kurz": "Referenzseite (kein Übungstool) für die meistgenutzte Denkraum-Fallwelt: feste Fakten zu Unternehmen, Personas und Prozess (Maschinenbau, 340 Mitarbeitende, Hochrisiko-KI nach EU AI Act Anhang III Nr. 4) für konsistente neue Tools, plus Business Case zum Wert früher RE-Einbindung — mit realem EU-AI-Act-Bußgeldrahmen statt Trainingszahlen.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Fallwelt-Referenz"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI",
        "Velaris Clearing"
      ],
      "themen": [
        "Fallwelt",
        "KI-Governance"
      ],
      "standards": [
        "EU AI Act",
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-09-23",
        "auditZeileImTool": "23.09.2026",
        "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-rollenwandel-explorer.html",
        "tools/bpmn-anwenderkompendium.html",
        "tools/ireb-kompendium.html",
        "tools/re-kompendium.html",
        "tools/talentmatch-ai-sufficiency-gate.html",
        "tools/talentmatch-ml-paradigmen.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "vom-prompt-zum-agenten",
      "datei": "tools/vom-prompt-zum-agenten.html",
      "titel": "Vom Prompt zum Agenten",
      "kurztitel": "Vom Prompt zum Agenten",
      "kurz": "Die vier Eskalationsstufen der KI-Steuerung — Prompt, Context, Loop und Graph Engineering — jede Stufe löst eine Grenze der vorherigen, mit RE/BA-Transfer (IREB, BABOK, INVEST), Vantera-Connect-Beispielen und Persona-Reaktionen. Stufe 5 ordnet LLM, RAG, Generative AI und Agentic AI zueinander ein.",
      "rubrik": "KI Tools",
      "bereich": "KI-Systeme bauen & steuern",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "GPM-Konferenz"
      ],
      "fallwelten": [
        "Vantera / TalentMatch AI"
      ],
      "themen": [
        "RAG",
        "Prompting",
        "KI-Modelle"
      ],
      "standards": [
        "IREB",
        "EU AI Act",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-09",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Knut bekommt einen Schlüsselbund",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ai-engineering-studio.html",
        "tools/cpmai-prozess-board.html",
        "tools/ki-risiko-klassifikationsraum.html",
        "tools/vantera-talentmatch-steckbrief.html",
        "tools/vom-rateversuch-zur-belegten-antwort.html",
        "tools/der-eisberg-des-promptens.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "vom-rateversuch-zur-belegten-antwort",
      "datei": "tools/vom-rateversuch-zur-belegten-antwort.html",
      "titel": "Vom Rateversuch zur belegten Antwort · RAG im Denkraum-Modell",
      "kurztitel": "RAG: Vom Rateversuch zur Antwort",
      "kurz": "Drei Zonen, drei Tabs: von der stillen Wissenslücke eines Sprachmodells über den Retriever als Bibliothekar (Chunking, Embedding, Similarity Search) bis zum fünfstufigen RAG-Zyklus, der aus einer Vermutung eine quellenbelegte Antwort macht.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "RAG",
        "KI-Modelle"
      ],
      "standards": [],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-27",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Knut weiß es ganz bestimmt …",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ki-black-box-simulator.html",
        "tools/ki-einsatzmuster-explorer.html",
        "tools/vom-tool-chaos-zum-mcp-handshake.html",
        "tools/wie-kommt-die-antwort-in-den-chat.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "vom-tool-chaos-zum-mcp-handshake",
      "datei": "tools/vom-tool-chaos-zum-mcp-handshake.html",
      "titel": "Vom Tool-Chaos zum MCP-Handshake",
      "kurztitel": "MCP-Handshake",
      "kurz": "Drei Zonen als Tabs: vom N×M-Werkzeug-Wirrwarr ohne gemeinsamen Standard über das strukturierende MCP-Server-Schema (Host, Client, Server, Resources/Tools/Prompts) bis zum Schritt-für-Schritt nachvollziehbaren Handshake (Initialize → Bestätigung → Discovery → Aufruf).",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "IREB"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-26",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-einsatzmuster-explorer.html",
        "tools/vom-rateversuch-zur-belegten-antwort.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "wie-ki-durch-projekte-denkt",
      "datei": "tools/wie-ki-durch-projekte-denkt.html",
      "titel": "Wie KI durch Projekte denkt",
      "kurztitel": "Wie KI durch Projekte denkt",
      "kurz": "Ein Projekt, elf Schritte: von der jungfräulichen KI-Instanz über Kontextualisierung, das STAKE-Framework, Attention und Temperatur bis zur fertigen Antwort. Zeigt an vier Projektwelten (ERP, KI-Pilot, Agile Transformation, Blank-Fall), dass Prompt Engineering derselben Denkstruktur folgt wie Requirements Engineering.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "analyse",
      "faeden": [
        "ki",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "Prompting"
      ],
      "standards": [
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-13",
        "auditZeileImTool": "03.08.2026",
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ki-steuern-mit-kompetenz.html",
        "tools/profile-engineering-lab.html",
        "tools/ki-prompt-blackbox-simulator.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "wie-kommt-die-antwort-in-den-chat",
      "datei": "tools/wie-kommt-die-antwort-in-den-chat.html",
      "titel": "Wie kommt die Antwort in den Chat? – Die RAG-Reise",
      "kurztitel": "RAG-Reise in den Chat",
      "kurz": "Acht anklickbare Stationen einer RAG-Production-Architektur im \"Sendung mit der Maus\"-Stil — von Indexing- und Query-Pipeline über Retrieval-/Answer-Quality bis zu Observability und Safety & Operations. Jede Station einmal als Alltagsbild, einmal fachlich korrekt, plus RE/BA-Anschluss.",
      "rubrik": "KI Tools",
      "bereich": "Grundlagen & Funktionsweise",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [],
      "fallwelten": [],
      "themen": [
        "RAG"
      ],
      "standards": [
        "IREB",
        "ISO 25010:2023",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-08-21",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Knut weiß es ganz bestimmt …",
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/ki-einsatzmuster-explorer.html",
        "tools/vom-rateversuch-zur-belegten-antwort.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "zettelkasten-marmorkuchen-technik",
      "datei": "tools/zettelkasten-marmorkuchen-technik.html",
      "titel": "Zettelkasten · Marmorkuchen erklärt die Zettelkasten-Technik",
      "kurztitel": "Zettelkasten Marmorkuchen",
      "kurz": "Erklärt die Zettelkasten-Technik selbst — atomare Notiz, Verknüpfung mit Verb, Notiztypen, Emergenz — anhand eines durchgehenden Marmorkuchen-Beispiels mit Sarah, Herrn Bachmeier, Ela, Lars und Petra. Im Graph beobachtbar: aus vielen Einzelverknüpfungen entsteht ein Netz, kein Baum.",
      "rubrik": "Didaktik Tools",
      "bereich": null,
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "Coaching"
      ],
      "fallwelten": [
        "Marmorkuchen"
      ],
      "themen": [
        "Zettelkasten"
      ],
      "standards": [
        "IREB",
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-27",
        "auditZeileImTool": null,
        "offen": null
      },
      "comic": "Das Rezept war doch irgendwo!",
      "beamer": "3-stufig (alt)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/re-ba/zettelkasten-reba.html",
        "tools/zettelkasten-prompt-engineering-re.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "zettelkasten-prompt-engineering-re",
      "datei": "tools/zettelkasten-prompt-engineering-re.html",
      "titel": "Zettelkasten: Prompt Engineering ist Requirements Engineering für KI-Systeme",
      "kurztitel": "Zettelkasten PE ist RE",
      "kurz": "Vernetzter Zettelkasten mit kuratierter Konzept-Karte: links Requirements Engineering, rechts Prompt Engineering, in der Mitte die gemeinsamen Prinzipien als Brücke — plus die Risiken (Missverständnisse, Halluzinationen), die beide Seiten gefährden. Mit Tag-Filtern, Volltextsuche und eigenen Zetteln.",
      "rubrik": "KI Tools",
      "bereich": "Prompt Engineering & Anwendung",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "ki",
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851",
        "9368"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar",
        "GPM-Konferenz"
      ],
      "fallwelten": [],
      "themen": [
        "Zettelkasten",
        "Prompting"
      ],
      "standards": [
        "IREB",
        "IEEE 29148",
        "ISO 25010:2023",
        "BABOK",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-07-26",
        "auditZeileImTool": null,
        "offen": null
      },
      "beamer": "3-stufig (alt)",
      "sprecherSkript": false,
      "verwandt": [
        "tools/prompt-builder.html",
        "tools/prompt-engineering-academy.html",
        "tools/re-ba/zettelkasten-reba.html"
      ],
      "geprueft": false,
      "notiz": ""
    },
    {
      "id": "vision-zielbild-werkstatt",
      "datei": "tools/vision-zielbild-werkstatt.html",
      "titel": "Vision & Zielbild-Werkstatt",
      "kurztitel": "Vision & Zielbild-Werkstatt",
      "kurz": "Bevor ein Backlog oder Projektplan entsteht, braucht ein Vorhaben ein Zielbild: Aus einem Auftrag ohne Ziel (NovaTrade Pulse, agil, oder Hochschule Nordwest, hybrid) entstehen in fünf Bausteinen Zielgruppe und Problem, Vision, Erfolgsmaß, riskanteste Annahme als Hypothese und Leitplanke. Mit Zielbild-Karte zum Herunterladen, OKR-Entwurf und Prompt-Reitern.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Projektmanagement",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Opener"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "pm"
      ],
      "dauer": "20 min (mit beiden Fällen 40 min)",
      "haufeSeminare": [
        "34000",
        "3525",
        "2929",
        "34002",
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "NovaTrade Pulse",
        "Hochschule Nordwest"
      ],
      "themen": [
        "Vision",
        "Zielbild",
        "Erfolgsmaß",
        "Hypothese",
        "Leitplanke",
        "OKR",
        "Horizontraum"
      ],
      "standards": [
        "PMBOK",
        "BABOK",
        "Scrum Guide"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Formales Siegel-Audit steht aus; Selbstprüfung beim Bau (02.10.2026): Muss-Kriterien erfüllt (Playwright 1300/390 px, vier Beamer-Stufen, DE/EN inkl. Footer, Signatur fixiert); Z9 Teilnehmenden-Version fehlt (Kann)."
      },
      "comic": "Voll beschäftigt. Wohin eigentlich?",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/okr-kaskade.html",
        "tools/vom-impuls-zur-anforderung.html",
        "tools/ba-steckbrief-business-case.html",
        "tools/agile-project-maturity-navigator.html"
      ],
      "geprueft": false,
      "notiz": "Gebaut als zweites Horizontraum-Tool, schließt die Lücke für die PM-Seminare 34000, 3525, 2929 und 34002."
    },
    {
      "id": "vom-impuls-zur-anforderung",
      "datei": "tools/vom-impuls-zur-anforderung.html",
      "titel": "Vom Impuls zur Anforderung",
      "kurztitel": "Vom Impuls zur Anforderung",
      "kurz": "Am Anfang steht ein Satz, keine Anforderung: vier Impulse aus dem Prüfungsamt der Hochschule Nordwest in vier Stationen einordnen (Symptom, Lösungsvorschlag, Ziel, Randbedingung), mit der passenden Rückfrage klären und zu einem ersten prüfbaren Anforderungsfunken formulieren. Mit Impuls-Karte zum Herunterladen und Übertrag aufs Prompten.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Opener"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": "15 min (mit allen vier Impulsen 30–40 min)",
      "haufeSeminare": [
        "9368",
        "31693",
        "3744",
        "41851"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "Hochschule Nordwest"
      ],
      "themen": [
        "Anforderungsermittlung",
        "Impuls",
        "Rückfragen",
        "Lösungsneutralität",
        "Horizontraum"
      ],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Formales Siegel-Audit steht aus; Selbstprüfung beim Bau (02.10.2026): Muss-Kriterien erfüllt (Playwright 1300/390 px, vier Beamer-Stufen, DE/EN, Signatur fixiert); Z9 Teilnehmenden-Version fehlt (Kann)."
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/stoerfall-labor.html",
        "tools/ein-fall-35-blickwinkel.html",
        "tools/stakeholder-memory.html",
        "tools/hochschule-nordwest-steckbrief.html"
      ],
      "geprueft": false,
      "notiz": "Erstes RE/BA-Tool im Horizontraum (schließt die Lücke im Fahrplan auf den Fäden RE und BA). Fallwelt Hochschule Nordwest mit festen Personas Herr Öztürk, Lars, Kanzlerin Dr. Feldmann, Ela."
    },
    {
      "id": "vom-anforderungspaket-zum-sprint",
      "datei": "tools/vom-anforderungspaket-zum-sprint.html",
      "titel": "Vom Anforderungspaket zum Sprint",
      "kurztitel": "Vom Anforderungspaket zum Sprint",
      "kurz": "Aus einem geklärten Anforderungsfunken wird ein Paket, das ein Team aufnehmen kann: vier Pakete aus der Studienakte der Hochschule Nordwest in vier Stationen zu User Story, Akzeptanzkriterien, Definition of Ready und Übergabe führen, mit Übergabe-Check und Karte zum Herunterladen sowie Übertrag aufs Prompten.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Anforderungen erheben & schärfen",
      "aufStartseite": true,
      "zweck": [
        "Übung"
      ],
      "denkraum": "umsetzung",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": "15 min (mit allen vier Paketen 30–40 min)",
      "haufeSeminare": [
        "3744",
        "9368",
        "31693",
        "41851"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "Hochschule Nordwest"
      ],
      "themen": [
        "User Story",
        "Akzeptanzkriterien",
        "Definition of Ready",
        "Refinement",
        "Übergabe ans Team",
        "Umsetzungsraum"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "Scrum Guide"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Formales Siegel-Audit steht aus; Selbstprüfung beim Bau (02.10.2026): Muss-Kriterien erfüllt (Playwright 1300/390 px, vier Beamer-Stufen, DE/EN, Signatur fixiert); Z9 Teilnehmenden-Version fehlt (Kann). Definition of Ready ist Teamvereinbarung, nicht Teil des Scrum Guide 2020."
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/vom-impuls-zur-anforderung.html",
        "tools/vision-zielbild-werkstatt.html",
        "tools/user-story-puzzle.html",
        "tools/story-mapping-kundenperspektiven.html",
        "tools/hochschule-nordwest-steckbrief.html",
        "tools/ba-auspraegungen.html"
      ],
      "geprueft": false,
      "notiz": "Setzt die Kette Zielbild → Funke → Übergabe fort und ist das erste Tool im Umsetzungsraum für RE/BA. Der Analyse- und Lösungsraum wird in der Kette übersprungen (Hinweis im Tool)."
    },
    {
      "id": "ba-auspraegungen",
      "datei": "tools/ba-auspraegungen.html",
      "titel": "BA-Ausprägungen — IT, Fachseite, PO-Sparring",
      "kurztitel": "BA-Ausprägungen",
      "kurz": "Business-Analyse ist eine Tätigkeit, kein Titel: drei Verortungen (BA in der IT, BA auf der Fachseite, BA als Sparringspartnerin des Product Owners) am Fall AN-008 der Hochschule Nordwest kennenlernen, vergleichen und von der Proxy-PO abgrenzen, mit Sieben-Szenen-Übung, Gruppenfragen und Prompt.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Nachschlagewerk"
      ],
      "denkraum": "basislager",
      "faeden": [
        "ba",
        "pm"
      ],
      "dauer": "20 min (mit Gruppenfragen 30–40 min)",
      "haufeSeminare": [
        "3744",
        "3525"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "Hochschule Nordwest"
      ],
      "themen": [
        "BA-Rolle",
        "Rollenklärung",
        "Product Owner",
        "Proxy-PO",
        "Entscheidungsrechte",
        "Perspektiven BABOK",
        "Basislager"
      ],
      "standards": [
        "BABOK",
        "IREB",
        "Scrum Guide"
      ],
      "siegel": {
        "status": null,
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": "Formales Siegel-Audit steht aus; Selbstprüfung beim Einbau (21.10.2026): Playwright 1300/390 px, vier Beamer-Stufen, DE/EN, Vertiefung, Signatur fixiert. Quellenstand laut Normen-Register 21.10.2026; IIBA-Blog als Autorenmeinung gekennzeichnet."
      },
      "comic": "Drei Plätze, dieselbe Klärungsarbeit",
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-steckbrief-business-case.html",
        "tools/ba-rollenwandel-explorer.html",
        "tools/re-szenensammlung.html",
        "tools/babok-kompendium.html",
        "tools/hochschule-nordwest-steckbrief.html",
        "tools/vom-anforderungspaket-zum-sprint.html"
      ],
      "geprueft": false,
      "notiz": "Von Michaela fertig angeliefert (21.10.2026), beim Einbau nur Crosslinks ergänzt. Die Dreiteilung ist ausdrücklich ein didaktisches Modell, kein Rollentyp von BABOK oder IREB. PO ist im Fall nicht benannt und als Übungsannahme gekennzeichnet."
    },
    {
      "id": "ki-risiken-lindenfeld",
      "datei": "tools/ki-risiken-lindenfeld.html",
      "titel": "KI-Risiken im Fall Lindenfeld Lunch",
      "kurztitel": "KI-Risiken Lindenfeld",
      "kurz": "Zehn Risiken künstlicher Intelligenz (Halluzination, Verzerrung, Datenabfluss, Prompt Injection, Datenvergiftung, Modell-Drift, Übervertrauen, übermäßige Handlungsmacht, Deepfake-Betrug, Ressourcenübernutzung), jedes mit einer Szene aus dem Fall Lindenfeld Lunch, Gegenmittel, Beispielfragen und Gruppenfrage mit Lösung. Der Block „Der Fall in zwei Minuten“ holt Teilnehmende ohne Fallkenntnis ab. Übung mit zehn Szenen, antippbare Kennungen, Deutsch/Englisch.",
      "rubrik": "KI Tools",
      "bereich": "Governance, Recht & Sicherheit",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Fallwelt-Referenz"
      ],
      "denkraum": "stoer",
      "faeden": [
        "ki",
        "re"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851",
        "9368"
      ],
      "einsatzkontext": [
        "Seminar",
        "Workshop"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "KI-Risiken",
        "Halluzination",
        "Prompt Injection",
        "Datenabfluss",
        "Deepfake",
        "OWASP LLM Top 10",
        "Fallwelt"
      ],
      "standards": [
        "OWASP LLM Top 10",
        "EU AI Act"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-12-23",
        "auditZeileImTool": null,
        "offen": [
          "K11 (Kann, dauerhaft offen)",
          "K14 (Kann, Audit-Zeile fehlt)",
          "Z9 (Kann, keine Teilnehmenden-Variante)"
        ]
      },
      "beamer": "3-stufig (K18 v2.3)",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ki-risiko-klassifikationsraum.html",
        "tools/guardrails-governance-assurance.html",
        "tools/lindenfeld-lunch-steckbrief.html",
        "tools/ba-re-case-lindenfeld-lunch.html"
      ],
      "geprueft": false,
      "notiz": "Eigene Ausarbeitung nach Anregung durch eine fremde Infografik (nicht übernommen). KI-Funktionen und Szenen sind Gedankenspiele (GS); FR-17 und BR-7 sind bewusst erfundene Kennungen als Halluzinationsbeispiel. OWASP-Stand geprüft 23.12.2026: Ausgabe 2026 (04.08.2026) ist aktuell. EU AI Act: Digital Omnibus am 27.07.2026 in Kraft, Hochrisiko Anhang III ab 02.12.2027. Navigation links, Raumfarben nicht verwendet. Logo im Tool ist ein Platzhalter (roter MK-Kreis). Quelle der Tool-Dateien: Bauskript außerhalb des Repos."
    },
    {
      "id": "lindenfeld-gateplan",
      "datei": "tools/lindenfeld-gateplan.html",
      "titel": "Lindenfeld Lunch: Gateplan",
      "kurztitel": "Gateplan Lindenfeld Lunch",
      "kurz": "Startseite der Fallwelt Lindenfeld Lunch: sieben Gates (G0 bis G6) und sechs Linien (Artefakte, Kommunikation, Blickwinkel, Leitplanken, Änderung, Nutzen) verbinden den BA/RE-Case und das Tool Projektauftrag und Pflichtenheft in einer Datei. Mit Netzplan, Linienfilter, Übung, Musterantworten und Footer (Trainerversion) sowie PDF-Handout für Teilnehmende.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re",
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "31693",
        "2929",
        "3744",
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Gate",
        "Stage Gate",
        "Projektauftrag",
        "Pflichtenheft",
        "Meilensteinplan",
        "Blickwinkel BA und PM"
      ],
      "standards": [
        "IEEE 29148",
        "ISO 25010:2023",
        "Scrum Guide",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-10-21",
        "auditZeileImTool": null,
        "offen": [
          "K11 (Kann, dauerhaft offen)",
          "K14 (Kann, Audit-Zeile fehlt)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-re-case-lindenfeld-lunch.html",
        "tools/lindenfeld-projektauftrag-pflichtenheft.html",
        "tools/lindenfeld-lunch-steckbrief.html",
        "tools/pflichtenheft-generator.html",
        "tools/lindenfeld-comic.html"
      ],
      "geprueft": false,
      "notiz": "Case und Projektauftrag sind vollständig eingebettet (Blob-URL-iframes), Bauskripte in tools/gateplan-build/. Nach jeder Änderung an Case oder Projektauftrag neu bauen. DIN 69901-5, VDI 2519 und PMBOK nur über Sekundärquellen geprüft (21.10.2026). Teilnehmendenversion: lindenfeld-gateplan-teilnehmende.html. PDF-Handout für Teilnehmende: tools/Handout_Lindenfeld-Gateplan.pdf (21.10.2026, aus tools/gateplan-build/handout.py). Kürzel (GZ, FR, OP, R, ADR, M …) sind anklickbar und öffnen ein Kontextfenster (Titel, Art, Sprung zur Fundstelle); Wörterbuch und Modul in tools/gateplan-build/ (idx_extract.py, idx_build.py), nach Änderung an Tabellen neu bauen (23.10.2026). Vierter Reiter „Comic“ mit der eingebetteten Seite tools/lindenfeld-comic.html (24.10.2026); nach Änderung der Comic-Seite Gateplan neu bauen. Stand 07.11.2026: Stage-Gate-Regel vereinheitlicht (Freigabe Release 2 bei EM-1 mindestens 35 %, GZ-1 höchstens 26,5 % als Freigabeschwelle, GZ-4 mindestens 770 Gäste pro Tag; ungeklärte Beschwerde zu L-3 verhindert Grün), OP-04 geschlossen, Leitplanken L-1 bis L-4 in Kapitel 6 des Pflichtenhefts. Festlegungen: Case-Bibel im Projekt MKU-BA-RE. Case, Steckbrief und Change-Schleuse werden in einem Folge-PR angeglichen. Stand 08.11.2026 (Konsistenzprüfung): Gate G6, Linie L: KR3.2-Auflage mit Marke A statt F (im Case Vorschlag); Gateplan und Handout neu gebaut. Eingebetteter Case mit ES-1–ES-8 neu gebaut. Folgearbeiten 08.11.2026 (PR #249): G6 „Gate in Kürze“ trennt Go-Kriterien (EM-1, GZ-1, GZ-4, Fall) vom Ampel-Vorschlag (Annahme); Linie N am G6 mit Marke A, weil der Case die Ampel als Vorschlag führt."
    },
    {
      "id": "lindenfeld-gateplan-teilnehmende",
      "datei": "tools/lindenfeld-gateplan-teilnehmende.html",
      "titel": "Lindenfeld Lunch: Gateplan (Teilnehmende)",
      "kurztitel": "Gateplan (Teilnehmende)",
      "kurz": "Teilnehmendenversion des Gateplans: ohne Footer, ohne „Alle auflösen“ und ohne Musterantworten, zum Weitergeben an die Gruppe.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re",
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "31693",
        "2929",
        "3744"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Gate",
        "Stage Gate"
      ],
      "standards": [
        "IEEE 29148",
        "ISO 25010:2023",
        "Scrum Guide",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-10-21",
        "auditZeileImTool": null,
        "offen": [
          "K11 (Kann, dauerhaft offen)",
          "K14 (Kann, Audit-Zeile fehlt)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/lindenfeld-gateplan.html"
      ],
      "geprueft": false,
      "notiz": "Variante der Trainerversion, kein eigener Inhalt. Wird aus denselben Bauskripten erzeugt."
    },
    {
      "id": "ba-re-case-lindenfeld-lunch",
      "datei": "tools/ba-re-case-lindenfeld-lunch.html",
      "titel": "BA/RE-Case Lindenfeld Lunch",
      "kurztitel": "BA/RE-Case Lindenfeld Lunch",
      "kurz": "Durchgehender Fall für Einsteigerinnen und Einsteiger in BA und RE: von der Vision über Business Case, Anforderungen, Epics, Use Cases und Stories bis zu Testfall, Rückverfolgung, Change Request und OKR, mit Kurzpfad „Nutzen steuern“.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Lernreise"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "31693",
        "9368",
        "3744",
        "8932"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Business Case",
        "Anforderungen",
        "User Story",
        "Testfall",
        "Rückverfolgung",
        "Change Request",
        "OKR",
        "Use Case",
        "Persona",
        "Geschäftsprozesse",
        "BPMN"
      ],
      "standards": [
        "IREB",
        "BABOK",
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": "2026-10-21",
        "auditZeileImTool": null,
        "offen": [
          "K11 (Kann, dauerhaft offen)",
          "K14 (Audit-Zeile fehlt)",
          "K19 (Systemprompt ist Co-Trainer-Prompt, kein Master-Bau-Prompt)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/lindenfeld-lunch-steckbrief.html",
        "tools/lindenfeld-gateplan.html",
        "tools/lindenfeld-projektauftrag-pflichtenheft.html",
        "tools/okr-kaskade.html",
        "tools/lindenfeld-comic.html"
      ],
      "geprueft": false,
      "notiz": "Von Michaela angeliefert; für den Hub um Rücksprung, Einbettungsmodus und Bild-Zoom ergänzt (Skripte am Dateiende). Der Systemprompt in der Footer-Box ist ein Co-Trainer-Prompt und noch kein Master-Bau-Prompt (K19). Sprecher-Skript mit Zeitangaben je Station. Sketchnotes zu Business Case, Anforderungsdokumentation, Persona, Use Case und User Story je am Stationsanfang (22.10.2026, Alt-Text DE/EN, Bild-Zoom). Kürzel (GZ, FR, OP, R, ADR, M …) sind anklickbar und öffnen ein Kontextfenster (Titel, Art, Sprung zur Fundstelle); Wörterbuch und Modul in tools/gateplan-build/ (idx_extract.py, idx_build.py), nach Änderung an Tabellen neu bauen (23.10.2026). Station 4a Geschäftsprozesse (23.10.2026): Ist-Prozess mit Minuten, Soll-Prozess in BPMN (Exkurs aus Station 4 hierher verschoben), Zeitrechnung zu GZ-3, Schritt zur Anforderung, zwei Abstimmungen, Übung, Checkliste; Zeitaufteilung ist Planungsannahme, nur 65 und 20 Minuten stammen aus dem Fall. Stand 07.11.2026: Ampel und Station 1 nach der vereinheitlichten G6-Regel (EM-1 ≥ 35 %, GZ-1 ≤ 26,5 % als Freigabeschwelle, GZ-4 ≥ 770 Gäste/Tag, L-3 verhindert Grün), Kontextkasten Vision 2050 in Station 0a (Annahme, Leitbild), Hinweis in Station 7, Glossar L-1 bis L-4, OKR-Canvas Feld 2 mit den Kennungen. Stage-Gate-Simulator mit viertem Regler GZ-4 (Gäste pro Tag) und Szenario „Gäste bleiben aus“; Gelb auch bei GZ-4 unter 770. Stand 08.11.2026 (Konsistenzprüfung): Glossar L-1, L-2, L-4 mit „Nummer abgeleitet; im Fall nummeriert ist nur L-3“; Musterantwort zum OKR-Canvas ordnet Feld 2 ein (L-3 belegt, L-1, L-2, L-4 abgeleitet); Station 1: Stage Gate „6 Monate nach Go-live (Projektmonat 12)“. Station 10: Aufgaben-Kennungen von Gudrun Stahl G1–G8 in ES-1–ES-8 umbenannt (Annahme, Vorschlag noch zu bestätigen), damit G0–G6 nur die Gates im Gateplan bezeichnen. Folgearbeiten 08.11.2026 (PR #249): ES-1–ES-8 von Michaela bestätigt, Marke Annahme bleibt; Hinweis am Schreibtisch aus Station 10 entfernt, Trainerhinweis im Handbuch. Stage Gate in Station 3a und 9 (inkl. Simulator) mit Bezugspunkt „6 Monate nach Go-live (Projektmonat 12)“. Station 8: Hinweis, dass NFR-10 im Pflichtenheft aus CR-01 abgeleitet ist; NFR-Tabelle (NFR-01 bis NFR-09) unverändert."
    },
    {
      "id": "change-schleuse",
      "datei": "tools/change-schleuse.html",
      "titel": "Change-Schleuse: vom Änderungswunsch zur Entscheidung, die trägt",
      "kurztitel": "Change-Schleuse",
      "kurz": "Simulation am Fall Lindenfeld Lunch: Eine Änderung trifft auf die abgestimmte Basislinie. In zwölf Schritten von Bewertungs-Check (Fakt, Annahme, Meinung) über Schleuse (SCOPE, HALT, frühere Entscheidung) und berechnete Auswirkung bis zu Change Request mit Souveränitäts-Ticket, nächster Dokumentversion, Board, Aufwand, Dauer und Kosten sowie Historie als Markdown-Datei.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Priorisierung & Änderungen",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Demonstrator"
      ],
      "denkraum": "stoer",
      "faeden": [
        "re",
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693",
        "3744",
        "8932",
        "2929"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Change Request",
        "Änderungsmanagement",
        "Basislinie",
        "Rückverfolgbarkeit",
        "Auswirkungsanalyse",
        "Fakt, Annahme, Meinung",
        "SCOPE",
        "HALT",
        "Souveränitäts-Ticket",
        "Versionierung",
        "Kanban-Board",
        "Aufwandsschätzung",
        "Gantt-Diagramm"
      ],
      "standards": [
        "IREB",
        "IEEE 29148",
        "BABOK",
        "PMBOK",
        "ISO 25010:2023"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-01",
        "auditZeileImTool": "2026-11-01",
        "offen": [
          "K11 (Kann: Radien 8/10 px statt 12/16 px)",
          "K13 (Kann: Vortrags-Skript nur fünf Stichpunkte)",
          "Z6 (Kann: CR nicht je Abschnitt ausgeschrieben)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/ba-re-case-lindenfeld-lunch.html",
        "tools/lindenfeld-projektauftrag-pflichtenheft.html",
        "tools/lindenfeld-lunch-steckbrief.html",
        "tools/stoerfall-labor.html",
        "tools/hausmodell-denkraeume.html"
      ],
      "geprueft": false,
      "notiz": "Von Michaela am 01.11.2026 angeliefert. Audit am 01.11.2026 nach Checkliste v2.1 (K1–K22, Z1–Z9): Erstprüfung ❌ (K5 Kürzel-Knöpfe 12,96 px, K18 Beamer-Größen zu klein, K22-Begründung fehlte, K17 ISO/IEC 25010 ungeprüft), nach Korrektur ✅ Zertifiziert, siehe tools/Audit-Protokoll_Change-Schleuse.md. K20: Inhalt der Schritte entsteht per JavaScript; Michaela hat am 01.11.2026 entschieden, dass der Hinweis ohne JS für dieses Simulator-Tool genügt. Dauer im Tool nicht angegeben. CR-01 stammt aus dem Fall, CR-02 bis CR-06 sind Annahmen; Beispielwerte in Schritt 10 (Tagessätze, Zeitpuffer, Stunden je Punkt) sind Annahmen. Links „Dokument im Fall öffnen“ springen über statische ids zu den Einträgen in Steckbrief, Projektauftrag/Pflichtenheft (Teilnehmende) und BA/RE-Case (tools/gateplan-build/anchor_build.py). Nutzt weder Netz noch Speicher; Schritt 11 schreibt und liest eine Markdown-Datei. Stand 07.11.2026: Glossar „Stage Gate“ auf „sechs Monate nach Go-live (Projektmonat 12, M6)“ korrigiert. Audit-Status nicht neu erhoben. Neuer Beispiel-Antrag CR-07 „Zweite Sprache schon in Release 1“ (Annahme, Vision 2050, NFR-11); Erweiterung statt Souveränitätsfrage. Audit-Status nicht neu erhoben."
    },
    {
      "id": "konfiguration",
      "datei": "tools/konfiguration.html",
      "titel": "Konfiguration: so arbeite ich mit Claude",
      "kurztitel": "Konfiguration",
      "kurz": "Das Regal mit vier Fächern (Skills, Leitplanken, Fälle, Denkweisen): wie Michaela mit Claude arbeitet und wie Teilnehmende ihren eigenen Wissenskosmos aufbauen. Mit Übung und Glossar.",
      "rubrik": null,
      "bereich": null,
      "aufStartseite": false,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "basislager",
      "faeden": [],
      "dauer": null,
      "haufeSeminare": [],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Konfiguration",
        "Skills",
        "Leitplanken",
        "Wissenskosmos",
        "Denkräume OS"
      ],
      "standards": [],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-01",
        "auditZeileImTool": "Zuletzt geprüft: 01.11.2026 · Status: ✅ Zertifiziert",
        "offen": [
          "Kann-Kriterien K11 (Design-System-Radien), K12, K13 nicht vollständig"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/raum-schleusen.html"
      ],
      "geprueft": false,
      "notiz": "Am 01.11.2026 gemeinsam mit Michaela entwickelt, Entwurfs-PR. Leitplanken dürfen öffentlich sein (Michaela, 01.11.2026). Verlinkt über die linke Leiste von index.html, nicht über ein Regal-Kachel. K22 entfällt (Kartentool). Inhalt v2 (01.11.2026): Einleitung, Gehört-hierher-Boxen und aufklappbare Karten mit Erklärung und Beispiel je Fach, Regal-Grafik und Fach-Kacheln, Stand des Denkräume-OS-Abgleichs (zwei neue Leitplanken, Eisberg kippt)."
    },
    {
      "id": "skills-kompetenzlandkarte",
      "datei": "tools/skills-kompetenzlandkarte.html",
      "titel": "Skills: L&D-Kompetenzlandkarte",
      "kurztitel": "Skills-Landkarte",
      "kurz": "39 L&D-Kompetenzen in acht Clustern, jede mit einem Skill (vorhanden, teilweise, Entwurf, geplant). Die acht neuen Skills lassen sich im Tool ansehen, mit Technik-Check je KI-Plattform (Claude, ChatGPT, Gemini, Copilot) und einer Übung.",
      "rubrik": "KI Tools",
      "bereich": "KI-Systeme bauen & steuern",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "basislager",
      "faeden": [
        "ki"
      ],
      "dauer": null,
      "haufeSeminare": [
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Skills",
        "L&D",
        "Trainingskonzeption",
        "Fotoprotokoll",
        "Agent Skills"
      ],
      "standards": [],
      "siegel": {
        "status": "Automatisierte Prüfung bestanden, Siegel-Audit offen",
        "letztesAudit": "2026-12-07",
        "auditZeileImTool": "Zuletzt geprüft: 07.12.2026 · Status: Automatisierte Prüfung bestanden, Siegel-Audit offen",
        "offen": [
          "Formales Siegel-Audit K1–K22, Z1–Z10, N1–N4 steht aus"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/konfiguration.html"
      ],
      "geprueft": false,
      "notiz": "Am 07.12.2026 entwickelt. Vorlage: Infografik Claude L&D-Ordner (Titel 40, aufgelistet 39 Kompetenzen). Farbwelt vom Kreativitätskompendium. K22 entfällt (Karten und Listen)."
    },
    {
      "id": "hausmodell-denkraeume",
      "datei": "tools/hausmodell-denkraeume.html",
      "titel": "Hausmodell der Denkräume: fünf Räume, ein Eingangsflur, ein Prüfstand",
      "kurztitel": "Hausmodell der Denkräume",
      "kurz": "Die fünf Denkräume als Haus, Stockwerk für Stockwerk aufgebaut: Zeichnung und Grundriss mit antippbaren Räumen, Prüffragen, Beispielfragen und Gruppenfragen mit Lösung je Raum, Stördrohne, Gates und Schleusen als zwei getrennte Spuren. Eine Reiseroute führt durch 14 Stationen; Fall-Kennungen und Personen aus Lindenfeld Lunch sind antippbar.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Priorisierung & Änderungen",
      "aufStartseite": true,
      "zweck": [
            "Lernreise",
            "Demonstrator"
      ],
      "denkraum": "rundreise",
      "faeden": [
            "re",
            "ba",
            "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
            "9368",
            "31693",
            "3744"
      ],
      "einsatzkontext": [
            "Workshop",
            "Seminar"
      ],
      "fallwelten": [
            "Lindenfeld Lunch"
      ],
      "themen": [
            "Denkräume OS",
            "Hausmodell",
            "Schleusen",
            "Gates",
            "Prüffragen",
            "Stördrohne",
            "Change Request",
            "Testraum",
            "Gute Fragen je Raum"
      ],
      "standards": [
            "IREB",
            "BABOK",
            "PMBOK"
      ],
      "siegel": {
            "status": "Auditiert & zertifiziert",
            "letztesAudit": "2026-11-29",
            "auditZeileImTool": "29.11.2026",
            "offen": null
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
            "tools/raum-schleusen.html",
            "tools/change-schleuse.html",
            "tools/denkraeume-navigator.html",
            "tools/lindenfeld-gateplan.html",
            "tools/anforderungsreise.html"
      ],
      "geprueft": false,
      "notiz": "Am 28.11.2026 gemeinsam mit Michaela entwickelt (Entwürfe 1 bis 30 in Chats), Einbau auf Michaelas Wunsch. Fünf Räume als Haus (Weg, Eingangsflur, Prüfstand als Sicht, Testraum als Anbau). Schleusen S1–S6 und Gates G0–G6 stehen getrennt, keine Abbildung zwischen beiden. Zahlen und Kennungen aus den Originalen in tools/ (Lindenfeld). Eigene Zeichnungen von Michaela (Drohnen-Weg, Gateplan, Comicfigur als Logo)."
    },
    {
      "id": "raum-schleusen",
      "datei": "tools/raum-schleusen.html",
      "titel": "Raum-Schleusen: Wann öffnet sich die Tür zwischen den Denkräumen?",
      "kurztitel": "Raum-Schleusen",
      "kurz": "Sechs Schleusen zwischen den Denkräumen (Horizontraum, Analyse-, Lösungs-, Umsetzungs-, Störraum) prüfen mit Pflicht- und Wichtig-Fragen, ob ein Team weitergehen darf. Mit Übergaben (Projektauftrag, Arbeitspaket, User Story), Drohnenticket für Change Requests, Werkzeug- und Dokumentenboard mit Musterlösungen aus dem Fall Lindenfeld Lunch und Sprüngen in den Fall.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Priorisierung & Änderungen",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "rundreise",
      "faeden": [
        "re",
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693",
        "3744",
        "8932",
        "2929"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Denkräume OS",
        "Schleusen",
        "Change Request",
        "Drohnenticket",
        "Definition of Done",
        "Projektauftrag",
        "User Story",
        "Arbeitspaket",
        "Dokumente je Denkraum",
        "Flughöhe"
      ],
      "standards": [
        "IREB",
        "BABOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-01",
        "auditZeileImTool": null,
        "offen": [
          "Kann-Kriterien K11 (Design-System-Radien), K12, K13 nicht vollständig"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/change-schleuse.html",
        "tools/ba-re-case-lindenfeld-lunch.html",
        "tools/lindenfeld-projektauftrag-pflichtenheft.html",
        "tools/denkraeume-navigator.html",
        "tools/hausmodell-denkraeume.html"
      ],
      "geprueft": false,
      "notiz": "Am 06.11.2026 ergänzt: Mini-Demo (ca. 5 Minuten, CR-01 mit Rückverfolgung ab BR-1), Ansicht-Schalter (EN, Beamer, Teilnehmende) in der linken Navigation, Nacharbeit-Checkliste, antippbare Fall-IDs. Audit-Zeile aus dem Fuß entfernt (K14-Verfall), Re-Audit nach K1–K22 offen. Am 01.11.2026 gemeinsam mit Michaela entwickelt, noch nicht nach K1–K22 auditiert. Fachlicher Stand: 90 Minuten gelten für CR-01 (BA/RE-Case, genehmigt mit Bedingung); Steckbrief, Projektauftrag und Gateplan wurden am 01.11.2026 angeglichen, der 75-Minuten-Kompromiss ist dort nur noch die Alternative. Drohnen = Stakeholder mit Idee oder Regelbruch, Drohnenticket mit sieben Feldern. Einträge mit „Gedankenspiel“ oder „zu prüfen“ sind im Fall nicht belegt. Am 01.11.2026 um elf Dokumente aus dem Eisberg (Strategiepapier, Vision Statement, Roadmap, Machbarkeitsstudie, Projektauftrag, Lastenheft, Pflichtenheft, Product Backlog, Projektstrukturplan, Terminplan, Kostenplan) und die Flughöhe je Raum ergänzt; Artefakt des Umsetzungsraums heißt jetzt Lauffähiger Liefergegenstand. Die neuen Dokumente haben noch keine Musterlösung aus dem Fall. Störraum-Bild \"Der Eisberg kippt\" (vier Bilder, DE/EN, mit Beispielfragen und Lösung) in der Raumansicht des Störraums, Stand 01.11.2026. Fußboxen (Systemprompt, Handbuch, Vortrags-Skript) nennen das Drohnenticket; Normen-Register am 01.11.2026 geprüft (29148 Ausgabe 2 gilt weiter, BABOK v3, IREB-Lehrplan 3.3). Stand 07.11.2026: Kennungen der sechs Schleusen von G1–G6 auf S1–S6 umgestellt (Namensgleichheit mit den Gates G0–G6 des Gateplans vermieden); Sprecher-Skript angepasst. Audit-Status nicht neu erhoben."
    },
    {
      "id": "lindenfeld-projektauftrag-pflichtenheft",
      "datei": "tools/lindenfeld-projektauftrag-pflichtenheft.html",
      "titel": "Lindenfeld Lunch: Projektauftrag und Pflichtenheft",
      "kurztitel": "Projektauftrag und Pflichtenheft",
      "kurz": "Leitet aus dem fertigen Fall Lindenfeld Lunch Projektauftrag und Pflichtenheft für Release 1 ab: jede Zeile mit Herkunftsmarke (Fall, Abgeleitet, Annahme), Validierungsbericht, Einzelfrage-Übungen und BA-Facetten als Brille.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re",
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "31693",
        "9368",
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Projektauftrag",
        "Pflichtenheft",
        "Lastenheft",
        "Herkunftsmarken",
        "Validierung"
      ],
      "standards": [
        "IEEE 29148",
        "ISO 25010:2023",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-10-21",
        "auditZeileImTool": null,
        "offen": [
          "K11 (Kann, dauerhaft offen)",
          "K14 (Kann, Audit-Zeile fehlt)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/pflichtenheft-generator.html",
        "tools/lindenfeld-lunch-steckbrief.html",
        "tools/ba-re-case-lindenfeld-lunch.html",
        "tools/lindenfeld-gateplan.html"
      ],
      "geprueft": false,
      "notiz": "Zahlen mit Python nachgerechnet (Validierungsbericht in Station 2). DIN 69901-5, VDI 2519 und PMBOK nur über Sekundärquellen geprüft (21.10.2026). Teilnehmendenversion: lindenfeld-projektauftrag-pflichtenheft-teilnehmende.html. Sketchnotes zu Lastenheft und Pflichtenheft am Anfang von Station 3 (22.10.2026, Alt-Text DE/EN, Bild-Zoom). Kürzel (GZ, FR, OP, R, ADR, M …) sind anklickbar und öffnen ein Kontextfenster (Titel, Art, Sprung zur Fundstelle); Wörterbuch und Modul in tools/gateplan-build/ (idx_extract.py, idx_build.py), nach Änderung an Tabellen neu bauen (23.10.2026). Stand 07.11.2026: Leitplanken L-1 bis L-4 aus der Vision ergänzt (Kapitel 6), GZ-4 in Kapitel 9, GZ-1-Freigabeschwelle 26,5 % und EM-1-Schwelle 35 %, OP-04 geschlossen. Die elf Dokumente haben seit 01.11.2026 Musterlösungen aus dem Fall Lindenfeld Lunch, mit Herkunftsmarke (Fall, Abgeleitet, Gedankenspiel). Am 01.11.2026 entschieden: Horizontraum fragt „Wohin schauen wir?“, User Story ist Übergabeartefakt (Lösung zu Umsetzung), Cynefin im Analyseraum, Abnahmeprotokoll im Umsetzungsraum, Projektabschlussbericht im Störraum (Board jetzt 45 Karten, 32 Dokumente). Stand 08.11.2026 (Konsistenzprüfung): Kapitel 9 des Projektauftrags trennt Gate-Kriterien (EM-1, GZ-1, GZ-4, L-3-Stoppregel, KR3.2-Auflage als Annahme) von „Nachweisen ohne Schwelle“ (Zeitverwertung, Vertrauen KR3.1 als Annahme); Ampel Grün/Gelb/Rot aus Case Station 9 als Annahme ergänzt; Zeile L-4 verweist auf „Projektauftrag, Kapitel 9“."
    },
    {
      "id": "lindenfeld-projektauftrag-pflichtenheft-teilnehmende",
      "datei": "tools/lindenfeld-projektauftrag-pflichtenheft-teilnehmende.html",
      "titel": "Lindenfeld Lunch: Projektauftrag und Pflichtenheft (Teilnehmende)",
      "kurztitel": "Projektauftrag (Teilnehmende)",
      "kurz": "Teilnehmendenversion von Projektauftrag und Pflichtenheft: ohne Footer, ohne „Alle auflösen“ und ohne Musterantworten.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "Business-Analyse",
      "aufStartseite": true,
      "zweck": [
        "Übung",
        "Demonstrator"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re",
        "ba",
        "pm"
      ],
      "dauer": null,
      "haufeSeminare": [
        "31693",
        "9368"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Projektauftrag",
        "Pflichtenheft"
      ],
      "standards": [
        "IEEE 29148",
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-10-21",
        "auditZeileImTool": null,
        "offen": [
          "K11 (Kann, dauerhaft offen)",
          "K14 (Kann, Audit-Zeile fehlt)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [
        "tools/lindenfeld-projektauftrag-pflichtenheft.html"
      ],
      "geprueft": false,
      "notiz": "Variante der Trainerversion, kein eigener Inhalt."
    },
    {
      "id": "kreativitaetskompendium",
      "datei": "tools/kreativitaetskompendium.html",
      "titel": "Kreativitätskompendium",
      "kurztitel": "Kreativität",
      "kurz": "35 Kreativitäts- und Moderationsmethoden in sechs Farben (Weiten, Verstehen, Verengen, Team, Struktur, Warm-up): Methoden-Finder, Methodenkarten mit animierter Skizze, Schritten, Beispielfragen und aufdeckbarer Lösung, SCAMPER-Rad, Ablaufplaner, Selbsttest, Teilnehmendenansicht und Sprachumschalter Deutsch/Englisch.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Projektmanagement",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Workshop-Canvas"
      ],
      "denkraum": "moeglichkeit",
      "faeden": [
        "ba",
        "pm"
      ],
      "dauer": "90 min",
      "haufeSeminare": [
        "3744"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Kreativität",
        "Brainstorming",
        "Moderation",
        "Workshop",
        "Ideenfindung",
        "Design Thinking",
        "Retrospektive",
        "Priorisierung"
      ],
      "standards": [],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": null,
        "auditZeileImTool": null,
        "offen": [
          "Erstaudit nach Checkliste v2.1 steht aus",
          "K20: Englisch nur teilweise (Navigation, Überschriften, Bedienelemente); Methodentexte noch deutsch",
          "K19: Master-Bau-Prompt im Footer ist kompakt gefasst"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/zeit-konflikt-kompendium.html",
        "tools/projekt-werkzeugkoffer.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 26.11.2026. Firmenneutral, keine Fallwelt. Anlass: Teamworkshop Kreativität und Motivation (Egapark Erfurt). 35 Methoden mit Skizze und Lösungskarte, Ablaufplaner, Selbsttest. Kein Kompendium-Fließtext, daher K22 als Kurz/Voll-Toggle nur für Kernideen. Am 30.11.2026 vertieft: Farblegende der sechs Denkhüte (mit Leitfragen und Fallstrick) und je Methode ein Praxisblock (Passt, wenn / Stolperstein / Moderationstipp)."
    },
    {
      "id": "zeit-konflikt-kompendium",
      "datei": "tools/zeit-konflikt-kompendium.html",
      "titel": "Zeit- und Konfliktkompendium",
      "kurztitel": "Zeit & Konflikt",
      "kurz": "20 Methoden für Projektteams in vier Bereichen: Zeit planen und priorisieren, schätzen und steuern, Konflikte verstehen, im Gespräch klären und entscheiden — mit Methoden-Board, Situations-Navigator, Fallübung in vier Schritten, Entscheidungs-Training mit neun Fragen, Glossar mit 36 Begriffen, Teilnehmendenansicht und Sprachumschalter Deutsch/Englisch.",
      "rubrik": "Agiles Arbeiten & Projektmanagement",
      "bereich": "Projektmanagement",
      "aufStartseite": true,
      "zweck": [
        "Nachschlagewerk",
        "Übung"
      ],
      "denkraum": "stoer",
      "faeden": [
        "pm"
      ],
      "dauer": "90 min",
      "haufeSeminare": [
        "3744",
        "3525",
        "2929",
        "34002",
        "8932",
        "5453"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [],
      "themen": [
        "Zeitmanagement",
        "Priorisierung",
        "Schätzung",
        "Puffer",
        "Konfliktmanagement",
        "Eskalation",
        "Kommunikation",
        "Verhandlung",
        "Mediation",
        "Verantwortung"
      ],
      "standards": [
        "PMBOK"
      ],
      "siegel": {
        "status": "Auditiert & zertifiziert",
        "letztesAudit": "2026-11-29",
        "auditZeileImTool": "2026-11-29",
        "offen": null
      },
      "beamer": "4-stufig",
      "comic": "18 dreiteilige Comics als Einstieg, je einer pro Methode (außer Konfliktarten und Dramadreieck), Galerie mit zwei Comics nebeneinander",
      "sprecherSkript": true,
      "verwandt": [
        "tools/stakeholder-management-kompendium-fachbuch.html",
        "tools/priorisierungslabor.html",
        "tools/ipma-icb4-kompendium.html",
        "tools/stoerfall-labor.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 27.10.2026. Firmenneutral, keine Fallwelt. Moderationsleitfäden für 90 Minuten und halben Tag im Vortrags-Skript. Erstaudit 27.10.2026 nach Checkliste v2.1 (K1–K22, Z1–Z9): ⭐ Zertifiziert mit Auszeichnung, siehe tools/Audit-Protokoll_Zeit-Konflikt-Kompendium.md. Am 28.10.2026 18 Comics (Galerie, Comicknopf links in der Navigation und in jeder Methodenkarte) ergänzt, Nachprüfung im Audit-Protokoll. Am 29.11.2026 Navigation immer links (Schubfach unter 1000 px), hellblau, mit Logo und den Schaltern Beamer, Sprache und Vertiefung fest oben in der Leiste; Entscheidungs-Training auf neun Fragen; sechs neue Glossarbegriffe; Quelle zu Methode 14 korrigiert, Methode 15 in Quellen und Normen-Register ergänzt; Nachprüfung im Audit-Protokoll."
    },
    {
      "id": "lindenfeld-fa-neun-spuren",
      "datei": "tools/lindenfeld-fa-neun-spuren.html",
      "titel": "Lindenfeld Lunch: Eine FA, neun Spuren",
      "kurztitel": "Lindenfeld: FA, neun Spuren",
      "kurz": "Zwei Schritte am Fall der Cafeteria-App: erst eine funktionale Anforderung mit muss, soll oder kann verbindlich formulieren, dann sehen, wie aus derselben FA neun nicht-funktionale Spuren nach ISO/IEC 25010:2023 entstehen, je mit NFA, User Story und Akzeptanzkriterium. Mit Einzelfrage-Übung, Qualitätsring und DE/EN-Umschalter.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re",
        "ba"
      ],
      "dauer": null,
      "haufeSeminare": [
        "9368",
        "31693",
        "3744"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "ISO 25010",
        "Anforderungen formulieren",
        "muss soll kann",
        "FA/NFA",
        "User Story",
        "Akzeptanzkriterium"
      ],
      "standards": [
        "ISO 25010:2023",
        "IREB"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": "2026-11-05",
        "auditZeileImTool": null,
        "offen": [
          "Erstaudit durch Michaela steht aus (Selbstprüfung am Bautag: K1, K18, K20, K21, Z1 bis Z4 im Browser geprüft)",
          "K14 (Audit-Zeile fehlt)"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [
        "tools/iso-25010-kompendium.html",
        "tools/fa-nfa-rollen-spuren.html",
        "tools/user-story-puzzle.html",
        "tools/lindenfeld-projektauftrag-pflichtenheft.html"
      ],
      "geprueft": false,
      "notiz": "Neu am 05.11.2026, entstanden aus dem Demonstrator-Kapitel des ISO-25010-Kompendiums, auf Lindenfeld Lunch angepasst und um Schritt 1 (muss/soll/kann) erweitert. Zahlen und Rechtsbezüge im Fall sind Beispielwerte. K22 entfällt (Demonstrator), im Handbuch begründet."
    },
    {
      "id": "story-slicing-lindenfeld",
      "datei": "tools/story-slicing-lindenfeld.html",
      "titel": "Lindenfeld Lunch: Vom Epic zur fertigen Story",
      "kurztitel": "Lindenfeld: Epic zur Story",
      "kurz": "Ein Epic der Cafeteria-App wird Schritt für Schritt zu fertigen Stories: Epic und Use Case unterscheiden, in der Use-Case-Werkstatt sehen, welcher Eintrag welches Artefakt füllt (Use Case, Lastenheft, Stakeholder-Analyse, Business Case, Change Request), über Verben zerlegen, mit SPIDR schneiden, Personas zuordnen, mit MoSCoW priorisieren, die Definition of Ready mit SMART und die Definition of Done mit INVEST prüfen. Dazu Qualität und Sicherheit nach ISO/IEC 25010 und 27001, Testfälle, Change Request, Wirkung, Refinement (mit DEEP) und ein Workflow in Claude Code bis zum Jira-Import. Neu: durchgehend am echten Fall (US-01 bis US-12, UC-01 bis UC-07, BR-1 bis BR-6, CR-01), Kontextfenster für alle Kennungen, Prüfbretter für SMART und INVEST, Schlangen-Workflow zum Antippen, Vertiefungs-Umschalter und der Blick über die Schulter des Umsetzers (US-06 in SQL, Python und Test). Mit Gruppenfragen, Einzelfrage-Übung und DE/EN.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": true,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re",
        "ba",
        "pm",
        "ki"
      ],
      "dauer": "ca. 2 Std. 50 min komplett (einzelne Abschnitte 5–20 min)",
      "haufeSeminare": [
        "3744",
        "9368",
        "34000",
        "3525",
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Epic",
        "Use Case",
        "Use-Case-Werkstatt",
        "Lastenheft",
        "Stakeholder-Analyse",
        "Business Case",
        "Epic-Agent",
        "User Story",
        "Story Slicing",
        "SPIDR",
        "Persona",
        "MoSCoW",
        "Definition of Ready",
        "Definition of Done",
        "INVEST",
        "SMART",
        "Akzeptanzkriterium",
        "Testfall",
        "Change Request",
        "Refinement",
        "Story Map",
        "Jira",
        "Claude Code",
        "Workflow-Automatisierung",
        "DEEP",
        "Story Elaboration",
        "Entscheidungstabelle",
        "MASTeR",
        "Geschäftsregel",
        "Umsetzung in Code",
        "ISO 25010",
        "ISO 27001"
      ],
      "standards": [
        "ISO 25010:2023",
        "ISO 27001:2022",
        "Scrum Guide",
        "BABOK",
        "IREB"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": "2026-11-26",
        "auditZeileImTool": "2026-11-26",
        "offen": [
          "Erstaudit durch Michaela steht aus (Selbstprüfung am 25.11.2026, Protokoll: tools/Audit-Protokoll_Story-Slicing-Lindenfeld.md)",
          "Umbau auf den Fall (25.–26.11.2026 Entwurf, 08.12.2026 eingebaut): Kennungen und Zahlen gegen die Originale im Repo (tools/) abgleichen; Seitenzahlen der Fundstellen stammen aus Suchtreffern, nicht aus seitenweiser Lektüre",
          "Station 13a: Beispielcode ist eine Annahme (Datenmodell nicht gelesen, nicht ausgeführt); Zuordnung der Aktionen zu R1 bis R4 abgeleitet; BR-2-Wortlaut und TF-21 nicht Zelle für Zelle geprüft",
          "Fachliche Prüfung der Beispielinhalte in Station 3a durch Michaela",
          "Epic-Agent (externes Artefakt) ohne DE/EN, vier Footer-Boxen und Audit"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": true,
      "verwandt": [],
      "geprueft": false,
      "notiz": "Neu am 25.11.2026 (Upload von Michaela). Durchgängige Lindenfeld-Lunch-Reise vom Epic bis zum Jira-Import. K22 entfällt (Demonstrator mit Übungen), im Handbuch begründet. Keine Persistenz, kein localStorage. Station 3 (Zerlegen) wieder mit Block „Epic oder Use Case“ und Sortierübung; neu am 25.11.2026: Station 3a Use-Case-Werkstatt (animiert, Umschalter Use Case, Lastenheft, Stakeholder-Analyse, Business Case, Change Request: welcher Eintrag welches Artefakt füllt), feste Schalterleiste unten, Link zum Epic-Agenten (separates claude.ai-Artefakt, braucht Internet, noch ohne DE/EN, Footer und Audit). Inhalte der Beispiele (Betriebsrat, 30-Tage-Löschfrist, Zuschuss, Bestellschluss 10:00) sind Beispielwerte und von Michaela fachlich zu prüfen. Teilnehmendenversion: story-slicing-lindenfeld-teilnehmende.html. Audit-Protokoll: tools/Audit-Protokoll_Story-Slicing-Lindenfeld.md. 26.11.2026: Station 3 auf Michaelas schlanke Variante zurückgestellt (ohne Block „Epic oder Use Case?“ und Sortierübung). 08.12.2026: Umbau auf den echten Fall Lindenfeld Lunch (US-01 bis US-12, UC-01 bis UC-07, BR-1 bis BR-6, CR-01; frühere eigene Personas, Zuschuss und Bestellschluss 10:00 entfallen), Kontextfenster (Z10), Prüfbretter, Schlangen-Workflow, Vertiefungs-Umschalter (K22), DEEP, Satzschablone und Entscheidungstabelle, Station 13a Blick über die Schulter. Alte Fassung ersetzt. Teilnehmendenversion neu erzeugt. Audit nach K/Z/N steht aus, kein Siegel."
    },
    {
      "id": "story-slicing-lindenfeld-teilnehmende",
      "datei": "tools/story-slicing-lindenfeld-teilnehmende.html",
      "titel": "Lindenfeld Lunch: Vom Epic zur fertigen Story (Teilnehmende)",
      "kurztitel": "Epic zur Story (Teilnehmende)",
      "kurz": "Teilnehmendenversion: ohne Footer, ohne „Alle auflösen“ und ohne Coaching-Fragen, zum Weitergeben an die Gruppe. Die Lösung nach Auswahl bleibt.",
      "rubrik": "Requirements & Business-Analyse",
      "bereich": "FA/NFA, User Stories & Traceability",
      "aufStartseite": false,
      "zweck": [
        "Demonstrator",
        "Übung"
      ],
      "denkraum": "loesung",
      "faeden": [
        "re",
        "ba",
        "pm",
        "ki"
      ],
      "dauer": "ca. 2 Std. 40 min komplett (einzelne Abschnitte 5–20 min)",
      "haufeSeminare": [
        "3744",
        "9368",
        "34000",
        "3525",
        "41851"
      ],
      "einsatzkontext": [
        "Workshop",
        "Seminar"
      ],
      "fallwelten": [
        "Lindenfeld Lunch"
      ],
      "themen": [
        "Fallwelt",
        "Epic",
        "Use Case",
        "Use-Case-Werkstatt",
        "Lastenheft",
        "Stakeholder-Analyse",
        "Business Case",
        "Epic-Agent",
        "User Story",
        "Story Slicing",
        "SPIDR",
        "Persona",
        "MoSCoW",
        "Definition of Ready",
        "Definition of Done",
        "INVEST",
        "SMART",
        "Akzeptanzkriterium",
        "Testfall",
        "Change Request",
        "Refinement",
        "Story Map",
        "Jira",
        "Claude Code",
        "Workflow-Automatisierung",
        "ISO 25010",
        "ISO 27001"
      ],
      "standards": [
        "ISO 25010:2023",
        "ISO 27001:2022",
        "Scrum Guide",
        "BABOK",
        "IREB"
      ],
      "siegel": {
        "status": "Offene Punkte",
        "letztesAudit": "2026-11-26",
        "auditZeileImTool": "2026-11-26",
        "offen": [
          "Erstaudit durch Michaela steht aus (Selbstprüfung am 25.11.2026, Protokoll: tools/Audit-Protokoll_Story-Slicing-Lindenfeld.md)",
          "Fachliche Prüfung der Beispielinhalte in Station 3a durch Michaela",
          "Epic-Agent (externes Artefakt) ohne DE/EN, vier Footer-Boxen und Audit"
        ]
      },
      "beamer": "4-stufig",
      "sprecherSkript": false,
      "verwandt": [],
      "geprueft": false,
      "notiz": "Aus story-slicing-lindenfeld.html erzeugt (html.tn); nach Änderungen am Haupttool neu erzeugen."
    },
    {
        "id": "essensapp-vom-wirrwarr-zum-pflichtenheft",
        "datei": "tools/essensapp-vom-wirrwarr-zum-pflichtenheft.html",
        "titel": "Essensapp: vom Wirrwarr zum Pflichtenheft",
        "kurztitel": "Essensapp: Wirrwarr zum Pflichtenheft",
        "kurz": "Sketchnote-Reise am Beispiel einer Essensapp: fünf unordentliche Sätze aufräumen (14 Warnzeichen), dann Lastenheft-Sätze in fünf Schritten ins Pflichtenheft übersetzen, mit Rückverfolgung (satisfies) und Lücken-Übung. Dazu die Einordnung ins V-Modell und die neun Qualitätsmerkmale nach ISO/IEC 25010:2023 mit der Frage, wer welchen Satz schreibt.",
        "rubrik": "Requirements & Business-Analyse",
        "bereich": "Anforderungen erheben & schärfen",
        "aufStartseite": true,
        "zweck": [
              "Demonstrator",
              "Übung"
        ],
        "denkraum": "loesung",
        "faeden": [
              "re",
              "ba"
        ],
        "dauer": null,
        "haufeSeminare": [
        "9368"
      ],
        "einsatzkontext": [
              "Workshop",
              "Seminar"
        ],
        "fallwelten": [],
        "standards": [
              "ISO 25010:2023",
              "IREB"
        ],
        "siegel": {
              "status": "Offene Punkte",
              "letztesAudit": null,
              "auditZeileImTool": null,
              "offen": [
                    "Erstaudit durch Michaela steht aus",
                    "K14 (Audit-Zeile fehlt)",
                    "K16 (Sprecher-Skript fehlt)",
                    "K18 (Beamer-Button bewusst entfernt, 12.11.2026)",
                    "K19/K20 (Footer mit vier Boxen fehlt, stattdessen Impressum)"
              ]
        },
        "beamer": "keiner",
        "sprecherSkript": false,
        "geprueft": false,
        "themen": [
              "Lastenheft",
              "Pflichtenheft",
              "Satzschablone",
              "Rückverfolgbarkeit",
              "satisfies",
              "V-Modell",
              "ISO 25010",
              "Qualitätsanforderungen",
              "Formulierung",
              "Sketchnote"
        ],
        "verwandt": [
        "tools/ireb-satzschablonen.html"
      ],
        "notiz": "Überblick der Satzschablonen mit Glossar und Link zu tools/ireb-satzschablonen.html (12.11.2026). Neu am 10.11.2026. Beispielfall Essensapp mit Beispielwerten, keine eigene Fallwelt (fallwelten bewusst leer, Michaela entscheidet). Nur Deutsch, ohne Beamer-Button und Umschalter (12.11.2026). Enthält die Übersetzungs-Demo aus tools/lastenheft-pflichtenheft-demo.html als Abschnitt. Quellen mit Fundstelle und Link im Abschnitt Quellen; Cover der MASTeR-Broschüre in der Navigation verlinkt auf das PDF bei SOPHIST. Seminar 9368 (Kachel hellgelb in Modul 1, 12.11.2026). K22 entfällt (Demonstrator)."
  },
    {
        "id": "lastenheft-pflichtenheft-demo",
        "datei": "tools/lastenheft-pflichtenheft-demo.html",
        "titel": "Lastenheft → Pflichtenheft: die Übersetzung",
        "kurztitel": "Lastenheft zu Pflichtenheft",
        "kurz": "Kompakte Demo am Beispiel einer Essensapp: vier Lastenheft-Sätze werden in fünf Schritten (Übernehmen, Fälle ergänzen, Messbar machen, Lösung wählen, Verknüpfen) zu Pflichtenheft-Sätzen, mit Rückverfolgungs-Matrix und Lücken-Übung (Lücke, Abweichung).",
        "rubrik": "Requirements & Business-Analyse",
        "bereich": "Anforderungen erheben & schärfen",
        "aufStartseite": true,
        "zweck": [
              "Demonstrator",
              "Übung"
        ],
        "denkraum": "loesung",
        "faeden": [
              "re",
              "ba"
        ],
        "dauer": null,
        "haufeSeminare": [
        "9368"
      ],
        "einsatzkontext": [
              "Workshop",
              "Seminar"
        ],
        "fallwelten": [],
        "standards": [
              "ISO 25010:2023",
              "IREB"
        ],
        "siegel": {
              "status": "Offene Punkte",
              "letztesAudit": null,
              "auditZeileImTool": null,
              "offen": [
                    "Erstaudit durch Michaela steht aus",
                    "K14 (Audit-Zeile fehlt)",
                    "K16 (Sprecher-Skript fehlt)",
                    "K18 (Beamer-Button bewusst entfernt, 12.11.2026)",
                    "K19/K20 (Footer mit vier Boxen fehlt, stattdessen Impressum)"
              ]
        },
        "beamer": "keiner",
        "sprecherSkript": false,
        "geprueft": false,
        "themen": [
              "Lastenheft",
              "Pflichtenheft",
              "Satzschablone",
              "Rückverfolgbarkeit",
              "satisfies",
              "Lücken",
              "Sketchnote"
        ],
        "verwandt": [
        "tools/ireb-satzschablonen.html"
      ],
        "notiz": "Überblick der Satzschablonen mit Glossar und Link zu tools/ireb-satzschablonen.html (12.11.2026). Neu am 10.11.2026. Kurzfassung der Übersetzungs-Demo aus tools/essensapp-vom-wirrwarr-zum-pflichtenheft.html für einen einzelnen Seminarblock. Beispielwerte, keine eigene Fallwelt. Seminar 9368 (Kachel hellgelb in Modul 1, 12.11.2026). K22 entfällt (Demonstrator)."
  },
    {
        "id": "satz-werkbank",
        "datei": "tools/satz-werkbank.html",
        "titel": "Die Satz-Werkbank",
        "kurztitel": "Satz-Werkbank",
        "kurz": "Ein Satz steht in der Mitte und setzt sich bei jedem Werkzeug sichtbar neu zusammen: Zerlegen nach Belang, ISO 25010, BSI, EARS, MASTeR, Prüfen. Zehn Kapitel führen weiter: User Stories mit 3C, Szenarien (Gherkin), Wer schreibt was, Begriffe, Use Case, Entscheidungstabelle, Vom Satz zum Prompt und die fünf Denkräume. Der Fall ist wählbar (sieben Beispiele, darunter Lindenfeld Lunch), Fall-Kennungen öffnen ein Kontextfenster. Mit Vertiefungsstufen, Quiz, Glossar und DE/EN.",
        "rubrik": "Requirements & Business-Analyse",
        "bereich": "Anforderungen erheben & schärfen",
        "aufStartseite": true,
        "zweck": [
          "Demonstrator",
          "Übung"
        ],
        "denkraum": "loesung",
        "faeden": [
          "re",
          "ba",
          "ki"
        ],
        "dauer": null,
        "haufeSeminare": [
          "9368",
          "31693",
          "3744",
          "41851"
        ],
        "einsatzkontext": [
          "Workshop",
          "Seminar"
        ],
        "fallwelten": [
          "Lindenfeld Lunch"
        ],
        "themen": [
          "Satzschablone",
          "EARS",
          "MASTeR",
          "ISO 25010",
          "BSI IT-Grundschutz",
          "User Story",
          "3C",
          "Gherkin",
          "Szenario",
          "Use Case",
          "Entscheidungstabelle",
          "Prompt",
          "Denkräume",
          "Glossar"
        ],
        "standards": [
          "IREB",
          "IEEE 29148",
          "ISO 25010:2023",
          "BSI C3A"
        ],
        "siegel": {
          "status": "Offene Punkte",
          "letztesAudit": null,
          "auditZeileImTool": null,
          "offen": [
            "Erstaudit durch Michaela steht aus",
            "K14 (Audit-Zeile erst nach Erstaudit)"
          ]
        },
        "beamer": "4-stufig",
        "sprecherSkript": true,
        "verwandt": [
          "tools/ireb-satzschablonen.html",
          "tools/story-slicing-lindenfeld.html",
          "tools/user-story-puzzle.html"
        ],
        "geprueft": false,
        "notiz": "Neu am 08.12.2026, am selben Tag auf den Seminarseiten 9368, 31693, 3744 und 41851 verlinkt. Ein Satz, zehn Kapitel, sieben wählbare Fälle (Lindenfeld-Fälle gegen die Originale im Repo abgeglichen: Kennungen und Werte GZ-3, CR-01, BR-1/3/6, FR-06/08/12/13, NFR-01/09, UC-01, US-03/06/07/11, TF-04/05/07/08/09/12/13, R-06). Die übrigen Fälle sind erfunden, Werte sind Annahmen. Ergänzt ireb-satzschablonen (dort: Atlas, Satzbauer und 41 Aufgaben mit Rohtexten), ersetzt es nicht. MASTeR nach SOPHIST-Broschüre 3. Aufl. (Kap. 1.1 S. 6)."
      },
    {
          "id": "ireb-satzschablonen",
          "datei": "tools/ireb-satzschablonen.html",
          "titel": "IREB-Satzschablonen: Atlas, Satzbauer, Übungen",
          "kurztitel": "IREB-Satzschablonen",
          "kurz": "Die Satzschablonen aus dem IREB-Handbuch an einer Stelle: Atlas mit zehn Vorlagen (Grundschablone nach ISO/IEC/IEEE 29148, fünf EARS-Formen, User Story, Akzeptanzkriterium, messbare Qualität, Use Case), Satzbauer zum Selbstfüllen, drei Quiz-Übungen und 41 Aufgaben mit Musterlösung, darunter zehn Rohtexte (Rahmen 2). Mit Glossar. Beispielwelt Essensapp, Sketchnote-Stil.",
          "rubrik": "Requirements & Business-Analyse",
          "bereich": "Anforderungen erheben & schärfen",
          "aufStartseite": true,
          "zweck": [
                "Übung",
                "Nachschlagewerk"
          ],
          "denkraum": "loesung",
          "faeden": [
                "re",
                "ba"
          ],
          "dauer": null,
          "haufeSeminare": [
                "9368",
                "31693",
                "3744"
          ],
          "einsatzkontext": [
                "Workshop",
                "Seminar"
          ],
          "fallwelten": [],
          "standards": [
                "IREB"
          ],
          "siegel": {
                "status": "Offene Punkte",
                "letztesAudit": null,
                "auditZeileImTool": null,
                "offen": [
                      "Erstaudit durch Michaela steht aus",
                      "K14 (Audit-Zeile fehlt)",
                      "K16 (Sprecher-Skript fehlt)",
                      "K18 (kein Beamer-Button)",
                      "K19/K20 (Footer mit vier Boxen fehlt, stattdessen ©-Zeile)",
                      "K22 entfällt (Übungs- und Nachschlagetool), im Handbuch noch zu begründen"
                ]
          },
          "beamer": "keiner",
          "sprecherSkript": false,
          "geprueft": false,
          "themen": [
                "Satzschablone",
                "EARS",
                "ISO 29148",
                "User Story",
                "Akzeptanzkriterien",
                "Messbare Qualität",
                "Formulierung",
                "Schreibregeln",
                "Stolpersteine",
                "Rohtexte",
                "Glossar",
                "Sketchnote"
          ],
          "verwandt": [
                "tools/essensapp-vom-wirrwarr-zum-pflichtenheft.html",
                "tools/lastenheft-pflichtenheft-demo.html",
                "tools/lindenfeld-fa-neun-spuren.html",
                "tools/user-story-puzzle.html",
                "tools/klarheits-sprint/index.html"
          ],
          "notiz": "Neu am 12.11.2026. Eigenständige Übungsseite zu den Satzschablonen des CPRE Foundation Level Handbuchs v1.3.3 (S. 45–51), ergänzt um Requirements Management Handbuch v2.1 (S. 210) und RE@Agile v2.2 (S. 55–56). Nur Deutsch, ohne Beamer-Button. Beispiele und Zahlen der Essensapp sind Annahmen. ISO-Normtext und EARS-Original nicht im Projekt (nur wie vom Handbuch zitiert). Rohtexte „Rahmen 2“ von Michaela vorgegeben. Die beiden Essensapp-Tools enthalten einen Überblick der Schablonen und verlinken hierher. Word-Übungsblatt Uebungsblatt-Satzschablonen.docx liegt als Companion bei Michaela. Seminare: 9368 (Modul 4), 31693 (Modul 4), 3744 (Modul 6)."
    },
    {
          "id": "agile-werkbank-lindenfeld",
          "datei": "tools/agile-werkbank-lindenfeld.html",
          "titel": "Lindenfeld Lunch: Werkbank für erfahrene Product Owner",
          "kurztitel": "Lindenfeld: Werkbank PO",
          "kurz": "28 Kniffe für Refinement, Story Mapping, Planning und Sprint-Alltag am Fall der Cafeteria-App. Je Kniff ein Aha, ein Vorgehen für morgen und ein Beispiel am Fall, in der vollen Erklärung dazu \"Warum es wirkt\". Boards zum Ausprobieren (Example Mapping, Story Map, Kanban, Planning-Rechner, SPIDR, Hamburger, Definition of Ready, Nicht-Ziele), PRD als zentrales Dokument, Aha-Landkarte, roter Faden von der Idee zum Test, Quellenregister und Glossar. Mit Gruppenfragen samt Lösungen, Vertiefungs-Umschalter und DE/EN.",
          "rubrik": "Agiles Arbeiten & Projektmanagement",
          "bereich": null,
          "aufStartseite": true,
          "zweck": [
                "Demonstrator",
                "Übung"
          ],
          "denkraum": "umsetzung",
          "faeden": [
                "ba",
                "pm"
          ],
          "dauer": "ca. 2 Std. komplett (einzelne Kniffe 5–15 min)",
          "haufeSeminare": [
                "3744",
                "3525",
                "34000"
          ],
          "einsatzkontext": [
                "Workshop",
                "Seminar"
          ],
          "fallwelten": [
                "Lindenfeld Lunch"
          ],
          "themen": [
                "Fallwelt",
                "Refinement",
                "Story Mapping",
                "Planning",
                "Sprint",
                "Product Backlog",
                "Example Mapping",
                "SPIDR",
                "Hamburger-Methode",
                "Definition of Ready",
                "Definition of Done",
                "Kanban",
                "Planguage",
                "Gherkin",
                "Sprintziel",
                "Retrospektive",
                "Review",
                "PRD",
                "Aha-Moment"
          ],
          "standards": [
                "Scrum Guide",
                "IREB",
                "BABOK"
          ],
          "siegel": {
                "status": "Offene Punkte",
                "letztesAudit": null,
                "auditZeileImTool": null,
                "offen": [
                      "Erstaudit durch Michaela steht aus",
                      "Methodenaussagen stammen aus der Vorlage und sind nicht neu gegen die Quellen geprüft (Quellenregister im Tool nennt je Link den Prüfstand)",
                      "Englische Fassung maschinell erzeugt und stichprobenartig geprüft, Feinschliff offen",
                      "Abweichung NFR-01: Pflichtenheft nennt an anderer Stelle 210 statt 150 Nutzende, im Tool gilt 150 (Original); Pflege-Befund für Case-Bibel 12.7"
                ]
          },
          "beamer": "4-stufig",
          "sprecherSkript": true,
          "verwandt": [
                "story-slicing-lindenfeld",
                "ba-re-case-lindenfeld-lunch",
                "raum-schleusen"
          ],
          "geprueft": false,
          "notiz": "Neu am 28.11.2026. Aus der Brillux-Werkbank auf den Fall Lindenfeld Lunch umgebaut (Fall, Zahlen, Dokumente, Boards), mit Vertiefungs-Umschalter (K22) und englischer Fassung. Beispielwerte und der 3-Sekunden-Timeout der Entgeltabrechnung sind im Tool als Annahme markiert. Zahlen aus den Repo-Originalen unter tools/."
    }
  ]
};
