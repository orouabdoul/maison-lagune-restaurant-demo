/**
 * Types partagés par tout le site.
 * Le contenu (textes, prix, images, coordonnées) vit dans /src/config et /src/content :
 * aucune modification de composant n'est nécessaire pour personnaliser un restaurant.
 */

export type Lang = 'fr' | 'en'

/**
 * Texte traduisible : soit une simple chaîne (identique dans toutes les langues),
 * soit un objet { fr: '…', en: '…' }.
 */
export type Txt = string | { fr: string; en: string }

export type ThemeColors = {
  /** Fond sombre principal et texte sur fond clair */
  ink: string
  /** Fond clair principal */
  ivory: string
  /** Couleur chaude secondaire (filets, détails) */
  sand: string
  /** Couleur d'accent : boutons, mise en avant */
  accent: string
  /** Blanc pur */
  paper: string
}

export type Service = { label: Txt; open: string; close: string }

/** day : 0 = dimanche … 6 = samedi (convention JavaScript) */
export type DayHours = { day: number; label: Txt; services: Service[] }

export type SocialNetwork = 'instagram' | 'facebook' | 'tiktok' | 'tripadvisor'

export type SocialLink = { network: SocialNetwork; label: string; handle: string; url: string }

export type NavItem = { id: string; label: Txt }

export type SiteConfig = {
  name: string
  tagline: Txt
  slogan: Txt
  description: Txt
  /** Courte phrase sous le titre du hero */
  heroIntro: Txt
  /** Fond animé de l'accueil */
  hero: {
    /** Photos qui s'enchaînent en fondu avec un lent mouvement de caméra (effet « Ken Burns ») */
    slides: { src: string; alt?: Txt; position?: string }[]
    /** Durée d'affichage de chaque photo, en secondes */
    slideSeconds: number
    /**
     * Vraie vidéo de fond (facultatif) : MP4 muet, 10 à 20 s, 1080p, moins de 5 Mo, dans /public/videos.
     * Si renseignée, elle remplace le diaporama (sauf mode « animations réduites » ou économie de données).
     */
    video?: { src: string; poster?: string }
  }
  /**
   * Mode démonstration (site de prospection) : bandeau « restaurant fictif », page non référencée
   * par Google et pas de données structurées « Restaurant ». Mettre enabled: false pour un vrai client.
   */
  demo: { enabled: boolean }
  /** Signature du créateur du site (pied de page, bandeau démo) */
  credit: {
    name: string
    role: Txt
    url: string
    whatsapp: string
    /** Afficher « Site créé par … » en bas de page (false pour un client qui ne le souhaite pas) */
    showInFooter: boolean
  }
  /** Langue par défaut du site ; le visiteur peut basculer FR/EN */
  defaultLang: Lang
  currency: { code: string; label: string }
  timezone: string
  /** Adresse définitive du site (https://…), sans « / » final. Laisser vide tant qu'il n'est pas en ligne. */
  url: string
  priceRange: string
  cuisine: string[]
  theme: { colors: ThemeColors }
  contact: {
    phoneDisplay: string
    /** Format international sans espaces, ex. +2290100000000 */
    phone: string
    /** Numéro WhatsApp au format international sans + ni espaces */
    whatsapp: string
    /** Laisser vide pour masquer l'e-mail partout sur le site */
    email: string
    address: { street: string; district: string; city: string; country: Txt }
    /** Recherche utilisée pour le lien « Ouvrir dans Google Maps » si aucune fiche n'est indiquée */
    mapsQuery: string
    /** Coordonnées GPS exactes de l'entrée (clic droit sur Google Maps → copier les coordonnées) */
    geo: { lat: number; lng: number }
    /**
     * Facultatif : nom exact de la fiche Google Maps du restaurant (ex. « La Pirogue, Rue 104B, Cotonou »).
     * Si renseigné, la carte affiche la fiche officielle (nom, avis) au lieu d'un simple repère GPS.
     */
    mapsPlace?: string
    /** Niveau de zoom de la carte (15 = quartier, 17 = rue). Défaut : 16 */
    mapZoom?: number
  }
  hours: DayHours[]
  /** Laisser la liste vide pour masquer les icônes de réseaux sociaux */
  socials: SocialLink[]
  nav: NavItem[]
  reservation: {
    maxGuests: number
    slotMinutes: number
    /** Dernière arrivée possible : X minutes avant la fermeture du service */
    lastSeatingMinutes: number
    /** URL optionnelle (Formspree, API maison…) qui reçoit la demande en POST JSON */
    endpoint?: string
  }
  order: {
    /** Active la pré-commande depuis la carte (envoi du récapitulatif sur WhatsApp) */
    enabled: boolean
    /** Délai minimum de préparation, en minutes */
    leadMinutes: number
    /** Pas des créneaux proposés, en minutes */
    slotMinutes: number
    /** Dernière commande possible : X minutes avant la fermeture du service */
    lastOrderMinutes: number
    /** Modes proposés au client */
    modes: Array<'dine-in' | 'takeaway'>
  }
  reviews: {
    /**
     * Identifiant de la fiche Google du restaurant (Place ID, commence par « ChIJ »).
     * Active le bouton « Laisser un avis Google », le lien « Voir les avis » et le QR code.
     * Pour le trouver : https://developers.google.com/maps/documentation/places/web-service/place-id
     */
    googlePlaceId?: string
    /** Lien d'avis personnalisé (TripAdvisor…) : prioritaire sur googlePlaceId pour le bouton d'avis */
    reviewUrl?: string
    /**
     * Note Google relevée sur la fiche (à mettre à jour de temps en temps). Ne jamais inventer.
     * asOf : date du relevé, AAAA-MM-JJ.
     */
    rating?: { value: number; count: number; asOf: string }
  }
}

export type DietTag = 'vegetarien' | 'epice' | 'sans-gluten' | 'sans-alcool'

export type MenuItem = {
  id: string
  name: Txt
  description: Txt
  price: number
  image: string
  tags?: DietTag[]
  /** Plat signature : apparaît aussi dans la section « Nos spécialités » */
  signature?: { story: Txt }
  /** Mention courte affichée en exergue, ex. « Nouveauté », « À partager » */
  highlight?: Txt
}

export type MenuCategory = { id: string; label: Txt; intro: Txt; items: MenuItem[] }

export type GalleryCategory = 'plats' | 'salle' | 'ambiance' | 'evenements'

export type GalleryImage = {
  src: string
  alt: Txt
  caption: Txt
  category: GalleryCategory
  /** Forme dans la mosaïque */
  shape?: 'tall' | 'wide' | 'square'
}

export type Experience = { id: string; title: Txt; kicker: Txt; text: Txt; image: string; alt: Txt }

/**
 * Témoignages : n'ajoutez que des avis réels, avec l'accord de leurs auteurs.
 * Tant que la liste est vide, la section invite les clients à laisser un avis.
 */
export type Testimonial = { quote: Txt; author: string; context?: Txt; source?: string }
