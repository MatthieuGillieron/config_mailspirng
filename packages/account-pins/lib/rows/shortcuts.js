// Les lignes que l'utilisateur ajoute, au format attendu par la sidebar de Mailspring.
const { Actions, FocusedPerspectiveStore } = require('mailspring-exports');

/** Agit sur la ligne seulement : le vrai dossier n'est ni renommé ni supprimé. */
const folderShortcut = ({ key }, folder) => ({
  ...folder,
  id: key,
  children: [],
  onDelete: undefined,
  onCreateChild: undefined,
});

function runSearch(query) {
  const shown = FocusedPerspectiveStore.sidebarAccountIds();
  // La recherche porte sur les comptes de la liste ouverte : on repart de ceux du pin.
  if (FocusedPerspectiveStore.current().accountIds.length !== shown.length) {
    Actions.focusDefaultMailboxPerspectiveForAccounts(shown);
  }
  Actions.searchQuerySubmitted(query);
}

const searchShortcut = ({ key, query }) => ({
  id: key,
  children: [],
  count: 0,
  collapsed: true,
  iconName: 'searchloupe.png',
  selected: FocusedPerspectiveStore.current().searchQuery === query,
  shouldAcceptDrop: () => false,
  onDrop: () => {},
  onSelect: () => runSearch(query),
});

module.exports = { folderShortcut, searchShortcut };
