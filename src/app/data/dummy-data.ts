import { Product, Review, NavItem, ProductSize, Collection } from '../models/product.model';

export const ANNOUNCEMENTS = [
  'BUY 6 GET 20% OFF',
  'BUY 10 GET 30% OFF',
  'BUY 14 GET 40% OFF',
  'BUY 20 GET 50% OFF',
  'Inspired by the Culture',
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', route: '/' },
  { label: 'Posters', route: '/collection/posters' },
  { label: 'Split Posters', route: '/collection/split-posters' },
  { label: 'Combos', route: '/collection/combos' },
  { label: 'Wall Frames', route: '/collection/wall-frames' },
  { label: 'Laptop Skins', route: '/collection/laptop-skins' },
  { label: 'Mobile Skins', route: '/collection/mobile-skins' },
  { label: 'Offers', route: '/offers' },
  { label: 'Reviews', route: '/reviews' },
  { label: 'FAQ & Support', route: '/faq' },
  { label: 'Contact Us', route: '/contact' },
];

const SIZES_A4_A3: ProductSize[] = [
  { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 199, originalPrice: 399 },
  { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 299, originalPrice: 499 },
];

const SIZES_COMBO: ProductSize[] = [
  { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 999, originalPrice: 2499 },
  { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 1299, originalPrice: 2999 },
];

const SIZES_SPLIT: ProductSize[] = [
  { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 499, originalPrice: 999 },
  { id: 'a2', label: '(A2) 18 × 24 Inch', dimensions: '1.5 × 2 ft', price: 799, originalPrice: 1299 },
];

const SIZES_FRAME: ProductSize[] = [
  { id: 'small', label: '8 x 10 Inch', dimensions: '0.8 x 1 ft', price: 799, originalPrice: 1299 },
  { id: 'medium', label: '12 x 16 Inch', dimensions: '1 x 1.3 ft', price: 999, originalPrice: 1599 },
  { id: 'large', label: '18 x 24 Inch', dimensions: '1.5 x 2 ft', price: 1499, originalPrice: 2499 },
];

const SIZES_SKIN: ProductSize[] = [
  { id: 'standard', label: 'Standard Size', dimensions: 'Universal fit', price: 899, originalPrice: 1299 },
];

const SIZES_MOBILE: ProductSize[] = [
  { id: 'standard', label: 'Universal Mobile', dimensions: 'All models', price: 699, originalPrice: 999 },
];

const DESC = `Premium 8K quality print with 37 Macron High Gloss finish. Made on Kodak Art Paper — waterproof, dustproof & fadeproof. Includes free glue drop tape for wall-friendly sticking and 2 surprise stickers.`;

function p(
  id: number,
  slug: string,
  title: string,
  image: string,
  images: string[],
  price: number,
  originalPrice: number | undefined,
  category: string,
  sizes: ProductSize[],
  extra: Partial<Product> = {}
): Product {
  return {
    id,
    slug,
    title,
    image,
    images,
    price,
    originalPrice,
    sizes,
    category,
    description: DESC,
    onSale: true,
    ...extra,
  };
}

