// Bouton de réglages : lignes de la sidebar, pins, comptes.
const { ipcRenderer } = require('electron');
const { React, PreferencesUIStore } = require('mailspring-exports');
const commands = require('../commands');
const sidebarPatch = require('../rows/sidebar-patch');
const AddRowForm = require('./add-row-form');
const { Checkbox, MenuButton, Separator, Title } = require('./parts');
const Popover = require('./popover');
const RowEditor = require('./row-editor');

const h = React.createElement;

const addAccount = () => ipcRenderer.send('command', 'application:add-account');
const manageAccounts = () => PreferencesUIStore.manageAccounts();

function SidebarMenu({ pins, visible, tint, position, onClose }) {
  const { rows, addableFolders } = sidebarPatch.current();
  const closeThen = (action) => () => {
    onClose();
    action();
  };
  return h(
    Popover,
    { label: 'Options de la sidebar', position, onClose },
    h(Title, null, 'Lignes'),
    rows.map((row) => h(RowEditor, { key: row.key, row })),
    h(AddRowForm, { folders: addableFolders }),
    h(Separator),
    h(Title, null, 'Pins'),
    pins.map((pin) => {
      const shown = visible.includes(pin);
      return h(Checkbox, {
        key: pin.id,
        label: pin.label,
        checked: shown,
        disabled: shown && visible.length === 1,
        onChange: () => commands.togglePin(pin.id),
      });
    }),
    h(Checkbox, { label: 'Colorer la sidebar', checked: tint, onChange: commands.toggleTint }),
    h(Separator),
    h(MenuButton, { onClick: closeThen(addAccount) }, 'Ajouter un compte…'),
    h(MenuButton, { onClick: closeThen(manageAccounts) }, 'Gérer les comptes…'),
  );
}

module.exports = SidebarMenu;
