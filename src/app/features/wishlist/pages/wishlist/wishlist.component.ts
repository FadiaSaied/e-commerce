import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { WishlistService } from '../../sevices/wishlist.service';
import { Wishlist } from '../../models/wishlist.interface';
import { isPlatformBrowser } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';
import { Cart } from '../../../cart/models/cart.interface';

@Component({
  imports: [RouterLink],
  selector: 'app-wishlist',
  styleUrl: './wishlist.component.css',
  templateUrl: './wishlist.component.html',
})
export class WishlistComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly toastrService = inject(ToastrService);
  private readonly cartService = inject(CartService);

  wishlist = signal<Wishlist>({} as Wishlist);

  ngOnInit(): void {
    this.getProducts();
  }
  getProducts(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('token')) {
        this.wishlistService.getLoggedUserWishlist().subscribe({
          next: (res) => {
            if (res.status === 'success') {
              this.wishlist.set(res);
            }
          },
        });
      }
    }
  }

  deleteItem(id: string): void {
    this.wishlistService.removeProductFromwishlist(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.toastrService.success(res.message);
          this.getProducts();
          this.cartService.wishlistCount.set(res.data.length);
        }
      },
    });
  }

  addProduct(id: string): void {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.toastrService.success(res.message);
          this.cartService.CartCount.set(res.numOfCartItems);
        }
      },
    });
  }
}