export const POPULAR_COMBOS: Product[] = [
  p(1, 'bloodline-combo', "The 'BLOODLINE' 12 Premium Posters Combo + Free Wall Friendly Glue Dots + 2 Surprise Sticker",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Screenshot_2025-10-21_at_12.35.35_PM_upscayl_3x_ultramix-balanced-4x.jpg?v=1761037380',
    [
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Screenshot_2025-10-21_at_12.35.35_PM_upscayl_3x_ultramix-balanced-4x.jpg?v=1761037380',
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/12_poster_combo_b0e5564c-474e-42e0-88d5-1603e539b4e7.png?v=1765926783',
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Size_Chart_cf4258b2-2fcb-44cc-a091-e94db1384358.jpg?v=1772096693',
    ],
    999, 2499, 'combos', SIZES_COMBO, { rating: 5.0, reviewCount: 199 }),

  p(2, 'yoddha-combo', "The 'YODDHA' 12 Premium Warrior Posters Combo + Free Wall Friendly Glue Dots + 2 Surprise Sticker",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_34e188a2-f1e5-46f7-9618-ec201e0dad84.png?v=1772552049',
    [
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_34e188a2-f1e5-46f7-9618-ec201e0dad84.png?v=1772552049',
    ],
    999, 2499, 'combos', SIZES_COMBO, { rating: 5.0, reviewCount: 1 }),

  p(3, 'wall-of-sanatan', 'The WALL OF SANATAN 25 Premium Posters Combo + Free Poster + Free Glue Dots + 2 Surprise Stickers',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_fe9bd1a4-809f-4305-96af-75a694593471.png?v=1772614902',
    [
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_fe9bd1a4-809f-4305-96af-75a694593471.png?v=1772614902',
    ],
    1499, 3999, 'combos', [
      { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 1499, originalPrice: 3999 },
      { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 1999, originalPrice: 4499 },
    ], { rating: 5.0, reviewCount: 2 }),

  p(4, 'jyotirlingas-combo', "The '12 JYOTIRLINGAS' 12 Premium Shiv Temple Posters Combo + Free Glue Dots + 2 Surprise Stickers",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_69d8a0bd-3b09-4f8b-82c9-6b2a1fba7267.png?v=1770690011',
    [
      'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_69d8a0bd-3b09-4f8b-82c9-6b2a1fba7267.png?v=1770690011',
    ],
    899, 2499, 'combos', [
      { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 899, originalPrice: 2499 },
      { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 1199, originalPrice: 2999 },
    ], { rating: 5.0, reviewCount: 197 }),

  p(37, 'enlightment-combo', "The 'ENLIGHTMENT' 9 Original Vedas Quotes Posters Combo + Free Glue Dots + 2 Surprise Sticker",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_fe9bd1a4-809f-4305-96af-75a694593471.png?v=1772614902',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_fe9bd1a4-809f-4305-96af-75a694593471.png?v=1772614902'],
    699, 2499, 'combos', [
      { id: 'a4', label: '(A4) 9 x 12 Inch', dimensions: '0.9 x 1 ft', price: 699, originalPrice: 2499 },
      { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 999, originalPrice: 2999 },
    ], { rating: 5.0, reviewCount: 197 }),

  p(38, 'tridevi-combo', "The 'त्रिदेवी' Durga, Saraswati, Kali Mata Pack of 3 Premium Posters Combo + Free Glue Dots",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_088fcbcb-82c3-45fb-883a-4de28847eeba.jpg?v=1776916872',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_088fcbcb-82c3-45fb-883a-4de28847eeba.jpg?v=1776916872'],
    399, 2499, 'combos', SIZES_COMBO),

  p(39, 'legends-split-combo', "The 'LEGENDS' Set of 6 Epic Warrior 3 Panel Split Posters Combo | 8K | Premium Glossy",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/131_6_Split_Poster_Combo.jpg?v=1777715158',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/131_6_Split_Poster_Combo.jpg?v=1777715158'],
    1499, 2999, 'combos', [
      { id: 'a3', label: '(A3) 12 × 18 Inch', dimensions: '1 × 1.5 ft', price: 1499, originalPrice: 2999 },
    ]),
];

