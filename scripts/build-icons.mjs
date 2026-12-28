// Extrait de lucide-static les icônes listées dans catalog.js, et génère svg.js.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { ICON_NAMES } = require('../packages/account-pins/lib/icons/catalog');

const innerSvg = (name) =>
  readFileSync(require.resolve(`lucide-static/icons/${name}.svg`), 'utf8')
    .match(/<svg[^>]*>([\s\S]*)<\/svg>/)[1]
    .replace(/\s+/g, ' ')
    .trim();

const icons = Object.fromEntries(ICON_NAMES.map((name) => [name, innerSvg(name)]));
const output = new URL('../packages/account-pins/lib/icons/svg.js', import.meta.url);

writeFileSync(
  output,
  `// Généré par « npm run icons ». Ne pas modifier à la main.
// Icônes Lucide (https://lucide.dev), licence ISC, voir LICENSE-lucide.txt.
module.exports = ${JSON.stringify(icons, null, 2)};
`,
);
console.log(`${ICON_NAMES.length} icônes générées`);
