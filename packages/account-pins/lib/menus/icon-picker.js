const { React } = require('mailspring-exports');
const { searchIcons } = require('../icons/catalog');
const Icon = require('../icons/icon');

const h = React.createElement;

function IconPicker({ selected, onSelect }) {
  const [query, setQuery] = React.useState('');
  const categories = searchIcons(query);

  return h(
    'div',
    { className: 'icon-picker' },
    h('input', {
      type: 'text',
      value: query,
      placeholder: 'Chercher une icône',
      'aria-label': 'Chercher une icône',
      onChange: (event) => setQuery(event.target.value),
    }),
    h(
      'div',
      { className: 'icon-list' },
      categories.map(({ title, icons }) =>
        h(
          React.Fragment,
          { key: title },
          h('div', { className: 'icon-category' }, title),
          h(
            'div',
            { className: 'icon-grid' },
            icons.map(({ name, label }) =>
              h(
                'button',
                {
                  key: name,
                  className: name === selected ? 'active' : '',
                  title: label,
                  'aria-label': label,
                  'aria-pressed': name === selected,
                  onClick: () => onSelect(name),
                },
                h(Icon, { name }),
              ),
            ),
          ),
        ),
      ),
      categories.length === 0 && h('div', { className: 'icon-empty' }, 'Aucune icône trouvée'),
    ),
  );
}

module.exports = IconPicker;
