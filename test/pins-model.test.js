const assert = require('node:assert/strict');
const { test } = require('node:test');
const {
  activePinId,
  automaticIcon,
  describePins,
  visiblePins,
} = require('../packages/account-pins/lib/pins/model');

const account = (id, emailAddress, provider = 'imap') => ({ id, emailAddress, provider });
const GMAIL = account('a', 'moi@gmail.com', 'gmail');
const DOMAIN = account('b', 'moi@exemple.dev');
const NO_CONFIG = { pins: {}, hiddenPins: [] };

test('chaque type d’adresse a son icône par défaut', () => {
  assert.equal(automaticIcon(GMAIL), 'mail');
  assert.equal(automaticIcon(DOMAIN), 'globe');
  assert.equal(automaticIcon(account('c', 'moi@student.42exemple.ch')), 'graduation-cap');
});

test('le pin « tous les comptes » demande au moins deux comptes', () => {
  assert.deepEqual(
    describePins([GMAIL], NO_CONFIG).map((pin) => pin.id),
    ['a'],
  );
  assert.deepEqual(
    describePins([GMAIL, DOMAIN], NO_CONFIG).map((pin) => pin.id),
    ['all', 'a', 'b'],
  );
});

test('les choix de l’utilisateur passent devant les valeurs par défaut', () => {
  const [pin] = describePins([{ ...DOMAIN, color: '#123456' }], { pins: { b: { icon: 'code' } } });
  assert.equal(pin.icon, 'code');
  assert.equal(pin.color, '#123456');
});

test('il reste toujours un pin visible', () => {
  const pins = describePins([GMAIL, DOMAIN], NO_CONFIG);
  const ids = (hiddenPins) => visiblePins(pins, { hiddenPins }).map((pin) => pin.id);
  assert.deepEqual(ids(['all']), ['a', 'b']);
  assert.deepEqual(ids(['all', 'a', 'b']), ['all']);
});

test('le pin actif suit les comptes affichés', () => {
  assert.equal(activePinId(['a', 'b']), 'all');
  assert.equal(activePinId(['b']), 'b');
});
