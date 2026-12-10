export type CurrencyCode = 'USD' | 'EUR' | 'GBP';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rate: 1, label: 'United States (USD $)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92, label: 'Europe (EUR €)' },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79, label: 'United Kingdom (GBP £)' },
};

export function formatPrice(amountUsd: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  return `${cfg.symbol}${(amountUsd * cfg.rate).toFixed(2)}`;
}

export interface ProductSwatch {
  name: string;
  hex: string;
}

export type ProductVisualType =
  | 'turmeric-stick'
  | 'kit-duo'
  | 'kit-full'
  | 'refill-single'
  | 'refill-duo'
  | 'ritual-trio';

export type CatalogTab = 'whats-hot' | 'best-sellers' | 'sale';

export interface Product {
  id: string;
  title: string;
  category: string;
  collection: 'kits' | 'refills' | 'sets';
  price: number;
  compareAtPrice?: number;
  pricePerDay?: string;
  shippingNote: string;
  tabs: CatalogTab[];
  badges?: Array<{ text: string; tone: 'sale' | 'fast' | 'new' }>;
  visualType: ProductVisualType;
  image?: string;
  gallery?: string[];
  swatches: ProductSwatch[];
  description: string;
  usage: string;
  keyIngredients: string[];
  size: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'starter-30-day',
    title: '30 Days Starter - Dark Spot Remover',
    category: 'Starter Kit',
    collection: 'kits',
    price: 32.94,
    pricePerDay: '$1.10 per day',
    shippingNote: '+ $3.99 shipping (Free over $40)',
    tabs: ['whats-hot', 'best-sellers', 'sale'],
    visualType: 'turmeric-stick',
    image: '/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png',
    gallery: [
      '/assets/aistudio/3EFE93E6-4E72-4131-B4FA-523ECB1F3C7E_5f5a75d2.png',
      '/assets/aistudio/5393C5A2-5F26-4C0B-943A-920BE21E8035_874311ce.png',
      '/assets/aistudio/IMG_8226_66ef72a8.jpeg',
      '/assets/aistudio/3B0DCB03-C15A-45F3-A7A6-62D25C15EA8B_a22ce7f2.jpg',
    ],
    swatches: [{ name: 'Reusable Capsule + 50 g Stick', hex: '#E56A00' }],
    description:
      'A Dark Spot remover Stick made for a simple, consistent four-week skincare ritual. Put inside a clean, mess-free, refillable twist-up capsule you keep forever.',
    usage:
      'Apply the stick gently to clean, dry skin, following the product label directions. Allow it to absorb before applying moisturizer. Wear sunscreen in the daytime and patch test before first use.',
    keyIngredients: ['Turmeric', 'Kojic Acid', 'Vitamin C', 'Colloidal Oat'],
    size: '50 g / 1.76 oz',
  },
  {
    id: 'glow-duo-60-day',
    title: '60 Days Glow Duo',
    category: 'Most Popular Kit',
    collection: 'kits',
    price: 44.99,
    pricePerDay: '$0.75 per day',
    shippingNote: 'Free US shipping',
    tabs: ['whats-hot', 'best-sellers'],
    badges: [{ text: 'Most Popular', tone: 'fast' }],
    visualType: 'kit-duo',
    image: '/assets/aistudio/49F7101E-5779-4CF4-8CE9-0FB92EFEEFC5_196995cb.jpg',
    gallery: [
      '/assets/aistudio/49F7101E-5779-4CF4-8CE9-0FB92EFEEFC5_196995cb.jpg',
      '/assets/aistudio/IMG_8226_66ef72a8.jpeg',
      '/assets/aistudio/3B0DCB03-C15A-45F3-A7A6-62D25C15EA8B_a22ce7f2.jpg',
    ],
    swatches: [{ name: '1 Reusable Tube + 1 Extra Refill', hex: '#E56A00' }],
    description:
      'Keep your routine going through an eight-week skin renewal cycle. Includes the twist-up Dark Spot remover Stick capsule plus a fresh 50 g refill pod.',
    usage:
      'Use daily for 60 days on clean, dry skin. Snap in your fresh 50 g refill in 3 seconds once your starter stick finishes.',
    keyIngredients: ['Turmeric', 'Kojic Acid', 'Vitamin C', 'Colloidal Oat'],
    size: '2 × 50 g / 3.52 oz',
  },
  {
    id: 'full-kit-90-day',
    title: '90 Days Full Glow Kit',
    category: 'Best Value Kit',
    collection: 'kits',
    price: 70,
    pricePerDay: '$0.78 per day',
    shippingNote: 'Free US shipping',
    tabs: ['whats-hot', 'best-sellers'],
    badges: [{ text: 'Best Value', tone: 'new' }],
    visualType: 'kit-full',
    image: '/assets/aistudio/E3D8C6F1-F6D3-420D-A2E3-78AE4E2EF7EA_fd9a80b7.jpg',
    gallery: [
      '/assets/aistudio/E3D8C6F1-F6D3-420D-A2E3-78AE4E2EF7EA_fd9a80b7.jpg',
      '/assets/aistudio/IMG_8226_66ef72a8.jpeg',
      '/assets/aistudio/3B0DCB03-C15A-45F3-A7A6-62D25C15EA8B_a22ce7f2.jpg',
    ],
    swatches: [{ name: '1 Reusable Tube + 2 Extra Refills', hex: '#D95D00' }],
    description:
      'A Dark Spot remover Stick made for a simple, consistent 90-day skincare ritual. Our best-value bundle with three total months of brightening care and free shipping.',
    usage:
      'Commit to a 90-day daily ritual morning or night. Always follow with moisturizer and daytime SPF to protect brightening progress.',
    keyIngredients: ['Turmeric', 'Kojic Acid', 'Vitamin C', 'Colloidal Oat'],
    size: '3 × 50 g / 5.28 oz',
  },
  {
    id: 'refill-duo-8-week',
    title: 'Duo Glow Refill - Dark Spot Remover',
    category: 'Refill Duo',
    collection: 'refills',
    price: 25.99,
    pricePerDay: '$0.43 per day',
    shippingNote: 'Free US shipping',
    tabs: ['whats-hot', 'best-sellers', 'sale'],
    badges: [{ text: 'Free Shipping', tone: 'new' }],
    visualType: 'refill-duo',
    image: '/assets/aistudio/6D8FD5C5-9648-4F5D-9FF4-2349F01EACCF_04ce838b.jpg',
    gallery: [
      '/assets/aistudio/6D8FD5C5-9648-4F5D-9FF4-2349F01EACCF_04ce838b.jpg',
      '/assets/aistudio/IMG_8226_66ef72a8.jpeg',
      '/assets/aistudio/3B0DCB03-C15A-45F3-A7A6-62D25C15EA8B_a22ce7f2.jpg',
      '/assets/aistudio/5393C5A2-5F26-4C0B-943A-920BE21E8035_874311ce.png',
    ],
    swatches: [{ name: '2 × 50 g Refill Pods', hex: '#E56A00' }],
    description:
      'Two 50 g Turmeric & Kojic Acid refills for your reusable terracotta capsule. Swap in a fresh refill in 3 seconds with zero single-use plastic waste.',
    usage:
      'Twist down the empty base of your Golden Ritual capsule, snap in a fresh 50 g refill pod, and keep glowing.',
    keyIngredients: ['Turmeric', 'Kojic Acid', 'Vitamin C', 'Colloidal Oat'],
    size: '2 × 50 g / 3.52 oz',
  },
  {
    id: 'single-refill',
    title: 'Single 50 g Refill',
    category: 'Refill Pod',
    collection: 'refills',
    price: 14.99,
    pricePerDay: '$0.50 per day',
    shippingNote: '+ $2.99 shipping (Free over $40)',
    tabs: ['whats-hot', 'sale'],
    visualType: 'refill-single',
    image: '/assets/aistudio/A383972C-B7C6-4BD2-A370-82418FA08B08_d6e6cfed.jpg',
    gallery: [
      '/assets/aistudio/A383972C-B7C6-4BD2-A370-82418FA08B08_d6e6cfed.jpg',
      '/assets/aistudio/IMG_8226_66ef72a8.jpeg',
      '/assets/aistudio/3B0DCB03-C15A-45F3-A7A6-62D25C15EA8B_a22ce7f2.jpg',
    ],
    swatches: [{ name: '1 × 50 g Refill Pod', hex: '#F07F13' }],
    description:
      'One 50 g refill pod crafted exclusively for your reusable Golden Ritual Dark Spot remover Stick tube. Zero soggy bar soap, zero shower stains.',
    usage:
      'Pop out the used core and snap the 50 g refill cleanly into your reusable twist-up tube.',
    keyIngredients: ['Turmeric', 'Kojic Acid', 'Vitamin C', 'Colloidal Oat'],
    size: '50 g / 1.76 oz',
  },
];

