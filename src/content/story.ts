import type { Txt } from '../types'

/* ------------------------------------------------------------------
 * NOTRE HISTOIRE — textes et images de la présentation
 * Textes : { fr: '…', en: '…' }
 * ------------------------------------------------------------------ */

type Story = {
  title: Txt
  lead: Txt
  body: Txt
  chef: { name: string; role: Txt; quote: Txt }
  pillars: { title: Txt; text: Txt }[]
  images: Record<'main' | 'secondary' | 'tertiary', { src: string; alt: Txt }>
}

export const story: Story = {
  title: {
    fr: 'Une cuisine qui raconte le Bénin, d’une rive à l’autre.',
    en: 'A cuisine that tells the story of Benin, from shore to shore.',
  },
  lead: {
    fr: 'Maison Lagune est née d’une conviction : les saveurs que l’on partage en famille, au bord de la lagune de Cotonou, méritent la même attention que celles des grandes tables du monde.',
    en: 'Maison Lagune was born from one conviction: the flavours shared by families on the shores of Cotonou’s lagoon deserve the same care as those of the world’s great restaurants.',
  },
  body: {
    fr: 'Ici, les recettes de nos grands-mères rencontrent la précision de la cuisine gastronomique. Une carte courte, qui change au fil des arrivages, et une salle où l’on prend le temps.',
    en: 'Here, our grandmothers’ recipes meet the precision of fine dining. A short menu that changes with each day’s catch, and a dining room where nobody rushes.',
  },
  chef: {
    name: 'Sènan Houngbo',
    role: { fr: 'Chef et fondateur', en: 'Chef and founder' },
    quote: {
      fr: 'Je cuisine les saveurs de mon enfance avec les gestes appris ailleurs. Le Bénin est dans chaque assiette.',
      en: 'I cook the flavours of my childhood with techniques learned abroad. Benin is on every plate.',
    },
  },
  pillars: [
    {
      title: { fr: 'La philosophie', en: 'Our philosophy' },
      text: {
        fr: 'Respecter le produit, cuisiner la saison, servir avec générosité. Rien n’entre en cuisine sans que l’on sache d’où il vient.',
        en: 'Respect the produce, cook with the seasons, serve generously. Nothing enters our kitchen unless we know where it comes from.',
      },
    },
    {
      title: { fr: 'Le savoir-faire du chef', en: 'The chef’s craft' },
      text: {
        fr: 'Formé à Lyon puis à Dakar, Sènan Houngbo est revenu à Cotonou pour faire voyager la cuisine béninoise sans jamais la trahir.',
        en: 'Trained in Lyon and then Dakar, Sènan Houngbo came back to Cotonou to take Beninese cooking further without ever betraying it.',
      },
    },
    {
      title: { fr: 'Des ingrédients choisis', en: 'Carefully sourced' },
      text: {
        fr: 'Poissons de la côte livrés chaque matin, légumes des maraîchers de Tori-Bossito, épices du marché Dantokpa, ananas Pain de sucre d’Allada.',
        en: 'Fish from the coast delivered every morning, vegetables from Tori-Bossito growers, spices from Dantokpa market, Sugarloaf pineapples from Allada.',
      },
    },
    {
      title: { fr: 'Une expérience', en: 'An experience' },
      text: {
        fr: 'Lumières tamisées, terrasse sous les palmes et un service qui prend le temps de raconter chaque assiette.',
        en: 'Soft lighting, a terrace under the palms and a team that takes the time to tell the story of every dish.',
      },
    },
  ],
  images: {
    main: {
      src: '/images/chef.webp',
      alt: { fr: 'Le chef dresse une assiette sous des lampes en cuivre', en: 'The chef plating a dish under copper lamps' },
    },
    secondary: {
      src: '/images/produits.webp',
      alt: {
        fr: 'Produits frais disposés sur une table en bois : pains, fruits, épices',
        en: 'Fresh produce on a wooden table: bread, fruit, spices',
      },
    },
    tertiary: {
      src: '/images/prep.webp',
      alt: { fr: 'Mains qui ciselent des herbes fraîches sur une planche', en: 'Hands chopping fresh herbs on a board' },
    },
  },
}
