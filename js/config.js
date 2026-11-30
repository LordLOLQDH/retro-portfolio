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
    { title: "KDS AI", description: "KI-Assistent für KDS mit Wissensdatenbank, Admin-Modus und serverseitiger Kontaktfunktion. Aktuelle Version: v5.9.1.", url: "https://github.com/LordLOLQDH/KDS-AI", tags: "KI, Supabase, Web-App" },
    { title: "PHASEONE[human]", description: "Privater KI-Arbeitsbereich für Gespräche, Erinnerungen, Aufgaben und persönliche Projekte. Version 1.0.0.", url: "https://github.com/LordLOLQDH/PHASEONE-human-", tags: "KI, Produktivität, Supabase" },
    { title: "CODECORE", description: "Prototyp für Code-Management mit Gutschein-, TOTP-, Admin- und API-Konzepten. Datenbankgrundlage vorhanden; Backend, Authentifizierung und TOTP sind noch nicht produktionsreif.", url: "https://github.com/LordLOLQDH/codecore", tags: "Web-App, Sicherheit, Datenbank" },
    { title: "RIFTBOUND", description: "2D-Browser-Erkundungsspiel mit zwei Realitäten, drei Energiefragmenten, Extraction-Ziel, lokalem Spielstand und Touch-Steuerung. Version 0.1.0.", url: "https://github.com/LordLOLQDH/riftbound", tags: "Spiel, Phaser 3, 2D" },
    { title: "AFTERSTATE", description: "3D-Open-World-Browsergame mit Stadtumgebung, First-/Third-Person-Kamera, Bewegung, Sprint, Sprung und Touch-Steuerung. Einzelspieler-Prototyp v0.1.0.", url: "https://github.com/LordLOLQDH/afterstate", tags: "Spiel, Three.js, 3D" },
    { title: "MAILCORE", description: "Live-Messenger mit Registrierung, Profilen, Nutzersuche, Direktchats und Echtzeitnachrichten. Aktuelle Version: v0.4.0.", url: "https://github.com/LordLOLQDH/MAILCORE", tags: "Messenger, Supabase, Realtime" },
    { title: "SubFree", description: "Community-Projekt für persönliche Websites und kleine Entwicklerprojekte mit Registrierung und Pfadanträgen. Veröffentlichung und Domain-Anbindung sind noch in Arbeit.", url: "https://github.com/LordLOLQDH/subfree", tags: "Community, Web, Domains" }
  ],

  supabase: {
    url: "https://eopvkwhcgznvubesaszv.supabase.co",
    anonKey: "sb_publishable_d3hVgDqwTuB63BtfumPwoQ_ngy2ig_c"
  }
};
