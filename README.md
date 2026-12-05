# Maison Lagune — modèle de site premium pour restaurant

Site vitrine complet, pensé pour être revendu et personnalisé pour chaque établissement
(restaurant, hôtel-restaurant, lounge, café gastronomique).

**Inclus :** version française et anglaise (bouton FR / EN), réservation et pré-commande
envoyées sur WhatsApp, carte avec prix, galerie, horaires calculés en direct.

**Stack :** React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion (Framer Motion) · Lucide Icons

## Démarrer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # site statique dans /dist
npm run preview    # tester le build
```

Le dossier `dist/` se déploie tel quel sur n'importe quel hébergeur statique
(Netlify, Vercel, Cloudflare Pages, OVH, o2switch…). Les chemins sont relatifs :
le site fonctionne aussi dans un sous-dossier.

## Personnaliser pour un nouveau restaurant

Aucun composant à modifier : tout le contenu vit dans quatre fichiers.

| Fichier | Contenu |
| --- | --- |
| `src/config/site.ts` | Nom, slogan, couleurs, téléphone, WhatsApp, e-mail, adresse, coordonnées GPS, horaires, réseaux sociaux, réglages de réservation et de pré-commande, SEO |
| `src/content/menu.ts` | Catégories, plats, descriptions, prix, photos, badges (signature, végétarien, relevé…) |
| `src/content/story.ts` | Histoire, chef, philosophie, photos de la section « Notre histoire » |
| `src/content/experience.ts` | Expériences (cadre, bar, événements…), galerie, témoignages |

- **Textes bilingues** : chaque texte s'écrit `{ fr: '…', en: '…' }`. Une simple chaîne reste identique dans les deux langues.
- **Coordonnées** : `contact.email` vide = e-mail masqué ; `socials: []` = icônes masquées. Renseignez `url` une fois le site en ligne.
- **Couleurs** : modifiez `theme.colors` dans `site.ts` — tout le site suit.
- **Polices** : lien Google Fonts dans `index.html` + `--font-display` / `--font-sans` dans `src/index.css`.
- **Images** : déposez les photos dans `public/images/` (WebP conseillé, 1400 px de large pour les grands formats, 900 px pour les plats) puis référencez-les par leur chemin (`/images/mon-plat.webp`).
- **Plats signatures** : ajoutez `signature: { story: '…' }` à un plat ; il apparaît automatiquement dans « Nos spécialités » et dans l'encart du hero.
- **SEO** : le titre, la description, les balises Open Graph et les données structurées `Restaurant` (schema.org, horaires inclus) sont générés au build depuis `site.ts`. Pensez à renseigner `url` avec le vrai domaine.

## Réservation

Le formulaire valide les champs (nom, téléphone, e-mail, date, heure, couverts), refuse
les jours de fermeture et ne propose que les créneaux réellement ouverts (calculés depuis
les horaires, dans le fuseau du restaurant).

- **Sans serveur (par défaut)** : la demande est mise en forme et envoyée en un clic par
  WhatsApp (message pré-rempli) ou par e-mail.
- **Avec réception automatique** : renseignez `reservation.endpoint` (ex. une URL Formspree,
  Make, Zapier ou votre API). La demande est envoyée en POST JSON et le client voit
  « Demande envoyée ».

## Mode démonstration (prospection)

Dans `src/config/site.ts` :

- `demo: { enabled: true }` : bandeau en haut « Démo · restaurant fictif · site créé par … » avec un
  bouton WhatsApp « Le même pour mon restaurant » (message pré-rempli vers `credit.whatsapp`),
  page **non référencée** par Google (`noindex`) et pas de données structurées « Restaurant ».
  Le visiteur peut fermer le bandeau.
- `credit` : votre nom, votre métier, votre portfolio et votre WhatsApp. La signature
  « Site créé par … » apparaît aussi en bas de page (y compris sur les sites clients).
  `credit.showInFooter: false` la retire (à convenir avec le client, par exemple dans le devis).
- **Pour le site d'un vrai restaurant** : `demo: { enabled: false }`. Le bandeau disparaît, le site
  devient référençable et les données structurées Google sont réactivées.

## Fond animé de l'accueil

Le fond de l'accueil est un diaporama « cinéma » : les photos de `site.hero.slides` s'enchaînent
en fondu avec un lent zoom et un léger panoramique (effet Ken Burns), un halo de lumière et un
grain de pellicule. Un bouton pause et une barre de progression sont affichés (accessibilité).

- **Changer les photos** : modifiez `hero.slides` (chemin + cadrage `position`, ex. `'60% center'`).
- **Durée par photo** : `hero.slideSeconds` (7 s par défaut).
- **Vraie vidéo** : placez un MP4 muet dans `public/videos/` (10–20 s, 1080p, moins de 5 Mo) et
  décommentez `video: { src: '/videos/hero.mp4', poster: '/images/hero.webp' }`. Elle tourne
  en boucle, sans son ; vidéos gratuites : Pexels Videos, Coverr, Mixkit.
- Si le visiteur a activé « réduire les animations » ou l'économie de données, seule la première
  photo s'affiche. L'animation s'arrête quand l'accueil n'est plus à l'écran.

## Langues (FR / EN)

Le bouton FR / EN est dans la barre de navigation. La langue est choisie dans cet ordre :
`?lang=en` dans l'adresse → choix mémorisé du visiteur → langue du téléphone → `defaultLang`.
Astuce : envoyez `https://votre-site/?lang=en` à un client anglophone.

## Pré-commande

Chaque plat a un bouton « Ajouter ». Le client choisit sur place ou à emporter, l'heure
(créneaux calculés depuis les horaires, `order.leadMinutes` minimum), son nom, puis envoie
le récapitulatif avec le total sur WhatsApp. Aucun paiement en ligne. Désactivable avec
`order.enabled: false` dans `site.ts`.

