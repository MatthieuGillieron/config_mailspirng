// Quels pins afficher, et à quoi ils ressemblent. Fonctions pures.
const { UNIFIED_COLOR, automaticColor } = require('./colors');

const UNIFIED_ID = 'all';
const PUBLIC_MAILBOX = /^(gmail|googlemail|icloud|me|outlook|hotmail|live|yahoo|proton)\./;
const SCHOOL = /(^|\.)(student|students|edu|etu)\.|\.edu$|(^|\.)42/;

function automaticIcon({ emailAddress = '', provider }) {
  const domain = (emailAddress.split('@')[1] || '').toLowerCase();
  if (SCHOOL.test(domain)) return 'graduation-cap';
  if (provider !== 'imap' || PUBLIC_MAILBOX.test(domain)) return 'mail';
  return 'globe';
}

function accountPin(account, index, saved = {}) {
  return {
    id: account.id,
    accounts: [account],
    label: account.label || account.emailAddress,
    icon: saved.icon || automaticIcon(account),
    text: saved.text || '',
    // La couleur du compte dans Mailspring, donc elle suit dans la liste des mails.
    color: account.color || automaticColor(index),
  };
}

function unifiedPin(accounts, saved = {}) {
  return {
    id: UNIFIED_ID,
    accounts,
    label: 'Tous les comptes',
    icon: saved.icon || 'layers',
    text: saved.text || '',
    color: saved.color || UNIFIED_COLOR,
  };
}

function describePins(accounts, { pins }) {
  const list = accounts.map((account, index) => accountPin(account, index, pins[account.id]));
  return accounts.length > 1 ? [unifiedPin(accounts, pins[UNIFIED_ID]), ...list] : list;
}

/** Il reste toujours au moins un pin, sinon la sidebar n'aurait plus de repère. */
function visiblePins(pins, { hiddenPins }) {
  const visible = pins.filter((pin) => !hiddenPins.includes(pin.id));
  return visible.length ? visible : pins.slice(0, 1);
}

const activePinId = (shownAccountIds) =>
  shownAccountIds.length > 1 ? UNIFIED_ID : shownAccountIds[0];

module.exports = { UNIFIED_ID, activePinId, automaticIcon, describePins, visiblePins };
