import { Component, inject, input, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../../cart/services/cart.service';
import { isPlatformBrowser } from '@angular/common';
import { Cart } from '../../../cart/models/cart.interface';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { minLength } from '@angular/forms/signals';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-check-out',
  styleUrl: './check-out.component.css',
  templateUrl: './check-out.component.html',
})
export class CheckOutComponent implements OnInit {
  private readonly cartService = inject(CartService);
  private readonly pLATFORM_ID = inject(PLATFORM_ID);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  id = input('');
  cartInfo = signal<Cart>({} as Cart);
  flag = signal('cash');

  checkOutForm = this.fb.group({
    shippingAddress: this.fb.group({
      details: ['', [Validators.required, Validators.minLength(10)]],
      phone: ['', [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
      city: ['', [Validators.required, Validators.minLength(2)]],
    }),
  });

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

  sendData() {
    if (this.checkOutForm.valid) {
      if (this.flag() === 'cash') {
        this.cartService.creatCashOrder(this.id(), this.checkOutForm.value).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              this.router.navigate(['/allorders']);
            }
          },
        });
      } else {
        this.cartService.creatCheckout(this.id(), this.checkOutForm.value).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              window.open(res.session.url, '_self');
            }
          },
        });
      }
    } else {
      this.checkOutForm.markAllAsTouched();
    }
  }
}
