export type ProductCategory =
  | 'Foulards classiques'
  | 'Foulards élégants'
  | 'Hijabs'
  | 'Accessoires';

export type CatalogFilterCategory =
  | 'Tous'
  | ProductCategory
  | 'Nouveautés'
  | 'Meilleures ventes';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  priceMad: number;
  description: string;
  fabric: string;
  dimensions: string;
  image: string;
  colors: ColorOption[];
  isBestSeller: boolean;
  isNewArrival: boolean;
  inStock: boolean;
}

export interface OrderLineItem {
  productId: string;
  name: string;
  category: ProductCategory;
  priceMad: number;
  image: string;
  color: ColorOption;
  quantity: number;
}

export interface CustomerOrderInfo {
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  item: OrderLineItem;
  customer: CustomerOrderInfo;
  subtotalMad: number;
  shippingMad: number;
  totalMad: number;
  whatsappUrl: string;
}

export type PageRoute =
  | 'accueil'
  | 'collection'
  | 'nouveautes'
  | 'apropos'
  | 'contact'
  | 'cgv'
  | 'confidentialite';
