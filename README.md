# Steuerberatung

Eine Smartphone-App (iPhone und Android, auch fürs Tablet), die Arbeitnehmern in Österreich – zuerst Vorarlberg – hilft zu verstehen, was sie von der Steuer absetzen können, und sie Schritt für Schritt durch die Arbeitnehmerveranlagung führt. Sie ist für alle Altersgruppen gedacht: einfache Bedienung, große Schrift, verständliche Sprache.

Der Plan steht in [docs/plan.md](docs/plan.md).

## Einrichtung

Voraussetzung: Node.js (LTS).

1. `npm install`
2. `npm start` – dann den QR-Code mit der App „Expo Go“ auf dem Handy scannen (Handy und Rechner im selben WLAN). Oder `npm run web` für die Ansicht im Browser.

Prüfen: `npm run typecheck`, `npm run lint`, `npm test`.

Die App selbst braucht keine `.env`. Die Vorlage `.env.example` mit `KUNDENDATEN_PFAD` ist nur für mögliche Hilfswerkzeuge gedacht.

## Umgang mit Kundendaten

- Echte Kundendaten liegen außerhalb dieses Repositorys und gehören nie hinein.
- Der Code greift nur über `KUNDENDATEN_PFAD` aus der `.env` darauf zu.
- In `testdaten/` liegen ausschließlich erfundene Beispieldaten.
- Die `.env` wird nicht committet.
