import type { ProductDetail } from '../types';

/* Note imagery is shared across the range and mapped by note family:
   top notes -> citrus, heart -> floral/vanilla, dry down -> wood.
   Swap these per product once bespoke ingredient photography exists. */
/* Transparent cutouts — they sit over each card's tonal ground. */
const NOTE_IMAGE = {
  citrus: '/images/note-citrus-berry-cutout.webp',
  floral: '/images/note-vanilla-floral-cutout.webp',
  wood: '/images/note-wood-cutout.webp',
};

const HOW_TO_WEAR =
  'Apply to pulse points — wrists, neck, behind the ears — while skin is still slightly damp. It holds the scent much longer. For a softer trail, mist once into the air and walk through it. Never rub your wrists together — it crushes the top notes and skips you straight to the dry down.';

export const products: ProductDetail[] = [
  {
    id: 'cozy-fox',
    name: 'COZY FOX',
    category: 'FOR HIM',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/cozy-fox.png',
    images: ['/images/cozy-fox.png', '/images/cozy-fox-angled.png', '/images/cozy-fox-lifestyle.png'],
    slug: 'cozy-fox',
    scentFeel: 'Crisp · Fruity · Woody · Earthy',
    description:
      'It opens sharp and juicy — grapefruit and plum over a clean, just-rained accord that keeps the sweetness in check. Half an hour in it softens considerably: toasted hazelnut, orange blossom and a cashmere-wood warmth that sits close to the skin rather than announcing itself. By evening what is left is moss, patchouli and vetiver — the smell of a forest floor after rain.',
    notesDescription:
      'Cozy Fox is built around contrast — the brightness of its opening meeting the warmth and earthiness of its dry down.',
    notes: [
      {
        title: 'Opening',
        caption: 'Crisp & juicy',
        detail: 'Plum · Ozonic Accord · Grapefruit · Bergamot',
        image: NOTE_IMAGE.citrus,
      },
      {
        title: 'Heart',
        caption: 'Warm & textured',
        detail: 'Toasted Hazelnut · Cedarwood · Cashmere Wood · Orange Blossom · Jasmine',
        image: NOTE_IMAGE.floral,
      },
      {
        title: 'Dry Down',
        caption: 'Earthy & woody',
        detail: 'Amberwood · Patchouli · Oakmoss · Vetiver',
        image: NOTE_IMAGE.wood,
      },
    ],
    accordions: [
      {
        title: 'Scent Character',
        content: 'A crisp, fruity opening over sweet woods, honey and an earthy base.',
      },
      {
        title: 'Fragrance Notes',
        content:
          'Opening\nPlum · Ozonic Accord · Grapefruit · Bergamot\n\nHeart\nToasted Hazelnut · Cedarwood · Cashmere Wood · Orange Blossom · Jasmine\n\nDry Down\nAmberwood · Patchouli · Oakmoss · Vetiver',
      },
      { title: 'How To Wear', content: HOW_TO_WEAR },
    ],
  },
  {
    id: 'xoom-lady',
    name: 'XOOM LADY',
    category: 'FOR HER',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/xoom-lady.png',
    slug: 'xoom-lady',
    scentFeel: 'Sweet · Luminous · Floral · Musky',
    description:
      'Mandarin and orange blossom arrive first — bright and lightly sugared, the way a citrus grove smells in full sun. Honey thickens the middle, rounding jasmine and rose into something warmer and less sharp than the opening suggests. It finishes on soft musk and amber, the kind that is still faintly there on a scarf days later.',
    notesDescription:
      'Xoom Lady moves from open sunlight to skin warmth, held together by honey the whole way through.',
    notes: [
      {
        title: 'Opening',
        caption: 'Bright & sunlit',
        detail: 'Mandarin · Orange Blossom · Heliotrope',
        image: NOTE_IMAGE.citrus,
      },
      {
        title: 'Heart',
        caption: 'Honeyed & floral',
        detail: 'Honey · Jasmine · Rose',
        image: NOTE_IMAGE.floral,
      },
      {
        title: 'Dry Down',
        caption: 'Soft & musky',
        detail: 'Musk · Amber',
        image: NOTE_IMAGE.wood,
      },
    ],
    accordions: [
      { title: 'Scent Character', content: 'Sweet, luminous and musky.' },
      {
        title: 'Fragrance Notes',
        content:
          'Opening\nMandarin · Orange Blossom · Heliotrope\n\nHeart\nHoney · Jasmine · Rose\n\nDry Down\nMusk · Amber',
      },
      { title: 'How To Wear', content: HOW_TO_WEAR },
    ],
    images: ['/images/xoom-lady.png'],
  },
  {
    id: 'musky-forest',
    name: 'MUSKY FOREST',
    category: 'FOR HIM',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/musky-forest.png',
    slug: 'musky-forest',
    scentFeel: 'Fresh · Spiced · Green · Woody',
    description:
      'Cold lemon and mint with a bite of ginger — it reads as genuinely waking-up fresh rather than merely clean. The middle turns green and spiced: Guatemalan cardamom, juniper and a crisp apple edge that stops the spice from getting heavy. Then Haitian vetiver takes over, dry and rooty, warmed from underneath by tonka bean and amberwood.',
    notesDescription:
      'Musky Forest reads like walking from open air into deep woodland — cool at the start, resinous by the end.',
    notes: [
      {
        title: 'Opening',
        caption: 'Cold & sharp',
        detail: 'Lemon · Ginger · Lavender · Mint',
        image: NOTE_IMAGE.citrus,
      },
      {
        title: 'Heart',
        caption: 'Green & spiced',
        detail: 'Guatemalan Cardamom · Apple · Juniper · Geranium',
        image: NOTE_IMAGE.floral,
      },
      {
        title: 'Dry Down',
        caption: 'Rooty & resinous',
        detail: 'Haitian Vetiver · Tonka Bean · Amberwood',
        image: NOTE_IMAGE.wood,
      },
    ],
    accordions: [
      { title: 'Scent Character', content: 'Woody and spicy.' },
      {
        title: 'Fragrance Notes',
        content:
          'Opening\nLemon · Ginger · Lavender · Mint\n\nHeart\nGuatemalan Cardamom · Apple · Juniper · Geranium\n\nDry Down\nHaitian Vetiver · Tonka Bean · Amberwood',
      },
      { title: 'How To Wear', content: HOW_TO_WEAR },
    ],
    images: ['/images/musky-forest.png'],
  },
  {
    id: 'love-drop',
    name: 'LOVE DROP',
    category: 'FOR HER',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/love-drop.png',
    slug: 'love-drop',
    scentFeel: 'Almond · Coffee · Floral · Warm',
    description:
      'Almond and fresh coffee open it, cut with lemon and bergamot so it never tips into dessert. The heart is a full white-floral bouquet — tuberose, jasmine sambac and a powdery orris — with Bulgarian rose holding the whole thing together. The base is where it earns the name: praline, cacao, vanilla and tonka bean laid over sandalwood, cedar and a thread of cinnamon.',
    notesDescription:
      'Love Drop is the most layered thing we make — edible at the top, floral through the middle, and genuinely warm underneath.',
    notes: [
      {
        title: 'Opening',
        caption: 'Nutty & roasted',
        detail: 'Almond · Coffee · Bergamot · Lemon',
        image: NOTE_IMAGE.citrus,
      },
      {
        title: 'Heart',
        caption: 'White florals',
        detail: 'Tuberose · Jasmine Sambac · Orange Blossom · Orris · Bulgarian Rose',
        image: NOTE_IMAGE.floral,
      },
      {
        title: 'Dry Down',
        caption: 'Sweet & addictive',
        detail:
          'Tonka Bean · Cacao · Vanilla · Praline · Sandalwood · Musk · Amber · Cashmere Wood · Cinnamon · Patchouli · Cedar',
        image: NOTE_IMAGE.wood,
      },
    ],
    accordions: [
      {
        title: 'Scent Character',
        content: 'Sweet almond and coffee, balanced tuberose and jasmine, over a warm and addictive base.',
      },
      {
        title: 'Fragrance Notes',
        content:
          'Opening\nAlmond · Coffee · Bergamot · Lemon\n\nHeart\nTuberose · Jasmine Sambac · Orange Blossom · Orris · Bulgarian Rose\n\nDry Down\nTonka Bean · Cacao · Vanilla · Praline · Sandalwood · Musk · Amber · Cashmere Wood · Cinnamon · Patchouli · Cedar',
      },
      { title: 'How To Wear', content: HOW_TO_WEAR },
    ],
    images: ['/images/love-drop.png'],
  },
  {
    id: 'teen-hug',
    name: 'TEEN HUG',
    category: 'FOR HIM',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/teen-hug.png',
    slug: 'teen-hug',
    scentFeel: 'Peppery · Coffee · Floral · Vanilla',
    description:
      'Pink pepper and pear open it with a snap of something green and not-quite-ripe. Then the coffee arrives — black and unsweetened, softened just enough by jasmine to keep it from feeling bitter. It settles into vanilla and patchouli over dry cedarwood: close, warm, and much quieter than the opening leads you to expect.',
    notesDescription:
      'Teen Hug starts loud and ends up sitting very close to the skin — a comfort scent with an edge at the front.',
    notes: [
      {
        title: 'Opening',
        caption: 'Peppery & green',
        detail: 'Pink Pepper · Orange Blossom · Pear',
        image: NOTE_IMAGE.citrus,
      },
      {
        title: 'Heart',
        caption: 'Black coffee',
        detail: 'Coffee · Jasmine',
        image: NOTE_IMAGE.floral,
      },
      {
        title: 'Dry Down',
        caption: 'Vanilla & cedar',
        detail: 'Vanilla · Patchouli · Cedarwood',
        image: NOTE_IMAGE.wood,
      },
    ],
    accordions: [
      { title: 'Scent Character', content: 'Rich black coffee, sweet vanilla and white florals.' },
      {
        title: 'Fragrance Notes',
        content:
          'Opening\nPink Pepper · Orange Blossom · Pear\n\nHeart\nCoffee · Jasmine\n\nDry Down\nVanilla · Patchouli · Cedarwood',
      },
      { title: 'How To Wear', content: HOW_TO_WEAR },
    ],
    images: ['/images/teen-hug.png'],
  },
  {
    id: 'just-be-you',
    name: 'JUST BE YOU',
    category: 'UNISEX',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/just-be-you.png',
    slug: 'just-be-you',
    scentFeel: 'Unisex · Everyday · Clean · Versatile',
    description:
      'A clean, everyday fragrance designed to work with whatever mood you bring. It opens fresh and light, then settles into something warmer and more personal as the day goes on. Versatile enough for the office, the evening, or anywhere in between.',
    notesDescription: 'A balanced composition designed for everyday wear — fresh on top, warm at the base.',
    notes: [
      {
        title: 'Opening',
        caption: 'Fresh & clean',
        detail: 'Bergamot · Green Accord · Light Citrus',
        image: NOTE_IMAGE.citrus,
      },
      {
        title: 'Heart',
        caption: 'Soft & balanced',
        detail: 'White Florals · Mild Spice',
        image: NOTE_IMAGE.floral,
      },
      {
        title: 'Dry Down',
        caption: 'Warm & personal',
        detail: 'Musk · Cedarwood · Light Amber',
        image: NOTE_IMAGE.wood,
      },
    ],
    accordions: [
      { title: 'Scent Character', content: 'A clean, fresh opening that warms into something soft and personal. Designed for everyday wear.' },
      {
        title: 'Fragrance Notes',
        content:
          'Opening\nBergamot · Green Accord · Light Citrus\n\nHeart\nWhite Florals · Mild Spice\n\nDry Down\nMusk · Cedarwood · Light Amber',
      },
      { title: 'How To Wear', content: HOW_TO_WEAR },
    ],
    images: ['/images/just-be-you.png'],
  },
];
