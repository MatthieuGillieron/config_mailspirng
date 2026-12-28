// Les icônes proposées pour les pins : nom Lucide → nom français, utilisé par la recherche.
// Pour en ajouter : une ligne ici, puis « npm run icons ».
const CATEGORIES = [
  {
    title: 'Mail et contacts',
    icons: {
      mail: 'enveloppe mail',
      'mail-open': 'enveloppe ouverte mail',
      inbox: 'boîte de réception',
      send: 'envoyer avion papier',
      'at-sign': 'arobase',
      'message-circle': 'message bulle',
      'messages-square': 'discussion messages',
      phone: 'téléphone',
      user: 'personne utilisateur',
      users: 'groupe équipe',
      contact: 'contact carnet',
      bell: 'cloche notification',
    },
  },
  {
    title: 'Travail',
    icons: {
      briefcase: 'mallette travail',
      'building-2': 'immeuble entreprise',
      store: 'boutique magasin',
      handshake: 'accord poignée de main client',
      calendar: 'calendrier agenda',
      clock: 'horloge temps',
      folder: 'dossier',
      archive: 'archive',
      'file-text': 'document fichier',
      receipt: 'facture reçu',
      wallet: 'portefeuille argent',
      'credit-card': 'carte bancaire paiement',
      landmark: 'banque administration',
      'chart-line': 'graphique statistiques',
      target: 'cible objectif',
      megaphone: 'mégaphone marketing',
    },
  },
  {
    title: 'Dev et tech',
    icons: {
      code: 'code développement',
      terminal: 'terminal console',
      braces: 'accolades json code',
      'git-branch': 'branche git',
      'git-pull-request': 'pull request git',
      bug: 'bug insecte',
      database: 'base de données',
      server: 'serveur',
      cloud: 'nuage cloud',
      cpu: 'processeur puce',
      bot: 'robot ia bot',
      'brain-circuit': 'cerveau ia intelligence artificielle',
      sparkles: 'étincelles ia magie',
      globe: 'globe web internet site',
      laptop: 'ordinateur portable',
      smartphone: 'téléphone mobile',
      box: 'boîte paquet docker',
      blocks: 'blocs modules',
      key: 'clé accès',
      lock: 'cadenas sécurité',
      shield: 'bouclier sécurité',
      wrench: 'clé outil réglage',
    },
  },
  {
    title: 'Études',
    icons: {
      'graduation-cap': 'diplôme école étudiant',
      school: 'école bâtiment',
      'book-open': 'livre ouvert lecture',
      library: 'bibliothèque livres',
      notebook: 'cahier notes',
      pencil: 'crayon écrire',
      lightbulb: 'ampoule idée',
      'flask-conical': 'fiole labo science',
      atom: 'atome science',
      calculator: 'calculatrice maths',
      languages: 'langues traduction',
      trophy: 'trophée victoire hackathon',
    },
  },
  {
    title: 'Maison et quotidien',
    icons: {
      house: 'maison perso',
      heart: 'cœur',
      baby: 'bébé famille',
      'paw-print': 'patte animal',
      'shopping-bag': 'sac achats',
      'shopping-cart': 'panier courses',
      package: 'colis livraison',
      gift: 'cadeau',
      utensils: 'couverts restaurant',
      coffee: 'café',
      pizza: 'pizza',
      stethoscope: 'santé médecin',
      'key-round': 'clé logement',
    },
  },
  {
    title: 'Loisirs et voyages',
    icons: {
      music: 'musique note',
      headphones: 'casque musique',
      camera: 'appareil photo',
      film: 'film cinéma',
      video: 'vidéo caméra youtube',
      palette: 'palette dessin art',
      'gamepad-2': 'manette jeux vidéo',
      dices: 'dés jeux',
      dumbbell: 'haltère sport musculation',
      bike: 'vélo',
      mountain: 'montagne',
      tent: 'tente camping',
      plane: 'avion voyage',
      'train-front': 'train',
      car: 'voiture',
      map: 'carte',
      compass: 'boussole',
      ticket: 'billet événement',
    },
  },
  {
    title: 'Nature et symboles',
    icons: {
      layers: 'couches tous les comptes',
      star: 'étoile favori',
      zap: 'éclair',
      flame: 'flamme feu',
      rocket: 'fusée lancement startup',
      crown: 'couronne',
      gem: 'diamant',
      flag: 'drapeau',
      bookmark: 'marque-page',
      hash: 'dièse hashtag',
      infinity: 'infini',
      sun: 'soleil',
      moon: 'lune nuit',
      snowflake: 'flocon neige',
      leaf: 'feuille nature',
      'tree-pine': 'sapin arbre',
      flower: 'fleur',
      cat: 'chat',
      dog: 'chien',
      ghost: 'fantôme',
      skull: 'crâne',
      anchor: 'ancre',
      circle: 'cercle rond',
      square: 'carré',
      triangle: 'triangle',
    },
  },
];

// Utilisées par l'interface, pas proposées pour les pins.
const INTERFACE_ICONS = ['settings-2'];

const ICON_NAMES = [...CATEGORIES.flatMap(({ icons }) => Object.keys(icons)), ...INTERFACE_ICONS];

const normalize = (text) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/œ/g, 'oe')
    .toLowerCase();

/** Les catégories qui contiennent la recherche, par nom français ou anglais. */
function searchIcons(query) {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return CATEGORIES.map(({ title, icons }) => ({
    title,
    icons: Object.entries(icons)
      .map(([name, label]) => ({ name, label }))
      .filter(({ name, label }) => {
        const text = normalize(`${name} ${label}`);
        return words.every((word) => text.includes(word));
      }),
  })).filter(({ icons }) => icons.length > 0);
}

module.exports = { ICON_NAMES, searchIcons };
