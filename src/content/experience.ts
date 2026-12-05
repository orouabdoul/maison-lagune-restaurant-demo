import type { Experience, GalleryImage, Testimonial } from '../types'

/* ------------------------------------------------------------------
 * EXPÉRIENCE & AMBIANCE — textes { fr: '…', en: '…' }
 * ------------------------------------------------------------------ */
export const experiences: Experience[] = [
  {
    id: 'cadre',
    title: { fr: 'Le cadre', en: 'The setting' },
    kicker: { fr: 'Terrasse & salle', en: 'Terrace & dining room' },
    text: {
      fr: 'Une terrasse végétale sous les palmes, des lanternes tressées et la brise de l’Atlantique en fin de journée. À l’intérieur, une salle intimiste de quarante couverts.',
      en: 'A leafy terrace under the palms, woven lanterns and the Atlantic breeze at dusk. Inside, an intimate forty-seat dining room.',
    },
    image: '/images/terrasse.webp',
    alt: { fr: 'Terrasse végétale éclairée par des suspensions tressées', en: 'Leafy terrace lit by woven pendant lamps' },
  },
  {
    id: 'accueil',
    title: { fr: 'L’accueil', en: 'The welcome' },
    kicker: { fr: 'Dès le seuil', en: 'From the doorstep' },
    text: {
      fr: 'Un verre de bissap frais à votre arrivée, une table préparée à votre nom et une équipe qui connaît chaque assiette par cœur.',
      en: 'A glass of chilled bissap when you arrive, a table set in your name and a team that knows every dish by heart.',
    },
    image: '/images/banquette.webp',
    alt: { fr: 'Banquette en velours et tables dressées entourées de plantes', en: 'Velvet banquette and set tables surrounded by plants' },
  },
  {
    id: 'bar',
    title: { fr: 'Le bar à sodabi', en: 'The sodabi bar' },
    kicker: { fr: 'Dès 18 h', en: 'From 6 pm' },
    text: {
      fr: 'Notre barman travaille le sodabi comme un spiritueux d’exception : infusions maison, cocktails signatures et accords avec la carte.',
      en: 'Our bartender treats sodabi, Benin’s palm spirit, like a fine liquor: house infusions, signature cocktails and food pairings.',
    },
    image: '/images/bar.webp',
    alt: { fr: 'Bar éclairé par des ampoules suspendues et des étagères de bouteilles', en: 'Bar lit by hanging bulbs and shelves of bottles' },
  },
  {
    id: 'evenements',
    title: { fr: 'Événements privés', en: 'Private events' },
    kicker: { fr: 'Jusqu’à 60 invités', en: 'Up to 60 guests' },
    text: {
      fr: 'Dîners d’entreprise, lancements, réceptions : privatisez la terrasse ou la salle, avec un menu composé sur mesure par le chef.',
      en: 'Corporate dinners, launches, receptions: book the terrace or the dining room exclusively, with a bespoke menu by the chef.',
    },
    image: '/images/evenement.webp',
    alt: { fr: 'Longue table de réception dressée avec bouquets de fleurs', en: 'Long banquet table set with flower arrangements' },
  },
  {
    id: 'occasions',
    title: { fr: 'Occasions spéciales', en: 'Special occasions' },
    kicker: { fr: 'Anniversaires & surprises', en: 'Birthdays & surprises' },
    text: {
      fr: 'Anniversaire, demande en mariage, dîner d’affaires : prévenez-nous à la réservation, nous préparons la table, le gâteau ou la surprise.',
      en: 'Birthday, proposal, business dinner: let us know when you book and we will prepare the table, the cake or the surprise.',
    },
    image: '/images/celebration.webp',
    alt: { fr: 'Convives qui trinquent avec des verres de vin', en: 'Guests raising their wine glasses' },
  },
]

/* ------------------------------------------------------------------
 * GALERIE
 * ------------------------------------------------------------------ */
export const galleryFilters = [
  { id: 'tout', label: { fr: 'Tout', en: 'All' } },
  { id: 'plats', label: { fr: 'Les assiettes', en: 'Dishes' } },
  { id: 'salle', label: { fr: 'La salle', en: 'The room' } },
  { id: 'ambiance', label: { fr: 'Coulisses & bar', en: 'Kitchen & bar' } },
  { id: 'evenements', label: { fr: 'Événements', en: 'Events' } },
] as const

