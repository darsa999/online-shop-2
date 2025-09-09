import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { CartResponse } from '../models/cart.model';

const CART_STORAGE_KEY = 'onlineShopCart';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'https://api.everrest.educata.dev';
  private cartSubject = new BehaviorSubject<CartResponse | null>(null);
  public cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadInitialCart();
  }

  private loadInitialCart(): void {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) {
        this.cartSubject.next(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Error parsing cart from localStorage', e);
      localStorage.removeItem(CART_STORAGE_KEY);
    }
    this.getCart().subscribe(); // Always sync with backend
  }

  private saveCart(cart: CartResponse): void {
    this.cartSubject.next(cart);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  }

  private clearLocalCart(): void {
    this.cartSubject.next(null);
    localStorage.removeItem(CART_STORAGE_KEY);
  }

  addToCart(productId: string, quantity: number = 1): Observable<CartResponse> {
    const currentCart = this.cartSubject.getValue();
    const itemInCart = currentCart?.products.find(p => p.productId === productId);
    const itemsInCart = currentCart?.products && currentCart?.products;

    if (itemsInCart) {
      const newQuantity = itemInCart ? itemInCart.quantity + quantity : quantity;
      return this.updateQuantity(productId, newQuantity);
    } else {
      return this.http.post<CartResponse>(`${this.apiUrl}/shop/cart/product`, { id: productId, quantity })
        .pipe(tap(cart => this.saveCart(cart)));
    }
  }

  getCart(): Observable<CartResponse> {
    return this.http.get<CartResponse>(`${this.apiUrl}/shop/cart`).pipe(
      tap({
        next: cart => this.saveCart(cart),
        error: () => this.clearLocalCart() // If API fails, clear local cart to avoid inconsistency
      })
    );
  }

  updateQuantity(productId: string, quantity: number): Observable<CartResponse> {
    return this.http.patch<CartResponse>(`${this.apiUrl}/shop/cart/product`, { id: productId, quantity })
      .pipe(tap(cart => this.saveCart(cart)));
  }

  removeFromCart(productId: string): Observable<CartResponse> {
    // The API expects a body for DELETE, which is unusual but we comply.
    return this.http.delete<CartResponse>(`${this.apiUrl}/shop/cart/product`, { body: { id: productId } })
      .pipe(tap(cart => this.saveCart(cart)));
  }

  clearCart(): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/shop/cart`).pipe(
      tap(() => this.clearLocalCart())
    );
  }
}
