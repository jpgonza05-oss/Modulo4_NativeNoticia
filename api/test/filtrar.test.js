const test = require('node:test');
const assert = require('node:assert');
const noticias = require('../src/noticias.json');
const { filtrarNoticias } = require('../src/filtrar');

const ids = (q) => filtrarNoticias(noticias, q).map((n) => n.id);

test('sin q devuelve todo', () => {
  assert.strictEqual(ids(undefined).length, noticias.length);
  assert.strictEqual(ids('   ').length, noticias.length);
});
test('filtra sin distinguir mayúsculas', () => assert.deepStrictEqual(ids('REDUX'), [2]));
test('filtra sin distinguir tildes', () => assert.deepStrictEqual(ids('musica'), [7]));
test('busca en la categoría', () => assert.deepStrictEqual(ids('herramientas'), [4]));
test('sin coincidencias devuelve lista vacía', () => assert.deepStrictEqual(ids('zzz'), []));
test('un parámetro repetido no rompe la API', () =>
  assert.strictEqual(ids(['a', 'b']).length, noticias.length));