## Carte de localisation

Une vraie carte Google Maps (sans clé API) s'affiche dans la section Contact, centrée sur
`contact.geo` avec un repère précis, accompagnée d'une fiche : nom, adresse, ouvert/fermé,
bouton « Itinéraire jusqu'au restaurant », lien Google Maps et « Copier l'adresse ».

- **Position exacte** : sur Google Maps, faites un clic droit sur l'entrée du restaurant puis
  cliquez sur les coordonnées (ex. `6.35968, 2.43818`) pour les copier dans `geo`.
- **Fiche officielle** : pour un restaurant qui a une fiche Google, renseignez
  `mapsPlace: 'La Pirogue, Rue 104B, Cotonou'` : la carte et l'itinéraire pointent alors sur
  la fiche (nom, avis, photos).
- **Zoom** : `mapZoom` (15 = quartier, 17 = rue).
- Un plan stylisé s'affiche pendant le chargement (et seul en mode « aperçu »).

## Avis clients (Google)

Dans `src/config/site.ts`, bloc `reviews` :

| Champ | Effet |
| --- | --- |
| `googlePlaceId` | Identifiant de la fiche Google (commence par `ChIJ`). Active le bouton « Laisser un avis Google », le lien « Lire les avis » et le QR code. Exemple La Pirogue : `ChIJSa7ewfFWIxARqM-rMJDPJkg` |
| `rating` | Note **réelle** relevée sur la fiche : `{ value: 4.4, count: 379, asOf: '2026-12-02' }`. Affiche le bloc « Note Google » avec les étoiles. À mettre à jour de temps en temps. |
| `reviewUrl` | Lien d'avis personnalisé (TripAdvisor…), prioritaire sur Google pour le bouton. |

- **Trouver le Place ID** : outil officiel « Place ID Finder » de Google (rechercher le restaurant, copier l'identifiant).
- **Avis affichés** : `testimonials` dans `src/content/experience.ts` — uniquement de vrais avis, recopiés avec l'accord de leur auteur.
- **Retour privé** : le bouton « Une remarque ? Écrivez-nous en privé » ouvre WhatsApp, pour régler un souci avant qu'il devienne un avis négatif.
- **Règles Google** : demander un avis à **tous** les clients (ne pas trier les clients contents), ne jamais acheter ni inventer d'avis.
- Après l'envoi d'une pré-commande, le client voit aussi un lien « Laisser un avis ».

### Note Google automatique (en direct)

Avec une clé API Google, la note et le nombre d'avis se mettent à jour tout seuls, et la fiche
peut même être trouvée automatiquement à partir du nom du restaurant.

1. **Créer la clé** sur console.cloud.google.com : nouveau projet → associer un compte de
   facturation → activer **Maps JavaScript API** et **Places API (New)** → Identifiants →
   Créer une clé API.
2. **Restreindre la clé** (indispensable, elle est visible dans le site) :
   - *Restrictions d'application* → Sites web : `http://localhost:5173/*` et l'adresse du site en ligne (`https://….netlify.app/*`) ;
   - *Restrictions d'API* → Maps JavaScript API + Places API (New).
3. **La coller** : copiez `.env.example` en `.env.local` et renseignez `VITE_GOOGLE_MAPS_API_KEY=…`,
   puis relancez `npm run dev` (et `npm run build` avant la mise en ligne).
4. **Désigner la fiche** dans `site.ts`, au choix :
   - `reviews.googlePlaceId` (le plus sûr) ;
   - ou seulement `contact.mapsPlace: 'La Pirogue, Rue 104B, Cotonou'` : la fiche est trouvée
     automatiquement près de `contact.geo`. En mode `npm run dev`, la console du navigateur
     affiche la fiche trouvée et son Place ID, à recopier dans `googlePlaceId` pour la fixer.

**Fonctionnement et coût**
- Google n'est interrogé que lorsque le visiteur arrive sur la section Avis, **une seule fois par
  visite** (résultat gardé pendant la session du navigateur).
- `rating` et `userRatingCount` relèvent du SKU « Place Details Enterprise » (ou « Text Search
  Enterprise » pour la recherche par nom), avec un quota gratuit mensuel par SKU ; au-delà, c'est
  facturé. Fixez un **plafond de requêtes par jour** dans la console (Quotas) pour éviter toute surprise.
- Sans clé, en cas d'erreur ou de quota dépassé : le site affiche la note saisie dans
  `reviews.rating` (si renseignée), sinon seulement le bouton d'avis. Jamais de note inventée.
- Le bloc indique « En direct de Google » quand la note vient de l'API, « Relevé le … » sinon.

### Affiche QR à imprimer

Ouvrez le site avec **`?print=avis`** à la fin de l'adresse (ex. `http://localhost:5173/?print=avis`)
puis cliquez sur « Imprimer (A5) ». L'affiche bilingue contient un QR code qui ouvre directement
le formulaire d'avis Google du restaurant. À poser sur les tables, au comptoir ou avec l'addition.

## Accessibilité & performance

Lien d'évitement, navigation clavier (onglets de la carte, galerie, menu mobile, Échap),
attributs ARIA, contrastes AA, focus visibles, respect de « réduire les animations »,
images en lazy-loading avec repli si une image manque, aucune librairie superflue.

## Crédits photo

Les photographies de démonstration proviennent d'[Unsplash](https://unsplash.com) (licence
Unsplash). Pour un client, remplacez-les par les photos de l'établissement.

## Mode « aperçu »

`VITE_SANDBOX=1 npm run build` produit une version sans iframe Google Maps, pour les
environnements de prévisualisation qui bloquent les cartes intégrées.
# maison-lagune-prospect-immobilier
