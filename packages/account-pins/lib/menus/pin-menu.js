// Clic droit sur un pin : icône, texte, couleur.
const { React, Actions } = require('mailspring-exports');
const commands = require('../commands');
const { COLORS } = require('../pins/colors');
const { UNIFIED_ID } = require('../pins/model');
const IconPicker = require('./icon-picker');
const { MenuButton, Separator, Title } = require('./parts');
const Popover = require('./popover');

const h = React.createElement;
const MAX_TEXT_LENGTH = 3;

const shorten = (text) => Array.from(text.trim()).slice(0, MAX_TEXT_LENGTH).join('');

/** La couleur d'un compte est gérée par Mailspring, qui la montre aussi dans la liste des mails. */
function setColor(pin, color) {
  if (pin.id === UNIFIED_ID) commands.updatePin(pin.id, { color });
  else Actions.updateAccount(pin.id, { color });
}

const ColorPicker = ({ selected, onSelect }) =>
  h(
    'div',
    { className: 'color-grid' },
    COLORS.map((color) =>
      h('button', {
        key: color,
        className: color === selected ? 'active' : '',
        style: { '--pin-color': color },
        'aria-label': `Couleur ${color}`,
        'aria-pressed': color === selected,
        onClick: () => onSelect(color),
      }),
    ),
  );

function PinMenu({ pin, canHide, position, onClose }) {
  const hide = () => {
    onClose();
    commands.togglePin(pin.id);
  };
  return h(
    Popover,
    { label: `Modifier le pin ${pin.label}`, position, onClose },
    h(Title, null, pin.label),
    h(IconPicker, {
      selected: pin.text ? null : pin.icon,
      onSelect: (icon) => commands.updatePin(pin.id, { icon, text: '' }),
    }),
    h(
      'label',
      { className: 'pin-text-field' },
      'Texte ou emoji',
      h('input', {
        type: 'text',
        value: pin.text,
        placeholder: '42',
        onChange: (event) => commands.updatePin(pin.id, { text: shorten(event.target.value) }),
      }),
    ),
    h(ColorPicker, { selected: pin.color, onSelect: (color) => setColor(pin, color) }),
    canHide && h(Separator),
    canHide && h(MenuButton, { onClick: hide }, 'Masquer ce pin'),
  );
}

module.exports = PinMenu;
