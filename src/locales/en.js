// English texts: also the fallback for any text missing in another language.
const s = (n, one, other) => (n === 1 ? one : other)

export default {
  // Toolbar, footer, tabs
  'app.name': 'Épicerie',
  'nav.toolbar': 'Toolbar',
  'nav.newList': 'New list',
  'nav.myList': 'My list',
  'nav.light': 'Switch to light mode',
  'nav.dark': 'Switch to dark mode',
  'nav.help': 'Help',
  'nav.about': 'About',
  'nav.info': 'Information',
  'nav.settings': 'Settings',
  'nav.share': 'Share my list',
  'nav.reply': 'Send this list back',
  'nav.confirmNewList': ({ n }) => `Start a new list? ${s(n, 'The item on your list will be removed.', `The ${n} items on your list will be removed.`)}`,
  'settings.products': 'Products',
  'settings.categories': 'Categories',
  'settings.prefs': 'Preferences',
  'settings.backup': 'Backup',

  // Common
  'common.add': 'Add',
  'common.cancel': 'Cancel',
  'common.close': 'Close',
  'common.delete': 'Delete',
  'common.save': 'Save',
  'common.noCategory': 'Uncategorized',
  'common.qty': 'Qty',
  'common.quantity': 'Quantity',
  'common.summary': ({ left, done }) => `${left} to buy · ${done} in the cart`,

  // Default categories and products
  'dcat.produce': 'Fruits and vegetables',
  'dcat.bakery': 'Bakery',
  'dcat.dairy': 'Dairy',
  'dcat.meat': 'Meat and fish',
  'dcat.pantry': 'Pantry',
  'dcat.frozen': 'Frozen',
  'dcat.drinks': 'Drinks',
  'dcat.cleaning': 'Cleaning',
  'dprod.apples': 'Apples',
  'dprod.bananas': 'Bananas',
  'dprod.carrots': 'Carrots',
  'dprod.lettuce': 'Lettuce',
  'dprod.bread': 'Bread',
  'dprod.croissants': 'Croissants',
  'dprod.milk': 'Milk',
  'dprod.butter': 'Butter',
  'dprod.cheese': 'Cheese',
  'dprod.yogurt': 'Yogurt',
  'dprod.chicken': 'Chicken',
  'dprod.salmon': 'Salmon',
  'dprod.pasta': 'Pasta',
  'dprod.rice': 'Rice',
  'dprod.coffee': 'Coffee',
  'dprod.mapleSyrup': 'Maple syrup',
  'dprod.frozenPeas': 'Frozen peas',
  'dprod.orangeJuice': 'Orange juice',
  'dprod.dishSoap': 'Dish soap',
  'dprod.foil': 'Aluminum foil',
  'dprod.paperTowels': 'Paper towels',

  // My list
  'list.addPh': 'Add a product…',
  'list.addAria': 'Product to add',
  'list.onList': 'on the list',
  'list.empty': 'The list is empty. Add a product above.',
  'cp.open': 'Add products from “{name}”',
  'cp.hint': 'Tap + to put a product on the list, or add 1 to its quantity.',
  'list.remove': 'Remove from the list',
  'list.clearDone': 'Remove checked items',

  // New product dialog
  'np.title': 'New product',
  'np.name': 'Name',
  'np.category': 'Category',
  'np.empty': 'The name can’t be empty.',
  'np.exists': '“{name}” already exists ({category}): it will be added to the list as is.',
  'np.willAdd': 'It will be added to your products and to your list.',
  'np.willAddProduct': 'It will be added to your products.',
  'np.addToList': 'Add to the list',

  // Settings: products
  'prod.newBtn': 'New product',
  'prod.search': 'Search products…',
  'prod.searchAria': 'Search',
  'prod.none': 'No products.',
  'prod.exists': '“{name}” already exists.',
  'prod.nameAria': 'Product name',
  'prod.onList': 'On the list: {q}',
  'prod.addToList': 'Add “{name}” to the list',
  'prod.editTitle': 'Edit product',
  'prod.edit': 'Edit “{name}”',
  'prod.confirmDelete': 'Delete the product “{name}”? It will also be removed from the list.',

  // Settings: categories
  'cat.order': 'Category order',
  'cat.alpha': 'Alphabetical',
  'cat.custom': 'Custom',
  'cat.dragHint': 'Drag categories by their ⠿ handle to put them in the order of your store’s aisles.',
  'cat.move': 'Move “{name}”',
  'cat.moveAria': 'Move “{name}” (up and down arrows)',
  'cat.count': ({ n }) => s(n, `${n} product`, `${n} products`),
  'cat.editTitle': 'Edit category',
  'cat.edit': 'Edit “{name}”',
  'cat.addProduct': 'Add a product to “{name}”',
  'cat.new': 'New category',
  'cat.confirmDelete': ({ name, n, none }) =>
    n ? `Delete “${name}”? ${s(n, 'Its product', `Its ${n} products`)} will move to “${none}”.` : `Delete “${name}”?`,

  // Settings: preferences
  'prefs.language': 'Language',
  'prefs.languageAuto': 'Automatic ({name})',
  'prefs.languageHint': 'The names of the original categories and products follow the language, unless you changed them.',

  // Settings: backup
  'backup.export': 'Export',
  'backup.exportHint':
    'Saves your categories, their order and your products to a JSON file. Useful as a backup, or to copy your settings to another device.',
  'backup.exportBtn': 'Export settings',
  'backup.import': 'Import',
  'backup.importHint':
    'Replaces your categories and products with those of an exported file. Items on your list are kept if their product is in the file.',
  'backup.importBtn': 'Import a file…',
  'backup.exported': ({ c, p }) => `Settings exported: ${c} categories and ${s(p, `${p} product`, `${p} products`)}.`,
  'backup.badJson': 'This file is not a valid JSON file.',
  'backup.confirm': ({ cur, n }) => `Replace your categories and your ${cur} products with those in the file (${s(n, `${n} product`, `${n} products`)})?`,
  'backup.imported': ({ c, p }) => `Settings imported: ${c} categories and ${s(p, `${p} product`, `${p} products`)}.`,
  'backup.dropped': ({ n }) =>
    s(n, `${n} item was removed from the list, because its product no longer exists.`, `${n} items were removed from the list, because their product no longer exists.`),
  'backup.wrongFile': 'This file is not an Épicerie settings backup.',

  // Sharing
  'share.title': 'Grocery list',
  'share.messageLabel': 'Message (optional)',
  'share.placeholder': 'E.g. Could you stop by the grocery store on your way home?',
  'share.copy': 'Copy the link',
  'share.failed': 'This browser can’t create the link.',
  'share.copied': 'Link copied to the clipboard. Paste it into a message.',
  'share.copyThis': 'Copy this link and send it:',
  'share.linkAria': 'Share link',
  'share.send': 'Send…',

  // Received list
  'shared.title': 'Shared list',
  'shared.intro': 'You can check items and change quantities. Your changes stay on this device.',
  'shared.bad': 'This list link is incomplete or damaged.',
  'shared.back': 'Back to my list',
  'shared.message': 'Message',
  'shared.empty': 'This shared list is empty.',
  'shared.locked': 'Already checked in the list received',

  // About
  'about.version': 'Version {v}',
  'about.tagline': 'A grocery list sorted by category, in the order of your store’s aisles.',
  'about.credits': 'Credits',
  'about.madeBy': 'Designed by',
  'about.claudeBefore': 'Programmed with the help of',
  'about.claudeAfter': ', Anthropic’s AI, using',
  'about.builtWith': 'Built with',
  'about.and': 'and',
  'about.icons': 'Icons based on',
  'about.privacy': 'Privacy',
  'about.privacyText':
    'Your lists, products and categories stay in your browser, on this device. There is no account and no server. A share link contains the list itself: only the people you send it to can see it.',

  // Help
  help: [
    {
      title: 'My list',
      icon: 'checklist',
      topics: [
        { icons: ['checklist'], name: 'My list', text: 'The list icon at the top of the screen brings you back to your list, wherever you are.' },
        { icons: ['add'], name: 'Add', text: 'Type a product name and tap Add. From the first letters, your products are suggested, ignoring accents and capitals (“map” finds “Maple syrup”). An unknown name opens a window to correct the name and choose its category, then adds it to your products.' },
        { icons: ['add'], name: 'A category’s products', text: 'The + to the right of a category name opens the list of its products. Tap + to put one on the list; if it is already there, its quantity goes up by 1.' },
        { icons: ['checkbox'], name: 'Check', text: 'Check an item when it is in the cart. It is crossed out and moves to the bottom of its category.' },
        { badge: 'Qty', name: 'Quantity', text: 'The quantity starts at 1. Write whatever you like: “6”, “2 L”, “500 g”…' },
        { icons: ['close'], name: 'Remove', text: 'Removes the item from the list. The product stays in your settings.' },
        { icons: ['sweep'], name: 'Remove checked items', text: 'Empties the cart: removes everything checked at once.' },
        { icons: ['newList'], name: 'New list', text: 'This button, at the top left, starts again from an empty list. Your products and categories are kept.' },
      ],
    },
    {
      title: 'Sharing',
      topics: [
        { icons: ['share'], name: 'Share', text: 'The share button, at the top right, opens sharing. Write a short message if you like, then tap Copy the link: the link contains the whole list and your message. Paste it into an email or a text message.' },
        { icons: ['checkbox'], name: 'Received list', text: 'Whoever opens the link sees your message at the top of the list. They can only check items and change quantities. They can’t add or remove anything.' },
        { icons: ['lock'], name: 'Already checked', text: 'An item already checked in the link stays checked.' },
        { icons: ['share'], name: 'Send this list back', text: 'On a received list, the same share button creates a new link with the changes and, if needed, a reply.' },
      ],
    },
    {
      title: 'Settings',
      icon: 'gear',
      topics: [
        { icons: ['search'], name: 'Products', text: 'The New product button opens a window to give the name and category. The search filters the list, also ignoring accents.' },
        { icons: ['add'], name: 'Add to the list', text: 'A product’s + puts it on your list. If it is already there, its quantity goes up by 1 (“2” becomes “3”, “2 L” becomes “3 L”). A badge shows the quantity on the list.' },
        { icons: ['pencil', 'delete'], name: 'Edit', text: 'The pencil, or tapping the name, opens a window to rename the product, change its category or delete it.' },
        { icons: ['add', 'pencil'], name: 'Categories', text: 'A category’s + opens a window to add a product to it. The pencil (or tapping its name) lets you rename or delete it; its products then move to “Uncategorized”. New category creates one.' },
        { icons: ['sortAlpha'], name: 'Alphabetical order', text: 'Categories are sorted from A to Z.' },
        { icons: ['grip'], name: 'Custom order', text: 'Drag a category by its handle to follow the order of your grocery store’s aisles. This order is kept if you switch to alphabetical.' },
        { badge: 'EN', name: 'Language', text: 'In Preferences: French, English or Spanish. In automatic mode, the device’s language (English for any other language).' },
        { icons: ['download', 'upload'], name: 'Backup', text: 'Export your categories and products to a JSON file, and import them on another device.' },
      ],
    },
    {
      title: 'The app',
      topics: [
        { icons: ['moon', 'sun'], name: 'Dark or light mode', text: 'The moon or sun button changes the display. Your choice is remembered on this device.' },
        { icons: ['install'], name: 'Install', text: 'In Chrome or Edge, choose “Install app” (or “Add to Home screen”) to open it like an app.' },
        { icons: ['offline'], name: 'Offline', text: 'Once opened, the app works even without a network, at the back of the store.' },
        { icons: ['lock'], name: 'Your data', text: 'Your lists stay on your device. No account, no server.' },
      ],
    },
  ],
}
