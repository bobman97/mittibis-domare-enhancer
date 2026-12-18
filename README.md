# Mitt iBIS Domare Enhancer (Manifest V3) — v2.1.2

## Installation i Chrome / Edge / Brave
1. Packa upp Chrome-ZIP-filen i en mapp på datorn.
2. Öppna chrome://extensions och aktivera "Utvecklarläge" (Developer mode).
3. Klicka "Läs in okomprimerat tillägg" (Load unpacked) och välj mappen.
(För automatiska uppdateringar till andra domare i Chrome: publicera ZIP-filen som "Olistad" i Chrome Web Store.)

## Installation & auto-uppdatering i Firefox via GitHub
1. Skapa ett GitHub-repo och lägg till updates.json i roten samt .github/workflows/release-extension.yml.
2. Ladda upp Firefox-ZIP:en på addons.mozilla.org (välj "On your own / Unlisted") för gratis Mozilla-signering till en .xpi-fil.
3. Lägg upp den signerade .xpi-filen på din GitHub Release (t.ex. tag v2.1.2) med filnamnet som står i updates.json.
4. Alla domare som installerat din .xpi får därefter nya versioner helt automatiskt när du uppdaterar updates.json och släpper en ny GitHub Release.

## Mobiltelefoner (Android & iOS)
- **Firefox för Android (rekommenderas på mobil):** Fullt stöd via `gecko_android`. Installera din signerade `.xpi` direkt via Firefox Add-ons eller GitHub Release — både sidgränssnittet och popup-inställningarna anpassar sig automatiskt efter mobilskärmar.
- **Edge / Kiwi / Lemur (Android) & Orion (iOS):** Ladda Chrome- eller Firefox-paketet; gränssnittet växlar automatiskt till mobilvy vid skärmbredd under 768 px med pekskärmsanpassade knappar och scrollbara tabeller.

## Nyheter i v1.0.1
- Pantamera 2015 och senare klassas nu som Blå nivå (K1) med 250 kr arvode för både pojkar och flickor.
- Full mobilanpassning för små skärmar (360–768 px), pekskärmsknappar, 16px-inmatningsfält utan auto-zoom, scrollbara menyer/tabeller, responsiv popup samt Firefox för Android-stöd (`gecko_android`).
- Matcharvoden enligt StIBF Domarhandboken 2026/27 med klickbar redigering, automatisk iBIS-avstämning och verkliga OSRM-rutter för bil/cykel/kollektivtrafik.
