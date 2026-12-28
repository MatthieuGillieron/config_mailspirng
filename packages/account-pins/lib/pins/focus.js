// Passer d'un compte à l'autre.
const { Actions, FocusedPerspectiveStore } = require('mailspring-exports');

const sameIds = (a, b) => a.length === b.length && a.every((id) => b.includes(id));

const focusAccounts = (accounts) => Actions.focusDefaultMailboxPerspectiveForAccounts(accounts);

/**
 * Tant que FocusedPerspectiveStore n'est pas « initialized », Mailspring 2.0.3 change la liste des
 * mails mais pas la sidebar. On les remet d'accord, pour les pins comme pour Cmd+1, 2, 3…
 */
function syncSidebar(accountsOrIds, options = {}) {
  if (!accountsOrIds || options.sidebarAccountIds) return;
  const wanted = accountsOrIds.map((account) => account.id || account);
  setTimeout(() => {
    const listed = FocusedPerspectiveStore.current().accountIds;
    const shown = FocusedPerspectiveStore.sidebarAccountIds();
    if (!sameIds(listed, wanted) || sameIds(shown, wanted)) return;
    AppEnv.savedState.sidebarAccountIds = wanted;
    FocusedPerspectiveStore.trigger();
  }, 0);
}

const keepSidebarInSync = () =>
  Actions.focusDefaultMailboxPerspectiveForAccounts.listen(syncSidebar);

module.exports = { focusAccounts, keepSidebarInSync };
