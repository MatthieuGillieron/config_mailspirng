// Lecture et écriture des réglages, dans le config.json de Mailspring.
const KEY = 'accountPins';

const DEFAULTS = {
  pins: {}, // { [id]: { icon, text, color } }
  hiddenPins: [],
  tint: true,
  names: {}, // { [clé de ligne]: nom choisi }
  hiddenRows: {}, // { [clé de ligne]: booléen }
  added: [], // lignes ajoutées : { key, type: 'folder' | 'search', … }
  order: [], // clés de lignes, dans l'ordre choisi
  hidden: [], // noms de lignes masquées avant la 1.2, encore lus
};

const read = () => ({ ...DEFAULTS, ...AppEnv.config.get(KEY) });

const write = (changes) => AppEnv.config.set(KEY, { ...read(), ...changes });

function onChange(callback) {
  const subscription = AppEnv.config.onDidChange(KEY, callback);
  return () => subscription.dispose();
}

module.exports = { DEFAULTS, read, write, onChange };
