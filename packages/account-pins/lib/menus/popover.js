const { React, ReactDOM } = require('mailspring-exports');

const h = React.createElement;
const MARGIN = 8;

const clamp = (value, size, available) =>
  Math.max(MARGIN, Math.min(value, available - size - MARGIN));

/** Une petite fenêtre flottante, fermée par Échap ou un clic à côté. */
class Popover extends React.Component {
  element = React.createRef();
  state = this.props.position;

  componentDidMount() {
    document.addEventListener('mousedown', this.onMouseDown, true);
    document.addEventListener('keydown', this.onKeyDown, true);
    this.keepOnScreen();
  }

  componentDidUpdate() {
    this.keepOnScreen();
  }

  componentWillUnmount() {
    document.removeEventListener('mousedown', this.onMouseDown, true);
    document.removeEventListener('keydown', this.onKeyDown, true);
  }

  onMouseDown = (event) => {
    if (!this.element.current?.contains(event.target)) this.props.onClose();
  };

  onKeyDown = (event) => {
    if (event.key !== 'Escape') return;
    event.stopPropagation();
    this.props.onClose();
  };

  /** Le contenu peut grandir après l'ouverture. */
  keepOnScreen() {
    const { position } = this.props;
    const { width, height } = this.element.current.getBoundingClientRect();
    const left = clamp(position.left, width, window.innerWidth);
    const top = clamp(position.top, height, window.innerHeight);
    if (left !== this.state.left || top !== this.state.top) this.setState({ left, top });
  }

  render() {
    const { label, children } = this.props;
    return ReactDOM.createPortal(
      h(
        'div',
        {
          ref: this.element,
          className: 'account-pins-popover',
          role: 'dialog',
          'aria-label': label,
          style: this.state,
        },
        children,
      ),
      document.body,
    );
  }
}

module.exports = Popover;
