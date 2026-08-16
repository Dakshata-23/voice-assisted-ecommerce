export type ProductCategory = 'all' | 'women-apparel' | 'footwear';

export type ProductOccasion = 
  | 'Traditional & Ethnic'
  | 'Casual'
  | 'Formals'
  | 'Party'
  | 'Resort & Vacation'
  | 'Daily Elegance';

export interface ProductColor {
  name: string;
  hex: string;
  imageIndex?: number;
  images?: string[];
}

export interface Product {
  id: string;
  name: string;
  category: 'women-apparel' | 'footwear';
  subCategory: string;
  price: number;
  originalPrice?: number;
  description: string;
  story: string;
  material: string;
  careInstructions: string;
  colors: ProductColor[];
  sizes: string[];
  occasion: ProductOccasion;
  images: string[];
  colorImages?: Record<string, string[]>;
  inventory: Record<string, number>; // key: `${colorName}_${size}`
  rating: number;
  reviewCount: number;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  fit: 'True to Size' | 'Relaxed Fit' | 'Tailored Fit' | 'Regular Fit' | 'Classic Drape' | 'Oversized Fit' | 'Straight Fit' | 'Bodycon Fit' | 'Slim Fit' | 'Fitted' | string;
  tags: string[];
}

export interface CartItem {
  id: string; // unique item composite key: productId + color + size
  product: Product;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
  unitPrice: number;
}

export interface Address {
  id: string;
  fullName: string;
  street: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  phone: string;
  isDefault?: boolean;
}

export interface SavedPaymentMethod {
  id: string;
  type: 'card' | 'gpay' | 'applepay' | 'klarna' | 'paypal';
  cardHolder?: string;
  last4?: string;
  expiry?: string;
  brand?: 'visa' | 'mastercard' | 'amex' | 'discover';
  isDefault?: boolean;
}

export interface UserPreferences {
  favoriteOccasions: string[];
  favoriteMaterials: string[];
  favoriteColors: string[];
  preferredSizes: {
    apparel?: string;
    footwear?: string;
  };
  preferredSize?: string;
  preferredShoeSize?: string;
  colorPalette?: string[];
  newsletterSubscribed: boolean;
}

export interface BrowsingRecord {
  productId: string;
  timestamp: number;
  category: string;
  occasion: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isGoogleUser: boolean;
  joinedDate: string;
  createdAt?: string;
  preferences: UserPreferences;
  browsingHistory: BrowsingRecord[];
  savedAddresses: Address[];
  savedPaymentMethods: SavedPaymentMethod[];
  wishlist: string[]; // product IDs
}

export type OrderStatus = 'placed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderTimelineItem {
  title: string;
  date: string;
  completed: boolean;
  description: string;
}

export interface Order {
  id: string;
  orderNumber?: string;
  date: string;
  createdAt?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  shippingCost?: number;
  tax: number;
  total: number;
  status: OrderStatus;
  shippingAddress: Address;
  deliveryMethod: 'standard' | 'express' | 'same_day';
  paymentMethod: {
    type: 'card' | 'gpay' | 'applepay' | 'klarna' | 'paypal';
    last4?: string;
    providerName: string;
  };
  trackingNumber: string;
  carrier: string;
  estimatedDelivery: string;
  timeline: OrderTimelineItem[];
}

export interface FilterState {
  category: ProductCategory;
  subCategory: string;
  occasions: string[];
  materials: string[];
  colors: string[];
  sizes: string[];
  minPrice: number;
  maxPrice: number;
  inStockOnly: boolean;
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'rating';
  searchQuery: string;
}

export interface AIStylistRecommendation {
  headline: string;
  curatorNote: string;
  recommendedProductIds: string[];
  styleTips: string[];
  suggestedOccasion: string;
  colorPaletteReasoning: string;
}
