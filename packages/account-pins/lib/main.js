const { ComponentRegistry, WorkspaceStore } = require('mailspring-exports');
const config = require('./config');
const AccountPins = require('./pins/account-pins');
const sidebarPatch = require('./rows/sidebar-patch');

let stopListening = null;

module.exports = {
  activate() {
    sidebarPatch.activate();
    stopListening = config.onChange(sidebarPatch.refresh);
    ComponentRegistry.register(AccountPins, { location: WorkspaceStore.Location.RootSidebar });
  },

  deactivate() {
    ComponentRegistry.unregister(AccountPins);
    stopListening?.();
    sidebarPatch.deactivate();
  },
};
