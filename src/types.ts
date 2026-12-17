export enum ProductCategory {
  SWEETS = 'Sweets',
  CAKES = 'Cakes',
  PUFFS = 'Hot Puffs',
  SAVOURIES = 'Savouries',
  PREORDER = 'Pre-Order'
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // base price
  description: string;
  image: string;
  rating?: number;
  weightGrams?: number; // default weight if applicable (e.g. 250g)
  badge?: string; // e.g. "Best Seller", "Freshly Baked", "Spicy"
  tags?: string[]; // e.g. ["Mild", "Spicy", "Eggless", "Nut-Free"]
  isCustomizableCake?: boolean;
  flavors?: string[];
  sizes?: string[]; // e.g. ["0.5 kg", "1 kg", "2 kg"]
  subCategory?: string; // e.g. "Special Sweets", "Bengali Sweets", "Cake items", "Piece cake"
  weightOptions?: number[]; // e.g. [800, 400, 200]
}

export interface CartItem {
  id: string; // unique cart item id (product id or composite key for custom box)
  product?: Product; // undefined if it is a custom box
  isCustomBox: boolean;
  customBoxDetails?: {
    sizeGrams: number; // 500, 1000, 2000
    items: { product: Product; quantityGrams: number }[];
    giftWrap: GiftWrapOption;
    message?: string;
  };
  selectedWeightGrams?: number; // for sweets/savouries (e.g. 250g, 500g, 1000g)
  selectedCakeOptions?: {
    flavor: string;
    size: string;
  };
  quantity: number;
  pricePerUnit: number; // dynamically computed
}

export interface GiftWrapOption {
  id: string;
  name: string;
  price: number;
  colorClass: string; // Tailwind class
  previewColor: string; // hex code or color
  description: string;
}

export interface PreOrderSubmission {
  name: string;
  phone: string;
  dateNeeded: string;
  itemsNotes: string;
}
