import type { DietTag, MenuCategory } from '../types'

/* ------------------------------------------------------------------
 * LA CARTE
 * Ajoutez, retirez ou modifiez les catégories et les plats ici.
 * Prix en unité de la devise définie dans config/site.ts (FCFA).
 * Textes : { fr: '…', en: '…' } (une simple chaîne = identique dans les deux langues).
 * Un plat avec « signature » apparaît aussi dans « Nos spécialités ».
 * Images : placez vos fichiers dans /public/images et indiquez leur chemin.
 * ------------------------------------------------------------------ */

export const menu: MenuCategory[] = [
  {
    id: 'entrees',
    label: { fr: 'Entrées', en: 'Starters' },
    intro: {
      fr: 'Pour ouvrir l’appétit : la fraîcheur de la côte et le croquant des jardins de Tori.',
      en: 'To open the appetite: the freshness of the coast and the crunch of the Tori gardens.',
    },
    items: [
      {
        id: 'tartare-thon',
        name: { fr: 'Tartare de thon de la côte', en: 'Coastal tuna tartare' },
        description: {
          fr: 'Thon albacore taillé au couteau, œufs de poisson, avocat, basilic, vinaigrette citron vert et piment doux.',
          en: 'Hand-cut yellowfin tuna, fish roe, avocado, basil, lime and mild chilli dressing.',
        },
        price: 9500,
        image: '/images/tartare.webp',
        signature: {
          story: {
            fr: 'Le thon arrive chaque matin des pirogues de la côte. Le chef le taille minute et le relève d’une vinaigrette au citron vert, clin d’œil aux marinades de la lagune.',
            en: 'The tuna comes in every morning from the coastal pirogues. The chef cuts it to order and lifts it with a lime dressing, a nod to the marinades of the lagoon.',
          },
        },
      },
      {
        id: 'jardin-tori',
        name: { fr: 'Jardin de Tori', en: 'Tori garden salad' },
        description: {
          fr: 'Jeunes pousses de Tori-Bossito, wagashi grillé (fromage peul), olives, oignon rouge mariné au bissap.',
          en: 'Baby greens from Tori-Bossito, grilled wagashi (Fulani cheese), olives, red onion pickled in bissap.',
        },
        price: 7000,
        image: '/images/jardin.webp',
        tags: ['vegetarien'],
      },
      {
        id: 'calamars',
        name: { fr: 'Calamars snackés, arachide fumée', en: 'Seared squid, smoked peanut' },
        description: {
          fr: 'Calamars de Grand-Popo saisis à la plancha, crème d’arachide torréfiée, pain de maïs tiède.',
          en: 'Grand-Popo squid seared on the plancha, roasted peanut cream, warm cornbread.',
        },
        price: 8500,
        image: '/images/calamars.webp',
      },
      {
        id: 'saint-jacques',
        name: { fr: 'Saint-Jacques, salsa tomate & piment vert', en: 'Scallop, tomato & green chilli salsa' },
        description: {
          fr: 'Noix snackée au beurre noisette, salsa de tomates du marché, piment vert et fleur de sel.',
          en: 'Scallop seared in brown butter, market tomato salsa, green chilli and sea salt flakes.',
        },
        price: 11000,
        image: '/images/saint-jacques.webp',
        highlight: { fr: 'Selon arrivage', en: 'Subject to availability' },
      },
    ],
  },
  {
    id: 'plats',
    label: { fr: 'Plats', en: 'Mains' },
    intro: {
      fr: 'La mer et la lagune, cuisinées avec la précision d’une grande table.',
      en: 'The sea and the lagoon, cooked with fine-dining precision.',
    },
    items: [
      {
        id: 'crevettes-grand-popo',
        name: { fr: 'Crevettes de Grand-Popo', en: 'Grand-Popo prawns' },
        description: {
          fr: 'Crevettes géantes rôties, sauce tomate au piment doux mijotée quatre heures, riz parfumé au citron vert.',
          en: 'Roasted king prawns, mild chilli tomato sauce simmered for four hours, lime-scented rice.',
        },
        price: 16500,
        image: '/images/crevettes.webp',
        tags: ['epice'],
        signature: {
          story: {
            fr: 'Un hommage à Grand-Popo, où le chef a appris à cuisiner les crevettes auprès de sa grand-mère. La sauce mijote longuement ; le citron vert n’arrive qu’au dernier moment.',
            en: 'A tribute to Grand-Popo, where the chef learned to cook prawns with his grandmother. The sauce simmers for hours; the lime only goes in at the very last moment.',
          },
        },
      },
      {
        id: 'capitaine',
        name: { fr: 'Capitaine nacré, bouillon de palme', en: 'Captain fish, palm broth' },
        description: {
          fr: 'Filet de capitaine, bouillon clair à l’huile de palme rouge et au gingembre, légumes croquants, herbes fraîches.',
          en: 'Captain fish fillet, clear red-palm-oil and ginger broth, crunchy vegetables, fresh herbs.',
        },
        price: 15000,
        image: '/images/capitaine.webp',
        tags: ['sans-gluten'],
      },
      {
        id: 'bar-moyo',
        name: { fr: 'Filet de bar, sauce moyo crémeuse', en: 'Sea bass, creamy moyo sauce' },
        description: {
          fr: 'Bar de ligne rôti, sauce moyo — tomate, oignon, piment — montée au lait de coco, citron confit.',
          en: 'Line-caught sea bass, moyo sauce — tomato, onion, chilli — finished with coconut milk, preserved lemon.',
        },
        price: 14500,
        image: '/images/dorade-moyo.webp',
      },
    ],
  },
  {
    id: 'grillades',
    label: { fr: 'Grillades', en: 'From the grill' },
    intro: {
      fr: 'Le feu de bois, la braise et le temps : l’âme des maquis de Cotonou, en version raffinée.',
      en: 'Wood fire, embers and time: the soul of Cotonou’s maquis, refined.',
    },
    items: [
      {
        id: 'dorade-braisee',
        name: { fr: 'Dorade braisée de la lagune', en: 'Lagoon braised sea bream' },
        description: {
          fr: 'Dorade entière marinée vingt-quatre heures, braisée au feu de bois, citron vert, piment frais, attiéké ou alloco.',
          en: 'Whole sea bream marinated for 24 hours, grilled over wood embers, lime, fresh chilli, attiéké or alloco (fried plantain).',
        },
        price: 17500,
        image: '/images/dorade-braisee.webp',
        tags: ['sans-gluten'],
        signature: {
          story: {
            fr: 'Le grand classique des maquis, élevé au rang d’assiette gastronomique : une marinade d’une nuit entière, une braise de bois dur et un geste précis au moment de servir.',
            en: 'The great maquis classic, raised to fine-dining level: an overnight marinade, hardwood embers and a precise finish at the moment of serving.',
          },
        },
      },
      {
        id: 'cote-boeuf',
        name: { fr: 'Côte de bœuf maturée, sel fumé', en: 'Dry-aged rib of beef, smoked salt' },
        description: {
          fr: 'Pièce de 900 g maturée trois semaines, grillée à la braise, jus corsé, sel fumé au bois de manguier.',
          en: '900 g cut aged for three weeks, grilled over embers, rich jus, mango-wood smoked salt.',
        },
        price: 42000,
        image: '/images/cote-boeuf.webp',
        highlight: { fr: 'Pour deux', en: 'For two' },
      },
      {
        id: 'bavette',
        name: { fr: 'Bavette grillée, frites d’igname', en: 'Grilled flank steak, yam fries' },
        description: {
          fr: 'Bavette marinée au poivre de Guinée, frites d’igname croustillantes, sauce pimentée maison.',
          en: 'Flank steak marinated in grains of paradise, crispy yam fries, house chilli sauce.',
        },
        price: 16000,
        image: '/images/bavette.webp',
      },
      {
        id: 'suya',
        name: { fr: 'Brochettes façon suya', en: 'Suya-style skewers' },
        description: {
          fr: 'Bœuf mariné aux épices suya — arachide, piment, gingembre —, oignons crus, citron vert.',
          en: 'Beef marinated in suya spices — peanut, chilli, ginger — raw onion, lime.',
        },
        price: 11000,
        image: '/images/suya.webp',
        tags: ['epice'],
      },
      {
        id: 'porc-ananas',
        name: { fr: 'Côte de porc, ananas rôti', en: 'Pork chop, roasted pineapple' },
        description: {
          fr: 'Côte de porc fermier grillée, dés d’ananas Pain de sucre rôtis au miel, brocolis et pommes de terre fondantes.',
          en: 'Grilled free-range pork chop, Sugarloaf pineapple roasted with honey, broccoli and melting potatoes.',
        },
        price: 14500,
        image: '/images/porc-ananas.webp',
      },
    ],
  },
  {
    id: 'specialites',
    label: { fr: 'Spécialités', en: 'Specialities' },
    intro: {
      fr: 'Les recettes de nos familles, revisitées sans jamais être trahies.',
      en: 'Our family recipes, reinvented but never betrayed.',
    },
    items: [
      {
        id: 'poulet-bicyclette',
        name: { fr: 'Poulet bicyclette mijoté', en: 'Slow-cooked free-range chicken' },
        description: {
          fr: 'Volaille fermière de Ouidah mijotée aux tomates confites et au basilic africain, tuile de parmesan.',
          en: '“Bicycle” chicken from Ouidah slow-cooked with confit tomatoes and African basil, parmesan crisp.',
        },
        price: 12500,
        image: '/images/poulet.webp',
      },
      {
        id: 'riz-au-gras',
        name: { fr: 'Riz au gras fumé', en: 'Smoky jollof-style rice' },
        description: {
          fr: 'Riz cuit dans un jus de tomate fumé, poivrons grillés, épices du marché Dantokpa, servi en cocotte.',
          en: 'Rice cooked in a smoky tomato stock, grilled peppers, Dantokpa market spices, served in a cast-iron pot.',
        },
        price: 9000,
        image: '/images/riz-au-gras.webp',
        tags: ['epice'],
      },
      {
        id: 'assiette-marche',
        name: { fr: 'Assiette du marché', en: 'Market platter' },
        description: {
          fr: 'Bœuf saisi, légumes rôtis, sauce pimentée maison et noix de cajou de Savè torréfiées.',
          en: 'Seared beef, roasted vegetables, house chilli sauce and toasted cashews from Savè.',
        },
        price: 18000,
        image: '/images/assiette-marche.webp',
        highlight: { fr: 'À partager', en: 'To share' },
      },
    ],
  },
  {
    id: 'desserts',
    label: { fr: 'Desserts', en: 'Desserts' },
    intro: {
      fr: 'Une note sucrée, entre fruits tropicaux et gourmandise française.',
      en: 'A sweet finish, between tropical fruit and French indulgence.',
    },
    items: [
      {
        id: 'vanille-sodabi',
        name: { fr: 'Vanille & caramel au sodabi', en: 'Vanilla & sodabi caramel' },
        description: {
          fr: 'Glace vanille Bourbon, caramel au beurre salé relevé de sodabi, tuile croustillante.',
          en: 'Bourbon vanilla ice cream, salted butter caramel with a touch of sodabi, crisp tuile.',
        },
        price: 5500,
        image: '/images/glace.webp',
        tags: ['vegetarien'],
      },
      {
        id: 'panna-cotta',
        name: { fr: 'Panna cotta coco & bissap', en: 'Coconut & bissap panna cotta' },
        description: {
          fr: 'Crème de coco infusée à la citronnelle, fraises fraîches, gelée de bissap.',
          en: 'Lemongrass-infused coconut cream, fresh strawberries, bissap (hibiscus) jelly.',
        },
        price: 5000,
        image: '/images/panna-cotta.webp',
        tags: ['vegetarien', 'sans-gluten'],
      },
      {
        id: 'entremets-baobab',
        name: { fr: 'Entremets framboise & baobab', en: 'Raspberry & baobab entremet' },
        description: {
          fr: 'Génoise légère, crème au pain de singe, framboises et éclats de meringue.',
          en: 'Light sponge, baobab fruit cream, raspberries and meringue shards.',
        },
        price: 6500,
        image: '/images/entremets.webp',
        tags: ['vegetarien'],
      },
    ],
  },
  {
    id: 'boissons',
    label: { fr: 'Boissons', en: 'Drinks' },
    intro: {
      fr: 'Cocktails au sodabi, infusions du pays et jus pressés à la minute.',
      en: 'Sodabi cocktails, local infusions and freshly pressed juices.',
    },
    items: [
      {
        id: 'bissap-royal',
        name: { fr: 'Bissap royal', en: 'Royal bissap' },
        description: {
          fr: 'Cocktail signature : sodabi, sirop d’hibiscus maison, mûres, agrumes séchés.',
          en: 'Signature cocktail: sodabi, house hibiscus syrup, blackberries, dried citrus.',
        },
        price: 6000,
        image: '/images/bissap-royal.webp',
        highlight: { fr: 'Cocktail maison', en: 'House cocktail' },
      },
      {
        id: 'old-fashioned',
        name: { fr: 'Old fashioned au sodabi vieilli', en: 'Aged sodabi old fashioned' },
        description: {
          fr: 'Sodabi vieilli en fût, sucre de canne, bitters, zeste d’orange flambé.',
          en: 'Barrel-aged sodabi, cane sugar, bitters, flamed orange zest.',
        },
        price: 7000,
        image: '/images/old-fashioned.webp',
      },
      {
        id: 'spritz',
        name: { fr: 'Spritz à l’orange amère', en: 'Bitter orange spritz' },
        description: {
          fr: 'Apéritif à l’orange amère, vin pétillant, eau gazeuse, rondelle d’orange.',
          en: 'Bitter orange aperitif, sparkling wine, soda water, orange slice.',
        },
        price: 5500,
        image: '/images/spritz.webp',
      },
      {
        id: 'kinkeliba',
        name: { fr: 'Kinkéliba glacé', en: 'Iced kinkeliba tea' },
        description: {
          fr: 'Infusion de feuilles de kinkéliba, miel local, citron vert.',
          en: 'Kinkeliba leaf infusion, local honey, lime.',
        },
        price: 2500,
        image: '/images/kinkeliba.webp',
        tags: ['sans-alcool'],
      },
      {
        id: 'ananas',
        name: { fr: 'Jus d’ananas Pain de sucre', en: 'Sugarloaf pineapple juice' },
        description: {
          fr: 'Ananas d’Allada pressé à la minute, sans sucre ajouté.',
          en: 'Allada pineapple, freshly pressed, no added sugar.',
        },
        price: 3000,
        image: '/images/ananas.webp',
        tags: ['sans-alcool'],
      },
      {
        id: 'citronnade',
        name: { fr: 'Citronnade gingembre & menthe', en: 'Ginger & mint lemonade' },
        description: {
          fr: 'Citron vert, gingembre frais, menthe, eau pétillante.',
          en: 'Lime, fresh ginger, mint, sparkling water.',
        },
        price: 2500,
        image: '/images/citronnade.webp',
        tags: ['sans-alcool'],
      },
      {
        id: 'cafe',
        name: { fr: 'Café de spécialité', en: 'Speciality coffee' },
        description: {
          fr: 'Expresso ou cappuccino, grains torréfiés à Cotonou.',
          en: 'Espresso or cappuccino, beans roasted in Cotonou.',
        },
        price: 2500,
        image: '/images/cafe.webp',
        tags: ['sans-alcool'],
      },
    ],
  },
]

export const signatureDishes = menu.flatMap((c) =>
  c.items.filter((i) => i.signature).map((i) => ({ ...i, category: c.label })),
)

/** Tous les plats, indexés par identifiant (utilisé par la pré-commande). */
export const menuItemsById = new Map(menu.flatMap((c) => c.items).map((i) => [i.id, i]))

export const dietLabels: Record<DietTag, { fr: string; en: string }> = {
  vegetarien: { fr: 'Végétarien', en: 'Vegetarian' },
  epice: { fr: 'Relevé', en: 'Spicy' },
  'sans-gluten': { fr: 'Sans gluten', en: 'Gluten-free' },
  'sans-alcool': { fr: 'Sans alcool', en: 'Alcohol-free' },
}
