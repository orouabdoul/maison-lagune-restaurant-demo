import type { DayHours, SiteConfig } from '../types'

/* ------------------------------------------------------------------
 * CONFIGURATION DU RESTAURANT
 * Modifiez ce fichier pour adapter le site à un nouvel établissement :
 * identité, couleurs, coordonnées, horaires, réseaux sociaux, réservation,
 * pré-commande. Les textes s'écrivent { fr: '…', en: '…' } pour la version
 * bilingue (une simple chaîne reste identique dans les deux langues).
 * Le titre, la description SEO et les données structurées (JSON-LD)
 * de index.html sont générés automatiquement à partir de ces valeurs.
 * ------------------------------------------------------------------ */

const lunch = { label: { fr: 'Déjeuner', en: 'Lunch' }, open: '12:00', close: '14:30' }
const dinner = { label: { fr: 'Dîner', en: 'Dinner' }, open: '19:00', close: '23:00' }

const hours: DayHours[] = [
  { day: 1, label: { fr: 'Lundi', en: 'Monday' }, services: [] },
  { day: 2, label: { fr: 'Mardi', en: 'Tuesday' }, services: [lunch, dinner] },
  { day: 3, label: { fr: 'Mercredi', en: 'Wednesday' }, services: [lunch, dinner] },
  { day: 4, label: { fr: 'Jeudi', en: 'Thursday' }, services: [lunch, dinner] },
  { day: 5, label: { fr: 'Vendredi', en: 'Friday' }, services: [lunch, { ...dinner, close: '23:30' }] },
  { day: 6, label: { fr: 'Samedi', en: 'Saturday' }, services: [lunch, { ...dinner, close: '23:30' }] },
  { day: 0, label: { fr: 'Dimanche', en: 'Sunday' }, services: [{ label: 'Brunch', open: '11:30', close: '15:30' }] },
]

export const site: SiteConfig = {
  name: 'Maison Lagune',
  tagline: { fr: 'Table béninoise contemporaine', en: 'Contemporary Beninese dining' },
  slogan: { fr: 'Le goût de la lagune, l’art de la table.', en: 'The taste of the lagoon, the art of dining.' },
  description: {
    fr: 'Maison Lagune, restaurant gastronomique à Cotonou : une cuisine béninoise contemporaine, des produits du marché Dantokpa et de la côte, une salle intimiste et une terrasse sous les palmes. Réservation et pré-commande en ligne par WhatsApp.',
    en: 'Maison Lagune, fine dining in Cotonou: contemporary Beninese cuisine, produce from Dantokpa market and the coast, an intimate dining room and a terrace under the palms. Book or pre-order online via WhatsApp.',
  },
  heroIntro: {
    fr: 'Poissons de la côte, épices du marché Dantokpa, gestes de la grande cuisine : chaque soir, le chef réinvente les saveurs du Bénin dans une salle intimiste de Haie Vive.',
    en: 'Fish from the coast, spices from Dantokpa market, fine-dining technique: every evening, the chef reinvents the flavours of Benin in an intimate dining room in Haie Vive.',
  },
  // Fond animé de l'accueil : diaporama « Ken Burns » (ou vidéo si hero.video est renseigné)
  hero: {
    slides: [
      { src: '/images/hero.webp', position: '60% center' },
      { src: '/images/salle.webp', position: 'center' },
      { src: '/images/chef.webp', position: 'center' },
      { src: '/images/terrasse.webp', position: 'center' },
      { src: '/images/bar.webp', position: 'center' },
    ],
    slideSeconds: 7,
    // video: { src: '/videos/hero.mp4', poster: '/images/hero.webp' },
  },
  // Site de démonstration : bandeau « restaurant fictif » + non référencé par Google.
  // Pour le site d'un vrai restaurant : enabled: false
  demo: { enabled: true },
  // Votre signature (pied de page et bandeau démo)
  credit: {
    name: 'Amadou Issiaka Abdoulaye',
    role: { fr: 'Développeur web & mobile', en: 'Web & mobile developer' },
    url: 'https://amadouissiaka.vercel.app',
    whatsapp: '2290159000892',
    // Mention « Site créé par … » en bas de page : false pour la retirer (à convenir avec le client)
    showInFooter: true,
  },
  defaultLang: 'fr',
  currency: { code: 'XOF', label: 'FCFA' },
  timezone: 'Africa/Porto-Novo',
  // À renseigner une fois le site en ligne (ex. https://maison-lagune.netlify.app)
  url: 'https://maison-lagune-cotonou.netlify.app',
  priceRange: '15 000 – 45 000 FCFA',
  cuisine: ['Béninoise', 'Ouest-africaine', 'Gastronomique'],

  theme: {
    colors: {
      ink: '#151515',
      ivory: '#F7F3EB',
      sand: '#D9C7A5',
      accent: '#702C32',
      paper: '#FFFFFF',
    },
  },

  contact: {
    phoneDisplay: '+229 01 59 00 08 92',
    phone: '+2290159000892',
    whatsapp: '2290159000892',
    // Laisser vide pour masquer l'e-mail sur le site
    email: '',
    address: { street: 'Rue 12.162', district: 'Haie Vive', city: 'Cotonou', country: { fr: 'Bénin', en: 'Benin' } },
    mapsQuery: 'Haie Vive, Cotonou, Bénin',
    // Position exacte de l'entrée : sur Google Maps, clic droit sur le lieu → cliquez sur les coordonnées pour les copier
    geo: { lat: 6.3561, lng: 2.3936 },
    // Pour un vrai restaurant, indiquez le nom de sa fiche Google : ex. 'La Pirogue, Rue 104B, Cotonou'
    mapsPlace: '',
    mapZoom: 17,
  },

  hours,

  // Ajoutez ici les vrais comptes du restaurant ; liste vide = icônes masquées.
  // Exemple : { network: 'instagram', label: 'Instagram', handle: '@monresto', url: 'https://www.instagram.com/monresto/' }
  socials: [],

  nav: [
    { id: 'histoire', label: { fr: 'Notre histoire', en: 'Our story' } },
    { id: 'carte', label: { fr: 'La carte', en: 'Menu' } },
    { id: 'galerie', label: { fr: 'Galerie', en: 'Gallery' } },
    { id: 'experience', label: { fr: 'Expérience', en: 'Experience' } },
    { id: 'contact', label: { fr: 'Contact', en: 'Contact' } },
  ],

  reservation: {
    maxGuests: 12,
    slotMinutes: 30,
    lastSeatingMinutes: 75,
    endpoint: '',
  },

  order: {
    enabled: true,
    leadMinutes: 30,
    slotMinutes: 15,
    lastOrderMinutes: 30,
    modes: ['dine-in', 'takeaway'],
  },

  reviews: {
    // Fiche Google du restaurant (Place ID). Exemple pour La Pirogue : 'ChIJSa7ewfFWIxARqM-rMJDPJkg'
    googlePlaceId: '',
    reviewUrl: '',
    // Note relevée sur Google, ex. { value: 4.4, count: 379, asOf: '2026-12-02' } — uniquement des chiffres réels
    rating: undefined,
  },
}
