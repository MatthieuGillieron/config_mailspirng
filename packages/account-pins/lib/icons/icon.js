const { React } = require('mailspring-exports');
const SVG = require('./svg');

const h = React.createElement;

/** Une icône Lucide, ou un texte court ou emoji à la place. */
function Icon({ name, text }) {
  if (text) return h('span', { className: 'pin-text' }, text);
  return h('svg', {
    className: 'pin-icon',
    viewBox: '0 0 24 24',
    'aria-hidden': true,
    dangerouslySetInnerHTML: { __html: SVG[name] || SVG.mail },
  });
}

module.exports = Icon;
