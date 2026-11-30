// Prueba de integración: levanta Express y hace solicitudes GET reales.
const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

test('GET /api/noticias filtra por querystring', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((ok) => server.once('listening', ok));
  const base = `http://127.0.0.1:${server.address().port}/api/noticias`;

  const todas = await (await fetch(base)).json();
  assert.strictEqual(todas.length, 7);

  const res = await fetch(`${base}?q=redux`);
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual((await res.json()).map((n) => n.id), [2]);
});
