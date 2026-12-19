import {
  CategoryShowcase,
  CustomerReview,
  HeroSlide,
  Product,
  ProductCategory,
} from '../types/store';

export const FREE_DELIVERY_THRESHOLD_PKR = 3500;
export const STANDARD_DELIVERY_FEE_PKR = 250;
export const CONTACT_PHONE_DISPLAY = '03XX-XXXXXXX';
export const WHATSAPP_NUMBER_HREF = 'https://wa.me/923000000000';
export const CONTACT_EMAIL = 'orders@anaviyajewellers.pk';

// Hero banner full-bleed model photos (3 unique — untouched)
const HERO_IMG_BRIDAL = '/src/assets/images/hero_model_necklace_bg_1797698978371.jpg';
const HERO_IMG_BANGLES = '/src/assets/images/hero_model_bangles_bg_1797698977289.jpg';
const HERO_IMG_EARRINGS = '/src/assets/images/hero_model_earrings_bg_1797698978342.jpg';

// Category showcase images
const CAT_IMG_NECKLACES = '/src/assets/images/product_necklace_choker_1797696471350.jpg';
const CAT_IMG_BANGLES = '/src/assets/images/product_bangles_churi_set_1797696984670.jpg';
const CAT_IMG_EARRINGS = '/src/assets/images/product_earrings_studs_1797696985476.jpg';
const CAT_IMG_RINGS = '/src/assets/images/product_ring_floral_duo_1797696986203.jpg';
const CAT_IMG_PAYAL_HAATH = '/src/assets/images/hero_bangles_editorial_1797696471889.jpg';

// Existing 6 exact 1-to-1 matched product pairs (model left + same exact piece on cloth right)
const MODEL_EMERALD_COLLAR = '/src/assets/images/model_bridal_necklace_closeup_1797697782267.jpg';
const CLOTH_EMERALD_COLLAR = '/src/assets/images/matched_emerald_collar_cloth_1797698683790.jpg';

const MODEL_RUBY_RANI_HAAR = '/src/assets/images/model_rani_haar_closeup_1797697783178.jpg';
const CLOTH_RUBY_RANI_HAAR = '/src/assets/images/matched_ruby_rani_haar_cloth_1797698684812.jpg';

const MODEL_BRIDAL_BANGLES = '/src/assets/images/model_bangles_hand_closeup_1797697784088.jpg';
const CLOTH_BRIDAL_BANGLES = '/src/assets/images/matched_bridal_bangles_cloth_1797698684285.jpg';

const MODEL_CRESCENT_JHUMKA = '/src/assets/images/model_earrings_jhumka_closeup_1797697782798.jpg';
const CLOTH_CRESCENT_JHUMKA = '/src/assets/images/matched_crescent_jhumka_cloth_1797698685658.jpg';

const MODEL_RUBY_CHANDBALI = '/src/assets/images/model_earrings_chandbali_closeup_1797697784060.jpg';
const CLOTH_RUBY_CHANDBALI = '/src/assets/images/matched_ruby_chandbali_cloth_1797698685571.jpg';

const MODEL_EMERALD_RING = '/src/assets/images/model_ring_hand_closeup_1797697783980.jpg';
const CLOTH_EMERALD_RING = '/src/assets/images/matched_emerald_ring_cloth_1797698686862.jpg';

// New 6 exact 50/50 split diptychs (LEFT = model wearing exact piece, RIGHT = same exact piece on silk cloth)
const DIPTYCH_JHUMAR_PASSA = '/src/assets/images/diptych_jhumar_passa_1797699329159.jpg';
const DIPTYCH_MATHA_PATTI = '/src/assets/images/diptych_matha_patti_1797699331442.jpg';
const DIPTYCH_NATH_CHAIN = '/src/assets/images/diptych_nath_chain_1797699330727.jpg';
const DIPTYCH_SAHARA_JHUMKAS = '/src/assets/images/diptych_sahara_jhumkas_1797699330925.jpg';
const DIPTYCH_AD_ZIRCON_SET = '/src/assets/images/diptych_ad_zircon_set_1797699332644.jpg';
const DIPTYCH_OXIDISED_JHUMKAS = '/src/assets/images/diptych_oxidised_jhumkas_1797699331956.jpg';

