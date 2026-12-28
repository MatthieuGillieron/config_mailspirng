# Config Mailspring

Ma configuration de [Mailspring](https://www.getmailspring.com), en deux paquets indépendants :

- **account-pins** : des pins à la place du menu des comptes, et une sidebar modifiable.
- **graphite-theme** : un thème gris, avec des panneaux séparés par un cadre plus clair.

![Aperçu avec des comptes fictifs](docs/apercu.png)

## Installer

Il faut Node 20 ou plus. Aucune dépendance à installer pour utiliser la config.

```sh
git clone https://github.com/MatthieuGillieron/config_mailspirng.git
cd config_mailspirng
npm run deploy
```

Relance Mailspring avec Cmd+Q, puis choisis **Mailspring > Change Theme… > Graphite**.

Pour mettre à jour : `git pull && npm run deploy`, puis relance.

## Utiliser les pins

| Action                          | Geste                                                      |
| ------------------------------- | ---------------------------------------------------------- |
| Ouvrir un compte                | Clic sur le pin, ou Cmd+1, Cmd+2…                          |
| Changer icône, texte, couleur   | Clic droit sur le pin                                      |
| Renommer une ligne              | Double-clic. Le vrai dossier n'est pas renommé             |
| Ranger les lignes               | Glisser                                                    |
| Ajouter, masquer, retirer       | Bouton de réglages, à droite du nom du compte              |
| Ajouter une recherche en 1 clic | Bouton de réglages > Ajouter une ligne > `from:infomaniak` |

## Développer

```sh
npm install       # outils de développement
npm run link      # relie Mailspring au repo : modifie, relance, c'est à jour
npm test          # tests des fonctions pures
npm run lint      # ESLint et Prettier
npm run icons     # régénère les icônes après un ajout dans catalog.js
```

```
packages/
  account-pins/
    lib/
      main.js        démarrage et arrêt du plugin
      config.js      lecture et écriture des réglages
      commands.js    tout ce que l'utilisateur peut changer
      pins/          les pins : modèle, affichage, changement de compte
      rows/          les lignes de la sidebar
      menus/         les fenêtres de réglage
      icons/         catalogue et dessins
    styles/          tailles et arrondis dans settings.less
  graphite-theme/
    styles/
      palette.less       toutes les couleurs
      ui-variables.less  la palette, traduite pour Mailspring
      frame.less         le cadre et les séparations
scripts/             déploiement et génération des icônes
test/
```

Les fichiers `model.js` et `catalog.js` ne dépendent pas de Mailspring, donc ils se testent avec
Node seul. Mailspring n'embarque pas de compilateur : le code reste en JavaScript simple, sans JSX.

**Changer une couleur** : `packages/graphite-theme/styles/palette.less`.

**Ajouter une icône** : une ligne dans `packages/account-pins/lib/icons/catalog.js` avec un nom
[Lucide](https://lucide.dev/icons), puis `npm run icons`.

**Recolorer la sidebar selon le compte** : le thème Graphite la garde grise. Mets
`--account-pins-tint` à `14%` dans `packages/graphite-theme/styles/sidebar.less`.

## Limites

Testé avec Mailspring 2.0.3. `rows/sidebar-patch.js` modifie un composant interne de Mailspring,
donc une mise à jour peut le casser. Dans ce cas, les lignes et le menu d'origine reviennent.

Icônes : Lucide, licence ISC (`packages/account-pins/LICENSE-lucide.txt`).
