// Ranger et filtrer les lignes de la sidebar. Fonctions pures.

/** « hidden » contient les noms masqués avant la 1.2 : un choix plus récent passe devant. */
const isHidden = ({ key, original }, { hiddenRows, hidden }) =>
  key in hiddenRows ? hiddenRows[key] : hidden.includes(original);

/** Une ligne jamais rangée se place juste après celle qui la précède d'habitude. */
function sortRows(rows, order) {
  const sorted = rows
    .filter((row) => order.includes(row.key))
    .sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
  rows.forEach((row, index) => {
    if (order.includes(row.key)) return;
    sorted.splice(sorted.indexOf(rows[index - 1]) + 1, 0, row);
  });
  return sorted;
}

/** Range les lignes affichées sans perdre la place de celles des autres comptes. */
function mergeOrder(saved, keys) {
  const queue = [...keys];
  const merged = saved.map((key) => (keys.includes(key) ? queue.shift() : key));
  return [...merged, ...queue];
}

/** Déplace la ligne visible `start` à la position `end`. Les lignes masquées restent en place. */
function moveRow(rows, start, end) {
  const visible = rows.filter((row) => !row.hidden);
  const moved = visible[start];
  const next = visible.filter((row) => row !== moved)[end];
  const moving = rows.filter((row) => row !== moved);
  moving.splice(next ? moving.indexOf(next) : moving.length, 0, moved);
  return moving;
}

/** Les dossiers et sous-dossiers, à plat : [{ item, path: 'Factures / 2026' }]. */
function flattenFolders(items, parentPath = '') {
  return items.flatMap((item) => {
    const path = parentPath ? `${parentPath} / ${item.name}` : item.name;
    return [{ item, path }, ...flattenFolders(item.children || [], path)];
  });
}

module.exports = { flattenFolders, isHidden, mergeOrder, moveRow, sortRows };