const DIPTYCH_KASHMIRI_BANGLES = '/src/assets/images/diptych_kashmiri_bangles_1797700838723.jpg';
const DIPTYCH_GAJRA_BANGLES = '/src/assets/images/diptych_gajra_bangles_1797700838940.jpg';
const DIPTYCH_HAATH_PHOOL = '/src/assets/images/diptych_haath_phool_1797700838560.jpg';
const DIPTYCH_PAYAL_ANKLETS = '/src/assets/images/diptych_payal_anklets_1797700839932.jpg';
const DIPTYCH_MEENAKARI_NECKLACE = '/src/assets/images/diptych_meenakari_necklace_1797700839034.jpg';
const DIPTYCH_CHANDBALI_EARRINGS = '/src/assets/images/diptych_chandbali_earrings_1797700840736.jpg';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-bridal',
    kicker: 'Wedding Season Collection',
    headline: 'Timeless Kundan & Pearl Artistry',
    subheadline:
      'Hand-finished antique gold-plated bridal necklace sets crafted for Nikah, Barat, and Walima celebrations across Pakistan.',
    ctaLabel: 'Shop Now',
    targetCategory: ProductCategory.NECKLACE_SETS,
    image: HERO_IMG_BRIDAL,
    imageClassName: 'object-center',
  },
  {
    id: 'slide-bangles',
    kicker: 'Heritage Wristwear',
    headline: 'Carved Kara & Bridal Bangle Stacks',
    subheadline:
      'Intricate filigree bangles edged with ivory pearl drops, balanced for effortless comfort from mehndi night to reception.',
    ctaLabel: 'Explore Bangles',
    targetCategory: ProductCategory.BANGLES,
    image: HERO_IMG_BANGLES,
    imageClassName: 'object-center',
  },
  {
    id: 'slide-earrings',
    kicker: 'Festive Signatures',
    headline: 'Royal Jhumkas & Statement Rings',
    subheadline:
      'Refined artificial jewellery with lasting micro-gold polish, delivered nationwide with Cash on Delivery and easy exchange.',
    ctaLabel: 'Shop Collection',
    targetCategory: ProductCategory.EARRINGS,
    image: HERO_IMG_EARRINGS,
    imageClassName: 'object-center',
  },
];

