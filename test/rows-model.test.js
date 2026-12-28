const assert = require('node:assert/strict');
const { test } = require('node:test');
const {
  flattenFolders,
  isHidden,
  mergeOrder,
  moveRow,
  sortRows,
} = require('../packages/account-pins/lib/rows/model');

const rows = (...keys) => keys.map((key) => ({ key }));
const keysOf = (list) => list.map((row) => row.key).join(' ');

test('sans ordre enregistré, rien ne bouge', () => {
  assert.equal(keysOf(sortRows(rows('inbox', 'unread', 'sent'), [])), 'inbox unread sent');
});

test('une ligne inconnue se place après celle qui la précède', () => {
  const sorted = sortRows(rows('inbox', 'archive', 'sent'), ['sent', 'inbox']);
  assert.equal(keysOf(sorted), 'sent inbox archive');
});

test('déplacer une ligne ignore les lignes masquées', () => {
  const list = [{ key: 'inbox' }, { key: 'spam', hidden: true }, { key: 'sent' }, { key: 'trash' }];
  assert.equal(keysOf(moveRow(list, 2, 0)), 'trash inbox spam sent');
  assert.equal(keysOf(moveRow(list, 0, 2)), 'spam sent trash inbox');
});

test('ranger un compte garde la place des lignes des autres comptes', () => {
  const merged = mergeOrder(['inbox', 'autre', 'sent'], ['sent', 'inbox', 'trash']);
  assert.deepEqual(merged, ['sent', 'autre', 'inbox', 'trash']);
});

test('un choix récent passe devant une ligne masquée avant la 1.2', () => {
  const starred = { key: 'starred', original: 'Starred' };
  assert.equal(isHidden(starred, { hiddenRows: {}, hidden: ['Starred'] }), true);
  assert.equal(isHidden(starred, { hiddenRows: { starred: false }, hidden: ['Starred'] }), false);
});

test('les sous-dossiers sont mis à plat avec leur chemin', () => {
  const tree = [{ name: 'Factures', children: [{ name: '2026' }] }];
  assert.deepEqual(
    flattenFolders(tree).map(({ path }) => path),
    ['Factures', 'Factures / 2026'],
  );
});
