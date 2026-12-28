// Branche nos lignes sur le composant AccountSidebar de Mailspring. On garde ainsi ses compteurs,
// ses sous-lignes et le dépôt de mails. En cas d'erreur, les lignes d'origine s'affichent.
const { ComponentRegistry, WorkspaceStore } = require('mailspring-exports');
const commands = require('../commands');
const config = require('../config');
const buildRows = require('./build-rows');
const { mergeOrder, moveRow } = require('./model');

const instances = new Set();
let original = null; // { prototype, methods }
let latest = { rows: [], addableFolders: [] };

const findSidebar = () =>
  ComponentRegistry.findComponentsMatching({
    location: WorkspaceStore.Location.RootSidebar,
  }).find((component) => component.displayName === 'AccountSidebar');

function personalizedState(state) {
  const settings = config.read();
  latest = buildRows(state, settings);
  const { rows } = latest;
  return {
    ...state,
    standardSection: {
      ...state.standardSection,
      items: rows.filter((row) => !row.hidden).map((row) => row.item),
      onReorderItem(_item, start, end) {
        const keys = moveRow(rows, start, end).map((row) => row.key);
        commands.orderRows(mergeOrder(settings.order, keys));
      },
    },
  };
}

const patchedMethods = ({ render, shouldComponentUpdate, componentWillUnmount }) => ({
  render() {
    instances.add(this);
    try {
      return render.call(Object.create(this, { state: { value: personalizedState(this.state) } }));
    } catch (error) {
      console.error('account-pins : retour aux lignes d’origine', error);
      return render.call(this);
    }
  },
  // Une sidebar déjà affichée avant le plugin doit se redessiner une fois.
  shouldComponentUpdate(...args) {
    return !instances.has(this) || shouldComponentUpdate.apply(this, args);
  },
  componentWillUnmount() {
    instances.delete(this);
    return componentWillUnmount.call(this);
  },
});

const refresh = () => instances.forEach((instance) => instance.forceUpdate());

function activate() {
  const prototype = findSidebar()?.prototype;
  if (!prototype) return;
  const { render, shouldComponentUpdate, componentWillUnmount } = prototype;
  original = { prototype, methods: { render, shouldComponentUpdate, componentWillUnmount } };
  Object.assign(prototype, patchedMethods(original.methods));
}

function deactivate() {
  if (!original) return;
  Object.assign(original.prototype, original.methods);
  original = null;
  refresh();
  instances.clear();
}

module.exports = { activate, deactivate, refresh, current: () => latest };
