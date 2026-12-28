const VIVID = [
  '#e5484d',
  '#e2702a',
  '#d99a00',
  '#2f9e64',
  '#0c9aa6',
  '#3b7de0',
  '#7c5cdb',
  '#d6499b',
];

// Les teintes du thème Graphite.
const GRAPHITE = [
  '#b5524a',
  '#ca6b1e',
  '#b08f1f',
  '#7f9138',
  '#457f80',
  '#5b7fab',
  '#8a659a',
  '#6b7280',
];

// Couleurs données d'office aux comptes : bleu, violet, turquoise, orange…
const AUTOMATIC = [5, 6, 4, 1, 3, 7, 2, 0].map((index) => VIVID[index]);

module.exports = {
  COLORS: [...VIVID, ...GRAPHITE],
  UNIFIED_COLOR: '#6b7280',
  automaticColor: (index) => AUTOMATIC[index % AUTOMATIC.length],
};
