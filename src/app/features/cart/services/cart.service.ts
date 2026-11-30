import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Service()
export class CartService {
  private readonly httpClient = inject(HttpClient);
  CartCount = signal(0);
  wishlistCount = signal(0);

  addProductToCart(productId: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `cart`, {
      productId: productId,
    });
  }

  updateCartProductQuantity(productId: string, count: number): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `cart/${productId}`, {
      count: count,
    });
  }

  getLoggedUserCart(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `cart`);
  }

  removeSpecificCartItem(productId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `cart/${productId}`);
  }
  clearUserCart(): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `cart`);
  }

  creatCashOrder(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `orders/${cartId}`, data);
  }

  creatCheckout(cartId: string, data: object): Observable<any> {
    return this.httpClient.post(
      environment.baseUrl +
        `orders/checkout-session/${cartId}?url=https://e-commerce-ruddy-nine-19.vercel.app`,
      data,
    );
  }

  getUserOrders(userId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `orders/user/${userId}`);
  }
}