export const HERO_SLIDES = [
  {
    id: 'hero-turmeric-apply',
    tag: 'For Melanin-Rich Skin',
    headline: 'Simple daily rituals for stubborn dark spots',
    ctaLabel: 'Shop Starter Kit',
    image: '/src/assets/images/hero_turmeric_apply_1796440333221.jpg',
    imageAlt: 'Model applying Golden Ritual Dark Spot remover Stick onto glowing cheek',
    productId: 'starter-30-day',
    overlayTone: 'from-black/38 via-black/12 to-transparent',
  },
  {
    id: 'hero-turmeric-smile',
    tag: 'Zero Shower Mess',
    headline: 'Rich golden foam in a twist-up capsule',
    ctaLabel: 'Shop 60 Days Duo',
    image: '/src/assets/images/hero_turmeric_smile_1796440334478.jpg',
    imageAlt: 'Smiling curly-haired model holding Golden Ritual Dark Spot remover Stick',
    productId: 'glow-duo-60-day',
    overlayTone: 'from-black/42 via-black/15 to-transparent',
  },
  {
    id: 'hero-turmeric-freckles',
    tag: 'No Bleaching · 100% Natural',
    headline: 'Brighten dark spots without soggy bars',
    ctaLabel: 'Shop 90 Days Kit',
    image: '/src/assets/images/hero_turmeric_freckles_open_1796440767538.jpg',
    imageAlt: 'Model with freckles applying uncapped Golden Ritual Dark Spot remover Stick to cheek',
    productId: 'full-kit-90-day',
    overlayTone: 'from-black/38 via-black/12 to-transparent',
  },
  {
    id: 'hero-turmeric-wink',
    tag: 'Refillable by Design',
    headline: 'Keep your tube, snap in fresh refills',
    ctaLabel: 'Shop Duo Glow Refill',
    image: '/src/assets/images/hero_turmeric_wink_1796440336053.jpg',
    imageAlt: 'Winking model holding Golden Ritual Dark Spot remover Stick against warm yellow backdrop',
    productId: 'refill-duo-8-week',
    overlayTone: 'from-black/45 via-black/16 to-transparent',
  },
];

