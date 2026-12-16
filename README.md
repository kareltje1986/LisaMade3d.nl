# LisaMade 3D — website

Volledge site van [LisaMade 3D](https://lisamade3d.nl) (Raalte): eigen 3D-print-ontwerpen,
sleutelhangers met naam, ClickeeZ kinderspeelgoed en de kerstcollectie.

## Structuur

```
server.js        Node.js/Express: serveert public/ + /healthz
package.json     npm start -> node server.js
public/          de eigenlijke website (index.html + assets/)
```

De site zelf is één HTML-pagina met inline CSS/JS — geen build-stap nodig.
Staat de hosting zonder Node toe? Wijs dan simpelweg de map `public/` als webroot aan.

## Lokaal draaien

```bash
npm install
npm start          # -> http://localhost:3000  (of $PORT van je host)
```

De server luistert op `process.env.PORT`, met fallback 3000 — dus hij draait out-of-the-box
op Render, Railway, Fly.io, Coolify of een eigen VPS met nginx/PM2.

## Controleren

- `/` en `/index.html` -> de website
- `/assets/*.jpg` -> afbeeldingen (1 jaar cached)
- `/healthz` -> `{"status":"ok","service":"lisamade3d-nl"}`

## Bijwerken

Tekst of foto's aanpassen in `public/index.html` en `public/assets/`, dan commit en push.
Bij Node-hosting doet `npm install && npm start` (of de auto-deploy van je host) de rest.
