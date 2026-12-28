const { React } = require('mailspring-exports');
const commands = require('../commands');
const { MenuButton } = require('./parts');

const h = React.createElement;
const SEARCH = 'search';
const EMPTY = { target: '', query: '', name: '' };

/** La ligne à créer, ou null si le formulaire est incomplet. */
function toRow({ target, query, name }) {
  if (target !== SEARCH) return target ? { type: 'folder', folderId: target } : null;
  const search = query.trim();
  return search ? { type: 'search', query: search, name: name.trim() || search } : null;
}

function AddRowForm({ folders }) {
  const [open, setOpen] = React.useState(false);
  const [values, setValues] = React.useState(EMPTY);
  const row = toRow(values);

  const close = () => {
    setValues(EMPTY);
    setOpen(false);
  };
  const submit = (event) => {
    event.preventDefault();
    if (!row) return;
    commands.addRow(row);
    close();
  };
  const field = (key) => ({
    value: values[key],
    onChange: (event) => setValues({ ...values, [key]: event.target.value }),
  });

  if (!open) return h(MenuButton, { onClick: () => setOpen(true) }, '+ Ajouter une ligne');

  return h(
    'form',
    { className: 'add-row', onSubmit: submit },
    h(
      'select',
      { 'aria-label': 'Que veux-tu ajouter ?', ...field('target') },
      h('option', { value: '' }, 'Choisir…'),
      h('option', { value: SEARCH }, 'Une recherche'),
      folders.map(({ id, path }) => h('option', { key: id, value: id }, path)),
    ),
    values.target === SEARCH &&
      h(
        React.Fragment,
        null,
        h('input', { type: 'text', placeholder: 'from:infomaniak', ...field('query') }),
        h('input', { type: 'text', placeholder: 'Nom de la ligne', ...field('name') }),
      ),
    h(
      'div',
      { className: 'form-buttons' },
      h('button', { type: 'button', onClick: close }, 'Annuler'),
      h('button', { type: 'submit', className: 'primary', disabled: !row }, 'Ajouter'),
    ),
  );
}

module.exports = AddRowForm;