export const COLLECTIONS = [
  {
    id: 'starter-30-day',
    collectionFilter: 'kits',
    title: '30 Days Starter',
    count: '$32.94 · $1.10/day',
    image: '/assets/aistudio/IMG_8467_c1281e4f.jpg',
    alt: '30 Days Starter — Golden Ritual Turmeric Dark Spot Remover open stick with cap',
  },
  {
    id: 'glow-duo-60-day',
    collectionFilter: 'kits',
    title: '60 Days Glow Duo',
    count: '$44.99 · Free shipping',
    image: '/src/assets/images/hero_turmeric_smile_1796440334478.jpg',
    alt: '60 Days Glow Duo Dark Spot Stick and refill',
  },
  {
    id: 'full-kit-90-day',
    collectionFilter: 'kits',
    title: '90 Days Full Glow Kit',
    count: '$70.00 · $0.78/day',
    image: '/src/assets/images/hero_turmeric_freckles_open_1796440767538.jpg',
    alt: '90 Days Full Glow Kit turmeric stick routine',
  },
  {
    id: 'refill-duo-8-week',
    collectionFilter: 'refills',
    title: 'Duo Glow Refill - Dark Spot Remover',
    count: '$25.99 · Free shipping',
    image: '/src/assets/images/hero_turmeric_wink_1796440336053.jpg',
    alt: 'Duo Glow Refill - Dark Spot Remover for reusable Golden Ritual tube',
  },
];