export const gallery: GalleryImage[] = [
  {
    src: '/images/hero.webp',
    alt: { fr: 'Assiette dressée servie à table, verres en cristal', en: 'Plated dish served at the table, crystal glasses' },
    caption: { fr: 'Le service du soir', en: 'Evening service' },
    category: 'plats',
  },
  {
    src: '/images/salle.webp',
    alt: { fr: 'Salle à manger aux lumières tamisées', en: 'Softly lit dining room' },
    caption: { fr: 'La salle, à la tombée de la nuit', en: 'The dining room at nightfall' },
    category: 'salle',
  },
  {
    src: '/images/dorade-braisee.webp',
    alt: { fr: 'Dorade entière grillée sur une planche, citron', en: 'Whole grilled sea bream on a board, lemon' },
    caption: { fr: 'Dorade braisée de la lagune', en: 'Lagoon braised sea bream' },
    category: 'plats',
  },
  {
    src: '/images/terrasse.webp',
    alt: { fr: 'Terrasse végétale et suspensions tressées', en: 'Leafy terrace and woven pendant lamps' },
    caption: { fr: 'La terrasse sous les palmes', en: 'The terrace under the palms' },
    category: 'salle',
  },
  {
    src: '/images/crevettes.webp',
    alt: { fr: 'Crevettes en sauce tomate et riz dans une assiette creuse', en: 'Prawns in tomato sauce with rice in a deep plate' },
    caption: { fr: 'Crevettes de Grand-Popo', en: 'Grand-Popo prawns' },
    category: 'plats',
  },
  {
    src: '/images/chef.webp',
    alt: { fr: 'Le chef dresse une assiette au passe', en: 'The chef plating at the pass' },
    caption: { fr: 'Le dressage, au passe', en: 'Plating at the pass' },
    category: 'ambiance',
  },
  {
    src: '/images/evenement.webp',
    alt: { fr: 'Table de réception fleurie', en: 'Banquet table with flowers' },
    caption: { fr: 'Réception privée', en: 'Private reception' },
    category: 'evenements',
  },
  {
    src: '/images/bissap-royal.webp',
    alt: { fr: 'Cocktail sombre garni de mûres et d’agrumes séchés', en: 'Dark cocktail garnished with blackberries and dried citrus' },
    caption: { fr: 'Bissap royal', en: 'Royal bissap' },
    category: 'plats',
  },
  {
    src: '/images/bar.webp',
    alt: { fr: 'Comptoir du bar illuminé', en: 'Illuminated bar counter' },
    caption: { fr: 'Le bar à sodabi', en: 'The sodabi bar' },
    category: 'ambiance',
  },
  {
    src: '/images/salle-bleue.webp',
    alt: { fr: 'Salle aux murs bleu nuit et suspensions dorées', en: 'Room with midnight-blue walls and golden pendant lamps' },
    caption: { fr: 'Le salon bleu', en: 'The blue lounge' },
    category: 'salle',
  },
  {
    src: '/images/tartare.webp',
    alt: { fr: 'Tartare de thon surmonté d’œufs de poisson et de basilic', en: 'Tuna tartare topped with fish roe and basil' },
    caption: { fr: 'Tartare de thon de la côte', en: 'Coastal tuna tartare' },
    category: 'plats',
  },
  {
    src: '/images/cuisine.webp',
    alt: { fr: 'Brigade en cuisine pendant le service', en: 'Kitchen brigade during service' },
    caption: { fr: 'La brigade en plein service', en: 'The brigade in full swing' },
    category: 'ambiance',
  },
  {
    src: '/images/celebration.webp',
    alt: { fr: 'Convives trinquant', en: 'Guests raising a toast' },
    caption: { fr: 'Soirée d’anniversaire', en: 'Birthday evening' },
    category: 'evenements',
  },
  {
    src: '/images/banquette.webp',
    alt: { fr: 'Banquette en velours et plantes', en: 'Velvet banquette and plants' },
    caption: { fr: 'Le coin banquette', en: 'The banquette corner' },
    category: 'salle',
  },
  {
    src: '/images/glace.webp',
    alt: { fr: 'Caramel versé sur une glace vanille', en: 'Caramel poured over vanilla ice cream' },
    caption: { fr: 'Vanille & caramel au sodabi', en: 'Vanilla & sodabi caramel' },
    category: 'plats',
  },
  {
    src: '/images/produits.webp',
    alt: { fr: 'Produits du marché sur une table', en: 'Market produce on a table' },
    caption: { fr: 'Le marché du matin', en: 'The morning market' },
    category: 'ambiance',
  },
  {
    src: '/images/salle-lumiere.webp',
    alt: { fr: 'Salle de restaurant spacieuse au mobilier en bois', en: 'Spacious dining room with wooden furniture' },
    caption: { fr: 'Le déjeuner, en lumière naturelle', en: 'Lunch in natural light' },
    category: 'salle',
  },
  {
    src: '/images/saint-jacques.webp',
    alt: { fr: 'Saint-Jacques snackée sur salsa', en: 'Seared scallop on salsa' },
    caption: { fr: 'Saint-Jacques, salsa tomate', en: 'Scallop, tomato salsa' },
    category: 'plats',
  },
]

/* ------------------------------------------------------------------
 * TÉMOIGNAGES
 * N’ajoutez que des avis réels, recueillis avec l’accord de leurs auteurs.
 * Exemple de format :
 *   { quote: '…', author: 'Prénom N.', context: 'Dîner d’anniversaire', source: 'Google' }
 * Tant que la liste est vide, la section invite les clients à partager leur avis.
 * ------------------------------------------------------------------ */
export const testimonials: Testimonial[] = []
