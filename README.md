# kentekentje

Typ een Nederlands kenteken en zie meteen de APK (met het aantal dagen), brandstof, leeftijd, merk en model. Daaronder staan ook eigendom, motor en verbruik, maten, prijs en gebreken bij eerdere APK-keuringen.

Gewone statische bestanden: geen server, geen sleutel, geen bouwstap. Zet de inhoud van deze map in de hoofdmap van een GitHub-repository en zet GitHub Pages aan voor die map. Open daarna de pagina in Safari en kies Deel → Zet op beginscherm.

| Bestand | Wat |
| --- | --- |
| `index.html` | de pagina |
| `style.css` | kleuren en vormen |
| `figures.js` | het autootje |
| `english.js` | de woorden en APK-gebreken van de RDW in het Engels |
| `app.js` | de app en de vragen aan de RDW |
| `sw.js` | opent de app ook zonder internet; verhoog `CACHE` bij een nieuwe versie |
| `manifest.webmanifest`, `*.png` | voor het beginscherm |
| `google-sans-*.woff`, `OFL.txt` | Google Sans en de licentie (SIL Open Font License 1.1) |

Gegevens: [RDW open data](https://opendata.rdw.nl), datasets `m9d7-ebf2` (voertuigen), `8ys7-d773` (brandstof), `a34c-vvps` en `hx2c-gt7k` (APK-gebreken). Alleen het kenteken gaat naar de RDW. Bekeken kentekens staan alleen op het toestel.
