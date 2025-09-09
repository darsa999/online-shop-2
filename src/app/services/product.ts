import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, ProductsResponse, Category } from '../models/product.model';

export interface SearchOptions {
  page_index: number;
  page_size: number;
  keywords?: string;
  category_id?: string[];
  brand?: string[];
  rating?: number;
  price_min?: number;
  price_max?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://api.everrest.educata.dev';

  constructor(private http: HttpClient) { }

  getProducts(pageIndex: number, pageSize: number): Observable<ProductsResponse> {
    const params = new HttpParams()
      .set('page_index', pageIndex.toString())
      .set('page_size', pageSize.toString());
    return this.http.get<ProductsResponse>(this.apiUrl + '/shop/products/all', { params });
  }

  searchProducts(options: SearchOptions): Observable<ProductsResponse> {
    let params = new HttpParams()
      .set('page_index', options.page_index.toString())
      .set('page_size', options.page_size.toString());

    if (options.keywords) {
      params = params.set('keywords', options.keywords);
    }
    if (options.category_id && options.category_id.length > 0) {
      params = params.set('category_id', options.category_id.join(','));
    }
    if (options.brand && options.brand.length > 0) {
      params = params.set('brand', options.brand.join(','));
    }
    if (options.rating) {
      params = params.set('rating', options.rating.toString());
    }
    if (options.price_min) {
      params = params.set('price_min', options.price_min.toString());
    }
    if (options.price_max) {
      params = params.set('price_max', options.price_max.toString());
    }

    return this.http.get<ProductsResponse>(`${this.apiUrl}/shop/products/search`, { params });
  }

  getProduct(id: number): Observable<Product> {
    console.log('Fetching product details for id:', id);
    return this.http.get<Product>(`${this.apiUrl}/shop/products/id/${id}`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.apiUrl}/shop/products/categories`);
  }

  getBrands(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/shop/products/brands`);
  }
}
