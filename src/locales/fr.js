// Textes en français (Québec). Une clé absente ici s’affiche en anglais.
const s = (n, one, other) => (n < 2 ? one : other)

export default {
  // Toolbar, footer, tabs
  'app.name': 'Épicerie',
  'nav.toolbar': 'Barre d’outils',
  'nav.newList': 'Nouvelle liste',
  'nav.myList': 'Ma liste',
  'nav.light': 'Passer au mode clair',
  'nav.dark': 'Passer au mode sombre',
  'nav.help': 'Aide',
  'nav.about': 'À propos',
  'nav.info': 'Informations',
  'nav.settings': 'Réglages',
  'nav.share': 'Partager ma liste',
  'nav.reply': 'Renvoyer cette liste',
  'nav.confirmNewList': ({ n }) => `Commencer une nouvelle liste ? ${s(n, `L’article de votre liste sera retiré.`, `Les ${n} articles de votre liste seront retirés.`)}`,
  'settings.products': 'Produits',
  'settings.categories': 'Catégories',
  'settings.prefs': 'Préférences',
  'settings.backup': 'Sauvegarde',

  // Common
  'common.add': 'Ajouter',
  'common.cancel': 'Annuler',
  'common.close': 'Fermer',
  'common.delete': 'Supprimer',
  'common.save': 'Enregistrer',
  'common.noCategory': 'Sans catégorie',
  'common.qty': 'Qté',
  'common.quantity': 'Quantité',
  'common.summary': ({ left, done }) => `${left} à acheter · ${done} dans le panier`,

  // Default categories and products
  'dcat.produce': 'Fruits et légumes',
  'dcat.bakery': 'Boulangerie',
  'dcat.dairy': 'Produits laitiers',
  'dcat.meat': 'Viandes et poissons',
  'dcat.pantry': 'Épicerie',
  'dcat.frozen': 'Surgelés',
  'dcat.drinks': 'Boissons',
  'dcat.cleaning': 'Entretien',
  'dprod.apples': 'Pommes',
  'dprod.bananas': 'Bananes',
  'dprod.carrots': 'Carottes',
  'dprod.lettuce': 'Laitue',
  'dprod.bread': 'Pain',
  'dprod.croissants': 'Croissants',
  'dprod.milk': 'Lait',
  'dprod.butter': 'Beurre',
  'dprod.cheese': 'Fromage',
  'dprod.yogurt': 'Yogourt',
  'dprod.chicken': 'Poulet',
  'dprod.salmon': 'Saumon',
  'dprod.pasta': 'Pâtes',
  'dprod.rice': 'Riz',
  'dprod.coffee': 'Café',
  'dprod.mapleSyrup': 'Sirop d’érable',
  'dprod.frozenPeas': 'Petits pois surgelés',
  'dprod.orangeJuice': 'Jus d’orange',
  'dprod.dishSoap': 'Savon à vaisselle',
  'dprod.foil': 'Papier d’aluminium',
  'dprod.paperTowels': 'Papier essuie-tout',

  // My list
  'list.addPh': 'Ajouter un produit…',
  'list.addAria': 'Produit à ajouter',
  'list.onList': 'sur la liste',
  'list.empty': 'La liste est vide. Ajoutez un produit ci-dessus.',
  'cp.open': 'Ajouter des produits de « {name} »',
  'cp.hint': 'Touchez + pour mettre un produit sur la liste, ou ajouter 1 à sa quantité.',
  'list.remove': 'Retirer de la liste',
  'list.clearDone': 'Retirer les articles cochés',

  // New product dialog
  'np.title': 'Nouveau produit',
  'np.name': 'Nom',
  'np.category': 'Catégorie',
  'np.empty': 'Le nom ne peut pas être vide.',
  'np.exists': '« {name} » existe déjà ({category}) : il sera ajouté à la liste tel quel.',
  'np.willAdd': 'Il sera ajouté à vos produits et à votre liste.',
  'np.willAddProduct': 'Il sera ajouté à vos produits.',
  'np.addToList': 'Ajouter à la liste',

  // Settings: products
  'prod.newBtn': 'Nouveau produit',
  'prod.search': 'Rechercher un produit…',
  'prod.searchAria': 'Rechercher',
  'prod.none': 'Aucun produit.',
  'prod.exists': '« {name} » existe déjà.',
  'prod.nameAria': 'Nom du produit',
  'prod.onList': 'Sur la liste : {q}',
  'prod.addToList': 'Ajouter « {name} » à la liste',
  'prod.editTitle': 'Modifier le produit',
  'prod.edit': 'Modifier « {name} »',
  'prod.confirmDelete': 'Supprimer le produit « {name} » ? Il sera aussi retiré de la liste.',

  // Settings: categories
  'cat.order': 'Ordre des catégories',
  'cat.alpha': 'Alphabétique',
  'cat.custom': 'Personnalisé',
  'cat.dragHint': 'Faites glisser les catégories par la poignée ⠿ pour les placer dans l’ordre de vos allées.',
  'cat.move': 'Déplacer « {name} »',
  'cat.moveAria': 'Déplacer « {name} » (flèches haut et bas)',
  'cat.count': ({ n }) => s(n, `${n} produit`, `${n} produits`),
  'cat.editTitle': 'Modifier la catégorie',
  'cat.edit': 'Modifier « {name} »',
  'cat.addProduct': 'Ajouter un produit dans « {name} »',
  'cat.new': 'Nouvelle catégorie',
  'cat.confirmDelete': ({ name, n, none }) =>
    n ? `Supprimer « ${name} » ? ${s(n, `Son produit passera`, `Ses ${n} produits passeront`)} dans « ${none} ».` : `Supprimer « ${name} » ?`,

  // Settings: preferences
  'prefs.language': 'Langue',
  'prefs.languageAuto': 'Automatique ({name})',
  'prefs.languageHint': 'Les noms des catégories et produits de départ suivent la langue, sauf si vous les avez changés.',

  // Settings: backup
  'backup.export': 'Exporter',
  'backup.exportHint':
    'Enregistre vos catégories, leur ordre et vos produits dans un fichier JSON. Utile comme sauvegarde, ou pour copier vos réglages sur un autre appareil.',
  'backup.exportBtn': 'Exporter les réglages',
  'backup.import': 'Importer',
  'backup.importHint':
    'Remplace vos catégories et vos produits par ceux d’un fichier exporté. Les articles de votre liste sont conservés si leur produit existe dans le fichier.',
  'backup.importBtn': 'Importer un fichier…',
  'backup.exported': ({ c, p }) => `Réglages exportés : ${c} catégories et ${s(p, `${p} produit`, `${p} produits`)}.`,
  'backup.badJson': 'Ce fichier n’est pas un fichier JSON valide.',
  'backup.confirm': ({ cur, n }) => `Remplacer vos catégories et vos ${cur} produits par ceux du fichier (${s(n, `${n} produit`, `${n} produits`)}) ?`,
  'backup.imported': ({ c, p }) => `Réglages importés : ${c} catégories et ${s(p, `${p} produit`, `${p} produits`)}.`,
  'backup.dropped': ({ n }) =>
    s(n, `${n} article de la liste a été retiré, car son produit n’existe plus.`, `${n} articles de la liste ont été retirés, car leur produit n’existe plus.`),
  'backup.wrongFile': 'Ce fichier n’est pas une sauvegarde de réglages Épicerie.',

  // Sharing
  'share.title': 'Liste d’épicerie',
  'share.messageLabel': 'Message (facultatif)',
  'share.placeholder': 'Ex. : Peux-tu passer à l’épicerie en revenant ?',
  'share.copy': 'Copier le lien',
  'share.failed': 'Impossible de créer le lien dans ce navigateur.',
  'share.copied': 'Lien copié dans le presse-papiers. Collez-le dans un message.',
  'share.copyThis': 'Copiez ce lien et envoyez-le :',
  'share.linkAria': 'Lien de partage',
  'share.send': 'Envoyer…',

  // Received list
  'shared.title': 'Liste partagée',
  'shared.intro': 'Vous pouvez cocher les articles et changer les quantités. Vos changements restent sur cet appareil.',
  'shared.bad': 'Ce lien de liste est incomplet ou endommagé.',
  'shared.back': 'Retour à ma liste',
  'shared.message': 'Message',
  'shared.empty': 'Cette liste partagée est vide.',
  'shared.locked': 'Déjà coché dans la liste reçue',

  // About
  'about.version': 'Version {v}',
  'about.tagline': 'Une liste d’épicerie classée par catégorie, dans l’ordre des allées de votre magasin.',
  'about.credits': 'Crédits',
  'about.madeBy': 'Conçue par',
  'about.claudeBefore': 'Programmée avec l’aide de',
  'about.claudeAfter': ', l’IA d’Anthropic, au moyen de',
  'about.builtWith': 'Construite avec',
  'about.and': 'et',
  'about.icons': 'Icônes inspirées de',
  'about.privacy': 'Confidentialité',
  'about.privacyText':
    'Vos listes, produits et catégories restent dans votre navigateur, sur cet appareil. Il n’y a ni compte ni serveur. Un lien de partage contient la liste elle-même : seules les personnes à qui vous l’envoyez peuvent la voir.',

  // Help
  help: [
    {
      title: 'Ma liste',
      icon: 'checklist',
      topics: [
        { icons: ['checklist'], name: 'Ma liste', text: 'L’icône de liste en haut de l’écran ramène à votre liste, d’où que vous soyez.' },
        { icons: ['add'], name: 'Ajouter', text: 'Tapez le nom d’un produit et touchez Ajouter. Dès les premières lettres, vos produits sont suggérés, sans tenir compte des accents ni des majuscules (« era » trouve « Sirop d’érable »). Un nom inconnu ouvre une fenêtre pour corriger le nom et choisir sa catégorie, puis l’ajoute à vos produits.' },
        { icons: ['add'], name: 'Produits d’une catégorie', text: 'Le + à droite du nom d’une catégorie ouvre la liste de ses produits. Touchez + pour en mettre un sur la liste ; s’il y est déjà, sa quantité augmente de 1.' },
        { icons: ['checkbox'], name: 'Cocher', text: 'Cochez un article quand il est dans le panier. Il est barré et passe au bas de sa catégorie.' },
        { badge: 'Qté', name: 'Quantité', text: 'La quantité commence à 1. Écrivez ce que vous voulez : « 6 », « 2 L », « 500 g »…' },
        { icons: ['close'], name: 'Retirer', text: 'Retire l’article de la liste. Le produit reste dans vos réglages.' },
        { icons: ['sweep'], name: 'Retirer les articles cochés', text: 'Vide le panier : retire d’un coup tout ce qui est coché.' },
        { icons: ['newList'], name: 'Nouvelle liste', text: 'Ce bouton, en haut à gauche, repart d’une liste vide. Vos produits et catégories sont conservés.' },
      ],
    },
    {
      title: 'Partager',
      topics: [
        { icons: ['share'], name: 'Partager', text: 'Le bouton de partage, en haut à droite, ouvre le partage. Écrivez un court message si vous voulez, puis touchez Copier le lien : le lien contient toute la liste et votre message. Collez-le dans un courriel ou un texto.' },
        { icons: ['checkbox'], name: 'Liste reçue', text: 'La personne qui ouvre le lien voit votre message en haut de la liste. Elle peut seulement cocher les articles et changer les quantités. Elle ne peut rien ajouter ni retirer.' },
        { icons: ['lock'], name: 'Déjà coché', text: 'Un article déjà coché dans le lien reste coché.' },
        { icons: ['share'], name: 'Renvoyer cette liste', text: 'Sur une liste reçue, le même bouton de partage crée un nouveau lien avec les changements et, au besoin, une réponse.' },
      ],
    },
    {
      title: 'Réglages',
      icon: 'gear',
      topics: [
        { icons: ['search'], name: 'Produits', text: 'Le bouton Nouveau produit ouvre une fenêtre pour donner le nom et la catégorie. La recherche filtre la liste, elle aussi sans tenir compte des accents.' },
        { icons: ['add'], name: 'Ajouter à la liste', text: 'Le + d’un produit le met sur votre liste. S’il y est déjà, sa quantité augmente de 1 (« 2 » devient « 3 », « 2 L » devient « 3 L »). Une pastille montre la quantité sur la liste.' },
        { icons: ['pencil', 'delete'], name: 'Modifier', text: 'Le crayon, ou un toucher sur le nom, ouvre une fenêtre pour renommer le produit, changer sa catégorie ou le supprimer.' },
        { icons: ['add', 'pencil'], name: 'Catégories', text: 'Le + d’une catégorie ouvre une fenêtre pour y ajouter un produit. Le crayon (ou un toucher sur son nom) permet de la renommer ou de la supprimer ; ses produits passent alors dans « Sans catégorie ». Nouvelle catégorie en crée une.' },
        { icons: ['sortAlpha'], name: 'Ordre alphabétique', text: 'Les catégories sont classées de A à Z.' },
        { icons: ['grip'], name: 'Ordre personnalisé', text: 'Faites glisser une catégorie par sa poignée pour suivre l’ordre des allées de votre épicerie. Cet ordre est conservé si vous passez en ordre alphabétique.' },
        { badge: 'FR', name: 'Langue', text: 'Dans Préférences : français, anglais ou espagnol. En mode automatique, la langue de l’appareil (l’anglais pour toute autre langue).' },
        { icons: ['download', 'upload'], name: 'Sauvegarde', text: 'Exportez vos catégories et produits dans un fichier JSON, et importez-les sur un autre appareil.' },
      ],
    },
    {
      title: 'L’application',
      topics: [
        { icons: ['moon', 'sun'], name: 'Mode sombre ou clair', text: 'Le bouton lune ou soleil change l’affichage. Votre choix est retenu sur cet appareil.' },
        { icons: ['install'], name: 'Installer', text: 'Dans Chrome ou Edge, choisissez « Installer l’application » (ou « Ajouter à l’écran d’accueil ») pour l’ouvrir comme une application.' },
        { icons: ['offline'], name: 'Sans connexion', text: 'Une fois ouverte, l’application fonctionne même sans réseau, au fond du magasin.' },
        { icons: ['lock'], name: 'Vos données', text: 'Vos listes restent sur votre appareil. Pas de compte, pas de serveur.' },
      ],
    },
  ],
}