export const SPLIT_POSTERS: Product[] = [
  p(5, 'shivaji-split', "The 'छत्रपती' Chatrapati Shivaji Maharaj Epic 3 Panel SPLIT Poster | 8K",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_cc222bd3-c8d7-4cf1-a556-68673add8a95.jpg?v=1779023121',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_cc222bd3-c8d7-4cf1-a556-68673add8a95.jpg?v=1779023121'],
    499, 999, 'split-posters', SIZES_SPLIT),

  p(6, 'pratap-split', "The 'वीर भोग्या वसुंधरा' Maharana Pratap Epic 3 Panel SPLIT Poster | 8K",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_2c3c61ed-0296-4d1b-b964-4249d00f6cd3.png?v=1775359722',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_2c3c61ed-0296-4d1b-b964-4249d00f6cd3.png?v=1775359722'],
    499, 999, 'split-posters', SIZES_SPLIT),

  p(7, 'krishna-split', "The 'शस्त्र उठाओ पार्थ' Epic Krishna Mahabharat 3 Panel SPLIT Poster | 8K",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_4c8640f4-fd19-4298-bcac-5fb368fab9a5.jpg?v=1779023298',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_4c8640f4-fd19-4298-bcac-5fb368fab9a5.jpg?v=1779023298'],
    499, 999, 'split-posters', SIZES_SPLIT),

  p(8, 'hanuman-split', "The 'तुम रक्षक काहू को डरना' Hanuman Ji Lankadahan Epic 3 Panel SPLIT Poster | 8K",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_b93e5950-10ef-4972-9891-1573b3d92bb5.jpg?v=1779023368',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_b93e5950-10ef-4972-9891-1573b3d92bb5.jpg?v=1779023368'],
    499, 999, 'split-posters', SIZES_SPLIT),

  p(9, 'arjun-split', "The 'कर्मण्येवाधिकारस्ते' Krishna and Arjun Mahabharat Epic 3 Panel SPLIT Poster | 8K",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_4c8640f4-fd19-4298-bcac-5fb368fab9a5.jpg?v=1779023298',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_4c8640f4-fd19-4298-bcac-5fb368fab9a5.jpg?v=1779023298'],
    499, 999, 'split-posters', SIZES_SPLIT),

  p(10, 'shiv-parvati-split', 'The Shiv Parvati Epic 3 Panel SPLIT Poster | 8K | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_d66b5da7-2ab7-455f-900f-6cc4fb500a38.jpg?v=1779024834',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_d66b5da7-2ab7-455f-900f-6cc4fb500a38.jpg?v=1779024834'],
    499, 999, 'split-posters', SIZES_SPLIT),

  p(11, 'dwarka-split', "The 'द्वारकाधीश' Krishna King of Dwarka Epic 3 Panel SPLIT Poster | 8K",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/6_8c1a1eb7-500a-46c2-8b3e-97b9af0cf948.jpg?v=1779023893',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/6_8c1a1eb7-500a-46c2-8b3e-97b9af0cf948.jpg?v=1779023893'],
    199, 499, 'split-posters', SIZES_SPLIT),

  p(12, 'ram-hanuman-split', "The 'जय श्रीराम' Lord Hanuman Epic 3 Panel SPLIT Poster | 8K",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_56adcab6-690c-4f0a-a452-fdab2565f570.jpg?v=1779024319',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_56adcab6-690c-4f0a-a452-fdab2565f570.jpg?v=1779024319'],
    499, 999, 'split-posters', SIZES_SPLIT),
];