export interface BundleItemConfig {
  step: number;
  productId: string;
  hotspot: { top: string; left: string };
}

export const BUNDLE_ITEMS: BundleItemConfig[] = [
  {
    step: 1,
    productId: 'starter-30-day',
    hotspot: { top: '28%', left: '54%' },
  },
  {
    step: 2,
    productId: 'refill-duo-8-week',
    hotspot: { top: '52%', left: '42%' },
  },
  {
    step: 3,
    productId: 'single-refill',
    hotspot: { top: '68%', left: '56%' },
  },
];

export const PRESS_QUOTES = [
  {
    publication: 'ASHLEY L. · 60 DAYS GLOW DUO',
    quote:
      '“I love the concept! Keep the bathroom clean and I can use it anywhere anytime it’s great. Using it for 3 days and I’m seeing some progress already.”',
  },
  {
    publication: 'BEATRICE N. · 90 DAYS FULL GLOW KIT',
    quote:
      '“Kinda afraid of turmeric products because of my skin sensitivity, but this one is awesome. It worked really well… seeing some spots fading is amazing.”',
  },
  {
    publication: 'ALEXA D. · 60 DAYS GLOW DUO',
    quote:
      '“No more soggy soap. Way better than soggy bars in the shower. The packaging keeps the soap dry and I can bring it anywhere!! Love it.”',
  },
  {
    publication: 'JOE J. · 90 DAYS FULL GLOW KIT',
    quote:
      '“Very happy with my kit! Using it for a week and already seeing results. I’ll buy more soon.”',
  },
];

export interface SkinConcernCase {
  id: 'dark-spots' | 'post-acne' | 'sensitivity' | 'travel-clean';
  label: string;
  timeframe: string;
  quote: string;
  author: string;
  productId: string;
  beforeTone: string;
  afterTone: string;
  spotsCount: number;
}

export const SKIN_CONCERNS: SkinConcernCase[] = [
  {
    id: 'dark-spots',
    label: 'Dark Spots',
    timeframe: '1 week · 90 Days Full Glow Kit',
    quote:
      '“Very happy with my kit! Using it for a week and already seeing results. I’ll buy more soon.”',
    author: 'Joe J.',
    productId: 'full-kit-90-day',
    beforeTone: '#9A6247',
    afterTone: '#B87E62',
    spotsCount: 16,
  },
  {
    id: 'post-acne',
    label: 'Uneven Tone',
    timeframe: '3 days · 60 Days Glow Duo',
    quote:
      '“I love the concept! Keep the bathroom clean and I can use it anywhere anytime it’s great. Using it for 3 days and I’m seeing some progress already.”',
    author: 'Ashley L.',
    productId: 'glow-duo-60-day',
    beforeTone: '#8C5840',
    afterTone: '#AE765B',
    spotsCount: 12,
  },
  {
    id: 'sensitivity',
    label: 'Sensitive Skin',
    timeframe: 'Consistent use · 90 Days Kit',
    quote:
      '“Kinda afraid of turmeric products because of my skin sensitivity, but this one is awesome. It worked really well… seeing some spots fading is amazing.”',
    author: 'Beatrice N.',
    productId: 'full-kit-90-day',
    beforeTone: '#A56C54',
    afterTone: '#C48D74',
    spotsCount: 10,
  },
  {
    id: 'travel-clean',
    label: 'Zero Mess',
    timeframe: 'Daily shower · 60 Days Duo',
    quote:
      '“I love the idea behind the product. Way better than soggy bars in the shower. The packaging keeps the soap dry and I can bring anywhere!!”',
    author: 'Alexa D.',
    productId: 'glow-duo-60-day',
    beforeTone: '#965F48',
    afterTone: '#B88068',
    spotsCount: 14,
  },
];

