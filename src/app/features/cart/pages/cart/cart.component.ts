import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../models/cart.interface';
import { isPlatformBrowser } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-cart',
  styleUrl: './cart.component.css',
  templateUrl: './cart.component.html',
})
export class CartComponent implements OnInit {
  cartInfo = signal<Cart>({} as Cart);

  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.getProducts();
  }
  getProducts(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('token')) {
        this.cartService.getLoggedUserCart().subscribe({
          next: (res) => {
            if (res.status === 'success') {
              this.cartInfo.set(res.data);
            }
          },
        });
      }
    }
  }

  deleteProduct(id: string): void {
    this.cartService.removeSpecificCartItem(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.cartInfo.set(res.data);
          this.cartService.CartCount.set(res.numOfCartItems);
        }
      },
    });
  }

  clearAllProducts(): void {
    this.cartService.clearUserCart().subscribe({
      next: (res) => {
        if (res.message === 'success') {
          this.router.navigate(['/shop']);
          this.cartService.CartCount.set(res.numOfCartItems);
        }
      },
    });
  }

  updateProductCount(id: string, count: number): void {
    this.cartService.updateCartProductQuantity(id, count).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.cartInfo.set(res.data);
        }
      },
    });
  }
}
