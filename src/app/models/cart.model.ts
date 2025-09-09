export interface CartPrice {
  current: number;
  beforeDiscount: number;
}

export interface CartTotal {
  price: CartPrice;
  quantity: number;
  products: number;
}

export interface CartProduct {
  productId: string; // This is the product ID
  quantity: number;
  price: number; // This is the price per quantity
  title: string; // Populated by the getCart() endpoint
  image: string; // Populated by the getCart() endpoint
}

export interface CartResponse {
  _id: string; // The ID of the cart itself
  userId: string;
  products: CartProduct[];
  total: CartTotal;
  createdAt: string;
  updatedAt: string;
}