export const INGREDIENTS = [
  {
    name: 'Turmeric',
    summary:
      'Rich in natural curcumin to help visibly brighten dark spots, calm stressed skin, and support even tone.',
    origin: '100% natural botanical extract',
    tint: 'from-[#FFE09E] via-[#F5A623] to-[#FFF4D6]',
  },
  {
    name: 'Kojic Acid',
    summary:
      'Chosen to visibly brighten the look of stubborn hyperpigmentation and uneven tone without harsh bleaching.',
    origin: 'Zero bleaching · Gentle brightener',
    tint: 'from-[#F6D6BA] via-[#E58A3C] to-[#FDF2E8]',
  },
  {
    name: 'Vitamin C',
    summary:
      'Antioxidant glow support that boosts radiance and helps protect brightening progress alongside daily SPF.',
    origin: 'Radiance antioxidant complex',
    tint: 'from-[#FFE7C2] via-[#F29D38] to-[#FFF6E8]',
  },
  {
    name: 'Colloidal Oat',
    summary:
      'Cushions and soothes delicate or melanin-rich skin so your daily brightening ritual never feels stripped.',
    origin: 'Sulfate free · Barrier comfort',
    tint: 'from-[#EFE1D2] via-[#DEC3AB] to-[#FAF4EE]',
  },
];

export const ROUTINE_STEPS = [
  {
    step: 1,
    code: 'Step 01 · Cleanse',
    title: 'Start With Clean, Dry Skin',
    description:
      'Gently cleanse with warm water and pat the area dry with a clean towel before applying.',
    productId: 'starter-30-day',
  },
  {
    step: 2,
    code: 'Step 02 · Apply',
    title: 'Glide The Twist-Up Stick',
    description:
      'Apply the Dark Spot remover Stick gently over desired areas following label directions—zero soggy bar mess.',
    productId: 'glow-duo-60-day',
  },
  {
    step: 3,
    code: 'Step 03 · Absorb',
    title: 'Let It Absorb Cleanly',
    description:
      'Allow the rich golden botanical formula to absorb before layering other skincare steps.',
    productId: 'full-kit-90-day',
  },
  {
    step: 4,
    code: 'Step 04 · Refill & Protect',
    title: 'Moisturize, SPF & Snap Refills',
    description:
      'Follow with moisturizer and daily sunscreen. When finished, snap a fresh 50 g refill in 3 seconds.',
    productId: 'refill-duo-8-week',
  },
];

export const EFFICACY_STATS = [
  {
    percent: '100',
    suffix: '%',
    text: 'Natural, sulfate-free formula with zero harsh bleaching agents.',
    bg: 'radial-gradient(circle at 30% 30%, #FFE6B3 0%, #F5A623 60%, #D96B00 100%)',
    pattern: 'bubbles',
  },
  {
    percent: '3',
    suffix: 's',
    text: 'Snap-in 50 g refill swap inside the reusable capsule you keep forever.',
    bg: 'radial-gradient(circle at 35% 30%, #FAF0E4 0%, #FAD6B0 65%, #E59F67 100%)',
    pattern: 'swirl',
  },
  {
    percent: '90',
    suffix: 'd',
    text: 'Full Glow Kit supply for just $0.78 per day with free US shipping.',
    bg: 'radial-gradient(circle at 40% 35%, #FCE0CF 0%, #E57835 58%, #A84416 100%)',
    pattern: 'shimmer',
  },
];

