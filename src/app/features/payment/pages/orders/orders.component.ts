import { Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { CartService } from '../../../cart/services/cart.service';
import { DatePipe, isPlatformBrowser } from '@angular/common';
import { Order } from '../../../cart/models/order.interface';
import { RouterLink } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { DecodedToken } from './decoded-token.interface';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-orders',
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent {
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);

  allOrders = signal<Order[]>([]);
  showDetails = signal<string | null>(null);
  userId = signal('');

  ngOnInit(): void {
    this.getOrders();
  }
  getOrders(): void {
    if (isPlatformBrowser(this.pLATFORM_ID)) {
      if (localStorage.getItem('token')) {
        const decoded = jwtDecode<DecodedToken>(localStorage.getItem('token')!);
        this.userId.set(decoded.id);
        this.cartService.getUserOrders(this.userId()).subscribe({
          next: (res) => {
            console.log(res);

            this.allOrders.set(res);
          },
        });
      }
    }
  }
}
