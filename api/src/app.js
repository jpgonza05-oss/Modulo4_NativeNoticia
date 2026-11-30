const express = require('express');
const noticias = require('./noticias.json');
const { filtrarNoticias } = require('./filtrar');

const app = express();

// GET /api/noticias?q=texto
app.get('/api/noticias', (req, res) => {
  res.json(filtrarNoticias(noticias, req.query.q));
});

module.exports = app;