export const COMMUNITY_STORIES = [
  {
    id: 'understanding-dark-spots',
    tag: 'Skin basics · 5 min read',
    title: 'Understanding dark spots',
    caption: 'What causes them, why daily sunscreen matters, and the gentle habits that help fade marks over weeks.',
    image: '/src/assets/images/hero_turmeric_apply_1796440333221.jpg',
    productId: 'starter-30-day',
  },
  {
    id: 'how-to-use-turmeric-soap',
    tag: 'Rituals · 4 min read',
    title: 'How to use Dark Spot Stick',
    caption: 'Four simple steps: start clean & dry, glide the stick gently, let it absorb, and finish with moisturizer & SPF.',
    image: '/src/assets/images/hero_turmeric_freckles_open_1796440767538.jpg',
    productId: 'full-kit-90-day',
  },
  {
    id: 'melanin-rich-skincare-habits',
    tag: 'Skin basics · 4 min read',
    title: 'Five habits for melanin-rich skin',
    caption: 'Wear daily SPF, treat breakouts gently without picking, moisturize damp skin, and stay consistent.',
    image: '/src/assets/images/hero_turmeric_smile_1796440334478.jpg',
    productId: 'glow-duo-60-day',
  },
  {
    id: 'evening-wind-down',
    tag: 'Rituals · 5 min wind-down',
    title: 'A five-minute evening ritual',
    caption: 'Dim the lights, apply your stick to clean skin, allow it to absorb, moisturize, and slow down before bed.',
    image: '/src/assets/images/hero_turmeric_wink_1796440336053.jpg',
    productId: 'refill-duo-8-week',
  },
];

export const FAQS = [
  {
    q: 'How do I use the stick?',
    a: 'Apply the stick gently to clean, dry skin, following the product label directions. Allow it to absorb before applying moisturizer. Wear sunscreen in the daytime.',
  },
  {
    q: 'Can turmeric stain my skin or towels?',
    a: 'Turmeric can leave a faint yellow tint on light fabrics and sinks, and sometimes on skin. Rinse well and keep a darker towel nearby.',
  },
  {
    q: 'Is it safe for sensitive skin?',
    a: 'Patch test first by applying a small amount to your inner arm. Wait 24 hours and stop using it if you notice irritation. Talk to your healthcare provider if you have a skin condition.',
  },
  {
    q: 'How long until I see a difference?',
    a: 'Results vary from person to person. Most people use a product consistently for several weeks, along with daily sunscreen, before judging.',
  },
  {
    q: 'What are the kit options?',
    a: 'Choose the 30 Days Starter ($32.94), 60 Days Glow Duo ($44.99), 90 Days Full Glow Kit ($70.00), Single ($14.99), or Duo Glow Refill - Dark Spot Remover ($25.99).',
  },
  {
    q: 'When will my order arrive?',
    a: 'Orders ship within 1 to 2 business days. Standard delivery takes 3 to 7 business days in the contiguous US.',
  },
  {
    q: 'Do you offer free shipping?',
    a: 'Yes. The 60 Days Glow Duo, 90 Days Full Glow Kit, and Duo Glow Refill - Dark Spot Remover ship free. Other orders over $40 ship free in the contiguous US.',
  },
  {
    q: 'Can I return something?',
    a: 'Unopened items can be returned within 30 days. Contact us to start a return or exchange.',
  },
];

export const REVIEW_SUMMARIES: Record<string, { score: number; count: number }> = {
  'starter-30-day': { score: 4.9, count: 123 },
  'glow-duo-60-day': { score: 4.8, count: 142 },
  'full-kit-90-day': { score: 5.0, count: 93 },
  'refill-duo-8-week': { score: 4.8, count: 142 },
  'single-refill': { score: 4.9, count: 123 },
};

export interface VerifiedReview {
  id: string;
  productId: string;
  productName: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  dateLabel: string;
}

