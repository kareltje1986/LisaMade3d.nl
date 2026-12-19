// LisaMade 3D — statische website, geserveerd door Node.js/Express.
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// www → kaal domein: één adres voor Google (voorkomt dubbele content).
app.use((req, res, next) => {
  const host = (req.headers.host || '').split(':')[0];
  if (/^www\./i.test(host)) {
    return res.redirect(301, 'https://lisamade3d.nl' + req.originalUrl);
  }
  next();
});

// Caching: assets lang, HTML kort (zodat content-updates direct zichtbaar zijn).
app.use(
  express.static(PUBLIC_DIR, {
    extensions: ['html'],
    setHeaders(res, filePath) {
      if (/\.(jpg|jpeg|png|webp|svg|ico|woff2?)$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (/\.html?$/i.test(filePath)) {
        res.setHeader('Cache-Control', 'no-cache');
      }
    },
  })
);

// Healthcheck voor hosting-panels.
app.get('/healthz', (_req, res) => res.json({ status: 'ok', service: 'lisamade3d-nl' }));

// Alle onbekende paden terug naar de homepagina (single-page site).
app.use((req, res) => {
  if (req.method === 'GET' || req.method === 'HEAD') {
    res.status(404).sendFile(path.join(PUBLIC_DIR, 'index.html'));
  } else {
    res.status(404).json({ error: 'not_found' });
  }
});

app.listen(PORT, () => console.log(`LisaMade 3D draait op poort ${PORT}`));
