// Les briques communes aux menus.
const { React } = require('mailspring-exports');

const h = React.createElement;

const Title = ({ children }) => h('div', { className: 'pop-title' }, children);

const Separator = () => h('div', { className: 'pop-separator' });

const MenuButton = ({ onClick, children }) =>
  h('button', { className: 'pop-action', onClick }, children);

const Checkbox = ({ label, ...inputProps }) =>
  h(
    'label',
    { className: 'pop-check' },
    h('input', { type: 'checkbox', ...inputProps }),
    h('span', null, label),
  );

module.exports = { Checkbox, MenuButton, Separator, Title };
