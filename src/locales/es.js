// Spanish texts. Any missing text falls back to English.
const s = (n, one, other) => (n === 1 ? one : other)

export default {
  // Toolbar, footer, tabs
  'app.name': 'Épicerie',
  'nav.toolbar': 'Barra de herramientas',
  'nav.newList': 'Nueva lista',
  'nav.myList': 'Mi lista',
  'nav.light': 'Cambiar a modo claro',
  'nav.dark': 'Cambiar a modo oscuro',
  'nav.help': 'Ayuda',
  'nav.about': 'Acerca de',
  'nav.info': 'Información',
  'nav.settings': 'Ajustes',
  'nav.share': 'Compartir mi lista',
  'nav.reply': 'Devolver esta lista',
  'nav.confirmNewList': ({ n }) => `¿Empezar una nueva lista? ${s(n, 'Se quitará el artículo de su lista.', `Se quitarán los ${n} artículos de su lista.`)}`,
  'settings.products': 'Productos',
  'settings.categories': 'Categorías',
  'settings.prefs': 'Preferencias',
  'settings.backup': 'Copia',

  // Common
  'common.add': 'Añadir',
  'common.cancel': 'Cancelar',
  'common.close': 'Cerrar',
  'common.delete': 'Eliminar',
  'common.save': 'Guardar',
  'common.noCategory': 'Sin categoría',
  'common.qty': 'Cant.',
  'common.quantity': 'Cantidad',
  'common.summary': ({ left, done }) => `${left} por comprar · ${done} en el carrito`,

  // Default categories and products
  'dcat.produce': 'Frutas y verduras',
  'dcat.bakery': 'Panadería',
  'dcat.dairy': 'Lácteos',
  'dcat.meat': 'Carnes y pescados',
  'dcat.pantry': 'Despensa',
  'dcat.frozen': 'Congelados',
  'dcat.drinks': 'Bebidas',
  'dcat.cleaning': 'Limpieza',
  'dprod.apples': 'Manzanas',
  'dprod.bananas': 'Plátanos',
  'dprod.carrots': 'Zanahorias',
  'dprod.lettuce': 'Lechuga',
  'dprod.bread': 'Pan',
  'dprod.croissants': 'Cruasanes',
  'dprod.milk': 'Leche',
  'dprod.butter': 'Mantequilla',
  'dprod.cheese': 'Queso',
  'dprod.yogurt': 'Yogur',
  'dprod.chicken': 'Pollo',
  'dprod.salmon': 'Salmón',
  'dprod.pasta': 'Pasta',
  'dprod.rice': 'Arroz',
  'dprod.coffee': 'Café',
  'dprod.mapleSyrup': 'Jarabe de arce',
  'dprod.frozenPeas': 'Guisantes congelados',
  'dprod.orangeJuice': 'Jugo de naranja',
  'dprod.dishSoap': 'Lavavajillas',
  'dprod.foil': 'Papel de aluminio',
  'dprod.paperTowels': 'Papel de cocina',

  // My list
  'list.addPh': 'Añadir un producto…',
  'list.addAria': 'Producto por añadir',
  'list.onList': 'en la lista',
  'list.empty': 'La lista está vacía. Añada un producto arriba.',
  'cp.open': 'Añadir productos de «{name}»',
  'cp.hint': 'Toque + para poner un producto en la lista o sumar 1 a su cantidad.',
  'list.remove': 'Quitar de la lista',
  'list.clearDone': 'Quitar los artículos marcados',

  // New product dialog
  'np.title': 'Nuevo producto',
  'np.name': 'Nombre',
  'np.category': 'Categoría',
  'np.empty': 'El nombre no puede estar vacío.',
  'np.exists': '«{name}» ya existe ({category}): se añadirá a la lista tal cual.',
  'np.willAdd': 'Se añadirá a sus productos y a su lista.',
  'np.willAddProduct': 'Se añadirá a sus productos.',
  'np.addToList': 'Añadir a la lista',

  // Settings: products
  'prod.newBtn': 'Nuevo producto',
  'prod.search': 'Buscar un producto…',
  'prod.searchAria': 'Buscar',
  'prod.none': 'Ningún producto.',
  'prod.exists': '«{name}» ya existe.',
  'prod.nameAria': 'Nombre del producto',
  'prod.onList': 'En la lista: {q}',
  'prod.addToList': 'Añadir «{name}» a la lista',
  'prod.editTitle': 'Modificar el producto',
  'prod.edit': 'Modificar «{name}»',
  'prod.confirmDelete': '¿Eliminar el producto «{name}»? También se quitará de la lista.',

  // Settings: categories
  'cat.order': 'Orden de las categorías',
  'cat.alpha': 'Alfabético',
  'cat.custom': 'Personalizado',
  'cat.dragHint': 'Arrastre las categorías por el asa ⠿ para ponerlas en el orden de los pasillos de su tienda.',
  'cat.move': 'Mover «{name}»',
  'cat.moveAria': 'Mover «{name}» (flechas arriba y abajo)',
  'cat.count': ({ n }) => s(n, `${n} producto`, `${n} productos`),
  'cat.editTitle': 'Modificar la categoría',
  'cat.edit': 'Modificar «{name}»',
  'cat.addProduct': 'Añadir un producto a «{name}»',
  'cat.new': 'Nueva categoría',
  'cat.confirmDelete': ({ name, n, none }) =>
    n ? `¿Eliminar «${name}»? ${s(n, 'Su producto pasará', `Sus ${n} productos pasarán`)} a «${none}».` : `¿Eliminar «${name}»?`,

  // Settings: preferences
  'prefs.language': 'Idioma',
  'prefs.languageAuto': 'Automático ({name})',
  'prefs.languageHint': 'Los nombres de las categorías y productos iniciales siguen el idioma, salvo si los cambió.',

  // Settings: backup
  'backup.export': 'Exportar',
  'backup.exportHint':
    'Guarda sus categorías, su orden y sus productos en un archivo JSON. Útil como copia de seguridad, o para copiar sus ajustes a otro dispositivo.',
  'backup.exportBtn': 'Exportar los ajustes',
  'backup.import': 'Importar',
  'backup.importHint':
    'Reemplaza sus categorías y productos por los de un archivo exportado. Los artículos de su lista se conservan si su producto está en el archivo.',
  'backup.importBtn': 'Importar un archivo…',
  'backup.exported': ({ c, p }) => `Ajustes exportados: ${c} categorías y ${s(p, `${p} producto`, `${p} productos`)}.`,
  'backup.badJson': 'Este archivo no es un JSON válido.',
  'backup.confirm': ({ cur, n }) => `¿Reemplazar sus categorías y sus ${cur} productos por los del archivo (${s(n, `${n} producto`, `${n} productos`)})?`,
  'backup.imported': ({ c, p }) => `Ajustes importados: ${c} categorías y ${s(p, `${p} producto`, `${p} productos`)}.`,
  'backup.dropped': ({ n }) =>
    s(n, `Se quitó ${n} artículo de la lista, porque su producto ya no existe.`, `Se quitaron ${n} artículos de la lista, porque su producto ya no existe.`),
  'backup.wrongFile': 'Este archivo no es una copia de ajustes de Épicerie.',

  // Sharing
  'share.title': 'Lista de compras',
  'share.messageLabel': 'Mensaje (opcional)',
  'share.placeholder': 'P. ej.: ¿Puedes pasar por el supermercado al volver?',
  'share.copy': 'Copiar el enlace',
  'share.failed': 'Este navegador no puede crear el enlace.',
  'share.copied': 'Enlace copiado al portapapeles. Péguelo en un mensaje.',
  'share.copyThis': 'Copie este enlace y envíelo:',
  'share.linkAria': 'Enlace para compartir',
  'share.send': 'Enviar…',

  // Received list
  'shared.title': 'Lista compartida',
  'shared.intro': 'Puede marcar los artículos y cambiar las cantidades. Sus cambios se quedan en este dispositivo.',
  'shared.bad': 'Este enlace de lista está incompleto o dañado.',
  'shared.back': 'Volver a mi lista',
  'shared.message': 'Mensaje',
  'shared.empty': 'Esta lista compartida está vacía.',
  'shared.locked': 'Ya marcado en la lista recibida',

  // About
  'about.version': 'Versión {v}',
  'about.tagline': 'Una lista de compras ordenada por categoría, en el orden de los pasillos de su tienda.',
  'about.credits': 'Créditos',
  'about.madeBy': 'Diseñada por',
  'about.claudeBefore': 'Programada con la ayuda de',
  'about.claudeAfter': ', la IA de Anthropic, mediante',
  'about.builtWith': 'Hecha con',
  'about.and': 'y',
  'about.icons': 'Iconos inspirados en',
  'about.privacy': 'Privacidad',
  'about.privacyText':
    'Sus listas, productos y categorías se quedan en su navegador, en este dispositivo. No hay cuenta ni servidor. Un enlace para compartir contiene la propia lista: solo las personas a quienes lo envía pueden verla.',

  // Help
  help: [
    {
      title: 'Mi lista',
      icon: 'checklist',
      topics: [
        { icons: ['checklist'], name: 'Mi lista', text: 'El icono de lista en la parte superior de la pantalla vuelve a su lista, esté donde esté.' },
        { icons: ['add'], name: 'Añadir', text: 'Escriba el nombre de un producto y toque Añadir. Desde las primeras letras se sugieren sus productos, sin tener en cuenta acentos ni mayúsculas («salmon» encuentra «Salmón»). Un nombre desconocido abre una ventana para corregir el nombre y elegir su categoría, y luego lo añade a sus productos.' },
        { icons: ['add'], name: 'Productos de una categoría', text: 'El + a la derecha del nombre de una categoría abre la lista de sus productos. Toque + para poner uno en la lista; si ya está, su cantidad aumenta en 1.' },
        { icons: ['checkbox'], name: 'Marcar', text: 'Marque un artículo cuando esté en el carrito. Queda tachado y pasa al final de su categoría.' },
        { badge: 'Cant.', name: 'Cantidad', text: 'La cantidad empieza en 1. Escriba lo que quiera: «6», «2 L», «500 g»…' },
        { icons: ['close'], name: 'Quitar', text: 'Quita el artículo de la lista. El producto se queda en sus ajustes.' },
        { icons: ['sweep'], name: 'Quitar los artículos marcados', text: 'Vacía el carrito: quita de una vez todo lo marcado.' },
        { icons: ['newList'], name: 'Nueva lista', text: 'Este botón, arriba a la izquierda, empieza de nuevo con una lista vacía. Sus productos y categorías se conservan.' },
      ],
    },
    {
      title: 'Compartir',
      topics: [
        { icons: ['share'], name: 'Compartir', text: 'El botón de compartir, arriba a la derecha, abre el envío. Escriba un mensaje corto si quiere y toque Copiar el enlace: el enlace contiene toda la lista y su mensaje. Péguelo en un correo o un mensaje de texto.' },
        { icons: ['checkbox'], name: 'Lista recibida', text: 'Quien abre el enlace ve su mensaje arriba de la lista. Solo puede marcar artículos y cambiar cantidades. No puede añadir ni quitar nada.' },
        { icons: ['lock'], name: 'Ya marcado', text: 'Un artículo ya marcado en el enlace sigue marcado.' },
        { icons: ['share'], name: 'Devolver esta lista', text: 'En una lista recibida, el mismo botón de compartir crea un nuevo enlace con los cambios y, si hace falta, una respuesta.' },
      ],
    },
    {
      title: 'Ajustes',
      icon: 'gear',
      topics: [
        { icons: ['search'], name: 'Productos', text: 'El botón Nuevo producto abre una ventana para indicar el nombre y la categoría. La búsqueda filtra la lista, también sin tener en cuenta los acentos.' },
        { icons: ['add'], name: 'Añadir a la lista', text: 'El + de un producto lo pone en su lista. Si ya está, su cantidad aumenta en 1 («2» pasa a «3», «2 L» pasa a «3 L»). Una pastilla muestra la cantidad en la lista.' },
        { icons: ['pencil', 'delete'], name: 'Modificar', text: 'El lápiz, o tocar el nombre, abre una ventana para cambiar el nombre del producto, su categoría o eliminarlo.' },
        { icons: ['add', 'pencil'], name: 'Categorías', text: 'El + de una categoría abre una ventana para añadirle un producto. El lápiz (o tocar su nombre) permite cambiarle el nombre o eliminarla; sus productos pasan entonces a «Sin categoría». Nueva categoría crea una.' },
        { icons: ['sortAlpha'], name: 'Orden alfabético', text: 'Las categorías se ordenan de la A a la Z.' },
        { icons: ['grip'], name: 'Orden personalizado', text: 'Arrastre una categoría por su asa para seguir el orden de los pasillos de su tienda. Este orden se conserva si pasa al orden alfabético.' },
        { badge: 'ES', name: 'Idioma', text: 'En Preferencias: francés, inglés o español. En modo automático, el idioma del dispositivo (inglés para los demás idiomas).' },
        { icons: ['download', 'upload'], name: 'Copia de seguridad', text: 'Exporte sus categorías y productos a un archivo JSON e impórtelos en otro dispositivo.' },
      ],
    },
    {
      title: 'La aplicación',
      topics: [
        { icons: ['moon', 'sun'], name: 'Modo oscuro o claro', text: 'El botón de luna o sol cambia la visualización. Su elección se recuerda en este dispositivo.' },
        { icons: ['install'], name: 'Instalar', text: 'En Chrome o Edge, elija «Instalar aplicación» (o «Añadir a la pantalla de inicio») para abrirla como una aplicación.' },
        { icons: ['offline'], name: 'Sin conexión', text: 'Una vez abierta, la aplicación funciona incluso sin red, al fondo de la tienda.' },
        { icons: ['lock'], name: 'Sus datos', text: 'Sus listas se quedan en su dispositivo. Sin cuenta, sin servidor.' },
      ],
    },
  ],
}
