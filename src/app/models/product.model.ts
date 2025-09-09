// Represents the whole response
export interface ProductsResponse {
  total: number;
  limit: number;
  page: number;
  skip: number;
  products: Product[];
}

// Represents a single product
export interface Product {
  _id: string;
  title: string;
  description: string;
  issueDate: string; // ISO date string
  thumbnail: string;
  stock: number;
  rating: number;
  brand: string;
  warranty: number;
  price: Price;
  category: Category;
  images: string[];
}

// Represents the price object
export interface Price {
  current: number;
  currency: string;
  beforeDiscount: number;
  discountPercentage: number;
}

// Represents the category object
export interface Category {
  id: string;
  name: string;
  image: string;
}