export const BESTSELLERS: Product[] = [
  p(13, 'suryaputra-karna', 'The "सूर्यपुत्र" Suryaputra Karna Poster | 8K | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_27370cc3-b98f-4680-8a2f-772cecce3c89.jpg?v=1748906723',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_27370cc3-b98f-4680-8a2f-772cecce3c89.jpg?v=1748906723'],
    199, 399, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 7 }),

  p(14, 'akhand-bharat', 'The "अखंड भारत" Akhand Bharat Poster | 8K | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_e870e804-4fa9-43ac-969b-0467e328bbcc.jpg?v=1748909957',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_e870e804-4fa9-43ac-969b-0467e328bbcc.jpg?v=1748909957'],
    199, 399, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 26 }),

  p(15, 'shastra-poster', 'The "शस्त्र • शास्त्र • शौर्य • विद्या" Poster | 8K | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/the-poster-landscape-15-x-1-ft-premium-glossy-120394.jpg?v=1748907689',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/the-poster-landscape-15-x-1-ft-premium-glossy-120394.jpg?v=1748907689'],
    199, 399, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 42 }),

  p(16, 'hanuman-meditation', "The 'अहमेव क्रान्तिः' Hanuman Meditation Poster | 8K | Premium Glossy",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_56adcab6-690c-4f0a-a452-fdab2565f570.jpg?v=1779024319',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_56adcab6-690c-4f0a-a452-fdab2565f570.jpg?v=1779024319'],
    199, 399, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 10 }),

  p(17, 'shiva-sahayate', 'The Shiva "शिव सदा सहायते" Poster | 8K | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/6_05006df0-0b1d-4bcb-b70c-320f4cb922ed.jpg?v=1779024122',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/6_05006df0-0b1d-4bcb-b70c-320f4cb922ed.jpg?v=1779024122'],
    199, 399, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 14 }),

  p(18, 'bholenath', "The Bholenath 'शिवोऽहम् शिवोऽहम्' Poster | 8K | Premium Glossy",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_cfb74f23-f592-44ed-87f4-1e71a5e12027.jpg?v=1779024237',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_cfb74f23-f592-44ed-87f4-1e71a5e12027.jpg?v=1779024237'],
    199, 399, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 3 }),

  p(19, 'krishna-vasudev', 'The "कृष्णाय वासुदेवाय हरये परमात्मने" Krishna Poster | 8K | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_0a5d09ea-9d6b-413a-bdb8-87b3415b3940.jpg?v=1779024784',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_0a5d09ea-9d6b-413a-bdb8-87b3415b3940.jpg?v=1779024784'],
    199, 399, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 42 }),

  p(20, '7-horses', 'The 7 Horses Poster | 8K | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_8c1c8f35-c9cf-4880-8b86-8f8cf3226662.jpg?v=1779024076',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_8c1c8f35-c9cf-4880-8b86-8f8cf3226662.jpg?v=1779024076'],
    149, 299, 'posters', SIZES_A4_A3, { rating: 5.0, reviewCount: 14 }),
];

export const WALL_FRAMES: Product[] = [
  p(21, 'panchmukhi-frame', "The 'ॐ पञ्चमुखहनुमते' Panchmukhi Hanuman Wall Frame | Premium Quality",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_f596accd-630f-48fc-a976-bf4c2e97f829.png?v=1763007079',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_f596accd-630f-48fc-a976-bf4c2e97f829.png?v=1763007079'],
    799, 1299, 'wall-frames', SIZES_FRAME),

  p(22, 'krishna-frame', "The 'कृष्णः सदा सहायते' Krishna Wall Frame | Premium Quality",
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_da4be4cd-9bbb-4e49-b840-3347a950d424.png?v=1763006378',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_da4be4cd-9bbb-4e49-b840-3347a950d424.png?v=1763006378'],
    799, 1299, 'wall-frames', SIZES_FRAME),

  p(23, 'shivaji-frame', 'The King Chatrapati Shivaji Maharaj Wall Frame | Premium Quality',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/IMG_7174.jpg?v=1748907267',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/IMG_7174.jpg?v=1748907267'],
    799, 1299, 'wall-frames', SIZES_FRAME),

  p(24, 'shivaji-historic-frame', 'The Historic Chatrapati Shivaji Maharaj Wall Frame | Premium Quality',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_1f002e6f-6e4b-4be0-b47c-7132e55b1772.png?v=1763006494',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_1f002e6f-6e4b-4be0-b47c-7132e55b1772.png?v=1763006494'],
    799, 1299, 'wall-frames', SIZES_FRAME),
];

