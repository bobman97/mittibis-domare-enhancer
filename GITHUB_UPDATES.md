# Auto-uppdateringar via GitHub (DITT-ANVANDARNAMN/mittibis-domare-enhancer)

## Så här släpper du en ny version
1. Lägg `updates.json` i roten av ditt GitHub-repo (`DITT-ANVANDARNAMN/mittibis-domare-enhancer`, branch `main`) och `.github/workflows/release-extension.yml` i `.github/workflows/`.
2. När du vill släppa en uppdatering (t.ex. `v2.1.2`):
   - Skapa en Git-tagg `git tag v2.1.2 && git push origin v2.1.2` (eller kör workflowen manuellt i GitHub Actions).
   - GitHub Actions bygger automatiskt både Chrome- och Firefox-ZIP och skapar en GitHub Release.
3. **Firefox (100% automatisk uppdatering via GitHub):**
   - Ladda upp `mittibis-domare-enhancer-firefox-v2.1.2.zip` på https://addons.mozilla.org/developers/ och välj **On your own (Unlisted)** så signerar Mozilla den gratis till en `.xpi`-fil.
   - Ladda upp den signerade `.xpi`-filen på din GitHub Release med namnet `mittibis-domare-enhancer-firefox-v2.1.2.xpi`.
   - Uppdatera `updates.json` på `main` med det nya versionsnumret — Firefox hämtar då uppdateringen automatiskt till alla dina kollegor!
4. **Chrome / Edge / Brave:**
   - Ladda upp `mittibis-domare-enhancer-chrome-v2.1.2.zip` som **Olistad (Unlisted)** på Chrome Web Store för automatiska uppdateringar i bakgrunden.
