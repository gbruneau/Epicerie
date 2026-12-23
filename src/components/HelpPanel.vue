<script setup>
import AppIcon from '@/components/AppIcon.vue'

// Each topic shows the icons of the buttons it explains.
const SECTIONS = [
  {
    title: 'Ma liste',
    icon: 'cart',
    topics: [
      { icons: ['cart'], name: 'Ma liste', text: 'Le panier en haut de l’écran ramène à votre liste, d’où que vous soyez.' },
      { icons: ['add'], name: 'Ajouter', text: 'Tapez le nom d’un produit et touchez Ajouter. Dès les premières lettres, vos produits sont suggérés, sans tenir compte des accents ni des majuscules (« era » trouve « Sirop d’érable »). Un nom inconnu ouvre une fenêtre pour corriger le nom et choisir sa catégorie, puis l’ajoute à vos produits.' },
      { icons: ['checkbox'], name: 'Cocher', text: 'Cochez un article quand il est dans le panier. Il est barré et passe au bas de sa catégorie.' },
      { text: 'La quantité commence à 1. Écrivez ce que vous voulez : « 6 », « 2 L », « 500 g »…', name: 'Quantité', badge: 'Qté' },
      { icons: ['close'], name: 'Retirer', text: 'Retire l’article de la liste. Le produit reste dans vos réglages.' },
      { icons: ['sweep'], name: 'Retirer les articles cochés', text: 'Vide le panier : retire d’un coup tout ce qui est coché.' },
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
      { icons: ['search'], name: 'Produits', text: 'Ajoutez des produits avec leur catégorie. La recherche filtre la liste, elle aussi sans tenir compte des accents.' },
      { icons: ['pencil'], name: 'Modifier', text: 'Le crayon permet de renommer un produit ou de changer sa catégorie.' },
      { icons: ['sortAlpha'], name: 'Ordre alphabétique', text: 'Les catégories sont classées de A à Z.' },
      { icons: ['grip'], name: 'Ordre personnalisé', text: 'Faites glisser une catégorie par sa poignée pour suivre l’ordre des allées de votre épicerie. Cet ordre est conservé si vous passez en ordre alphabétique.' },
      { icons: ['download', 'upload'], name: 'Sauvegarde', text: 'Exportez vos catégories et produits dans un fichier JSON, et importez-les sur un autre appareil.' },
    ],
  },
  {
    title: 'L’application',
    topics: [
      { icons: ['moon', 'sun'], name: 'Mode sombre ou clair', text: 'Le bouton lune ou soleil change l’affichage. Votre choix est retenu sur cet appareil.' },
      { icons: ['install'], name: 'Installer', text: 'Dans Chrome ou Edge, choisissez « Installer l’application » (ou « Ajouter à l’écran d’accueil ») pour l’ouvrir comme une application.' },
      { icons: ['offline'], name: 'Sans connexion', text: 'Une fois ouverte, l’application fonctionne même sans réseau, au fond du magasin.' },
      { icons: ['lock'], name: 'Vos données', text: 'Vos listes restent sur votre appareil. Pas de compte, pas de serveur.' },
    ],
  },
]
</script>

<template>
  <div class="help">
    <section v-for="section in SECTIONS" :key="section.title" class="card">
      <h2 class="with-icon">
        <AppIcon v-if="section.icon" :name="section.icon" :size="20" />
        {{ section.title }}
      </h2>
      <dl>
        <div v-for="topic in section.topics" :key="topic.name" class="topic">
          <dt>
            <span class="icons" aria-hidden="true">
              <span v-if="topic.badge" class="badge">{{ topic.badge }}</span>
              <AppIcon v-for="i in topic.icons" :key="i" :name="i" :size="20" />
            </span>
            {{ topic.name }}
          </dt>
          <dd>{{ topic.text }}</dd>
        </div>
      </dl>
    </section>
  </div>
</template>

<style scoped>
.help {
  display: grid;
  gap: 1rem;
}
h2 {
  color: var(--text);
}
h2 :deep(svg) {
  color: var(--accent);
}
dl {
  margin: 0;
}
.topic + .topic {
  margin-top: 0.85rem;
}
dt {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-weight: 600;
}
.icons {
  display: inline-flex;
  justify-content: center;
  gap: 0.15rem;
  min-width: 2.75rem;
  padding: 0.3rem 0.4rem;
  border-radius: 8px;
  background: color-mix(in srgb, var(--accent) 12%, var(--surface));
  color: var(--accent);
}
.badge {
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 20px;
}
dd {
  margin: 0.2rem 0 0 3.35rem;
  color: var(--muted);
  font-size: 0.92rem;
}
</style>
