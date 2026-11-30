import { CartService } from './../../features/cart/services/cart.service';
import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { FlowbiteService } from '../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { WishlistService } from '../../features/wishlist/sevices/wishlist.service';
import { CategoryService } from '../../core/services/category.service';
import { Category } from '../../core/models/product.interface';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.component.css',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent implements OnInit {
  private readonly flowbiteService = inject(FlowbiteService);
  private readonly authService = inject(AuthService);
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly wishlistService = inject(WishlistService);
  private readonly categoryService = inject(CategoryService);

  allCategories = signal<Category[]>([]);

  isLogged = computed(() => this.authService.isLogged());
  isProfileMenuOpen = signal(false);
  countOfCart = computed(() => this.cartService.CartCount());
  countWishlist = computed(() => this.cartService.wishlistCount());

  ngOnInit(): void {
    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
    this.getProducts();
    this.getProductsWishlist();
    this.getAllCategories();
  }

  signOut(): void {
    this.authService.signOut();
    this.cartService.CartCount.set(0);
    this.cartService.wishlistCount.set(0);
  }

  getProducts(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('token')) {
        this.cartService.getLoggedUserCart().subscribe({
          next: (res) => {
            if (res.status === 'success') {
              this.cartService.CartCount.set(res.numOfCartItems);
            }
          },
        });
      }
    }
  }
  getProductsWishlist(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('token')) {
        this.wishlistService.getLoggedUserWishlist().subscribe({
          next: (res) => {
            if (res.status === 'success') {
              this.cartService.wishlistCount.set(res.data.length);
            }
          },
        });
      }
    }
  }

  getAllCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.allCategories.set(res.data);
      },
    });
  }
}
