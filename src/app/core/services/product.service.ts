import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Service()
export class ProductService {
  private readonly httpClient = inject(HttpClient);

  getAllProducts(pageNumber: number): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products?page=${pageNumber}&limit=10`);
  }

  getspecificProduct(productId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products/${productId}`);
  }

  getProductsByCategory(categoryId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products?category=${categoryId}`);
  }

  getProductsByBrand(brandId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `products?brand=${brandId}`);
  }
}
