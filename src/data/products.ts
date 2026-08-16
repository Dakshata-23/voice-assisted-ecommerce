import { Product } from '../types';
import { APPAREL_PRODUCTS } from './apparel';
import { FOOTWEAR_PRODUCTS } from './footwear';

export const INITIAL_PRODUCTS: Product[] = [
  ...APPAREL_PRODUCTS,
  ...FOOTWEAR_PRODUCTS
];

export const CATEGORIES_CONFIG = [
  {
    id: 'all',
    name: 'All Creations',
    subtitle: 'Explore the full luxury collection across occasions and fine materials',
    count: INITIAL_PRODUCTS.length
  },
  {
    id: 'women-apparel',
    name: 'Apparel',
    subtitle: 'Silk anarkalis, bias midi dresses, tailored blazers, trousers & cashmere',
    count: INITIAL_PRODUCTS.filter(p => p.category === 'women-apparel').length
  },
  {
    id: 'footwear',
    name: 'Footwear',
    subtitle: 'Zardozi mojaris, Tuscan mules, calfskin loafers, strappy heels & boots',
    count: INITIAL_PRODUCTS.filter(p => p.category === 'footwear').length
  }
];

export const OCCASIONS_LIST = [
  'Traditional & Ethnic',
  'Casual',
  'Formals',
  'Party',
  'Resort & Vacation',
  'Daily Elegance'
] as const;

export const MATERIALS_LIST = [
  'Mulberry Silk',
  'Organic Cotton',
  'European Flax Linen',
  'Virgin Wool',
  'Mongolian Cashmere',
  'Italian Nappa Leather',
  '18K Gold Vermeil',
  'Silk Velvet'
];
