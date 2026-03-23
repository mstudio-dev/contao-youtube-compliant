# contao-youtube-compliant

DSGVO-konformes YouTube-Inhaltselement für Contao 5.x – ohne Plugins, ohne Composer-Abhängigkeiten.

## Funktionsweise

YouTube-Iframes werden erst geladen, **nachdem der Besucher aktiv zugestimmt hat**. Bis dahin fließen keine Daten an Google/YouTube.

Technisch wird das HTML5-`<template>`-Element genutzt: Sein Inhalt wird vom Browser geparst, aber nicht gerendert und löst **keine Netzwerkanfragen** aus. Erst nach Klick auf „Video laden" überträgt JavaScript den Inhalt in den aktiven DOM.

Die Einwilligung wird im `localStorage` gespeichert (`yt_consent=1`) und gilt global für alle YouTube-Videos der Website.

## Installation

Dateien manuell in die Contao-Installation kopieren:

```
public/css/youtube-consent.css  →  <contao-root>/public/css/youtube-consent.css
public/js/youtube-consent.js    →  <contao-root>/public/js/youtube-consent.js
templates/content_element/youtube.html.twig
                                →  <contao-root>/templates/content_element/youtube.html.twig
```

Anschließend den Contao-Cache leeren:

```bash
vendor/bin/contao-console cache:clear
```

## Datenschutz-URL anpassen

Das Overlay verlinkt standardmäßig auf `/datenschutz`. Zum Ändern entweder direkt im Template oder im äußeren Seiten-Template (z. B. `fe_page.html.twig`):

```twig
{% set privacy_url = '/ihre-datenschutzseite' %}
```

## Einwilligung widerrufen

Ein Element mit dem Attribut `data-yt-revoke` – z. B. auf der Datenschutzseite – löscht den `localStorage`-Eintrag und lädt die Seite neu:

```html
<button data-yt-revoke type="button">YouTube-Einwilligung widerrufen</button>
```

## Kompatibilität

- Contao 5.3+
- Alle modernen Browser (`<template>`-Element seit 2013 unterstützt)
- CSP-konform: Script-Nonce wird automatisch via `csp_nonce()` gesetzt
- Contao-Backend-Vorschau bleibt unverändert (`as_editor_view`)
