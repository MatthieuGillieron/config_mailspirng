const { React } = require('mailspring-exports');
const commands = require('../commands');

const h = React.createElement;

/** Une ligne de la sidebar : afficher, renommer, et retirer si l'utilisateur l'a ajoutée. */
function RowEditor({ row: { key, name, original, added, hidden } }) {
  return h(
    'div',
    { className: `row-editor${hidden ? ' off' : ''}` },
    h('input', {
      type: 'checkbox',
      checked: !hidden,
      'aria-label': `Afficher ${name}`,
      onChange: () => commands.setRowHidden(key, !hidden),
    }),
    h('input', {
      type: 'text',
      defaultValue: name,
      placeholder: original,
      'aria-label': `Nom de ${original}`,
      onChange: (event) => commands.renameRow(key, event.target.value),
    }),
    added &&
      h(
        'button',
        {
          title: 'Retirer cette ligne',
          'aria-label': `Retirer ${name}`,
          onClick: () => commands.removeRow(key),
        },
        '×',
      ),
  );
}

module.exports = RowEditor;
