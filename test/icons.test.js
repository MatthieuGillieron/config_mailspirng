const assert = require('node:assert/strict');
const { test } = require('node:test');
const { ICON_NAMES, searchIcons } = require('../packages/account-pins/lib/icons/catalog');
const SVG = require('../packages/account-pins/lib/icons/svg');

const find = (query) => searchIcons(query).flatMap(({ icons }) => icons.map(({ name }) => name));

test('chaque icône du catalogue est générée, une seule fois', () => {
  assert.deepEqual(Object.keys(SVG).sort(), [...ICON_NAMES].sort());
  assert.equal(new Set(ICON_NAMES).size, ICON_NAMES.length);
});

test('la recherche accepte le français sans accents et l’anglais', () => {
  assert.ok(find('ecole').includes('graduation-cap'));
  assert.ok(find('coeur').includes('heart'));
  assert.deepEqual(find('rocket'), ['rocket']);
});

test('une recherche vide montre tout, une recherche inconnue rien', () => {
  assert.equal(find('').length, ICON_NAMES.length - 1);
  assert.deepEqual(find('zzz'), []);
});