export const VERIFIED_REVIEWS: VerifiedReview[] = [
  {
    id: '2a2d4d03',
    productId: 'glow-duo-60-day',
    productName: '60 Days Glow Duo',
    name: 'Ashley L.',
    rating: 5,
    title: 'So good',
    body: 'I love the concept! Keep the bathroom clean and I can use it anywhere anytime it’s great. Using it for 3 days and I’m seeing some progress already.',
    dateLabel: 'Nov 28, 2026',
  },
  {
    id: '3ea8ab35',
    productId: 'full-kit-90-day',
    productName: '90 Days Full Glow Kit',
    name: 'Beatrice N.',
    rating: 5,
    title: 'Awesome',
    body: 'Kinda afraid of turmeric products because of my skin sensitivity, but this one is awesome. It worked really well… seeing some spots fading is amazing!',
    dateLabel: 'Nov 22, 2026',
  },
  {
    id: 'd48830ee',
    productId: 'glow-duo-60-day',
    productName: '60 Days Glow Duo',
    name: 'Alexa D.',
    rating: 5,
    title: 'No more soggy soap',
    body: 'I love the idea behind the product. Way better than soggy bars in the shower. The packaging keeps the soap dry and I can bring anywhere!! Love it.',
    dateLabel: 'Nov 22, 2026',
  },
  {
    id: '9cb311b7',
    productId: 'full-kit-90-day',
    productName: '90 Days Full Glow Kit',
    name: 'Joe J.',
    rating: 5,
    title: 'Happy',
    body: 'Very happy with my kit! Using it for a week and already seeing results. I’ll buy more soon.',
    dateLabel: 'Nov 21, 2026',
  },
  {
    id: '4b053421',
    productId: 'glow-duo-60-day',
    productName: '60 Days Glow Duo',
    name: 'Jennifer M.',
    rating: 5,
    title: 'Love it!',
    body: 'Love how convenient the twist-up stick is compared to traditional bars. Keeps my counter spotless.',
    dateLabel: 'Nov 22, 2026',
  },
  {
    id: 'dd6c3112',
    productId: 'full-kit-90-day',
    productName: '90 Days Full Glow Kit',
    name: 'Matt G.',
    rating: 4,
    title: 'Just bought this',
    body: 'I’ll give 4 stars because I just started testing it—packaging and twist-up mechanism feel super solid so far.',
    dateLabel: 'Nov 22, 2026',
  },
  {
    id: '4d427a94',
    productId: 'starter-30-day',
    productName: '30 Days Starter',
    name: 'Ximena M.',
    rating: 5,
    title: 'Bien',
    body: 'Me gustó el producto — fácil de aplicar y muy suave con la piel.',
    dateLabel: 'Nov 22, 2026',
  },
];

export const PDP_INGREDIENT_DETAILS = [
  {
    name: 'Turmeric Root (Curcuma Longa)',
    foundIn: '100% Natural Botanical Extract',
    form: 'Rich Curcumin Brightening Complex',
    benefit:
      'Helps visibly brighten the look of stubborn dark spots, calms stressed skin, and supports an even, radiant tone without harsh bleaching.',
  },
  {
    name: 'Kojic Acid',
    foundIn: 'Plant-Derived Fermentation',
    form: 'Gentle Dark-Spot Corrector',
    benefit:
      'Chosen specifically for melanin-rich skin to help fade the appearance of post-blemish marks and sun spots while staying non-irritating.',
  },
  {
    name: 'Vitamin C',
    foundIn: 'Antioxidant Glow Complex',
    form: 'Stabilized Botanical Ascorbate',
    benefit:
      'Boosts natural radiance, visibly softens dullness, and defends skin brightness progress alongside daily sunscreen.',
  },
  {
    name: 'Colloidal Oat',
    foundIn: 'Whole-Grain soothing extract',
    form: 'Sulfate-Free Barrier Cushion',
    benefit:
      'Cushions sensitive and reactive areas into a plush golden foam so your daily cleansing ritual never leaves skin dry or tight.',
  },
];

export const PDP_COMPARISON_ROWS = [
  {
    feature: 'Mess-free twist-up capsule',
    goldenRitual: true,
    barSoap: false,
    note: 'Stays solid & clean',
  },
  {
    feature: 'Zero stained white tubs or soggy mush',
    goldenRitual: true,
    barSoap: false,
    note: 'No soap dish mess',
  },
  {
    feature: '100% refillable tube in 3 seconds',
    goldenRitual: true,
    barSoap: false,
    note: 'Snap-in 50 g pods',
  },
  {
    feature: 'No bleaching agents or sulfates',
    goldenRitual: true,
    barSoap: false,
    note: 'Gentle on melanin-rich skin',
  },
  {
    feature: 'Gym-bag & TSA travel ready',
    goldenRitual: true,
    barSoap: false,
    note: 'Locks shut cleanly',
  },
];

