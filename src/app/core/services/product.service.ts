import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class ProductService {
  private readonly httpClient = inject(HttpClient);

  getAllProducts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products`);
  }

  getspecificProduct(productId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products/${productId}`);
  }

  getProductsByCategory(categoryId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products?category=${categoryId}`);
  }
}
