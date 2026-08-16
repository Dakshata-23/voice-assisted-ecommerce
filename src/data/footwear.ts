import { Product } from '../types';

export const FOOTWEAR_PRODUCTS: Product[] = [
 // ============================================================
  // 1-5. TRADITIONAL & ETHNIC
  // ============================================================

  {
    id: 'prod-foot-01',
    name: 'Red Embroidered Leather Punjabi Juttis',
    category: 'footwear',
    subCategory: 'Ethnic Footwear',
    price: 1299,
    originalPrice: 2499,
    description: 'Traditional pointed Punjabi juttis crafted in rich red leather with delicate floral embroidery and a comfortable flat sole.',
    story: 'Inspired by classic Indian handcrafted footwear, this festive pair adds a refined traditional touch to kurtas, lehengas, sarees, and festive ensembles.',
    material: 'Embroidered Leather Upper; Cushioned Leather Insole; Leather Sole',
    careInstructions: 'Keep away from moisture. Clean gently with a soft dry cloth and store in a dust bag.',
    colors: [
      { name: 'Ruby Red', hex: '#9B1C31' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://imagescdn.jaypore.com/img/app/product/3/39583090-11397690.jpg'
    ],
    colorImages: {
      'Ruby Red': [
        'https://imagescdn.jaypore.com/img/app/product/3/39583090-11397690.jpg'
      ]
    },
    inventory: {
      'Ruby Red_EU 36': 5,
      'Ruby Red_EU 37': 7,
      'Ruby Red_EU 38': 9,
      'Ruby Red_EU 39': 6,
      'Ruby Red_EU 40': 4,
      'Ruby Red_EU 41': 2
    },
    rating: 4.8,
    reviewCount: 118,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Jutti', 'Punjabi Jutti', 'Ethnic', 'Embroidered', 'Wedding', 'Festive']
  },

  {
  id: 'prod-foot-02',
  name: 'Pearl Embroidered White Jutti',
  category: 'footwear',
  subCategory: 'Ethnic Footwear',
  price: 1499,
  originalPrice: 2999,
  description: 'Elegant white juttis featuring intricate pearl embroidery, delicate beadwork, and floral embellishments over a classic pointed silhouette.',
  story: 'Designed for festive and wedding dressing, this handcrafted-inspired pair adds a refined traditional touch to sarees, lehengas, anarkalis, and pastel ethnic outfits.',
  material: 'Embroidered Silk Upper; Pearl & Bead Detailing; Leather Base; Cushioned Footbed',
  careInstructions: 'Keep away from moisture. Gently dust with a soft dry brush and store in a fabric shoe bag.',
  colors: [
    { name: 'Pearl White', hex: '#F8F6F0' }
  ],
  sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
  occasion: 'Traditional & Ethnic',

  images: [
    'https://img.perniaspopupshop.com/catalog/product/5/e/5ELC012019-001_4.jpg?impolicy=detailimageprod'
  ],

  colorImages: {
    'Pearl White': [
      'https://img.perniaspopupshop.com/catalog/product/5/e/5ELC012019-001_4.jpg?impolicy=detailimageprod'
    ]
  },

  inventory: {
    'Pearl White_EU 36': 4,
    'Pearl White_EU 37': 6,
    'Pearl White_EU 38': 8,
    'Pearl White_EU 39': 5,
    'Pearl White_EU 40': 3,
    'Pearl White_EU 41': 2
  },

  rating: 4.8,
  reviewCount: 96,
  isNewArrival: true,
  isBestSeller: true,
  fit: 'True to Size',
  tags: [
    'Jutti',
    'Pearl',
    'White',
    'Embroidered',
    'Wedding',
    'Festive',
    'Ethnic'
  ]
},

  {
    id: 'prod-foot-03',
    name: 'Crystal Embellished Golden Ethnic Juttis',
    category: 'footwear',
    subCategory: 'Ethnic Footwear',
    price: 1699,
    originalPrice: 3299,
    description: 'Pointed ethnic juttis in a warm golden finish decorated with crystal stones and intricate floral embellishment.',
    story: 'Created for celebrations where footwear becomes part of the statement, this sparkling pair complements bridal, festive, and evening ethnic outfits.',
    material: 'Embellished Textile Upper; Crystal Detailing; Cushioned Insole',
    careInstructions: 'Store in a dust bag and keep away from moisture. Do not scrub embellishments.',
    colors: [
      { name: 'Antique Gold', hex: '#C9A44C' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://img.tatacliq.com/images/i14/437Wx649H/MP000000019064122_437Wx649H_202311071336251.jpeg'
    ],
    colorImages: {
      'Antique Gold': [
        'https://img.tatacliq.com/images/i14/437Wx649H/MP000000019064122_437Wx649H_202311071336251.jpeg'
      ]
    },
    inventory: {
      'Antique Gold_EU 36': 3,
      'Antique Gold_EU 37': 5,
      'Antique Gold_EU 38': 7,
      'Antique Gold_EU 39': 4,
      'Antique Gold_EU 40': 2,
      'Antique Gold_EU 41': 1
    },
    rating: 4.9,
    reviewCount: 74,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Jutti', 'Gold', 'Embellished', 'Crystal', 'Wedding', 'Bridal']
  },

  {
    id: 'prod-foot-04',
    name: 'Emerald Blossom Embroidered Juttis',
    category: 'footwear',
    subCategory: 'Ethnic Footwear',
    price: 1599,
    originalPrice: 3190,
    description: 'Rich emerald-green juttis featuring detailed floral embroidery, beadwork, sequins, and a traditional leather-lined construction.',
    story: 'A vibrant interpretation of heritage Indian footwear, designed to bring color and handcrafted character to festive and wedding wardrobes.',
    material: 'Embroidered Silk Textile; Genuine Leather Lining; Leather Sole',
    careInstructions: 'Keep dry and store away from direct sunlight. Clean lightly with a soft brush.',
    colors: [
      { name: 'Emerald Green', hex: '#176B50' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://thefazilka.com/cdn/shop/files/14.webp?v=1736934438'
    ],
    colorImages: {
      'Emerald Green': [
        'https://thefazilka.com/cdn/shop/files/14.webp?v=1736934438'
      ]
    },
    inventory: {
      'Emerald Green_EU 36': 4,
      'Emerald Green_EU 37': 6,
      'Emerald Green_EU 38': 8,
      'Emerald Green_EU 39': 5,
      'Emerald Green_EU 40': 3,
      'Emerald Green_EU 41': 2
    },
    rating: 4.8,
    reviewCount: 91,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Jutti', 'Emerald', 'Embroidered', 'Traditional', 'Festive']
  },

  {
    id: 'prod-foot-05',
    name: 'Green Gold Embroidered Punjabi Juttis',
    category: 'footwear',
    subCategory: 'Ethnic Footwear',
    price: 1199,
    originalPrice: 2499,
    description: 'Square-toe Punjabi juttis in muted green with ornate gold thread embroidery and subtle red floral accents.',
    story: 'A contemporary take on traditional Punjabi footwear, designed for women who prefer detailed craftsmanship with an easy everyday ethnic silhouette.',
    material: 'Embroidered Textile Upper; Leather Trim; Cushioned Insole',
    careInstructions: 'Wipe with a dry cloth and store in a fabric shoe bag.',
    colors: [
      { name: 'Sage Green & Gold', hex: '#637B59' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://xelooks.com/cdn/shop/files/2_b692d9a9-9c28-4cdb-a0d5-ab9f6cb5db79.jpg?v=1716891480&width=3840'
    ],
    colorImages: {
      'Sage Green & Gold': [
        'https://xelooks.com/cdn/shop/files/2_b692d9a9-9c28-4cdb-a0d5-ab9f6cb5db79.jpg?v=1716891480&width=3840'
      ]
    },
    inventory: {
      'Sage Green & Gold_EU 36': 5,
      'Sage Green & Gold_EU 37': 7,
      'Sage Green & Gold_EU 38': 9,
      'Sage Green & Gold_EU 39': 6,
      'Sage Green & Gold_EU 40': 3,
      'Sage Green & Gold_EU 41': 2
    },
    rating: 4.6,
    reviewCount: 63,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Jutti', 'Punjabi', 'Green', 'Gold', 'Ethnic', 'Dailywear']
  },


  // ============================================================
  // 6-10. FORMALS
  // ============================================================

  {
    id: 'prod-foot-06',
    name: 'Burgundy Leather Penny Loafers',
    category: 'footwear',
    subCategory: 'Flats & Loafers',
    price: 1899,
    originalPrice: 3499,
    description: 'Classic burgundy leather loafers with a structured penny strap, low heel, and polished finish.',
    story: 'Designed for polished workwear, these slip-on loafers bring a sophisticated alternative to traditional black office footwear.',
    material: 'Leather Upper; Memory Foam Insole; TPR Outsole',
    careInstructions: 'Use a neutral leather conditioner and wipe with a soft cloth.',
    colors: [
      { name: 'Burgundy', hex: '#641F2B' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Formals',
    images: [
      'https://www.softmoc.com/items/images/LYNESSE2-BGDY_XX4.jpg?width=600'
    ],
    colorImages: {
      'Burgundy': [
        'https://www.softmoc.com/items/images/LYNESSE2-BGDY_XX4.jpg?width=600'
      ]
    },
    inventory: {
      'Burgundy_EU 36': 4,
      'Burgundy_EU 37': 6,
      'Burgundy_EU 38': 8,
      'Burgundy_EU 39': 5,
      'Burgundy_EU 40': 3,
      'Burgundy_EU 41': 2
    },
    rating: 4.7,
    reviewCount: 84,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Loafers', 'Formal', 'Office', 'Leather', 'Burgundy']
  },

  {
    id: 'prod-foot-07',
    name: 'Classic Brown Leather Penny Loafers',
    category: 'footwear',
    subCategory: 'Flats & Loafers',
    price: 1999,
    originalPrice: 3699,
    description: 'Polished brown leather penny loafers featuring a traditional moccasin-inspired upper and comfortable low-profile sole.',
    story: 'A timeless office staple designed to work with tailored trousers, neutral dresses, denim, and smart-casual workwear.',
    material: 'Leather Upper; Leather-Lined Insole; Rubber Outsole',
    careInstructions: 'Polish periodically with neutral leather cream and keep away from water.',
    colors: [
      { name: 'Chestnut Brown', hex: '#7B4A2E' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Formals',
    images: [
      'https://down-br.img.susercontent.com/file/br-11134207-820m7-mmrwharqu6tcb9'
    ],
    colorImages: {
      'Chestnut Brown': [
        'https://down-br.img.susercontent.com/file/br-11134207-820m7-mmrwharqu6tcb9'
      ]
    },
    inventory: {
      'Chestnut Brown_EU 36': 5,
      'Chestnut Brown_EU 37': 7,
      'Chestnut Brown_EU 38': 9,
      'Chestnut Brown_EU 39': 6,
      'Chestnut Brown_EU 40': 4,
      'Chestnut Brown_EU 41': 2
    },
    rating: 4.8,
    reviewCount: 96,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Loafers', 'Brown', 'Office', 'Formal', 'Leather']
  },

  {
    id: 'prod-foot-08',
    name: 'Polished Black Block Heel Loafers',
    category: 'footwear',
    subCategory: 'Flats & Loafers',
    price: 1699,
    originalPrice: 2999,
    description: 'Elegant black loafers with a subtle block heel, polished upper, structured toe, and cushioned insole.',
    story: 'Created for women who want the comfort of a loafer with a little additional height for office and formal dressing.',
    material: 'Synthetic Leather Upper; Cushioned Insole; Rubber Outsole',
    careInstructions: 'Wipe with a clean dry cloth and avoid prolonged exposure to moisture.',
    colors: [
      { name: 'Jet Black', hex: '#111111' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Formals',
    images: [
      'https://files.easy-orders.net/1774294170292221500.png'
    ],
    colorImages: {
      'Jet Black': [
        'https://files.easy-orders.net/1774294170292221500.png'
      ]
    },
    inventory: {
      'Jet Black_EU 36': 5,
      'Jet Black_EU 37': 7,
      'Jet Black_EU 38': 9,
      'Jet Black_EU 39': 6,
      'Jet Black_EU 40': 4,
      'Jet Black_EU 41': 2
    },
    rating: 4.6,
    reviewCount: 71,
    isNewArrival: true,
    isBestSeller: false,
    fit: 'True to Size',
    tags: ['Loafers', 'Black', 'Office', 'Block Heel', 'Formal']
  },

  {
    id: 'prod-foot-09',
    name: 'Burgundy Pointed Formal Loafers',
    category: 'footwear',
    subCategory: 'Flats & Loafers',
    price: 1799,
    originalPrice: 3299,
    description: 'Sleek burgundy pointed-toe loafers with a clean slip-on profile and understated polished finish.',
    story: 'Designed for formal wardrobes that need something beyond classic black, this pair adds a sophisticated pop of color without becoming flashy.',
    material: 'Synthetic Leather Upper; Comfort Insole; TPR Outsole',
    careInstructions: 'Wipe gently with a soft dry cloth and keep away from excessive moisture.',
    colors: [
      { name: 'Deep Burgundy', hex: '#5A1725' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Formals',
    images: [
      'https://cdn.salla.sa/ePdQDq/3b575123-149c-4a34-891c-46ebe53a2eb1-1000x1000-rMb26l91ctqcrAz6RsiOKUSDmEmSF3fILVxi3Mnz.jpg'
    ],
    colorImages: {
      'Deep Burgundy': [
        'https://cdn.salla.sa/ePdQDq/3b575123-149c-4a34-891c-46ebe53a2eb1-1000x1000-rMb26l91ctqcrAz6RsiOKUSDmEmSF3fILVxi3Mnz.jpg'
      ]
    },
    inventory: {
      'Deep Burgundy_EU 36': 3,
      'Deep Burgundy_EU 37': 5,
      'Deep Burgundy_EU 38': 7,
      'Deep Burgundy_EU 39': 4,
      'Deep Burgundy_EU 40': 2,
      'Deep Burgundy_EU 41': 1
    },
    rating: 4.7,
    reviewCount: 68,
    isNewArrival: true,
    isBestSeller: false,
    fit: 'True to Size',
    tags: ['Loafers', 'Burgundy', 'Formal', 'Office', 'Pointed Toe']
  },

  {
    id: 'prod-foot-10',
    name: 'Nude Beige Textured Office Loafers',
    category: 'footwear',
    subCategory: 'Flats & Loafers',
    price: 1599,
    originalPrice: 2999,
    description: 'Soft nude beige loafers with a textured upper, understated gold buckle detail, and comfortable low-profile sole.',
    story: 'A refined neutral option for office wardrobes, designed to pair easily with black trousers, cream tailoring, dresses, and coordinated workwear.',
    material: 'Textured Synthetic Upper; Cushioned Footbed; Rubber Sole',
    careInstructions: 'Clean with a soft damp cloth and allow to air dry naturally.',
    colors: [
      { name: 'Nude Beige', hex: '#D7C2A7' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Formals',
    images: [
      'https://efashion.com.pk/cdn/shop/files/download_6_ec7588e9-97a7-4648-8171-828356bd944b.png?v=1760099742'
    ],
    colorImages: {
      'Nude Beige': [
        'https://efashion.com.pk/cdn/shop/files/download_6_ec7588e9-97a7-4648-8171-828356bd944b.png?v=1760099742'
      ]
    },
    inventory: {
      'Nude Beige_EU 36': 4,
      'Nude Beige_EU 37': 6,
      'Nude Beige_EU 38': 8,
      'Nude Beige_EU 39': 5,
      'Nude Beige_EU 40': 3,
      'Nude Beige_EU 41': 2
    },
    rating: 4.7,
    reviewCount: 79,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Loafers', 'Beige', 'Office', 'Formal', 'Workwear']
  },


  // ============================================================
  // 11-15. CASUAL
  // ============================================================

  {
    id: 'prod-foot-11',
    name: 'Classic White Low-Top Sneakers',
    category: 'footwear',
    subCategory: 'Sneakers',
    price: 1499,
    originalPrice: 2799,
    description: 'Minimal white low-top sneakers with clean paneling, lace-up fastening, padded collar, and flexible rubber sole.',
    story: 'A wardrobe essential designed for everyday outfits, college, travel, coffee runs, and relaxed weekend dressing.',
    material: 'Synthetic Leather Upper; Padded Insole; Rubber Outsole',
    careInstructions: 'Wipe with a damp cloth and mild sneaker cleaner. Air dry naturally.',
    colors: [
      { name: 'Pure White', hex: '#F7F7F5' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Casual',
    images: [
      'https://shoppingooo.com/cdn/shop/files/2026-07-05T101329.571.jpg?v=1783235630'
    ],
    colorImages: {
      'Pure White': [
        'https://shoppingooo.com/cdn/shop/files/2026-07-05T101329.571.jpg?v=1783235630'
      ]
    },
    inventory: {
      'Pure White_EU 36': 6,
      'Pure White_EU 37': 8,
      'Pure White_EU 38': 10,
      'Pure White_EU 39': 7,
      'Pure White_EU 40': 5,
      'Pure White_EU 41': 3
    },
    rating: 4.7,
    reviewCount: 142,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Sneakers', 'White', 'Casual', 'Everyday', 'Comfort']
  },

  {
    id: 'prod-foot-12',
    name: 'Soft Nude Ballet Flats',
    category: 'footwear',
    subCategory: 'Flats & Loafers',
    price: 1199,
    originalPrice: 2199,
    description: 'Minimal rounded ballet flats in a soft nude finish with a flexible low-profile sole and easy slip-on construction.',
    story: 'Designed for effortless everyday dressing, these flats work equally well with denim, dresses, skirts, and relaxed office looks.',
    material: 'Synthetic Upper; Soft Cushioned Insole; Flexible Rubber Sole',
    careInstructions: 'Wipe clean with a soft damp cloth and let air dry.',
    colors: [
      { name: 'Soft Nude', hex: '#D7B99C' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Casual',
    images: [
      'https://cdn.apexwalkdreampairs.com/cdn/2269/2025/09/05/DREAM-PAIRS-Womens-SoleSimple-Ballerina-Walking-Flats-ShoesNude-9308616-2914.jpg'
    ],
    colorImages: {
      'Soft Nude': [
        'https://cdn.apexwalkdreampairs.com/cdn/2269/2025/09/05/DREAM-PAIRS-Womens-SoleSimple-Ballerina-Walking-Flats-ShoesNude-9308616-2914.jpg'
      ]
    },
    inventory: {
      'Soft Nude_EU 36': 5,
      'Soft Nude_EU 37': 7,
      'Soft Nude_EU 38': 9,
      'Soft Nude_EU 39': 6,
      'Soft Nude_EU 40': 4,
      'Soft Nude_EU 41': 2
    },
    rating: 4.6,
    reviewCount: 97,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Ballet Flats', 'Flats', 'Nude', 'Casual', 'Everyday']
  },

  {
    id: 'prod-foot-13',
    name: 'Blush Pink Everyday Sneakers',
    category: 'footwear',
    subCategory: 'Sneakers',
    price: 1599,
    originalPrice: 2999,
    description: 'Soft blush pink low-top sneakers featuring a clean lace-up profile, cushioned sole, and lightweight everyday construction.',
    story: 'A feminine casual sneaker designed for everyday errands, travel, college, and relaxed weekend outfits.',
    material: 'Synthetic Leather Upper; Foam Cushioned Insole; Rubber Outsole',
    careInstructions: 'Clean with a soft damp cloth and avoid machine washing.',
    colors: [
      { name: 'Blush Pink', hex: '#E8B7BE' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Casual',
    images: [
      'https://img.drz.lazcdn.com/static/bd/p/921900a6c06ab66aa74e8a2b41fbbbf9.jpg_720x720q80.jpg'
    ],
    colorImages: {
      'Blush Pink': [
        'https://img.drz.lazcdn.com/static/bd/p/921900a6c06ab66aa74e8a2b41fbbbf9.jpg_720x720q80.jpg'
      ]
    },
    inventory: {
      'Blush Pink_EU 36': 4,
      'Blush Pink_EU 37': 6,
      'Blush Pink_EU 38': 8,
      'Blush Pink_EU 39': 5,
      'Blush Pink_EU 40': 3,
      'Blush Pink_EU 41': 2
    },
    rating: 4.7,
    reviewCount: 113,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Sneakers', 'Pink', 'Casual', 'Everyday', 'Comfort']
  },

  {
    id: 'prod-foot-14',
    name: 'Tan Adjustable Casual Sandals',
    category: 'footwear',
    subCategory: 'Sandals',
    price: 1299,
    originalPrice: 2399,
    description: 'Minimal tan sandals featuring wide adjustable straps, a comfortable flat sole, and a clean everyday silhouette.',
    story: 'Built for warm-weather dressing, these sandals pair effortlessly with cotton dresses, shorts, linen trousers, and everyday casual outfits.',
    material: 'Synthetic Leather Upper; Cushioned Footbed; Rubber Sole',
    careInstructions: 'Wipe clean with a soft cloth and keep away from prolonged water exposure.',
    colors: [
      { name: 'Tan Brown', hex: '#A96D42' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Casual',
    images: [
      'https://maak-shop.dk/images/TY4%20-%20Tan%20052%20-%20Extra%201-t.jpg'
    ],
    colorImages: {
      'Tan Brown': [
        'https://maak-shop.dk/images/TY4%20-%20Tan%20052%20-%20Extra%201-t.jpg'
      ]
    },
    inventory: {
      'Tan Brown_EU 36': 6,
      'Tan Brown_EU 37': 8,
      'Tan Brown_EU 38': 10,
      'Tan Brown_EU 39': 7,
      'Tan Brown_EU 40': 5,
      'Tan Brown_EU 41': 3
    },
    rating: 4.6,
    reviewCount: 88,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Sandals', 'Tan', 'Casual', 'Summer', 'Comfort']
  },

  {
    id: 'prod-foot-15',
    name: 'Brown Leather Everyday Strappy Sandals',
    category: 'footwear',
    subCategory: 'Sandals',
    price: 1399,
    originalPrice: 2499,
    description: 'Classic brown strappy sandals with an adjustable ankle buckle, cushioned footbed, and low-profile everyday sole.',
    story: 'An easy warm-weather staple designed for city walks, vacations, casual lunches, and relaxed everyday styling.',
    material: 'Leather Upper; Cushioned Footbed; Rubber Outsole',
    careInstructions: 'Wipe with a dry cloth and condition leather occasionally.',
    colors: [
      { name: 'Warm Brown', hex: '#8B5A35' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Casual',
    images: [
      'https://www.naturalizer.ca/blob/product-images/70000/ec/01/02997/ec0102997_pair_large.jpg'
    ],
    colorImages: {
      'Warm Brown': [
        'https://www.naturalizer.ca/blob/product-images/70000/ec/01/02997/ec0102997_pair_large.jpg'
      ]
    },
    inventory: {
      'Warm Brown_EU 36': 5,
      'Warm Brown_EU 37': 7,
      'Warm Brown_EU 38': 9,
      'Warm Brown_EU 39': 6,
      'Warm Brown_EU 40': 4,
      'Warm Brown_EU 41': 2
    },
    rating: 4.8,
    reviewCount: 105,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Sandals', 'Brown', 'Leather', 'Casual', 'Summer']
  },


  // ============================================================
  // 16-20. PARTY
  // ============================================================

  {
  id: 'prod-foot-16',
  name: 'Black Patent Ankle Strap Stiletto Heels',
  category: 'footwear',
  subCategory: 'Heels & Mules',
  price: 1899,
  originalPrice: 3499,
  description: 'Sleek black patent stiletto heels featuring a pointed toe, delicate ankle strap, gold-tone buckle, and glossy finish.',
  story: 'Designed for evening occasions and sophisticated party dressing, this timeless silhouette pairs effortlessly with cocktail dresses, sarees, jumpsuits, and tailored outfits.',
  material: 'Patent Synthetic Upper; Cushioned Footbed; Rubber Outsole',
  careInstructions: 'Wipe the patent surface gently with a soft microfiber cloth. Keep away from moisture and direct heat.',
  colors: [
    { name: 'Patent Black', hex: '#111111' }
  ],
  sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
  occasion: 'Party',

  images: [
    'https://www.onlymaker.com/cdn/shop/files/CD260108A_1_800x.jpg?v=1772777912'
  ],

  colorImages: {
    'Patent Black': [
      'https://www.onlymaker.com/cdn/shop/files/CD260108A_1_800x.jpg?v=1772777912'
    ]
  },

  inventory: {
    'Patent Black_EU 36': 4,
    'Patent Black_EU 37': 6,
    'Patent Black_EU 38': 8,
    'Patent Black_EU 39': 5,
    'Patent Black_EU 40': 3,
    'Patent Black_EU 41': 1
  },

  rating: 4.8,
  reviewCount: 94,
  isNewArrival: true,
  isBestSeller: true,
  fit: 'True to Size',
  tags: [
    'Stiletto',
    'Patent',
    'Black',
    'Ankle Strap',
    'Party',
    'Evening',
    'Heels'
  ]
},

  {
    id: 'prod-foot-17',
    name: 'Metallic Gold Strappy High Heels',
    category: 'footwear',
    subCategory: 'Heels & Mules',
    price: 1999,
    originalPrice: 3799,
    description: 'Glamorous metallic gold high heels with delicate multi-strap detailing, ankle fastening, and a slim stiletto heel.',
    story: 'Made for celebrations and night-out dressing, this sparkling silhouette adds an elegant metallic finish to evening wardrobes.',
    material: 'Metallic Synthetic Upper; Cushioned Insole; TPR Sole',
    careInstructions: 'Wipe gently with a dry microfiber cloth and store separately to prevent scratches.',
    colors: [
      { name: 'Metallic Gold', hex: '#D4AF37' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Party',
    images: [
      'https://img.ltwebstatic.com/images3_spmp/2024/09/16/b0/17264751192a4a16ded7334808b5776b93b7bb8add_thumbnail_750x999.jpg'
    ],
    colorImages: {
      'Metallic Gold': [
        'https://img.ltwebstatic.com/images3_spmp/2024/09/16/b0/17264751192a4a16ded7334808b5776b93b7bb8add_thumbnail_750x999.jpg'
      ]
    },
    inventory: {
      'Metallic Gold_EU 36': 3,
      'Metallic Gold_EU 37': 5,
      'Metallic Gold_EU 38': 7,
      'Metallic Gold_EU 39': 4,
      'Metallic Gold_EU 40': 2,
      'Metallic Gold_EU 41': 1
    },
    rating: 4.8,
    reviewCount: 94,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Heels', 'Gold', 'Metallic', 'Party', 'Stiletto']
  },

  {
    id: 'prod-foot-18',
    name: 'Silver Rhinestone Strappy Heels',
    category: 'footwear',
    subCategory: 'Heels & Mules',
    price: 2199,
    originalPrice: 3999,
    description: 'Elegant silver high heels with crystal-encrusted straps, pointed toe styling, slim stiletto heel, and ankle fastening.',
    story: 'Designed to catch the light at weddings, cocktail parties, receptions, and evening celebrations.',
    material: 'Metallic Synthetic Upper; Rhinestone Detailing; Cushioned Footbed',
    careInstructions: 'Keep away from moisture and handle rhinestone detailing carefully.',
    colors: [
      { name: 'Crystal Silver', hex: '#C7CAD1' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Party',
    images: [
      'https://img.kwcdn.com/product/fancy/e1e91650-41cf-4ba8-a790-68a6b4ee6bce.jpg'
    ],
    colorImages: {
      'Crystal Silver': [
        'https://img.kwcdn.com/product/fancy/e1e91650-41cf-4ba8-a790-68a6b4ee6bce.jpg'
      ]
    },
    inventory: {
      'Crystal Silver_EU 36': 3,
      'Crystal Silver_EU 37': 5,
      'Crystal Silver_EU 38': 7,
      'Crystal Silver_EU 39': 4,
      'Crystal Silver_EU 40': 2,
      'Crystal Silver_EU 41': 1
    },
    rating: 4.9,
    reviewCount: 61,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Heels', 'Silver', 'Rhinestone', 'Party', 'Wedding']
  },

  {
    id: 'prod-foot-19',
    name: 'Blush Pink Rhinestone Bow Pumps',
    category: 'footwear',
    subCategory: 'Heels & Mules',
    price: 2099,
    originalPrice: 3999,
    description: 'Feminine blush pink pointed pumps decorated with sparkling rhinestone ankle detailing and a crystal bow accent.',
    story: 'A statement evening pump designed for weddings, celebrations, parties, and romantic dinner occasions.',
    material: 'Satin-Finish Synthetic Upper; Rhinestone Detailing; Cushioned Insole',
    careInstructions: 'Protect from water and clean lightly with a soft dry cloth.',
    colors: [
      { name: 'Blush Pink', hex: '#E7A8B5' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Party',
    images: [
      'https://img.ltwebstatic.com/gspCenter/goodsImage/2022/11/23/6596207479_1035222/E2DEBA244E728DF2423ACC150474109D_thumbnail_900x.jpg'
    ],
    colorImages: {
      'Blush Pink': [
        'https://img.ltwebstatic.com/gspCenter/goodsImage/2022/11/23/6596207479_1035222/E2DEBA244E728DF2423ACC150474109D_thumbnail_900x.jpg'
      ]
    },
    inventory: {
      'Blush Pink_EU 36': 3,
      'Blush Pink_EU 37': 5,
      'Blush Pink_EU 38': 7,
      'Blush Pink_EU 39': 4,
      'Blush Pink_EU 40': 2,
      'Blush Pink_EU 41': 1
    },
    rating: 4.8,
    reviewCount: 73,
    isNewArrival: true,
    isBestSeller: false,
    fit: 'True to Size',
    tags: ['Pumps', 'Pink', 'Rhinestone', 'Party', 'Wedding']
  },

  {
    id: 'prod-foot-20',
    name: 'Red Glitter Pointed-Toe Stiletto Pumps',
    category: 'footwear',
    subCategory: 'Heels & Mules',
    price: 1999,
    originalPrice: 3699,
    description: 'Bold red pointed-toe pumps featuring a shimmering glitter finish and elegant slim stiletto heel.',
    story: 'Designed to become the focal point of an evening look, these statement pumps bring a dramatic finish to cocktail dresses and party outfits.',
    material: 'Glitter Textile Upper; Cushioned Insole; TPR Outsole',
    careInstructions: 'Avoid water and rough surfaces. Store in a dust bag to protect the glitter finish.',
    colors: [
      { name: 'Ruby Red Glitter', hex: '#C21F39' }
    ],
    sizes: ['EU 36', 'EU 37', 'EU 38', 'EU 39', 'EU 40', 'EU 41'],
    occasion: 'Party',
    images: [
      'https://i5.walmartimages.com/seo/Lauren-Lorraine-Dazzle-Rhinestone-Embellished-Pointed-Toe-Prom-Wedding-Pumps-Red-11_24eb779a-ab6f-4bc7-a2fb-659fa3c8fce6.fc67a58aa194815f0b0be776d28cbcd5.jpeg'
    ],
    colorImages: {
      'Ruby Red Glitter': [
        'https://i5.walmartimages.com/seo/Lauren-Lorraine-Dazzle-Rhinestone-Embellished-Pointed-Toe-Prom-Wedding-Pumps-Red-11_24eb779a-ab6f-4bc7-a2fb-659fa3c8fce6.fc67a58aa194815f0b0be776d28cbcd5.jpeg'
      ]
    },
    inventory: {
      'Ruby Red Glitter_EU 36': 3,
      'Ruby Red Glitter_EU 37': 5,
      'Ruby Red Glitter_EU 38': 7,
      'Ruby Red Glitter_EU 39': 4,
      'Ruby Red Glitter_EU 40': 2,
      'Ruby Red Glitter_EU 41': 1
    },
    rating: 4.7,
    reviewCount: 89,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Pumps', 'Red', 'Glitter', 'Party', 'Stiletto']
  }

];