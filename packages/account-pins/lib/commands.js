// Tout ce que l'utilisateur peut changer. Les menus passent par ici, jamais par config.write.
const { read, write } = require('./config');

const without = (object, key) => {
  const copy = { ...object };
  delete copy[key];
  return copy;
};

const toggled = (list, value) =>
  list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

module.exports = {
  updatePin(id, changes) {
    const { pins } = read();
    write({ pins: { ...pins, [id]: { ...pins[id], ...changes } } });
  },

  togglePin(id) {
    write({ hiddenPins: toggled(read().hiddenPins, id) });
  },

  toggleTint() {
    write({ tint: !read().tint });
  },

  setRowHidden(key, hidden) {
    write({ hiddenRows: { ...read().hiddenRows, [key]: hidden } });
  },

  /** Un nom vide remet celui d'origine. */
  renameRow(key, name) {
    const { names } = read();
    const trimmed = name.trim();
    write({ names: trimmed ? { ...names, [key]: trimmed } : without(names, key) });
  },

  orderRows(order) {
    write({ order });
  },

  addRow(row) {
    write({ added: [...read().added, { key: `row-${Date.now().toString(36)}`, ...row }] });
  },

  removeRow(key) {
    const { added, names, order } = read();
    write({
      added: added.filter((row) => row.key !== key),
      names: without(names, key),
      order: order.filter((rowKey) => rowKey !== key),
    });
  },
};
