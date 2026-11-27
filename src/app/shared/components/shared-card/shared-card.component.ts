import { Component, inject, input } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../features/cart/services/cart.service';
import { ToastrService } from 'ngx-toastr';
import { WishlistService } from '../../../features/wishlist/sevices/wishlist.service';

@Component({
  imports: [RouterLink],
  selector: 'app-shared-card',
  styleUrl: './shared-card.component.css',
  templateUrl: './shared-card.component.html',
})
export class SharedCardComponent {
  product = input.required<Product>();
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  private readonly wishlistService = inject(WishlistService);

  addProduct(id: string): void {
    if (localStorage.getItem('token')) {
      this.cartService.addProductToCart(id).subscribe({
        next: (res) => {
          if (res.status === 'success') {
            this.toastrService.success(res.message, 'Fresh Cart', { timeOut: 2000 });
            this.cartService.CartCount.set(res.numOfCartItems);
          }
        },
      });
    } else {
      this.router.navigate(['/login']);
    }
  }

  addProductToWishlist(id: string): void {
    if (localStorage.getItem('token')) {
      this.wishlistService.addProductToWishlist(id).subscribe({
        next: (res) => {
          if (res.status === 'success') {
            this.toastrService.success(res.message, 'Fresh Cart', { timeOut: 2000 });
            this.cartService.wishlistCount.set(res.data.length);
          }
        },
      });
    } else {
      this.router.navigate(['/login']);
    }
  }
}
