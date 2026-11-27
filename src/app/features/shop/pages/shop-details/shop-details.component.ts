import { ToastrService } from 'ngx-toastr';
import { CartService } from './../../../cart/services/cart.service';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';

import { Product } from '../../../../core/models/product.interface';

import { Router, RouterLink } from '@angular/router';
import { WishlistService } from '../../../wishlist/sevices/wishlist.service';

@Component({
  imports: [RouterLink],
  selector: 'app-shop-details',
  styleUrl: './shop-details.component.css',
  templateUrl: './shop-details.component.html',
})
export class ShopDetailsComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  private readonly wishlistService = inject(WishlistService);

  id = input('');
  product = signal<Product>({} as Product);

  ngOnInit(): void {
    this.getProduct();
  }

  getProduct(): void {
    this.productService.getspecificProduct(this.id()).subscribe({
      next: (res) => {
        this.product.set(res.data);
      },
    });
  }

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
