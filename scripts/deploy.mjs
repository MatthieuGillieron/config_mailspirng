// Installe les paquets du repo dans Mailspring.
//   npm run deploy   copie les fichiers
//   npm run link     crée des liens vers le repo, pratique pour développer
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONFIG_DIRS = {
  darwin: () => join(homedir(), 'Library', 'Application Support', 'Mailspring'),
  linux: () => join(process.env.XDG_CONFIG_HOME || join(homedir(), '.config'), 'Mailspring'),
  win32: () => join(process.env.APPDATA, 'Mailspring'),
};

const source = fileURLToPath(new URL('../packages', import.meta.url));
const configDir = CONFIG_DIRS[process.platform]?.();
if (!configDir) throw new Error(`Système non pris en charge : ${process.platform}`);

const target = join(configDir, 'packages');
const link = process.argv.includes('--link');
mkdirSync(target, { recursive: true });

for (const folder of readdirSync(source)) {
  const from = join(source, folder);
  const { name, version } = JSON.parse(readFileSync(join(from, 'package.json'), 'utf8'));
  const to = join(target, name);
  rmSync(to, { recursive: true, force: true });
  if (link) symlinkSync(from, to, 'junction');
  else cpSync(from, to, { recursive: true });
  console.log(`${name} ${version} ${link ? 'lié' : 'copié'} → ${to}`);
}
console.log('Relance Mailspring (Cmd+Q) pour voir les changements.');