export const PRODUCTS: Product[] = [
  // === EXISTING 6 PRODUCTS (KEPT INTACT) ===
  {
    id: 'maharani-emerald-collar',
    name: 'Maharani Emerald Kundan Collar',
    category: ProductCategory.NECKLACE_SETS,
    pricePkr: 4850,
    oldPricePkr: 6500,
    modelImage: MODEL_EMERALD_COLLAR,
    modelImageClassName: 'object-[50%_58%]',
    image: CLOTH_EMERALD_COLLAR,
    imageClassName: 'object-center',
    shortTag: 'Bestseller',
    description:
      'An heirloom-inspired antique gold-plated collar necklace centered with a square emerald stone, paisley kundan side panels, ivory pearl borders, and alternating emerald and pearl drops.',
    finish: '22K Antique Matte Gold Polish',
    material: 'Hand-set Brass Alloy, Glass Kundan, Faux Pearls',
    includes: '1 Collar Necklace with Adjustable Silk Dori',
    weight: '96 g',
    inStock: true,
    sizes: ['Adjustable Dori'],
  },
  {
    id: 'shalimar-ruby-rani-haar',
    name: 'Shalimar Ruby Pearl Rani Haar',
    category: ProductCategory.NECKLACE_SETS,
    pricePkr: 5450,
    oldPricePkr: 7200,
    modelImage: MODEL_RUBY_RANI_HAAR,
    modelImageClassName: 'object-[50%_60%]',
    image: CLOTH_RUBY_RANI_HAAR,
    imageClassName: 'object-center',
    shortTag: 'Bridal Pick',
    description:
      'A regal four-strand ivory pearl Rani Haar featuring carved diamond kundan side plaques and a large floral ruby-and-polki centerpiece finished with deep crimson teardrop beads.',
    finish: '22K Heirloom Antique Gold Finish',
    material: 'Brass Alloy, Kundan Stones, Layered Faux Pearls',
    includes: '1 Long Rani Haar with Adjustable Dori',
    weight: '124 g',
    inStock: true,
    sizes: ['Adjustable Dori'],
  },
  {
    id: 'dastoor-bridal-stack',
    name: 'Dastoor Bridal Bangle Stack',
    category: ProductCategory.BANGLES,
    pricePkr: 3900,
    oldPricePkr: 5200,
    modelImage: MODEL_BRIDAL_BANGLES,
    modelImageClassName: 'object-[60%_46%]',
    image: CLOTH_BRIDAL_BANGLES,
    imageClassName: 'object-center',
    shortTag: 'Limited Run',
    description:
      'A curated bridal wrist stack uniting a wide carved center kundan kara, slim pearl-bordered gold churi bangles, and outer pearl-drop hanging kundan kadas for effortless wedding elegance.',
    finish: 'Antique Gold Lacquer Finish',
    material: 'Brass Alloy, Kundan Stones, Seed Pearls',
    includes: 'Full Coordinated Bridal Stack',
    weight: '165 g (full stack)',
    inStock: true,
    sizes: ['2.4', '2.6', '2.8'],
  },
  {
    id: 'chandni-crescent-jhumkas',
    name: 'Chandni Kundan Crescent Jhumkas',
    category: ProductCategory.EARRINGS,
    pricePkr: 1850,
    oldPricePkr: 2600,
    modelImage: MODEL_CRESCENT_JHUMKA,
    modelImageClassName: 'object-[56%_50%]',
    image: CLOTH_CRESCENT_JHUMKA,
    imageClassName: 'object-center',
    shortTag: 'Customer Favourite',
    description:
      'Graceful crescent-and-dome jhumkas featuring a lotus kundan top stud, curved uncut-kundan crescent band with pearl clusters, and a miniature bell dome fringed with ivory pearl drops.',
    finish: 'Warm Antique Gold Polish',
    material: 'Nickel-Free Alloy, Kundan Stones, Micro Pearls',
    includes: '1 Pair Jhumka Earrings with Cushioned Backs',
    weight: '30 g (pair)',
    inStock: true,
  },
  {
    id: 'almas-ruby-chandbalis',
    name: 'Almas Ruby Floral Chandbalis',
    category: ProductCategory.EARRINGS,
    pricePkr: 2250,
    oldPricePkr: 3100,
    modelImage: MODEL_RUBY_CHANDBALI,
    modelImageClassName: 'object-[62%_46%]',
    image: CLOTH_RUBY_CHANDBALI,
    imageClassName: 'object-center',
    shortTag: 'Bridal Pick',
    description:
      'Classic chandbali earrings crafted with a ruby floral stud, a suspended inner ruby flower, concentric ruby-and-kundan crescent arches, and hand-strung ivory pearl fringes.',
    finish: '22K Antique Gold Tone',
    material: 'Brass Alloy, Ruby Glass Stones, Faux Pearls',
    includes: '1 Pair Chandbali Earrings',
    weight: '34 g (pair)',
    inStock: true,
  },
  {
    id: 'gulbahar-emerald-halo-ring',
    name: 'Gulbahar Emerald Halo Polki Ring',
    category: ProductCategory.RINGS,
    pricePkr: 1250,
    oldPricePkr: 1800,
    modelImage: MODEL_EMERALD_RING,
    modelImageClassName: 'object-center',
    image: CLOTH_EMERALD_RING,
    imageClassName: 'object-center',
    shortTag: 'Classic',
    description:
      'A round statement cocktail ring showcasing a cushion-cut polki center encircled by teardrop polki petals, a continuous halo of deep emerald stones, and a fine ivory micro-pearl border.',
    finish: 'Antique Matte Gold Finish',
    material: 'Brass Alloy, Polki Crystals, Emeralds, Seed Pearls',
    includes: '1 Adjustable Statement Ring in Velvet Box',
    weight: '14 g',
    inStock: true,
    sizes: ['Adjustable'],
  },

  // === 12 NEW TRENDING PRODUCTS (TOTAL = 18) ===
  // 1–6 feature brand-new 50/50 EXACT-MATCH diptych photos (model left, identical piece on silk right)
  {
    id: 'shahi-jhumar-passa',
    name: 'Shahi Kundan Jhumar / Passa',
    category: ProductCategory.BRIDAL_ACCESSORIES,
    pricePkr: 2450,
    oldPricePkr: 3400,
    modelImage: DIPTYCH_JHUMAR_PASSA,
    image: DIPTYCH_JHUMAR_PASSA,
    diptychImage: DIPTYCH_JHUMAR_PASSA,
    isTrending: true,
    description:
      'A traditional Mughlai fan-shaped Jhumar Passa woven with cascading ivory pearl strands, antique kundan crescent rows, and subtle ruby accents with secure hair hook backing.',
    finish: '22K Antique Gold Micro-Plating',
    material: 'Brass Alloy, Glass Kundan, Seed Pearls',
    includes: '1 Bridal Jhumar / Passa Headpiece',
    weight: '38 g',
    inStock: true,
  },
  {
    id: 'zoya-matha-patti-tikka',
    name: 'Emerald Kundan Matha Patti & Tikka',
    category: ProductCategory.BRIDAL_ACCESSORIES,
    pricePkr: 2950,
    oldPricePkr: 4100,
    modelImage: DIPTYCH_MATHA_PATTI,
    image: DIPTYCH_MATHA_PATTI,
    diptychImage: DIPTYCH_MATHA_PATTI,
    isTrending: true,
    description:
      'An ornate double-line kundan Matha Patti headband paired with a teardrop emerald Maang Tikka edged in luminous ivory pearl drops for Nikah and Barat portraits.',
    finish: 'Heirloom Antique Gold Finish',
    material: 'Brass Alloy, Kundan Stones, Emerald Glass, Pearls',
    includes: '1 Matha Patti with Integrated Maang Tikka',
    weight: '44 g',
    inStock: true,
  },
  {
    id: 'mehak-bridal-nath-chain',
    name: 'Mehak Bridal Nath with Pearl Chain',
    category: ProductCategory.BRIDAL_ACCESSORIES,
    pricePkr: 1650,
    oldPricePkr: 2350,
    modelImage: DIPTYCH_NATH_CHAIN,
    image: DIPTYCH_NATH_CHAIN,
    diptychImage: DIPTYCH_NATH_CHAIN,
    isTrending: true,
    description:
      'A graceful non-piercing clip-on bridal Nath adorned with a floral ruby-emerald kundan centerpiece and sweeping three-strand pearl ear chain finished with a delicate hair hook.',
    finish: '22K Warm Antique Gold Polish',
    material: 'Brass Alloy, Kundan Stones, Faux Pearls',
    includes: '1 Clip-On Bridal Nath with 3-Strand Pearl Chain',
    weight: '22 g',
    inStock: true,
  },
  {
    id: 'noor-sahara-jhumkas',
    name: 'Noor Pearl Sahara Jhumkas',
    category: ProductCategory.EARRINGS,
    pricePkr: 2350,
    oldPricePkr: 3250,
    modelImage: DIPTYCH_SAHARA_JHUMKAS,
    image: DIPTYCH_SAHARA_JHUMKAS,
    diptychImage: DIPTYCH_SAHARA_JHUMKAS,
    isTrending: true,
    description:
      'Show-stopping bell jhumkas paired with gracefully draped triple-strand pearl hair support chains (kan chain) that pin neatly into waves while taking weight off the ear.',
    finish: 'Antique Matte Gold Plating',
    material: 'Nickel-Free Alloy, Kundan, Ivory Seed Pearls',
    includes: '1 Pair Sahara Jhumkas with Attached Pearl Chains',
    weight: '42 g (pair)',
    inStock: true,
  },
  {
    id: 'naira-ad-zircon-set',
    name: 'Naira AD Zircon Diamond-Look Set',
    category: ProductCategory.NECKLACE_SETS,
    pricePkr: 4450,
    oldPricePkr: 6200,
    modelImage: DIPTYCH_AD_ZIRCON_SET,
    image: DIPTYCH_AD_ZIRCON_SET,
    diptychImage: DIPTYCH_AD_ZIRCON_SET,
    isTrending: true,
    description:
      'A dazzling silver rhodium-plated American Diamond (AD) zircon bridal collar set sparkling with brilliant pear-cut clear white stones, complete with matching chandelier earrings.',
    finish: 'High-Gloss Rhodium Silver Plating',
    material: 'Copper Alloy, AAA Cubic Zirconia Stones',
    includes: '1 AD Zircon Necklace, 1 Pair Matching Earrings',
    weight: '62 g (full set)',
    inStock: true,
    sizes: ['Adjustable Clasp'],
  },
  {
    id: 'banjara-oxidised-jhumkas',
    name: 'Banjara Oxidised Silver Jhumkas',
    category: ProductCategory.OXIDISED,
    pricePkr: 1150,
    oldPricePkr: 1650,
    modelImage: DIPTYCH_OXIDISED_JHUMKAS,
    image: DIPTYCH_OXIDISED_JHUMKAS,
    diptychImage: DIPTYCH_OXIDISED_JHUMKAS,
    isTrending: true,
    description:
      'Hand-antiqued oxidised silver dome jhumkas engraved with paisley scrollwork and finished with dense tiered silver ghungroo bead fringes for everyday lawn suits and festive gatherings.',
    finish: 'Matte Antique Oxidised Silver',
    material: 'German Silver Tone Alloy, Metal Ghungroo Beads',
    includes: '1 Pair Oxidised Jhumka Earrings',
    weight: '26 g (pair)',
    inStock: true,
  },

  // 7–12 feature brand-new 50/50 EXACT-MATCH diptych photos (model left, identical piece on silk right)
  {
    id: 'srinagar-kashmiri-bangles',
    name: 'Srinagar Kashmiri Bangles Set',
    category: ProductCategory.BANGLES,
    pricePkr: 2650,
    oldPricePkr: 3600,
    modelImage: DIPTYCH_KASHMIRI_BANGLES,
    image: DIPTYCH_KASHMIRI_BANGLES,
    diptychImage: DIPTYCH_KASHMIRI_BANGLES,
    isTrending: true,
    description:
      'Inspired by heirloom Kashmiri craftsmanship, this pair of finely carved antique gold bangles features raised filigree motifs, ruby-emerald stone centers, and crisp pearl-beaded rims.',
    finish: '22K Antique Matte Gold Polish',
    material: 'Carved Brass Alloy, Glass Stones, Faux Pearls',
    includes: '1 Pair Hinged Kashmiri Bangles',
    weight: '72 g (pair)',
    inStock: true,
    sizes: ['2.4', '2.6', '2.8'],
  },
  {
    id: 'gajra-pearl-bangles',
    name: 'Gajra Pearl Bridal Bangles',
    category: ProductCategory.BANGLES,
    pricePkr: 2150,
    oldPricePkr: 2950,
    modelImage: DIPTYCH_GAJRA_BANGLES,
    image: DIPTYCH_GAJRA_BANGLES,
    diptychImage: DIPTYCH_GAJRA_BANGLES,
    isTrending: true,
    description:
      'Delicate Gajra-style bangles encrusted with woven clusters of luminous ivory pearls designed to layer gracefully on mehndi and nikah wrists with classic gold churis.',
    finish: 'Champagne Gold Micro-Plating',
    material: 'Brass Alloy, Clustered Faux Pearls',
    includes: '1 Pair Gajra Pearl Bangles',
    weight: '54 g (pair)',
    inStock: true,
    sizes: ['2.4', '2.6', '2.8'],
  },
  {
    id: 'mehrunisa-haath-phool',
    name: 'Mehrunisa Kundan Haath Phool',
    category: ProductCategory.PAYAL_HAATH_PHOOL,
    pricePkr: 1950,
    oldPricePkr: 2750,
    modelImage: DIPTYCH_HAATH_PHOOL,
    image: DIPTYCH_HAATH_PHOOL,
    diptychImage: DIPTYCH_HAATH_PHOOL,
    isTrending: true,
    description:
      'A regal bridal hand harness (Haath Phool) connecting an ornate emerald-and-polki adjustable ring to a delicate wrist bracelet framed in miniature pearl drops.',
    finish: 'Warm Antique Gold Finish',
    material: 'Brass Alloy, Polki Crystals, Seed Pearls',
    includes: '1 Pair Adjustable Haath Phool Hand Harnesses',
    weight: '36 g (pair)',
    inStock: true,
    sizes: ['Free Adjustable'],
  },
  {
    id: 'chham-chham-payal-pair',
    name: 'Royal Ghungroo Payal / Anklet Pair',
    category: ProductCategory.PAYAL_HAATH_PHOOL,
    pricePkr: 1550,
    oldPricePkr: 2200,
    modelImage: DIPTYCH_PAYAL_ANKLETS,
    image: DIPTYCH_PAYAL_ANKLETS,
    diptychImage: DIPTYCH_PAYAL_ANKLETS,
    isTrending: true,
    description:
      'Gracefully linked traditional bridal payal anklets lined with soft chiming ghungroo beads and pearl drops, finished with sturdy S-hook clasps for secure comfort.',
    finish: 'Antique Gold Lacquer Finish',
    material: 'Brass Alloy, Micro Ghungroo Beads, Faux Pearls',
    includes: '1 Pair Bridal Payal / Anklets',
    weight: '48 g (pair)',
    inStock: true,
    sizes: ['10 in', '10.5 in'],
  },
  {
    id: 'jaipur-meenakari-necklace',
    name: 'Jaipur Meenakari Necklace Set',
    category: ProductCategory.NECKLACE_SETS,
    pricePkr: 4150,
    oldPricePkr: 5600,
    modelImage: DIPTYCH_MEENAKARI_NECKLACE,
    image: DIPTYCH_MEENAKARI_NECKLACE,
    diptychImage: DIPTYCH_MEENAKARI_NECKLACE,
    isTrending: true,
    description:
      'Hand-painted ruby and emerald meenakari enamelwork accents every kundan medallion of this statement choker collar, finished with luminous pearl tassels and matching bell jhumkas.',
    finish: '22K Antique Gold & Meenakari Enamel',
    material: 'Brass Alloy, Hand Enamel, Glass Kundan, Pearls',
    includes: '1 Meenakari Necklace, 1 Pair Jhumka Earrings',
    weight: '112 g (full set)',
    inStock: true,
    sizes: ['Adjustable Dori'],
  },
  {
    id: 'sitara-chandbali-earrings',
    name: 'Sitara Pearl Chandbali Earrings',
    category: ProductCategory.EARRINGS,
    pricePkr: 1750,
    oldPricePkr: 2450,
    modelImage: DIPTYCH_CHANDBALI_EARRINGS,
    image: DIPTYCH_CHANDBALI_EARRINGS,
    diptychImage: DIPTYCH_CHANDBALI_EARRINGS,
    isTrending: true,
    description:
      'Lightweight crescent chandbali earrings detailed with shimmering ruby floral centers and cascading ivory pearl teardrops that illuminate both embroidered and silk festive wear.',
    finish: 'Warm Antique Gold Plating',
    material: 'Nickel-Free Alloy, Ruby Glass, Faux Pearls',
    includes: '1 Pair Chandbali Earrings with Push Backs',
    weight: '28 g (pair)',
    inStock: true,
  },
];

