// Variables CSS posées sur la page : la liste des dossiers n'est pas un enfant des pins.
const COLOR = '--account-pins-color';
const INK = '--account-pins-ink';

function paintSidebar(color) {
  const { style } = document.documentElement;
  style.setProperty(COLOR, color);
  // Certains thèmes ont une sidebar sombre et un contenu clair : on copie la couleur des dossiers.
  const folder = document.querySelector('.account-sidebar-sections .item:not(.selected)');
  if (folder) style.setProperty(INK, getComputedStyle(folder).color);
}

function clearSidebar() {
  for (const name of [COLOR, INK]) document.documentElement.style.removeProperty(name);
}

module.exports = { paintSidebar, clearSidebar };
