// Transforme les lignes de Mailspring en lignes personnalisées.
const commands = require('../commands');
const { flattenFolders, isHidden, sortRows } = require('./model');
const { folderShortcut, searchShortcut } = require('./shortcuts');

const folderId = (item) => item.perspective?.category?.()?.id;

/** La même clé pour tous les comptes : renommer « Envoyés » une fois suffit. */
function rowKey(item) {
  const [, builtIn] = /^(Unread|Starred|Drafts)/.exec(item.id) || [];
  return builtIn?.toLowerCase() || item.perspective?.categories?.()[0]?.role || item.id;
}

function addedRow(entry, folders) {
  if (entry.type === 'search') {
    return { key: entry.key, original: entry.name, added: true, item: searchShortcut(entry) };
  }
  // Un dossier d'un autre compte n'est pas dans la liste : sa ligne n'apparaît pas ici.
  const folder = folders.find(({ item }) => folderId(item) === entry.folderId)?.item;
  return (
    folder && {
      key: entry.key,
      original: folder.name,
      added: true,
      item: folderShortcut(entry, folder),
    }
  );
}

function personalize(row, settings) {
  const name = settings.names[row.key] || row.original;
  return {
    ...row,
    name,
    hidden: isHidden(row, settings),
    item: {
      ...row.item,
      name,
      contextMenuLabel: name,
      onEdited: (_item, value) => commands.renameRow(row.key, value),
    },
  };
}

function buildRows({ standardSection, userSections }, settings) {
  const folders = flattenFolders(userSections.flatMap((section) => section?.items || []));
  const native = standardSection.items.map((item) => ({
    key: rowKey(item),
    original: item.name,
    item,
  }));
  const added = settings.added.map((entry) => addedRow(entry, folders)).filter(Boolean);
  const alreadyAdded = settings.added.map((entry) => entry.folderId);

  return {
    rows: sortRows([...native, ...added], settings.order).map((row) => personalize(row, settings)),
    addableFolders: folders
      .map(({ item, path }) => ({ id: folderId(item), path }))
      .filter(({ id }) => id && !alreadyAdded.includes(id)),
  };
}

module.exports = buildRows;
