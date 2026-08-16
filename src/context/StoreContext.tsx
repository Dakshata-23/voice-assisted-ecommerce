import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Product,
  CartItem,
  UserProfile,
  Order,
  FilterState,
  ProductCategory,
  Address,
  SavedPaymentMethod,
  UserPreferences,
  AIStylistRecommendation
} from '../types';
import { INITIAL_PRODUCTS } from '../data/products';

interface StoreContextType {
  products: Product[];
  filteredProducts: Product[];
  cart: CartItem[];
  user: UserProfile | null;
  orders: Order[];
  filters: FilterState;
  selectedProduct: Product | null;
  quickViewProduct: Product | null;
  activeView: 'shop' | 'product-detail' | 'checkout' | 'dashboard' | 'order-confirmation';
  isCartOpen: boolean;
  isAuthModalOpen: boolean;
  isStylistModalOpen: boolean;
  isVoiceAssistantOpen: boolean;
  isMobileMenuOpen: boolean;
  lastConfirmedOrder: Order | null;
  currentOrder: Order | null;
  aiRecommendation: AIStylistRecommendation | null;
  isLoadingAI: boolean;
  appliedPromoCode: { code: string; discountPercent?: number; discountAmount?: number } | null;
  selectedVariantData: { color?: string; size?: string } | null;
  
  // Actions
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  setActiveView: (view: 'shop' | 'product-detail' | 'checkout' | 'dashboard' | 'order-confirmation') => void;
  setSelectedProduct: (product: Product | null) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsAuthModalOpen: (open: boolean) => void;
  setIsStylistModalOpen: (open: boolean) => void;
  setIsVoiceAssistantOpen: (open: boolean) => void;
  setIsMobileMenuOpen: (open: boolean) => void;
  setCurrentOrder: (order: Order | null) => void;
  setSelectedVariantData: (data: { color?: string; size?: string } | null) => void;
  
  // Cart operations
  addToCart: (product: Product, selectedColor: string, selectedSize: string, quantity?: number) => boolean;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, newQuantity: number) => boolean;
  clearCart: () => void;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  getCartSubtotal: () => number;
  getCartDiscount: () => number;
  getCartTotal: (shippingFee?: number) => number;
  
  // Inventory check
  getAvailableStock: (productId: string, color: string, size: string) => number;
  
  // User and Auth
  loginWithGoogle: (customData?: Partial<UserProfile>) => void;
  logout: () => void;
  updateUserPreferences: (prefs: Partial<UserPreferences>) => void;
  addSavedAddress: (address: Omit<Address, 'id'>) => void;
  toggleWishlist: (productId: string) => void;
  recordProductView: (product: Product) => void;
  
  // Checkout & Orders
  placeOrder: (orderPayload: {
    shippingAddress: Address;
    deliveryMethod: 'standard' | 'express' | 'same_day';
    paymentMethod: {
      type: 'card' | 'gpay' | 'applepay' | 'klarna' | 'paypal';
      last4?: string;
      providerName: string;
    };
  }) => Promise<Order>;
  cancelOrder: (orderId: string) => void;
  
  // AI Stylist
  fetchAIRecommendations: (customOccasion?: string) => Promise<void>;
  applyFiltersFromAI: (occasion?: string, category?: string, color?: string) => number;
}

const DEFAULT_FILTERS: FilterState = {
  category: 'all',
  subCategory: 'all',
  occasions: [],
  materials: [],
  colors: [],
  sizes: [],
  minPrice: 0,
  maxPrice: 5000,
  inStockOnly: false,
  sortBy: 'featured',
  searchQuery: ''
};

