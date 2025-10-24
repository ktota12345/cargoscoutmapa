const express = require('express');
const path = require('path');
const compression = require('compression');

const app = express();
const PORT = process.env.PORT || 3000;

// Kompresja dla lepszej wydajności
app.use(compression());

// Ustawienie nagłówków cache dla plików statycznych
app.use((req, res, next) => {
  // Cache dla plików JSON i GeoJSON na 1 godzinę
  if (req.url.endsWith('.json') || req.url.endsWith('.geojson')) {
    res.set('Cache-Control', 'public, max-age=3600');
  }
  // Cache dla plików HTML na 5 minut
  if (req.url.endsWith('.html') || req.url === '/') {
    res.set('Cache-Control', 'public, max-age=300');
  }
  next();
});

// Serwowanie plików statycznych
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1h' // Domyślny cache dla innych plików
}));

// Główna trasa - serwuje index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check endpoint dla Render
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Obsługa błędów 404
app.use((req, res) => {
  res.status(404).send('Strona nie znaleziona');
});

// Uruchomienie serwera
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Serwer działa na porcie ${PORT}`);
  console.log(`📍 Aplikacja dostępna pod: http://localhost:${PORT}`);
});
