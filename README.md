# RateMyCrew Website

Statische Marketing- und Support-Website mit Astro. Die GitHub-Pages-Adresse
ist `https://truar117.github.io/ratemycrew_site/`.

## Lokal starten

```sh
npm ci
npm run dev
```

Die Website enthält die Landingpage unter `/`, die Supportseite unter
`/support/`, die Datenschutzerklärung unter `/privacy/` und das Impressum unter
`/imprint/`.

## Build und Veröffentlichung

```sh
npm run build
npm run preview
```

Ein Push auf `main` startet den Workflow unter
`.github/workflows/pages.yml`. In den Repository-Einstellungen unter
**Settings → Pages** muss als Build-Quelle **GitHub Actions** ausgewählt sein.
Der Workflow baut mit dem GitHub-Pages-Projektpfad `/ratemycrew_site/` und
veröffentlicht den Inhalt aus `dist/`.

Die URLs für App Store Connect sind:

- Marketing: `https://truar117.github.io/ratemycrew_site/`
- Support: `https://truar117.github.io/ratemycrew_site/support/`
- Datenschutz: `https://truar117.github.io/ratemycrew_site/privacy/`