// Dynamically compute exact product counts per category so numbers always match
function countByCategory(category: Exclude<ProductCategory, ProductCategory.ALL>): number {
  return PRODUCTS.filter((p) => p.category === category).length;
}

export const CATEGORIES: CategoryShowcase[] = [
  {
    id: ProductCategory.NECKLACE_SETS,
    title: 'Necklace Sets',
    subtitle: 'Bridal kundan, AD zircon & meenakari sets',
    image: CAT_IMG_NECKLACES,
    itemCount: countByCategory(ProductCategory.NECKLACE_SETS),
  },
  {
    id: ProductCategory.BANGLES,
    title: 'Bangles',
    subtitle: 'Bridal stacks, Kashmiri & Gajra bangles',
    image: CAT_IMG_BANGLES,
    itemCount: countByCategory(ProductCategory.BANGLES),
  },
  {
    id: ProductCategory.EARRINGS,
    title: 'Earrings',
    subtitle: 'Crescent, Sahara jhumkas & chandbalis',
    image: CAT_IMG_EARRINGS,
    itemCount: countByCategory(ProductCategory.EARRINGS),
  },
  {
    id: ProductCategory.RINGS,
    title: 'Rings',
    subtitle: 'Adjustable emerald & polki motifs',
    image: CAT_IMG_RINGS,
    itemCount: countByCategory(ProductCategory.RINGS),
  },
  {
    id: ProductCategory.BRIDAL_ACCESSORIES,
    title: 'Bridal Accessories',
    subtitle: 'Jhumar / Passa, Matha Patti & Nath',
    image: DIPTYCH_JHUMAR_PASSA,
    diptychCropHalf: 'right',
    itemCount: countByCategory(ProductCategory.BRIDAL_ACCESSORIES),
  },
  {
    id: ProductCategory.PAYAL_HAATH_PHOOL,
    title: 'Payal & Haath Phool',
    subtitle: 'Hand harnesses & ghungroo anklets',
    image: CAT_IMG_PAYAL_HAATH,
    itemCount: countByCategory(ProductCategory.PAYAL_HAATH_PHOOL),
  },
  {
    id: ProductCategory.OXIDISED,
    title: 'Oxidised',
    subtitle: 'Antique oxidised silver jhumkas',
    image: DIPTYCH_OXIDISED_JHUMKAS,
    diptychCropHalf: 'right',
    itemCount: countByCategory(ProductCategory.OXIDISED),
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    customerName: 'Ayesha Siddiqui',
    city: 'Lahore',
    productPurchased: 'Maharani Emerald Kundan Collar',
    rating: 5,
    quote:
      'Wore the Maharani collar for my sister’s Barat and everyone mistook it for real gold kundan. The polish tone is warm and rich, never overly yellow, and it arrived beautifully packed within two days.',
    dateLabel: 'November 2026',
  },
  {
    id: 'rev-2',
    customerName: 'Hina Kamran',
    city: 'Karachi',
    productPurchased: 'Dastoor Bridal Bangle Stack',
    rating: 5,
    quote:
      'I ordered size 2.6 on Cash on Delivery and the carved center kara fits like a dream. The pearl border is strung securely with zero loose stones — already planning my Eid order for the pearl Rani Haar.',
    dateLabel: 'October 2026',
  },
  {
    id: 'rev-3',
    customerName: 'Maham Tariq',
    city: 'Islamabad',
    productPurchased: 'Chandni Kundan Crescent Jhumkas',
    rating: 5,
    quote:
      'Surprisingly light despite the full bridal look! I wore them for six hours at a Walima dinner without any discomfort, and their WhatsApp team confirmed my size exchange policy right away.',
    dateLabel: 'December 2026',
  },
];

export const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Abbottabad',
  'Other City',
];
