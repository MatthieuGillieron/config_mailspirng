const {
  React,
  AccountStore,
  CategoryStore,
  FocusedPerspectiveStore,
  ThreadCountsStore,
} = require('mailspring-exports');
const config = require('../config');
const Icon = require('../icons/icon');
const PinMenu = require('../menus/pin-menu');
const SidebarMenu = require('../menus/sidebar-menu');
const { focusAccounts, keepSidebarInSync } = require('./focus');
const { activePinId, describePins, visiblePins } = require('./model');
const { clearSidebar, paintSidebar } = require('./sidebar-colors');

const h = React.createElement;
const STORES = [AccountStore, CategoryStore, FocusedPerspectiveStore, ThreadCountsStore];

function unreadCount(accounts) {
  return accounts.reduce((total, account) => {
    const inbox = CategoryStore.getCategoryByRole(account, 'inbox');
    return total + ((inbox && ThreadCountsStore.unreadCountForCategoryId(inbox.id)) || 0);
  }, 0);
}

function Pin({ pin, active, onOpenMenu }) {
  return h(
    'button',
    {
      className: `account-pin${active ? ' active' : ''}`,
      style: { '--pin-color': pin.color },
      title: pin.label,
      'aria-label': pin.unread ? `${pin.label}, ${pin.unread} non lus` : pin.label,
      'aria-pressed': active,
      onClick: () => focusAccounts(pin.accounts),
      onContextMenu: onOpenMenu,
    },
    h(Icon, { name: pin.icon, text: pin.text }),
    pin.unread > 0 && h('span', { className: 'pin-badge' }, pin.unread > 99 ? '99+' : pin.unread),
  );
}

class AccountPins extends React.Component {
  static displayName = 'AccountPins';
  static containerRequired = false;

  state = { menu: null, ...this.readStores() };
  cleanups = [];
  started = false;

  componentDidMount() {
    const themes = AppEnv.themes.onDidChangeActiveThemes(() => setTimeout(this.paint, 0));
    this.cleanups = [
      ...STORES.map((store) => store.listen(this.onStoreChange)),
      config.onChange(this.onConfigChange),
      keepSidebarInSync(),
      () => themes.dispose(),
      clearSidebar,
    ];
    this.paint();
    this.leaveHiddenPin();
  }

  componentDidUpdate() {
    this.paint();
  }

  componentWillUnmount() {
    this.cleanups.forEach((cleanup) => cleanup());
  }

  onStoreChange = () => {
    this.setState(this.readStores());
    if (!this.started) this.leaveHiddenPin();
  };

  onConfigChange = () => {
    this.setState(this.readStores());
    this.leaveHiddenPin();
  };

  closeMenu = () => this.setState({ menu: null });

  paint = () => {
    const active = this.activePin();
    if (active) paintSidebar(active.color);
  };

  readStores() {
    const settings = config.read();
    const pins = describePins(AccountStore.accounts(), settings).map((pin) => ({
      ...pin,
      unread: unreadCount(pin.accounts),
    }));
    return {
      pins,
      visible: visiblePins(pins, settings),
      activeId: activePinId(FocusedPerspectiveStore.sidebarAccountIds()),
      tint: settings.tint,
    };
  }

  activePin() {
    const { pins, activeId } = this.state;
    return pins.find((pin) => pin.id === activeId) || pins[0];
  }

  /** Au démarrage, ou quand on masque le pin ouvert, passe au premier pin visible. */
  leaveHiddenPin() {
    const { visible, activeId } = this.readStores();
    const [first] = visible;
    const ready = first && CategoryStore.getCategoryByRole(first.accounts[0], 'inbox');
    if (!ready) return;
    this.started = true;
    if (!visible.some((pin) => pin.id === activeId)) focusAccounts(first.accounts);
  }

  openMenu(event, pinId = null) {
    event.preventDefault();
    const { left, bottom } = event.currentTarget.getBoundingClientRect();
    this.setState({ menu: { pinId, position: { left, top: bottom + 6 } } });
  }

  renderMenu() {
    const { menu, pins, visible, tint } = this.state;
    if (!menu) return null;
    const shared = { position: menu.position, onClose: this.closeMenu };
    if (!menu.pinId) return h(SidebarMenu, { ...shared, pins, visible, tint });

    const pin = pins.find(({ id }) => id === menu.pinId);
    return pin && h(PinMenu, { ...shared, key: pin.id, pin, canHide: visible.length > 1 });
  }

  render() {
    const { visible, tint } = this.state;
    const active = this.activePin();
    if (!active) return null;

    // « account-sidebar » reprend le fond du thème actif, quel qu'il soit.
    return h(
      'div',
      { className: `account-sidebar account-pins${tint ? ' tinted' : ''}` },
      h(
        'div',
        { className: 'pins-grid', role: 'group', 'aria-label': 'Comptes' },
        visible.map((pin) =>
          h(Pin, {
            key: pin.id,
            pin,
            active: pin.id === active.id,
            onOpenMenu: (event) => this.openMenu(event, pin.id),
          }),
        ),
      ),
      h(
        'div',
        { className: 'pins-title' },
        h('span', { className: 'pins-name', title: active.label }, active.label),
        h(
          'button',
          {
            className: 'pins-options',
            title: 'Options de la sidebar',
            'aria-label': 'Options de la sidebar',
            onClick: (event) => this.openMenu(event),
          },
          h(Icon, { name: 'settings-2' }),
        ),
      ),
      this.renderMenu(),
    );
  }
}

module.exports = AccountPins;