export const LAPTOP_SKINS: Product[] = [
  p(25, 'krishna-laptop', 'The "कृष्णाय वासुदेवाय" Krishna Laptop Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/vasudev.png?v=1776310040',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/vasudev.png?v=1776310040'],
    899, 1299, 'laptop-skins', SIZES_SKIN),

  p(26, 'buddha-laptop', 'The "न कंचित् शाश्वतम्" Gautam Buddha Laptop Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/buddha.png?v=1776310284',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/buddha.png?v=1776310284'],
    899, 1299, 'laptop-skins', SIZES_SKIN),

  p(27, 'durga-laptop', 'The "महिषासुरमर्दिनि" Durga Mata Laptop Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/durga.png?v=1776310429',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/durga.png?v=1776310429'],
    899, 1299, 'laptop-skins', SIZES_SKIN),

  p(28, 'krishna-dharma-laptop', 'The "यदा यदा हि धर्मस्य" Krishna Bhagwan Laptop Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/chakradhari.png?v=1776309238',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/chakradhari.png?v=1776309238'],
    899, 1299, 'laptop-skins', SIZES_SKIN),

  p(29, 'shastra-laptop', 'The "शस्त्र • शास्त्र • शौर्य • विद्या" Laptop Skin | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/C_d7c02fe4-81ec-42f7-a583-73a199e9a612.png?v=1763761740',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/C_d7c02fe4-81ec-42f7-a583-73a199e9a612.png?v=1763761740'],
    899, 1299, 'laptop-skins', SIZES_SKIN),

  p(30, 'karna-laptop', 'The "सूर्यपुत्र" Suryaputra Karna Laptop Skins | Premium Glossy',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/C_d9d4db54-1919-4220-96f5-340df9f446ac.png?v=1748908532',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/C_d9d4db54-1919-4220-96f5-340df9f446ac.png?v=1748908532'],
    899, 1299, 'laptop-skins', SIZES_SKIN),
];

export const MOBILE_SKINS: Product[] = [
  p(31, 'ram-mobile', 'The "अहमस्मि योधः" Prabhu Shreeram Warrior Mobile Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_3b05fa4c-f027-45a0-b1c7-42470f96fdbd.png?v=1775535527',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_3b05fa4c-f027-45a0-b1c7-42470f96fdbd.png?v=1775535527'],
    699, 999, 'mobile-skins', SIZES_MOBILE),

  p(32, 'krishna-mobile', 'The "कृष्णाय वासुदेवाय" Krishna Mobile Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_2612228b-8ac1-44ec-b120-8727b2e3128d.png?v=1775535641',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_2612228b-8ac1-44ec-b120-8727b2e3128d.png?v=1775535641'],
    699, 999, 'mobile-skins', SIZES_MOBILE),

  p(33, 'buddha-mobile', 'The "न कंचित् शाश्वतम्" Gautam Buddha Mobile Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_8bd1ec3e-22b2-4364-8c34-9e54cc45a205.png?v=1775361326',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_8bd1ec3e-22b2-4364-8c34-9e54cc45a205.png?v=1775361326'],
    699, 999, 'mobile-skins', SIZES_MOBILE),

  p(34, 'chanakya-mobile', 'The "न च त्यागसमं सुखम्" Chanakya Powerful Mobile Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_3968df6d-1187-4641-ad15-54241f5e6008.png?v=1775359228',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_3968df6d-1187-4641-ad15-54241f5e6008.png?v=1775359228'],
    699, 999, 'mobile-skins', SIZES_MOBILE),

  p(35, 'shiva-mobile', 'The "महाकालः कालरुद्रः" Shiva Mobile Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_16acb1db-2950-4818-bc53-3779e61ad9f7.png?v=1775360864',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_16acb1db-2950-4818-bc53-3779e61ad9f7.png?v=1775360864'],
    699, 999, 'mobile-skins', SIZES_MOBILE, { soldOut: true }),

  p(36, 'mahadev-mobile', 'The "महादेवाय नमः" Shivji Mobile Skin | Premium UV Print | Matte Finish',
    'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/IMG_2839.png?v=1777719114',
    ['https://cdn.shopify.com/s/files/1/0693/3030/5267/files/IMG_2839.png?v=1777719114'],
    699, 999, 'mobile-skins', SIZES_MOBILE, { soldOut: true }),
];

