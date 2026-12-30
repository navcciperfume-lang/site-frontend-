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
    image: '/images/cozy-fox-product.webp',
    images: ['/images/cozy-fox-product.webp', '/images/cozy-fox-green-label.webp', '/images/cozy-fox-still-life.webp'],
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
        image: '/images/notes/cozy-fox-opening.webp',
      },
      {
        title: 'Heart',
        caption: 'Warm & textured',
        detail: 'Toasted Hazelnut · Cedarwood · Cashmere Wood · Orange Blossom · Jasmine',
        image: '/images/notes/cozy-fox-heart.webp',
      },
      {
        title: 'Dry Down',
        caption: 'Earthy & woody',
        detail: 'Amberwood · Patchouli · Oakmoss · Vetiver',
        image: '/images/notes/cozy-fox-dry-down.webp',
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
    image: '/images/xoom-lady-dusty-rose.webp',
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
        image: '/images/notes/xoom-lady-opening.webp',
      },
      {
        title: 'Heart',
        caption: 'Honeyed & floral',
        detail: 'Honey · Jasmine · Rose',
        image: '/images/notes/xoom-lady-heart.webp',
      },
      {
        title: 'Dry Down',
        caption: 'Soft & musky',
        detail: 'Musk · Amber',
        image: '/images/notes/xoom-lady-dry-down.webp',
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
    images: ['/images/xoom-lady-dusty-rose.webp', '/images/xoom-lady-product.webp', '/images/xoom-lady-still-life.webp'],
  },
  {
    id: 'musky-forest',
    name: 'MUSKY FOREST',
    category: 'FOR HIM',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/musky-forest-luxury.webp',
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
        image: '/images/notes/musky-forest-opening.webp',
      },
      {
        title: 'Heart',
        caption: 'Green & spiced',
        detail: 'Guatemalan Cardamom · Apple · Juniper · Geranium',
        image: '/images/notes/musky-forest-heart.webp',
      },
      {
        title: 'Dry Down',
        caption: 'Rooty & resinous',
        detail: 'Haitian Vetiver · Tonka Bean · Amberwood',
        image: '/images/notes/musky-forest-dry-down.webp',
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
    images: ['/images/musky-forest-luxury.webp', '/images/musky-forest-product.webp', '/images/musky-forest-still-life.webp'],
  },
  {
    id: 'love-drop',
    name: 'LOVE DROP',
    category: 'FOR HER',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/love-drop-orange.webp',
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
        image: '/images/notes/love-drop-opening.webp',
      },
      {
        title: 'Heart',
        caption: 'White florals',
        detail: 'Tuberose · Jasmine Sambac · Orange Blossom · Orris · Bulgarian Rose',
        image: '/images/notes/love-drop-heart.webp',
      },
      {
        title: 'Dry Down',
        caption: 'Sweet & addictive',
        detail:
          'Tonka Bean · Cacao · Vanilla · Praline · Sandalwood · Musk · Amber · Cashmere Wood · Cinnamon · Patchouli · Cedar',
        image: '/images/notes/love-drop-dry-down.webp',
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
    images: ['/images/love-drop-orange.webp', '/images/love-drop-amber.webp', '/images/love-drop-still-life.webp'],
  },
  {
    id: 'teen-hug',
    name: 'TEEN HUG',
    category: 'FOR HIM',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/teen-hug-product.webp',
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
        image: '/images/notes/teen-hug-opening.webp',
      },
      {
        title: 'Heart',
        caption: 'Black coffee',
        detail: 'Coffee · Jasmine',
        image: '/images/notes/teen-hug-heart.webp',
      },
      {
        title: 'Dry Down',
        caption: 'Vanilla & cedar',
        detail: 'Vanilla · Patchouli · Cedarwood',
        image: '/images/notes/teen-hug-dry-down.webp',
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
    images: ['/images/teen-hug-product.webp', '/images/teen-hug-luxury.webp', '/images/teen-hug-still-life.webp'],
  },
  {
    id: 'just-be-you',
    name: 'JUST BE YOU',
    category: 'UNISEX',
    volume: '100ML',
    salePrice: 120,
    originalPrice: 200,
    discount: 40,
    image: '/images/just-be-you-product.webp',
    slug: 'just-be-you',
    scentFeel: 'Unisex · Everyday · Clean · Versatile',
    description:
      'Just Be You opens with bright Neroli Bud, Pear, Tangerine, and Bergamot. Orange Blossom and Jasmine Sambac bring a soft floral heart before Vanilla and Benzoin create a warm, smooth dry down. An easy, versatile Eau de Parfum for everyday wear.',
    notesDescription: 'Bright citrus and pear open the fragrance, soft white florals shape the heart, and Vanilla with Benzoin leaves a warm, smooth trail.',
    notes: [
      {
        title: 'Opening',
        caption: 'Fresh & clean',
        detail: 'Neroli Bud · Pear · Tangerine · Bergamot',
        image: '/images/notes/just-be-you-opening.webp',
      },
      {
        title: 'Heart',
        caption: 'Soft & balanced',
        detail: 'Orange Blossom · Jasmine Sambac',
        image: '/images/notes/just-be-you-heart.webp',
      },
      {
        title: 'Dry Down',
        caption: 'Warm & personal',
        detail: 'Vanilla · Benzoin',
        image: '/images/notes/just-be-you-dry-down.webp',
      },
    ],
    accordions: [
      { title: 'Scent Character', content: 'Bright, clean, and quietly warm: a fresh citrus-fruit opening, a soft white-floral heart, and a smooth Vanilla-Benzoin dry down for everyday wear.' },
      {
        title: 'Fragrance Notes',
        content:
          'Opening\nNeroli Bud · Pear · Tangerine · Bergamot\n\nHeart\nOrange Blossom · Jasmine Sambac\n\nDry Down\nVanilla · Benzoin',
      },
      { title: 'How To Wear', content: HOW_TO_WEAR },
    ],
    images: ['/images/just-be-you-product.webp', '/images/just-be-you-olive.webp', '/images/just-be-you-still-life.webp'],
  },
];
