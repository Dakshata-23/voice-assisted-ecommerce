import { Product } from '../types';

export const APPAREL_PRODUCTS: Product[] = [

  // ============================================================
  // TRADITIONAL & ETHNIC — 5
  // ============================================================

  {
    id: 'prod-app-01',
    name: 'Embroidered Anarkali Kurta Set',
    category: 'women-apparel',
    subCategory: 'Ethnic Sets',
    price: 2499,
    originalPrice: 4999,
    description: 'Flared Anarkali kurta set featuring intricate floral embroidery, matching trousers, and a lightweight dupatta.',
    story: 'A graceful festive silhouette designed for weddings, family celebrations, and traditional gatherings.',
    material: 'Silk Blend; Georgette Dupatta',
    careInstructions: 'Dry clean recommended.',
    colors: [
      { name: 'Ruby Red', hex: '#B5122B' },
      { name: 'Emerald Green', hex: '#155B45' },
      { name: 'Dusty Rose', hex: '#C98F9C' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://assets.myntassets.com/assets/images/2025/APRIL/23/GwTOrz2o_c26bc761e584430cafefa517c3428806.jpg'
    ],
    colorImages: {
      'Ruby Red': [
        'https://assets.myntassets.com/assets/images/2025/APRIL/23/GwTOrz2o_c26bc761e584430cafefa517c3428806.jpg'
      ],
      'Emerald Green': [
        'https://www.shoplibas.com/cdn/shop/files/49789A_1Main.jpg?v=1757144832'
      ],
      'Dusty Rose': [
        'https://assets.myntassets.com/w_412%2Cq_50%2C%2Cdpr_3%2Cfl_progressive%2Cf_webp/assets/images/2024/OCTOBER/7/ow4izoyv_6bdcc4194ea3418ca8936f0f481603c6.jpg'
      ]
    },
    inventory: {
      'Ruby Red_XS': 4, 'Ruby Red_S': 6, 'Ruby Red_M': 8, 'Ruby Red_L': 5, 'Ruby Red_XL': 3,
      'Emerald Green_XS': 3, 'Emerald Green_S': 5, 'Emerald Green_M': 7, 'Emerald Green_L': 4, 'Emerald Green_XL': 2,
      'Dusty Rose_XS': 3, 'Dusty Rose_S': 5, 'Dusty Rose_M': 6, 'Dusty Rose_L': 3, 'Dusty Rose_XL': 2
    },
    rating: 4.8,
    reviewCount: 126,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Anarkali', 'Ethnic', 'Embroidered', 'Festive', 'Wedding']
  },

  {
    id: 'prod-app-02',
    name: 'Banarasi Silk Zari Saree',
    category: 'women-apparel',
    subCategory: 'Sarees',
    price: 2999,
    originalPrice: 5999,
    description: 'Traditional Banarasi-style silk saree featuring intricate zari motifs and a richly woven border.',
    story: 'A timeless Indian wardrobe essential for festive celebrations, weddings, and traditional occasions.',
    material: 'Banarasi Silk Blend; Zari Weave',
    careInstructions: 'Dry clean only. Store folded in muslin.',
    colors: [
      { name: 'Royal Blue', hex: '#087FA5' },
      { name: 'Emerald Green', hex: '#155B45' },
      { name: 'Royal Maroon', hex: '#741F32' }
    ],
    sizes: ['Free Size'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://medias.utsavfashion.com/media/catalog/product/cache/1/image/500x/040ec09b1e35df139433887a97daa66f/b/a/banarasi-saree-in-blue-v1-ssf25467.jpg'
    ],
    colorImages: {
      'Royal Blue': [
        'https://medias.utsavfashion.com/media/catalog/product/cache/1/image/500x/040ec09b1e35df139433887a97daa66f/b/a/banarasi-saree-in-blue-v1-ssf25467.jpg'
      ],
      'Emerald Green': [
        'https://www.cbazaar.com/images/product/green-banarasi-silk-jacquard-zari-saree.jpg'
      ],
      'Royal Maroon': [
        'https://uruhandloom.com/cdn/shop/files/rn-image_picker_lib_temp_6af6fd72-75ff-43f5-940d-a89707c76601.jpg?v=1771789102&width=2048'
      ]
    },
    inventory: {
      'Royal Blue_XS': 3, 'Royal Blue_S': 4, 'Royal Blue_M': 5, 'Royal Blue_L': 3, 'Royal Blue_XL': 2,
      'Emerald Green_XS': 3, 'Emerald Green_S': 5, 'Emerald Green_M': 6, 'Emerald Green_L': 3, 'Emerald Green_XL': 2,
      'Royal Maroon_XS': 2, 'Royal Maroon_S': 4, 'Royal Maroon_M': 5, 'Royal Maroon_L': 3, 'Royal Maroon_XL': 1
    },
    rating: 4.9,
    reviewCount: 98,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'Classic Drape',
    tags: ['Saree', 'Banarasi', 'Silk', 'Zari', 'Wedding', 'Traditional']
  },

  {
    id: 'prod-app-03',
    name: 'Handloom Chanderi Kurta Set',
    category: 'women-apparel',
    subCategory: 'Ethnic Sets',
    price: 2199,
    originalPrice: 3999,
    description: 'Lightweight Chanderi kurta paired with coordinated trousers and a sheer dupatta featuring delicate embroidery.',
    story: 'A refined handloom-inspired set designed for daytime festivities and elegant traditional dressing.',
    material: 'Chanderi Cotton Silk; Organza Dupatta',
    careInstructions: 'Gentle hand wash or dry clean.',
    colors: [
      { name: 'Sage Green', hex: '#8FA37A' },
      { name: 'Ivory Cream', hex: '#F5F0E6' },
      { name: 'Terracotta Rose', hex: '#B85C4B' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://trendytokari.com/cdn/shop/files/EmptyName584.jpg?v=1775468432&width=720'
    ],
    colorImages: {
      'Sage Green': [
        'https://trendytokari.com/cdn/shop/files/EmptyName584.jpg?v=1775468432&width=720'
      ],
      'Ivory Cream': [
        'https://www.azafashions.com/images/Products/415053/1.jpg'
      ],
      'Terracotta Rose': [
        'https://assets.myntassets.com/h_200%2Cw_200%2Cc_fill%2Cg_auto/h_1440%2Cq_100%2Cw_1080/v1/assets/images/29461788/2024/5/10/1a85d7e2-b8a1-41b5-b28c-7d07ce32808b1715355574485VishudhWomenDustyRoseEmbroideredFlaredKurtaPairedWithPantsAn1.jpg'
      ]
    },
    inventory: {
      'Sage Green_XS': 4, 'Sage Green_S': 6, 'Sage Green_M': 8, 'Sage Green_L': 4, 'Sage Green_XL': 2,
      'Ivory Cream_XS': 4, 'Ivory Cream_S': 6, 'Ivory Cream_M': 7, 'Ivory Cream_L': 4, 'Ivory Cream_XL': 2,
      'Terracotta Rose_XS': 3, 'Terracotta Rose_S': 5, 'Terracotta Rose_M': 6, 'Terracotta Rose_L': 3, 'Terracotta Rose_XL': 1
    },
    rating: 4.7,
    reviewCount: 72,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'Relaxed Fit',
    tags: ['Chanderi', 'Kurta Set', 'Handloom', 'Ethnic', 'Festive']
  },

  {
  id: 'prod-app-04',
  name: 'Floral Sharara Kurta Set',
  category: 'women-apparel',
  subCategory: 'Ethnic Sets',
  price: 2199,
  originalPrice: 3999,
  description:
    'Three-piece floral sharara set featuring a printed kurta, flared sharara pants, and a lightweight coordinating dupatta.',
  story:
    'A vibrant festive ensemble that blends traditional Indian silhouettes with fresh floral prints, perfect for celebrations and daytime festivities.',
  material: 'Cotton Blend; Organza Dupatta',
  careInstructions: 'Gentle hand wash or dry clean.',
  colors: [
    { name: 'Pink Floral', hex: '#D9798A' },
    { name: 'Yellow Green', hex: '#C9A52A' },
    { name: 'Green Floral', hex: '#667A55' }
  ],
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  occasion: 'Traditional & Ethnic',

  images: [
    'https://www.pomchajaipur.com/cdn/shop/files/sadabhar-pink-floral-print-cotton-sharara-set-1431544.jpg?v=1755595026&width=720'
  ],

  colorImages: {
    'Pink Floral': [
      'https://www.pomchajaipur.com/cdn/shop/files/sadabhar-pink-floral-print-cotton-sharara-set-1431544.jpg?v=1755595026&width=720'
    ],

    'Yellow Green': [
      'https://labelpurkhin.com/cdn/shop/files/59_2_1920.webp?v=1727178047&width=1920'
    ],

    'Green Floral': [
      'https://roohaniyatjaipur.com/cdn/shop/files/JAGO0017_1.jpg?v=1701609873&width=900'
    ]
  },

  inventory: {
    'Pink Floral_XS': 4,
    'Pink Floral_S': 6,
    'Pink Floral_M': 8,
    'Pink Floral_L': 4,
    'Pink Floral_XL': 2,

    'Yellow Green_XS': 3,
    'Yellow Green_S': 5,
    'Yellow Green_M': 7,
    'Yellow Green_L': 3,
    'Yellow Green_XL': 2,

    'Green Floral_XS': 3,
    'Green Floral_S': 5,
    'Green Floral_M': 6,
    'Green Floral_L': 3,
    'Green Floral_XL': 1
  },

  rating: 4.7,
  reviewCount: 64,
  isNewArrival: true,
  isBestSeller: false,
  fit: 'True to Size',

  tags: [
    'Sharara',
    'Floral',
    'Ethnic',
    'Festive',
    'Kurta Set'
  ]
},

  {
    id: 'prod-app-05',
    name: 'Embroidered Silk Lehenga Set',
    category: 'women-apparel',
    subCategory: 'Lehengas',
    price: 3999,
    originalPrice: 7999,
    description: 'Flared silk lehenga featuring intricate embroidery, matching blouse, and a lightweight bordered dupatta.',
    story: 'A statement ethnic ensemble created for wedding celebrations, receptions, and festive evenings.',
    material: 'Silk Blend; Net Dupatta; Thread & Sequin Embroidery',
    careInstructions: 'Dry clean only.',
    colors: [
      { name: 'Wine Burgundy', hex: '#641D35' },
      { name: 'Olive Green', hex: '#71834B' },
      { name: 'Ruby Red', hex: '#A51C30' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Traditional & Ethnic',
    images: [
      'https://keshavcreations.com/cdn/shop/files/PhotoRoom-20260411-231921_3.png?v=1775931254&width=1080'
    ],
    colorImages: {
      'Wine Burgundy': [
        'https://keshavcreations.com/cdn/shop/files/PhotoRoom-20260411-231921_3.png?v=1775931254&width=1080'
      ],
      'Olive Green': [
        'https://assets.myntassets.com/h_200%2Cw_200%2Cc_fill%2Cg_auto/h_1440%2Cq_75%2Cw_1080/v1/assets/images/2025/NOVEMBER/24/wPCqwPyf_23f66543e1e14b1ca46204824e99b60a.jpg'
      ],
      'Ruby Red': [
        'https://keshavcreations.com/cdn/shop/files/PhotoRoom-20260411-231921_3.png?v=1775931254&width=1080'
      ]
    },
    inventory: {
      'Wine Burgundy_XS': 3, 'Wine Burgundy_S': 5, 'Wine Burgundy_M': 6, 'Wine Burgundy_L': 3, 'Wine Burgundy_XL': 1,
      'Olive Green_XS': 3, 'Olive Green_S': 5, 'Olive Green_M': 7, 'Olive Green_L': 3, 'Olive Green_XL': 2,
      'Ruby Red_XS': 2, 'Ruby Red_S': 4, 'Ruby Red_M': 6, 'Ruby Red_L': 3, 'Ruby Red_XL': 1
    },
    rating: 4.9,
    reviewCount: 83,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Lehenga', 'Silk', 'Wedding', 'Embroidered', 'Festive']
  },


  // ============================================================
  // FORMALS — 5
  // ============================================================

  {
    id: 'prod-app-06',
    name: 'Tailored Double-Breasted Blazer',
    category: 'women-apparel',
    subCategory: 'Jackets & Blazers',
    price: 2999,
    originalPrice: 5499,
    description: 'Structured double-breasted blazer with defined shoulders, tailored waist, and polished button detailing.',
    story: 'Designed as a versatile power-dressing layer for office meetings, presentations, and formal events.',
    material: 'Poly-Viscose Suiting Fabric; Satin Lining',
    careInstructions: 'Dry clean only.',
    colors: [
      { name: 'Midnight Navy', hex: '#1E293B' },
      { name: 'Sand Beige', hex: '#D6C7B2' },
      { name: 'Onyx Black', hex: '#111111' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Formals',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Midnight Navy': [
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Sand Beige': [
        'https://images.unsplash.com/photo-1548624149-f9b1859aa9d0?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Onyx Black': [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Midnight Navy_XS': 4, 'Midnight Navy_S': 6, 'Midnight Navy_M': 7, 'Midnight Navy_L': 4, 'Midnight Navy_XL': 2,
      'Sand Beige_XS': 3, 'Sand Beige_S': 5, 'Sand Beige_M': 6, 'Sand Beige_L': 3, 'Sand Beige_XL': 2,
      'Onyx Black_XS': 5, 'Onyx Black_S': 7, 'Onyx Black_M': 8, 'Onyx Black_L': 4, 'Onyx Black_XL': 2
    },
    rating: 4.8,
    reviewCount: 102,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'Tailored Fit',
    tags: ['Blazer', 'Formal', 'Office', 'Tailored', 'Workwear']
  },

  {
    id: 'prod-app-07',
    name: 'High-Rise Straight Formal Trousers',
    category: 'women-apparel',
    subCategory: 'Pants & Trousers',
    price: 1799,
    originalPrice: 3299,
    description: 'High-rise straight trousers with pressed pleats, clean waistband, and polished tailored finish.',
    story: 'A dependable office essential designed to pair with blazers, shirts, and elegant formal tops.',
    material: 'Poly-Viscose Suiting Blend; Stretch Finish',
    careInstructions: 'Machine wash gentle or dry clean.',
    colors: [
      { name: 'Onyx Black', hex: '#111111' },
      { name: 'Charcoal Grey', hex: '#4A4A4A' },
      { name: 'Sand Beige', hex: '#D6C7B2' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Formals',
    images: [
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Onyx Black': [
        'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Charcoal Grey': [
        'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Sand Beige': [
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Onyx Black_XS': 5, 'Onyx Black_S': 7, 'Onyx Black_M': 8, 'Onyx Black_L': 5, 'Onyx Black_XL': 2,
      'Charcoal Grey_XS': 3, 'Charcoal Grey_S': 5, 'Charcoal Grey_M': 6, 'Charcoal Grey_L': 3, 'Charcoal Grey_XL': 1,
      'Sand Beige_XS': 4, 'Sand Beige_S': 6, 'Sand Beige_M': 7, 'Sand Beige_L': 4, 'Sand Beige_XL': 2
    },
    rating: 4.7,
    reviewCount: 81,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'Tailored Fit',
    tags: ['Trousers', 'Formal', 'Office', 'Tailored', 'Workwear']
  },

  {
    id: 'prod-app-08',
    name: 'Silk Georgette Formal Button-Down Shirt',
    category: 'women-apparel',
    subCategory: 'Tops & Shirts',
    price: 1699,
    originalPrice: 2999,
    description: 'Elegant silk-georgette shirt with a classic collar, concealed button placket, and softly fluid drape.',
    story: 'Designed to sit beautifully beneath tailored blazers while remaining polished enough to wear alone.',
    material: 'Silk Georgette; Pearl-Finish Buttons',
    careInstructions: 'Dry clean recommended.',
    colors: [
      { name: 'Pearl White', hex: '#FDFBF7' },
      { name: 'Powder Blue', hex: '#B8CAD8' },
      { name: 'Midnight Black', hex: '#171717' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Formals',
    images: [
      'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Pearl White': [
        'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Powder Blue': [
        'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Midnight Black': [
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Pearl White_XS': 5, 'Pearl White_S': 7, 'Pearl White_M': 8, 'Pearl White_L': 4, 'Pearl White_XL': 2,
      'Powder Blue_XS': 3, 'Powder Blue_S': 5, 'Powder Blue_M': 6, 'Powder Blue_L': 3, 'Powder Blue_XL': 1,
      'Midnight Black_XS': 4, 'Midnight Black_S': 6, 'Midnight Black_M': 7, 'Midnight Black_L': 4, 'Midnight Black_XL': 2
    },
    rating: 4.8,
    reviewCount: 69,
    isNewArrival: true,
    isBestSeller: false,
    fit: 'Regular Fit',
    tags: ['Shirt', 'Silk', 'Formal', 'Office', 'Workwear']
  },

  {
  id: 'prod-app-09',
  name: 'Structured Blazer Midi Dress',
  category: 'women-apparel',
  subCategory: 'Dresses',
  price: 2499,
  originalPrice: 4499,

  description:
    'Structured blazer midi dress featuring a tailored silhouette, notch lapels, long sleeves, button detailing, and an elegant midi-length finish.',

  story:
    'A sophisticated one-piece alternative to traditional office suiting, designed for meetings, presentations, formal dinners, and polished professional occasions.',

  material: 'Tailored Stretch-Blend Fabric',

  careInstructions:
    'Dry clean recommended.',

  colors: [
    { name: 'Pearl White', hex: '#F7F5EF' },
    { name: 'Navy Blue', hex: '#172554' }
  ],

  sizes: ['S', 'M', 'L', 'XL', '2XL'],

  occasion: 'Formals',

  images: [
    'https://www.ruth-eliza.com/cdn/shop/files/Mira_Blazer_Midi_Dress___Tailored_Stretch-Blend_Fabric__Formal_5.jpg?v=1779850843'
  ],

  colorImages: {
    'Pearl White': [
      'https://www.ruth-eliza.com/cdn/shop/files/Mira_Blazer_Midi_Dress___Tailored_Stretch-Blend_Fabric__Long_Sleeve__Formal_0.jpg?v=1779850843'
    ],

    'Navy Blue': [
      'https://www.ruth-eliza.com/cdn/shop/files/Mira_Blazer_Midi_Dress___Tailored_Stretch-Blend_Fabric__Formal_5.jpg?v=1779850843'
    ]
  },

  inventory: {
    'Pearl White_S': 4,
    'Pearl White_M': 6,
    'Pearl White_L': 5,
    'Pearl White_XL': 3,
    'Pearl White_2XL': 2,

    'Navy Blue_S': 4,
    'Navy Blue_M': 7,
    'Navy Blue_L': 5,
    'Navy Blue_XL': 3,
    'Navy Blue_2XL': 2
  },

  rating: 4.8,
  reviewCount: 94,

  isNewArrival: true,
  isBestSeller: true,

  fit: 'Tailored Fit',

  tags: [
    'Blazer Dress',
    'Midi Dress',
    'Formal',
    'Office',
    'Tailored',
    'Workwear'
  ]
},
  {
    id: 'prod-app-10',
    name: 'Cotton Gabardine Formal Trench Coat',
    category: 'women-apparel',
    subCategory: 'Outerwear',
    price: 2999,
    originalPrice: 5499,
    description: 'Classic double-breasted trench coat featuring storm flaps, waist belt, structured shoulders, and polished hardware.',
    story: 'A timeless formal outer layer designed to bring structure to workwear and smart city dressing.',
    material: 'Cotton Gabardine; Satin Lining',
    careInstructions: 'Dry clean only.',
    colors: [
      { name: 'Honey Khaki', hex: '#C2A378' },
      { name: 'Storm Grey', hex: '#63676B' },
      { name: 'Pitch Black', hex: '#141414' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Formals',
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Honey Khaki': [
        'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Storm Grey': [
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Pitch Black': [
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Honey Khaki_XS': 3, 'Honey Khaki_S': 5, 'Honey Khaki_M': 6, 'Honey Khaki_L': 3, 'Honey Khaki_XL': 2,
      'Storm Grey_XS': 2, 'Storm Grey_S': 4, 'Storm Grey_M': 5, 'Storm Grey_L': 2, 'Storm Grey_XL': 1,
      'Pitch Black_XS': 4, 'Pitch Black_S': 6, 'Pitch Black_M': 7, 'Pitch Black_L': 4, 'Pitch Black_XL': 2
    },
    rating: 4.8,
    reviewCount: 87,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'Relaxed Fit',
    tags: ['Trench Coat', 'Formal', 'Outerwear', 'Classic', 'Workwear']
  },


  // ============================================================
  // CASUAL — 5
  // ============================================================

  {
    id: 'prod-app-11',
    name: 'Oversized Organic Cotton Poplin Shirt',
    category: 'women-apparel',
    subCategory: 'Tops & Shirts',
    price: 1299,
    originalPrice: 2499,
    description: 'Relaxed oversized cotton poplin shirt with dropped shoulders, long cuffs, and curved hem.',
    story: 'A versatile everyday shirt designed for denim, trousers, shorts, and layered casual looks.',
    material: 'Organic Cotton Poplin',
    careInstructions: 'Machine wash cold. Hang dry.',
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Sky Blue', hex: '#A4C3D2' },
      { name: 'Sage Green', hex: '#8FA37A' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Optic White': [
        'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Sky Blue': [
        'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Sage Green': [
        'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Optic White_XS': 6, 'Optic White_S': 9, 'Optic White_M': 10, 'Optic White_L': 6, 'Optic White_XL': 4,
      'Sky Blue_XS': 4, 'Sky Blue_S': 6, 'Sky Blue_M': 7, 'Sky Blue_L': 4, 'Sky Blue_XL': 2,
      'Sage Green_XS': 3, 'Sage Green_S': 5, 'Sage Green_M': 7, 'Sage Green_L': 4, 'Sage Green_XL': 2
    },
    rating: 4.8,
    reviewCount: 121,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'Oversized Fit',
    tags: ['Cotton', 'Shirt', 'Casual', 'Oversized', 'Everyday']
  },

  {
    id: 'prod-app-12',
    name: 'High-Rise Straight-Leg Denim Jeans',
    category: 'women-apparel',
    subCategory: 'Jeans',
    price: 1499,
    originalPrice: 2799,
    description: 'High-rise straight-leg jeans with classic five-pocket construction and comfortable everyday stretch.',
    story: 'A dependable denim essential designed to work with everything from oversized shirts to fitted tops.',
    material: 'Cotton Denim; Stretch Elastane',
    careInstructions: 'Machine wash cold inside out.',
    colors: [
      { name: 'Light Wash Blue', hex: '#8BA9C4' },
      { name: 'Classic Indigo', hex: '#304C6E' },
      { name: 'Washed Black', hex: '#292929' }
    ],
    sizes: ['26', '28', '30', '32', '34'],
    occasion: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Light Wash Blue': [
        'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Classic Indigo': [
        'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Washed Black': [
        'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Light Wash Blue_26': 6, 'Light Wash Blue_28': 8, 'Light Wash Blue_30': 10, 'Light Wash Blue_32': 7, 'Light Wash Blue_34': 4,
      'Classic Indigo_26': 4, 'Classic Indigo_28': 6, 'Classic Indigo_30': 8, 'Classic Indigo_32': 5, 'Classic Indigo_34': 3,
      'Washed Black_26': 4, 'Washed Black_28': 6, 'Washed Black_30': 7, 'Washed Black_32': 5, 'Washed Black_34': 2
    },
    rating: 4.7,
    reviewCount: 156,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'Straight Fit',
    tags: ['Jeans', 'Denim', 'Casual', 'High Rise', 'Everyday']
  },

  {
    id: 'prod-app-13',
    name: 'Cotton Fit-and-Flare Midi Dress',
    category: 'women-apparel',
    subCategory: 'Dresses',
    price: 1599,
    originalPrice: 2999,
    description: 'Easy cotton midi dress featuring a fitted bodice, softly flared skirt, short sleeves, and practical side pockets.',
    story: 'Designed for everyday comfort while retaining a polished feminine silhouette.',
    material: 'Cotton Poplin',
    careInstructions: 'Machine wash cold.',
    colors: [
      { name: 'Navy Blue', hex: '#1E3A5F' },
      { name: 'Coral Pink', hex: '#D9797C' },
      { name: 'Olive Green', hex: '#65734F' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Navy Blue': [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Coral Pink': [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Olive Green': [
        'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Navy Blue_XS': 5, 'Navy Blue_S': 7, 'Navy Blue_M': 8, 'Navy Blue_L': 5, 'Navy Blue_XL': 3,
      'Coral Pink_XS': 4, 'Coral Pink_S': 6, 'Coral Pink_M': 7, 'Coral Pink_L': 4, 'Coral Pink_XL': 2,
      'Olive Green_XS': 3, 'Olive Green_S': 5, 'Olive Green_M': 6, 'Olive Green_L': 3, 'Olive Green_XL': 1
    },
    rating: 4.7,
    reviewCount: 92,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'Regular Fit',
    tags: ['Midi Dress', 'Cotton', 'Casual', 'Everyday', 'Summer']
  },

  {
    id: 'prod-app-14',
    name: 'Ribbed Knit Top & Wide-Leg Pants Set',
    category: 'women-apparel',
    subCategory: 'Co-ord Sets',
    price: 1899,
    originalPrice: 3499,
    description: 'Comfortable ribbed knit top paired with relaxed wide-leg trousers for an effortless coordinated everyday look.',
    story: 'A minimal co-ord designed for travel days, coffee runs, casual lunches, and relaxed weekends.',
    material: 'Soft Ribbed Knit; Cotton-Viscose Blend',
    careInstructions: 'Machine wash cold on gentle cycle.',
    colors: [
      { name: 'Mocha Brown', hex: '#80624C' },
      { name: 'Stone Beige', hex: '#C9BBA6' },
      { name: 'Charcoal Grey', hex: '#505050' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Mocha Brown': [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Stone Beige': [
        'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Charcoal Grey': [
        'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Mocha Brown_XS': 4, 'Mocha Brown_S': 6, 'Mocha Brown_M': 8, 'Mocha Brown_L': 4, 'Mocha Brown_XL': 2,
      'Stone Beige_XS': 3, 'Stone Beige_S': 5, 'Stone Beige_M': 7, 'Stone Beige_L': 3, 'Stone Beige_XL': 2,
      'Charcoal Grey_XS': 4, 'Charcoal Grey_S': 6, 'Charcoal Grey_M': 7, 'Charcoal Grey_L': 4, 'Charcoal Grey_XL': 2
    },
    rating: 4.6,
    reviewCount: 67,
    isNewArrival: true,
    isBestSeller: false,
    fit: 'Relaxed Fit',
    tags: ['Co-ord', 'Knitwear', 'Casual', 'Wide Leg', 'Comfort']
  },

  {
    id: 'prod-app-15',
    name: 'Relaxed Linen Co-ord Set',
    category: 'women-apparel',
    subCategory: 'Co-ord Sets',
    price: 1999,
    originalPrice: 3699,
    description: 'Relaxed linen shirt paired with matching wide-leg trousers for a lightweight coordinated everyday outfit.',
    story: 'Inspired by effortless resort styling but designed to work just as well for everyday city dressing.',
    material: 'European Flax Linen',
    careInstructions: 'Machine wash cold. Hang dry.',
    colors: [
      { name: 'Sea Salt White', hex: '#FAFAF7' },
      { name: 'Sage Olive', hex: '#6E7F6B' },
      { name: 'Terracotta Coral', hex: '#C2705D' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Casual',
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Sea Salt White': [
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Sage Olive': [
        'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Terracotta Coral': [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Sea Salt White_XS': 4, 'Sea Salt White_S': 6, 'Sea Salt White_M': 7, 'Sea Salt White_L': 4, 'Sea Salt White_XL': 2,
      'Sage Olive_XS': 3, 'Sage Olive_S': 5, 'Sage Olive_M': 6, 'Sage Olive_L': 3, 'Sage Olive_XL': 1,
      'Terracotta Coral_XS': 3, 'Terracotta Coral_S': 4, 'Terracotta Coral_M': 5, 'Terracotta Coral_L': 2, 'Terracotta Coral_XL': 1
    },
    rating: 4.8,
    reviewCount: 84,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'Relaxed Fit',
    tags: ['Linen', 'Co-ord', 'Casual', 'Summer', 'Everyday']
  },


  // ============================================================
  // PARTY — 5
  // ============================================================

  {
    id: 'prod-app-16',
    name: 'Silk Bias-Cut Slip Midi Dress',
    category: 'women-apparel',
    subCategory: 'Dresses',
    price: 2799,
    originalPrice: 4999,
    description: 'Elegant bias-cut midi dress crafted with a fluid drape, delicate straps, and softly shaped neckline.',
    story: 'A refined evening silhouette designed for cocktail parties, date nights, receptions, and celebrations.',
    material: 'Silk Satin',
    careInstructions: 'Dry clean only.',
    colors: [
      { name: 'Champagne Gold', hex: '#E8D5B5' },
      { name: 'Midnight Noir', hex: '#1C1B1F' },
      { name: 'Ruby Merlot', hex: '#681B2B' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Party',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Champagne Gold': [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Midnight Noir': [
        'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Ruby Merlot': [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Champagne Gold_XS': 4, 'Champagne Gold_S': 6, 'Champagne Gold_M': 7, 'Champagne Gold_L': 4, 'Champagne Gold_XL': 2,
      'Midnight Noir_XS': 4, 'Midnight Noir_S': 7, 'Midnight Noir_M': 8, 'Midnight Noir_L': 4, 'Midnight Noir_XL': 2,
      'Ruby Merlot_XS': 3, 'Ruby Merlot_S': 5, 'Ruby Merlot_M': 6, 'Ruby Merlot_L': 3, 'Ruby Merlot_XL': 1
    },
    rating: 4.9,
    reviewCount: 128,
    isNewArrival: false,
    isBestSeller: true,
    fit: 'True to Size',
    tags: ['Silk', 'Party', 'Slip Dress', 'Cocktail', 'Evening']
  },

  {
    id: 'prod-app-17',
    name: 'Velvet Column Evening Gown',
    category: 'women-apparel',
    subCategory: 'Dresses',
    price: 3499,
    originalPrice: 6499,
    description: 'Floor-length velvet column gown featuring a sculpted silhouette, elegant neckline, and subtle train.',
    story: 'Designed for gala evenings, receptions, cocktail events, and sophisticated winter parties.',
    material: 'Silk-Blend Velvet',
    careInstructions: 'Specialist dry clean only.',
    colors: [
      { name: 'Midnight Emerald', hex: '#0F382A' },
      { name: 'Bordeaux Wine', hex: '#58111A' },
      { name: 'Caviar Black', hex: '#141414' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Party',
    images: [
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Midnight Emerald': [
        'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Bordeaux Wine': [
        'https://images.unsplash.com/photo-1568252542512-9fe8fe9c87bb?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Caviar Black': [
        'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Midnight Emerald_XS': 3, 'Midnight Emerald_S': 5, 'Midnight Emerald_M': 6, 'Midnight Emerald_L': 3, 'Midnight Emerald_XL': 1,
      'Bordeaux Wine_XS': 3, 'Bordeaux Wine_S': 5, 'Bordeaux Wine_M': 6, 'Bordeaux Wine_L': 3, 'Bordeaux Wine_XL': 1,
      'Caviar Black_XS': 4, 'Caviar Black_S': 6, 'Caviar Black_M': 7, 'Caviar Black_L': 4, 'Caviar Black_XL': 2
    },
    rating: 4.9,
    reviewCount: 91,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'Tailored Fit',
    tags: ['Velvet', 'Party', 'Evening Gown', 'Gala', 'Wedding']
  },

  {
    id: 'prod-app-18',
    name: 'Sequin Embellished Bodycon Midi Dress',
    category: 'women-apparel',
    subCategory: 'Dresses',
    price: 2499,
    originalPrice: 4999,
    description: 'Figure-skimming midi dress covered with delicate sequins and finished with a refined square neckline.',
    story: 'A glamorous statement dress designed to catch the light at parties, cocktail evenings, and celebrations.',
    material: 'Sequin Mesh; Polyester Lining',
    careInstructions: 'Dry clean only. Store inside out.',
    colors: [
      { name: 'Jet Black', hex: '#101010' },
      { name: 'Champagne Gold', hex: '#D7B96A' },
      { name: 'Ruby Red', hex: '#A51E2C' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Party',
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Jet Black': [
        'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Champagne Gold': [
        'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Ruby Red': [
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Jet Black_XS': 4, 'Jet Black_S': 6, 'Jet Black_M': 8, 'Jet Black_L': 4, 'Jet Black_XL': 2,
      'Champagne Gold_XS': 3, 'Champagne Gold_S': 5, 'Champagne Gold_M': 7, 'Champagne Gold_L': 3, 'Champagne Gold_XL': 1,
      'Ruby Red_XS': 3, 'Ruby Red_S': 5, 'Ruby Red_M': 6, 'Ruby Red_L': 3, 'Ruby Red_XL': 1
    },
    rating: 4.8,
    reviewCount: 73,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'Bodycon Fit',
    tags: ['Sequin', 'Party', 'Bodycon', 'Midi', 'Evening']
  },

  {
    id: 'prod-app-19',
    name: 'Satin Cowl-Neck Slip Dress',
    category: 'women-apparel',
    subCategory: 'Dresses',
    price: 2299,
    originalPrice: 4299,
    description: 'Fluid satin slip dress featuring a soft cowl neckline, adjustable straps, and elegant midi length.',
    story: 'A sophisticated party staple that transitions effortlessly from dinner dates to evening celebrations.',
    material: 'Satin Crepe',
    careInstructions: 'Hand wash cold or dry clean.',
    colors: [
      { name: 'Blush Pink', hex: '#D9A1AC' },
      { name: 'Midnight Black', hex: '#171717' },
      { name: 'Emerald Green', hex: '#17543F' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Party',
    images: [
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Blush Pink': [
        'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Midnight Black': [
        'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Emerald Green': [
        'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Blush Pink_XS': 4, 'Blush Pink_S': 6, 'Blush Pink_M': 7, 'Blush Pink_L': 4, 'Blush Pink_XL': 2,
      'Midnight Black_XS': 4, 'Midnight Black_S': 7, 'Midnight Black_M': 8, 'Midnight Black_L': 4, 'Midnight Black_XL': 2,
      'Emerald Green_XS': 3, 'Emerald Green_S': 5, 'Emerald Green_M': 6, 'Emerald Green_L': 3, 'Emerald Green_XL': 1
    },
    rating: 4.8,
    reviewCount: 87,
    isNewArrival: true,
    isBestSeller: true,
    fit: 'Slim Fit',
    tags: ['Satin', 'Cowl Neck', 'Party', 'Slip Dress', 'Evening']
  },

  {
    id: 'prod-app-20',
    name: 'Metallic One-Shoulder Evening Dress',
    category: 'women-apparel',
    subCategory: 'Dresses',
    price: 2699,
    originalPrice: 4999,
    description: 'Statement one-shoulder evening dress with a shimmering metallic finish, fitted waist, and elegant midi hem.',
    story: 'Designed for celebrations where you want a polished statement without heavy embellishment.',
    material: 'Metallic Jersey; Stretch Lining',
    careInstructions: 'Hand wash cold. Do not iron directly over metallic finish.',
    colors: [
      { name: 'Silver Metallic', hex: '#B9BDC5' },
      { name: 'Rose Gold', hex: '#C99088' },
      { name: 'Bronze Metallic', hex: '#9B704B' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    occasion: 'Party',
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&fm=webp&w=1000&q=80'
    ],
    colorImages: {
      'Silver Metallic': [
        'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Rose Gold': [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ],
      'Bronze Metallic': [
        'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&fm=webp&w=1000&q=80'
      ]
    },
    inventory: {
      'Silver Metallic_XS': 3, 'Silver Metallic_S': 5, 'Silver Metallic_M': 7, 'Silver Metallic_L': 3, 'Silver Metallic_XL': 1,
      'Rose Gold_XS': 3, 'Rose Gold_S': 5, 'Rose Gold_M': 6, 'Rose Gold_L': 3, 'Rose Gold_XL': 1,
      'Bronze Metallic_XS': 2, 'Bronze Metallic_S': 4, 'Bronze Metallic_M': 6, 'Bronze Metallic_L': 3, 'Bronze Metallic_XL': 1
    },
    rating: 4.7,
    reviewCount: 62,
    isNewArrival: true,
    isBestSeller: false,
    fit: 'Fitted',
    tags: ['Metallic', 'Party', 'One Shoulder', 'Evening', 'Statement']
  }

];