export const INITIAL_PRODUCTS: Product[] = [
  ...POPULAR_COMBOS,
  ...SPLIT_POSTERS,
  ...BESTSELLERS,
  ...WALL_FRAMES,
  ...LAPTOP_SKINS,
  ...MOBILE_SKINS,
];

/** @deprecated use INITIAL_PRODUCTS or ProductStoreService */
export const ALL_PRODUCTS = INITIAL_PRODUCTS;

export const COLLECTIONS: Collection[] = [
  { slug: 'combos', title: 'Combos', category: 'combos', description: 'Premium poster combos with free glue dots & surprise stickers' },
  { slug: 'split-posters', title: 'Split Posters', category: 'split-posters', description: 'Epic 3 Panel SPLIT posters in 8K premium glossy finish' },
  { slug: 'posters', title: 'Posters', category: 'posters', description: 'Bestselling spiritual & warrior wall posters' },
  { slug: 'wall-frames', title: 'Wall Frames', category: 'wall-frames', description: 'Glass finish premium quality wall frames' },
  { slug: 'laptop-skins', title: 'Laptop Skins', category: 'laptop-skins', description: 'Premium UV print laptop skins with matte finish' },
  { slug: 'mobile-skins', title: 'Mobile Skins', category: 'mobile-skins', description: 'Premium UV print mobile skins' },
  { slug: 'kids', title: 'Kids', category: 'kids', description: 'Fun educational and cartoon posters for kids' },
  { slug: 'stickers', title: 'Stickers', category: 'stickers', description: 'Premium vinyl stickers for laptops, bottles & more' },
];

