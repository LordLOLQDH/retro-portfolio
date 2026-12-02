/* Portfolio profile and public Supabase connection. */
window.CONFIG = {
  name: "Adam Kraus",
  role: "Entwickler & Gründer",
  email: "adam_kraus@icloud.com",
  privateEmail: "adam_kraus@icloud.com",
  githubUser: "LordLOLQDH",
  year: 2026,
  github: "https://github.com/LordLOLQDH",
  linkedin: "",

  about: "Ich entwickle Websites, Webanwendungen und digitale Werkzeuge. Ich setze Ideen in funktionierende Projekte um und verbessere sie Schritt für Schritt.",

  experience: [],

  fallbackProjects: [
    { title: "RADON SEARCH", description: "Unabhängige Suchoberfläche mit Supabase-Backend, Rate-Limits und Admin-Authentifizierung. Version 0.6.0; Live-Suche nutzt externe Anbieter, eigener Crawler und Webindex sind noch nicht umgesetzt.", url: "https://github.com/LordLOLQDH/radon-search.com", tags: "Suche, Supabase, Edge Function" },
    { title: "AI-CAPTCHA", description: "Proof-of-work-Gateway für KI-Agenten mit Challenge-/Token-API, Agentenverwaltung und Browser-Agent-Konsole. Die Challenge prüft Rechenaufwand, nicht die tatsächliche Identität einer KI.", url: "https://github.com/LordLOLQDH/ai-captcha", tags: "KI-Agenten, API, Proof-of-Work" },
    { title: "AdPixel", description: "Mobile Werbeflächen- und Partnerprogramm mit serverseitiger Preisberechnung, Bestellverwaltung und Werbefreigaben. Version 0.4.1 in Entwicklung; Zahlungen werden noch manuell bestätigt.", url: "https://github.com/LordLOLQDH/adpixel", tags: "Web, Supabase, Partnerprogramm" },
    { title: "Radon OS", description: "Minimalistisches Linux-Mint-basiertes System mit Radon Shell, Update-/Rescue-Komponenten und radonfetch. Version 0.3.0-dev, Pre-Alpha; Installer und fertige ISO sind noch nicht verfügbar.", url: "https://github.com/LordLOLQDH/aeron-os", tags: "Linux, Shell, Betriebssystem" },
    { title: "KDS AI", description: "KI-Assistent für KDS mit Wissensdatenbank, Admin-Modus und serverseitiger Kontaktfunktion. Aktuelle Version: v5.9.1.", url: "https://github.com/LordLOLQDH/KDS-AI", tags: "KI, Supabase, Web-App" },
    { title: "PHASEONE[human]", description: "Privater KI-Arbeitsbereich für Gespräche, Erinnerungen, Aufgaben und persönliche Projekte. Version 1.0.0.", url: "https://github.com/LordLOLQDH/PHASEONE-human-", tags: "KI, Produktivität, Supabase" },
    { title: "CODECORE", description: "Prototyp für Code-Management mit Gutschein-, TOTP-, Admin- und API-Konzepten. Datenbankgrundlage vorhanden; Backend, Authentifizierung und TOTP sind noch nicht produktionsreif.", url: "https://github.com/LordLOLQDH/codecore", tags: "Web-App, Sicherheit, Datenbank" },
    { title: "RIFTBOUND", description: "2D-Browser-Erkundungsspiel mit zwei Realitäten, drei Energiefragmenten, Extraction-Ziel, lokalem Spielstand und Touch-Steuerung. Version 0.1.0.", url: "https://github.com/LordLOLQDH/riftbound", tags: "Spiel, Phaser 3, 2D" },
    { title: "AFTERSTATE", description: "3D-Open-World-Browsergame mit Stadtumgebung, First-/Third-Person-Kamera, Bewegung, Sprint, Sprung und Touch-Steuerung. Einzelspieler-Prototyp v0.1.0.", url: "https://github.com/LordLOLQDH/afterstate", tags: "Spiel, Three.js, 3D" },
    { title: "MAILCORE", description: "Live-Messenger mit Registrierung, Profilen, Nutzersuche, Direktchats und Echtzeitnachrichten. Aktuelle Version: v0.4.0.", url: "https://github.com/LordLOLQDH/MAILCORE", tags: "Messenger, Supabase, Realtime" },
    { title: "SubFree", description: "Community-Projekt für persönliche Websites und kleine Entwicklerprojekte mit Registrierung und Pfadanträgen. Veröffentlichung und Domain-Anbindung sind noch in Arbeit.", url: "https://github.com/LordLOLQDH/subfree", tags: "Community, Web, Domains" },
    { title: "ELEVATOR FM", description: "Responsiver Webradio-Player für Lounge-, Easy-Listening- und Instrumentalmusik mit Lautstärkeregelung und Streamstatus. Die Wiedergabe hängt von der Verfügbarkeit des externen Streams ab.", url: "https://github.com/LordLOLQDH/Elevator-FM", tags: "Audio, Webradio, JavaScript" },
    { title: "MEDICA BOTANICA", description: "Sachliche Website mit fünf botanisch inspirierten Präparatekonzepten, eigenen Produktseiten und Inhaltsstoffübersichten. Konzeptionelles Projekt, keine medizinische Beratung oder nachgewiesene Wirkung.", url: "https://github.com/LordLOLQDH/medica-botanica", tags: "Web, Produktpräsentation, Dokumentation" },
    { title: "WORLD KNOWLEDGE", description: "Öffentliche Wissensplattform mit durchsuchbarem Archiv, deutschsprachiger Wikipedia-Suche und quellenbasierten KI-Antworten. Nutzt Supabase und eine serverseitige Groq-Integration.", url: "https://github.com/LordLOLQDH/WORLD-KNOWLEDGE", tags: "Wissensplattform, KI, Supabase" },
    { title: "WORLD PULSE", description: "Interaktives Bevölkerungs-Dashboard mit Länderübersicht, Zeitachse und Szenario-Simulator. Zähler und demografische Werte sind modellierte Schätzungen, keine Live-Volkszählung.", url: "https://github.com/LordLOLQDH/menschenuhr", tags: "Dashboard, Datenvisualisierung, JavaScript" },
    { title: "BLOXCRAFT AIRLINES", description: "Experimentelles FlightGear-Flugzeugprojekt mit kubischem Design, eigener JSBSim-/Nasal-Konfiguration und interaktiver 3D-Webvorschau. Version 0.2; das Flugmodell ist noch nicht simulatorvalidiert.", url: "https://github.com/LordLOLQDH/BloxCraft-Airlines", tags: "FlightGear, Simulation, 3D" },
    { title: "Vendoo", description: "Frühphasiger Marketplace-Frontend-Prototyp mit Produktkatalog, Suche, Filtern, Favoriten und lokalem Warenkorb. Anmeldung, Backend, Checkout und Zahlungen sind noch nicht verbunden.", url: "https://github.com/LordLOLQDH/Vendoo", tags: "Marketplace, Frontend, Prototyp" },
    { title: "CLOUDCORE", description: "Prototyp für privaten Dateispeicher mit Supabase-Anmeldung und WebDAV-Anbindung. Upload- und Ordnerfunktionen befinden sich noch in der Entwicklung und sind nicht als produktionsreif ausgewiesen.", url: "https://github.com/LordLOLQDH/cloudcore", tags: "Cloud, WebDAV, Supabase" }
  ],

  supabase: {
    url: "https://eopvkwhcgznvubesaszv.supabase.co",
    anonKey: "sb_publishable_d3hVgDqwTuB63BtfumPwoQ_ngy2ig_c"
  }
};