const DEFAULT_GUEST_PREFERENCES: UserPreferences = {
  favoriteOccasions: ['Traditional & Ethnic', 'Party', 'Formals'],
  favoriteMaterials: ['Mulberry Silk', 'Mongolian Cashmere', '18K Gold Vermeil'],
  favoriteColors: ['Champagne Gold', 'Royal Crimson', 'Midnight Noir'],
  preferredSizes: { apparel: 'S', footwear: 'EU 38' },
  newsletterSubscribed: true
};

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Local storage hydrations with guaranteed fresh imagery from INITIAL_PRODUCTS
  const [products, setProducts] = useState<Product[]>(() => {
    // Clear any obsolete v1-v11 local storage that contained old cached data
    try {
      localStorage.removeItem('aura_products_catalog_v11');
      localStorage.removeItem('aura_products_catalog_v10');
      localStorage.removeItem('aura_products_catalog_v9');
      localStorage.removeItem('aura_products_catalog_v8');
      localStorage.removeItem('aura_products_catalog_v7');
      localStorage.removeItem('aura_products_catalog_v6');
      localStorage.removeItem('aura_products_catalog_v5');
    } catch {
      // Ignore
    }

    const saved = localStorage.getItem('aura_products_catalog_v12');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length >= INITIAL_PRODUCTS.length) {
          // Always map with INITIAL_PRODUCTS to guarantee fresh product titles, images & color maps
          return INITIAL_PRODUCTS.map(initialP => {
            const savedP = parsed.find((p: Product) => p.id === initialP.id);
            if (savedP && savedP.inventory) {
              return { ...initialP, inventory: savedP.inventory };
            }
            return initialP;
          });
        }
      } catch {
        // Fallback
      }
    }
    return INITIAL_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('aura_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('aura_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('aura_orders');
    return saved ? JSON.parse(saved) : [
      {
        id: 'AURA-84920',
        date: new Date(Date.now() - 3600000 * 48).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: [
          {
            id: 'prod-app-01_Champagne Gold_S',
            product: INITIAL_PRODUCTS[0],
            selectedColor: 'Champagne Gold',
            selectedSize: 'S',
            quantity: 1,
            unitPrice: 285
          },
          {
            id: 'prod-acc-02_Warm 18K Gold_One Size',
            product: INITIAL_PRODUCTS[5] || INITIAL_PRODUCTS[0],
            selectedColor: 'Warm 18K Gold',
            selectedSize: 'One Size',
            quantity: 1,
            unitPrice: 185
          }
        ],
        subtotal: 470,
        discount: 47,
        shippingFee: 0,
        tax: 38.07,
        total: 461.07,
        status: 'shipped',
        shippingAddress: {
          id: 'addr-1',
          fullName: 'Dakshata Shukla',
          street: '742 Evergreen Terrace',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94107',
          country: 'United States',
          phone: '+1 (555) 234-5678',
          isDefault: true
        },
        deliveryMethod: 'standard',
        paymentMethod: {
          type: 'gpay',
          providerName: 'Google Pay (Visa •••• 4242)'
        },
        trackingNumber: '1Z9999999999999999',
        carrier: 'FedEx Express White Glove',
        estimatedDelivery: new Date(Date.now() + 3600000 * 24).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        timeline: [
          { title: 'Order Confirmed', date: '2 days ago', completed: true, description: 'Order verified and securely authorized.' },
          { title: 'Artisanal Preparation', date: 'Yesterday at 10:30 AM', completed: true, description: 'Inspected and wrapped in signature silk dust packaging.' },
          { title: 'In Transit with Courier', date: 'Today at 6:15 AM', completed: true, description: 'Departed regional distribution hub in San Francisco.' },
          { title: 'Delivered', date: 'Tomorrow by 4:00 PM', completed: false, description: 'Expected delivery directly to your doorstep.' }
        ]
      }
    ];
  });

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [activeView, setActiveView] = useState<'shop' | 'product-detail' | 'checkout' | 'dashboard' | 'order-confirmation'>('shop');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isStylistModalOpen, setIsStylistModalOpen] = useState<boolean>(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [lastConfirmedOrder, setLastConfirmedOrder] = useState<Order | null>(null);
  const [appliedPromoCode, setAppliedPromoCode] = useState<{ code: string; discountPercent?: number; discountAmount?: number } | null>(null);
  const [aiRecommendation, setAiRecommendation] = useState<AIStylistRecommendation | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState<boolean>(false);
  const [selectedVariantData, setSelectedVariantData] = useState<{ color?: string; size?: string } | null>(null);

  // Compute filtered & sorted products catalog
  const filteredProducts = React.useMemo(() => {
    return products.filter(product => {
      // Category filter
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }
      // Subcategory filter
      if (filters.subCategory && filters.subCategory !== 'all' && product.subCategory !== filters.subCategory) {
        return false;
      }
      // Occasions filter
      if (filters.occasions && filters.occasions.length > 0) {
        if (!filters.occasions.includes(product.occasion)) {
          return false;
        }
      }
      // Materials filter
      if (filters.materials && filters.materials.length > 0) {
        const matchesMaterial = filters.materials.some(mat =>
          product.material.toLowerCase().includes(mat.toLowerCase())
        );
        if (!matchesMaterial) return false;
      }
      // Colors filter
      if (filters.colors && filters.colors.length > 0) {
        const matchesColor = product.colors.some(c => filters.colors.includes(c.name));
        if (!matchesColor) return false;
      }
      // Sizes filter
      if (filters.sizes && filters.sizes.length > 0) {
        const matchesSize = product.sizes.some(s => filters.sizes.includes(s));
        if (!matchesSize) return false;
      }
      // In stock only
      if (filters.inStockOnly) {
        const totalStock = (Object.values(product.inventory || {}) as number[]).reduce((a: number, b: number) => a + b, 0);
        if (totalStock <= 0) return false;
      }
      // Price range
      if (product.price < filters.minPrice || product.price > filters.maxPrice) {
        return false;
      }
      // Search query
      if (filters.searchQuery && filters.searchQuery.trim()) {
        const q = filters.searchQuery.toLowerCase().trim();
        const matchName = product.name.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        const matchMat = product.material.toLowerCase().includes(q);
        const matchOcc = product.occasion.toLowerCase().includes(q);
        const matchCat = product.category.toLowerCase().includes(q);
        const matchTags = product.tags?.some(t => t.toLowerCase().includes(q));
        if (!matchName && !matchDesc && !matchMat && !matchOcc && !matchCat && !matchTags) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.price - b.price;
      if (filters.sortBy === 'price-desc') return b.price - a.price;
      if (filters.sortBy === 'rating') return b.rating - a.rating;
      if (filters.sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
      return (b.isBestSeller ? 2 : b.isNewArrival ? 1 : 0) - (a.isBestSeller ? 2 : a.isNewArrival ? 1 : 0);
    });
  }, [products, filters]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('aura_products_catalog_v12', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('aura_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('aura_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('aura_orders', JSON.stringify(orders));
  }, [orders]);

  // Initial welcome Google Sign-In recommendation prompt
  useEffect(() => {
    const hasPrompted = sessionStorage.getItem('aura_initial_auth_prompted');
    if (!hasPrompted && !user) {
      const timer = setTimeout(() => {
        setIsAuthModalOpen(true);
        sessionStorage.setItem('aura_initial_auth_prompted', 'true');
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [user]);

  // Fetch initial AI stylist recommendations on load
  useEffect(() => {
    fetchAIRecommendations();
  }, [user?.preferences]);

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const applyFiltersFromAI = (occasion?: string, category?: string, color?: string): number => {
    const newFilters = { ...DEFAULT_FILTERS };
    
    let matchedCategory = category?.toLowerCase().trim();
    if (matchedCategory) {
      const foundProduct = products.find(p => p.category.toLowerCase().includes(matchedCategory!));
      if (foundProduct) {
        matchedCategory = foundProduct.category;
      }
      newFilters.category = matchedCategory as ProductCategory;
    }
    
    // Find exact occasion match since UI expects exact strings
    let matchedOccasion = occasion;
    if (occasion) {
      const q = occasion.toLowerCase().trim();
      const qWithAmpersand = q.replace(' and ', ' & ');
      
      const foundProduct = products.find(p => {
        const prodOcc = p.occasion.toLowerCase();
        return prodOcc.includes(q) || prodOcc.includes(qWithAmpersand) || 
               (q.length > 4 && prodOcc.includes(q.split(' ')[0]));
      });
      
      if (foundProduct) {
        matchedOccasion = foundProduct.occasion;
      }
      newFilters.occasions = matchedOccasion ? [matchedOccasion] : [];
    }

    // Find exact color match since UI expects exact strings
    let matchedColor = color;
    if (color) {
      const foundProduct = products.find(p => p.colors.some(c => c.name.toLowerCase().includes(color.toLowerCase().trim())));
      if (foundProduct) {
        matchedColor = foundProduct.colors.find(c => c.name.toLowerCase().includes(color.toLowerCase().trim()))?.name;
      }
      newFilters.colors = matchedColor ? [matchedColor] : [];
    }
    
    setFilters(newFilters);
    setActiveView('shop');
    
    // Auto-scroll to products grid so the user sees the filtered results
    setTimeout(() => {
      document.getElementById('product-catalog')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    
    // Compute length manually to return immediately to AI
    const matching = products.filter(product => {
      if (matchedCategory && matchedCategory !== 'all' && product.category !== matchedCategory) return false;
      if (matchedOccasion && product.occasion !== matchedOccasion) return false;
      if (matchedColor && !product.colors.some(c => c.name === matchedColor)) return false;
      return true;
    });
    
    return matching.length;
  };

  const getAvailableStock = (productId: string, color: string, size: string): number => {
    const prod = products.find(p => p.id === productId);
    if (!prod) return 0;
    const key = `${color}_${size}`;
    return prod.inventory[key] ?? 0;
  };

  const addToCart = (product: Product, selectedColor: string, selectedSize: string, quantity = 1): boolean => {
    const stock = getAvailableStock(product.id, selectedColor, selectedSize);
    const cartItemId = `${product.id}_${selectedColor}_${selectedSize}`;
    const existingItem = cart.find(item => item.id === cartItemId);
    const currentQtyInCart = existingItem ? existingItem.quantity : 0;

    if (currentQtyInCart + quantity > stock) {
      return false; // Not enough stock
    }

    setCart(prev => {
      if (existingItem) {
        return prev.map(item =>
          item.id === cartItemId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        return [
          ...prev,
          {
            id: cartItemId,
            product,
            selectedColor,
            selectedSize,
            quantity,
            unitPrice: product.price
          }
        ];
      }
    });

    setIsCartOpen(true);
    return true;
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const updateCartQuantity = (cartItemId: string, newQuantity: number): boolean => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return true;
    }

    const item = cart.find(i => i.id === cartItemId);
    if (!item) return false;

    const stock = getAvailableStock(item.product.id, item.selectedColor, item.selectedSize);
    if (newQuantity > stock) {
      return false;
    }

    setCart(prev =>
      prev.map(i => (i.id === cartItemId ? { ...i, quantity: newQuantity } : i))
    );
    return true;
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromoCode(null);
  };

  const applyPromoCode = (code: string): { success: boolean; message: string } => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'AURA10') {
      setAppliedPromoCode({ code: 'AURA10', discountPercent: 10 });
      return { success: true, message: '10% VIP Atelier discount applied successfully!' };
    }
    if (cleanCode === 'WELCOME20') {
      setAppliedPromoCode({ code: 'WELCOME20', discountAmount: 20 });
      return { success: true, message: '$20 Welcome voucher applied!' };
    }
    if (cleanCode === 'SILK15') {
      setAppliedPromoCode({ code: 'SILK15', discountPercent: 15 });
      return { success: true, message: '15% Silk Heritage discount applied!' };
    }
    return { success: false, message: 'Invalid promo code. Try AURA10 or WELCOME20.' };
  };

  const removePromoCode = () => {
    setAppliedPromoCode(null);
  };

  const getCartSubtotal = (): number => {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  };

  const getCartDiscount = (): number => {
    const subtotal = getCartSubtotal();
    if (!appliedPromoCode) return 0;
    if (appliedPromoCode.discountPercent) {
      return (subtotal * appliedPromoCode.discountPercent) / 100;
    }
    if (appliedPromoCode.discountAmount) {
      return Math.min(subtotal, appliedPromoCode.discountAmount);
    }
    return 0;
  };

  const getCartTotal = (shippingFee = 0): number => {
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const tax = discountedSubtotal * 0.0825; // 8.25% estimated tax
    return discountedSubtotal + tax + shippingFee;
  };

  const loginWithGoogle = (customData?: Partial<UserProfile>) => {
    const profile: UserProfile = {
      id: 'usr_g_' + Math.random().toString(36).substring(2, 8),
      name: customData?.name || 'Dakshata Shukla',
      email: customData?.email || 'shukladakshata5@gmail.com',
      avatar: customData?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
      isGoogleUser: true,
      joinedDate: 'Member since August 2026',
      preferences: user?.preferences || DEFAULT_GUEST_PREFERENCES,
      browsingHistory: user?.browsingHistory || [],
      savedAddresses: [
        {
          id: 'addr-default',
          fullName: customData?.name || 'Dakshata Shukla',
          street: '742 Evergreen Terrace',
          city: 'San Francisco',
          state: 'CA',
          zipCode: '94107',
          country: 'United States',
          phone: '+1 (555) 234-5678',
          isDefault: true
        }
      ],
      savedPaymentMethods: [
        {
          id: 'pm-1',
          type: 'gpay',
          brand: 'visa',
          last4: '4242',
          isDefault: true
        },
        {
          id: 'pm-2',
          type: 'card',
          cardHolder: customData?.name || 'Dakshata Shukla',
          brand: 'mastercard',
          last4: '8812',
          expiry: '09/28'
        }
      ],
      wishlist: user?.wishlist || ['prod-app-01', 'prod-foot-01']
    };

    setUser(profile);
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const updateUserPreferences = (prefs: Partial<UserPreferences>) => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        preferences: {
          ...prev.preferences,
          ...prefs
        }
      };
    });
  };

  const addSavedAddress = (address: Omit<Address, 'id'>) => {
    const newAddr: Address = {
      ...address,
      id: 'addr_' + Date.now()
    };
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        savedAddresses: [...prev.savedAddresses, newAddr]
      };
    });
  };

  const toggleWishlist = (productId: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    setUser(prev => {
      if (!prev) return null;
      const exists = prev.wishlist.includes(productId);
      const updatedWishlist = exists
        ? prev.wishlist.filter(id => id !== productId)
        : [...prev.wishlist, productId];
      return {
        ...prev,
        wishlist: updatedWishlist
      };
    });
  };

  const recordProductView = (product: Product) => {
    setUser(prev => {
      if (!prev) return null;
      const newRecord = {
        productId: product.id,
        timestamp: Date.now(),
        category: product.category,
        occasion: product.occasion
      };
      // Keep unique recent 15 records
      const filtered = prev.browsingHistory.filter(r => r.productId !== product.id);
      return {
        ...prev,
        browsingHistory: [newRecord, ...filtered].slice(0, 15)
      };
    });
  };

  const placeOrder = async (orderPayload: {
    shippingAddress: Address;
    deliveryMethod: 'standard' | 'express' | 'same_day';
    paymentMethod: {
      type: 'card' | 'gpay' | 'applepay' | 'klarna' | 'paypal';
      last4?: string;
      providerName: string;
    };
  }): Promise<Order> => {
    // 1. Deduct inventory from products in real-time
    const updatedProducts = [...products];
    cart.forEach(item => {
      const prodIndex = updatedProducts.findIndex(p => p.id === item.product.id);
      if (prodIndex !== -1) {
        const prod = { ...updatedProducts[prodIndex] };
        const key = `${item.selectedColor}_${item.selectedSize}`;
        const currentStock = prod.inventory[key] ?? 0;
        prod.inventory = {
          ...prod.inventory,
          [key]: Math.max(0, currentStock - item.quantity)
        };
        updatedProducts[prodIndex] = prod;
      }
    });
    setProducts(updatedProducts);

    // Calculate figures
    const subtotal = getCartSubtotal();
    const discount = getCartDiscount();
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const shippingFee = orderPayload.deliveryMethod === 'express' ? 15 : orderPayload.deliveryMethod === 'same_day' ? 35 : 0;
    const tax = discountedSubtotal * 0.0825;
    const total = discountedSubtotal + tax + shippingFee;

    const deliveryDates: Record<string, string> = {
      standard: new Date(Date.now() + 3600000 * 24 * 4).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      express: new Date(Date.now() + 3600000 * 24 * 2).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      same_day: 'Today by 8:00 PM (White Glove Courier)'
    };

    const newOrder: Order = {
      id: 'AURA-' + Math.floor(10000 + Math.random() * 90000),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      items: [...cart],
      subtotal,
      discount,
      shippingFee,
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
      status: 'placed',
      shippingAddress: orderPayload.shippingAddress,
      deliveryMethod: orderPayload.deliveryMethod,
      paymentMethod: orderPayload.paymentMethod,
      trackingNumber: 'AU' + Math.floor(1000000000 + Math.random() * 9000000000),
      carrier: orderPayload.deliveryMethod === 'same_day' ? 'AURA Private Courier' : 'FedEx Express Luxury',
      estimatedDelivery: deliveryDates[orderPayload.deliveryMethod],
      timeline: [
        { title: 'Order Received', date: 'Just now', completed: true, description: 'Order confirmed and securely placed.' },
        { title: 'Atelier Packaging', date: 'Pending', completed: false, description: 'Items gathered from boutique reserve and hand-wrapped.' },
        { title: 'Carrier Dispatch', date: 'Pending', completed: false, description: 'Package handed over to premium courier.' },
        { title: 'Out for Delivery', date: 'Pending', completed: false, description: 'Delivered directly to recipient address.' }
      ]
    };

    setOrders(prev => [newOrder, ...prev]);
    setLastConfirmedOrder(newOrder);
    clearCart();
    setActiveView('order-confirmation');

    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    setOrders(prev =>
      prev.map(ord => (ord.id === orderId ? { ...ord, status: 'cancelled' } : ord))
    );
  };

  const fetchAIRecommendations = async (customOccasion?: string) => {
    setIsLoadingAI(true);
    try {
      const payload = {
        userPreferences: user?.preferences || DEFAULT_GUEST_PREFERENCES,
        browsingHistory: user?.browsingHistory || [],
        currentProduct: selectedProduct,
        catalogSummary: products.map(p => ({
          id: p.id,
          name: p.name,
          category: p.category,
          subCategory: p.subCategory,
          price: p.price,
          material: p.material,
          occasion: p.occasion,
          colors: p.colors.map(c => c.name)
        }))
      };

      const res = await fetch('/api/stylist/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        setAiRecommendation(data);
      } else {
        // Fallback recommendations
        setAiRecommendation({
          headline: 'Curated Elegance for Your Signature Style',
          curatorNote: 'Harmonizing fluid mulberry silk and structured tailoring with handcrafted Italian leather footwear.',
          recommendedProductIds: ['prod-app-01', 'prod-foot-01', 'prod-app-02', 'prod-foot-02'],
          styleTips: [
            'Pair fluid silk dresses with tailored outer layers for evening luminosity.',
            'Balance wide-leg linen trousers with tailored blazers for effortless resort chic.',
            'Choose neutral tone leather mules for leg-lengthening comfort.'
          ],
          suggestedOccasion: customOccasion || 'Cocktail & Gala / Weekend Brunch',
          colorPaletteReasoning: 'Champagne gold, oat taupe, and molten accents provide an understated, timeless palette.'
        });
      }
    } catch (err) {
      console.error('Failed to fetch AI recommendations:', err);
    } finally {
      setIsLoadingAI(false);
    }
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        filteredProducts,
        cart,
        user,
        orders,
        filters,
        selectedProduct,
        quickViewProduct,
        activeView,
        isCartOpen,
        isAuthModalOpen,
        isStylistModalOpen,
        isVoiceAssistantOpen,
        isMobileMenuOpen,
        lastConfirmedOrder,
        currentOrder: lastConfirmedOrder,
        setCurrentOrder: setLastConfirmedOrder,
        aiRecommendation,
        isLoadingAI,
        appliedPromoCode,
        setFilters,
        resetFilters,
        setActiveView,
        setSelectedProduct,
        setQuickViewProduct,
        setIsCartOpen,
        setIsAuthModalOpen,
        setIsStylistModalOpen,
        setIsVoiceAssistantOpen,
        setIsMobileMenuOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        applyPromoCode,
        removePromoCode,
        getCartSubtotal,
        getCartDiscount,
        getCartTotal,
        getAvailableStock,
        loginWithGoogle,
        logout,
        updateUserPreferences,
        addSavedAddress,
        toggleWishlist,
        recordProductView,
        placeOrder,
        cancelOrder,
        fetchAIRecommendations,
        applyFiltersFromAI
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