export const REVIEWS: Review[] = [
  { id: 1, name: 'Hardik', date: '2026-04-28', text: 'Excellent Product...best quality, affordable, easy to apply... would recommend it 100%', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Screenshot_2025-10-21_at_12.35.35_PM_upscayl_3x_ultramix-balanced-4x.jpg?v=1761037380' },
  { id: 2, name: 'Mrinalini', date: '2026-02-15', text: 'The posters look so premium and the quality is really impressive. The print is sharp, the colors are vibrant. Totally worth it!', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_27370cc3-b98f-4680-8a2f-772cecce3c89.jpg?v=1748906723' },
  { id: 3, name: 'KUSHAL', date: '2026-02-15', text: 'Achi quality thi and service good..', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_e870e804-4fa9-43ac-969b-0467e328bbcc.jpg?v=1748909957' },
  { id: 4, name: 'Rachit', date: '2026-02-02', text: 'Really commendable product, excellent quality', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/the-poster-landscape-15-x-1-ft-premium-glossy-120394.jpg?v=1748907689' },
  { id: 5, name: 'Aryan', date: '2025-12-04', text: 'Excellent product very good quality of posters excellent service also', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_56adcab6-690c-4f0a-a452-fdab2565f570.jpg?v=1779024319' },
  { id: 6, name: 'Himanshu', date: '2025-11-13', text: 'Awesome Product!! Give positive vibes. I recommend it 💯', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_8c1c8f35-c9cf-4880-8b86-8f8cf3226662.jpg?v=1779024076' },
  { id: 7, name: 'Sushantak', date: '2025-11-13', text: 'The product was of really good quality', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_cfb74f23-f592-44ed-87f4-1e71a5e12027.jpg?v=1779024237' },
  { id: 8, name: 'Manoj', date: '2025-11-13', text: 'Excellent product I recommend it 100%', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/6_05006df0-0b1d-4bcb-b70c-320f4cb922ed.jpg?v=1779024122' },
  { id: 9, name: 'Ansh', date: '2025-10-06', text: "Great product, the poster is fantastic, Highly Recommended. If you are thinking to buy, don't overthink, go for it.", photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_0a5d09ea-9d6b-413a-bdb8-87b3415b3940.jpg?v=1779024784' },
  { id: 10, name: 'Shivam', date: '2025-10-06', text: 'Product quality is truly so amazing, worth it. And my wall now looks very great. Genuinely I recommend this product to buy, loved it.', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_cc222bd3-c8d7-4cf1-a556-68673add8a95.jpg?v=1779023121' },
  { id: 11, name: 'Tejas', date: '2025-10-06', text: 'Excellent product. Really motivates me while learning', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_4c8640f4-fd19-4298-bcac-5fb368fab9a5.jpg?v=1779023298' },
  { id: 12, name: 'Aman', date: '2025-08-23', text: 'The product is really really amazing!! It surpasses my expectations!! Not 100% but 1000% recommended!!', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_69d8a0bd-3b09-4f8b-82c9-6b2a1fba7267.png?v=1770690011' },
  { id: 13, name: 'Shweta', date: '2025-06-26', text: 'Excellent product, I recommend it 100%', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_34e188a2-f1e5-46f7-9618-ec201e0dad84.png?v=1772552049' },
  { id: 14, name: 'Vinamra', date: '2025-04-25', text: 'I bought two posters one of bholenath and one of hanuman ji and trust me they both are one of my best buys of my entire life.', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_f596accd-630f-48fc-a976-bf4c2e97f829.png?v=1763007079' },
  { id: 15, name: 'Pavan', date: '2024-11-09', text: 'I recently received my set of BLOODLINE posters, and I am beyond impressed! From the outstanding quality to the attention to detail, each poster is a masterpiece.', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/12_poster_combo_b0e5564c-474e-42e0-88d5-1603e539b4e7.png?v=1765926783' },
  { id: 16, name: 'Vansh', date: '2024-09-17', text: 'These are the best thing I could ever stick on my wall. It looks so insane and gorgeous. Best thing to buy for sanatan dharma lovers.', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/131_6_Split_Poster_Combo.jpg?v=1777715158' },
  { id: 17, name: 'Utkarsh', date: '2024-07-20', text: 'I bought a combo of 18 posters and they are amazing! The colors are vibrant, the details are sharp, and the paper quality is excellent.', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Krishna_Combo.png?v=1751501163' },
  { id: 18, name: 'Sarang', date: '2024-04-24', text: 'Bought it for my study room. Not too large, Not too small, perfect size. Came in neat packaging and delivered in 4 days.', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Hanuman_Combo_9b8b98d8-8152-4df3-9cf1-133c7a3f6eee.png?v=1751499903' },
  { id: 19, name: 'Utkarsh', date: '2026-04-28', text: 'Quality of the product is excellent and I love the surprise gift. Thanks team. You guys are doing great job. Keep it up', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/h.png?v=1751500376' },
  { id: 20, name: 'Apeksha', date: '2026-04-28', text: 'Amazing delivery amazing Poster', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/vasudev.png?v=1776310040' },
  { id: 21, name: 'Dharunesh', date: '2026-04-28', text: 'Much more than excellent', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/buddha.png?v=1776310284' },
  { id: 22, name: 'Aravind', date: '2026-03-21', text: 'Loved the product', photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/durga.png?v=1776310429' },
  { id: 23, name: 'Mohit', date: '2026-03-21', text: "The quality of poster's is so good i love the poster", photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/chakradhari.png?v=1776309238' },
  { id: 24, name: 'Nidhi', date: '2024-09-21', text: "I've kept his poster right next to my bed. Right before falling asleep and right after waking up, I have a conversation with Mahadev.", photo: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/1_da4be4cd-9bbb-4e49-b840-3347a950d424.png?v=1763006378' },
];

export const TOTAL_REVIEW_COUNT = 1036;

export const CART_UPSELL = POPULAR_COMBOS[3];

export const GLUE_TAPE_ADDON = {
  id: 'glue-tape',
  title: 'Add Extra Glue Tape (Pack of 10) for INR 49',
  image: 'https://cdn.shopify.com/s/files/1/0693/3030/5267/files/Size_Chart_cf4258b2-2fcb-44cc-a091-e94db1384358.jpg?v=1772096693',
  price: 49,
};
