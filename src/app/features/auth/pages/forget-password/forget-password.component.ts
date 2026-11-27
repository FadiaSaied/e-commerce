import { Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-forget-password',
  styleUrl: './forget-password.component.css',
  templateUrl: './forget-password.component.html',
})
export class ForgetPasswordComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  step = signal(1);
  email = new FormControl('', [Validators.required, Validators.email]);
  code = new FormControl('', [Validators.required, Validators.maxLength(6)]);
  newPassword = new FormControl('', [
    Validators.required,
    Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),
  ]);

  emailSubmit(e: Event): void {
    e.preventDefault();
    if (this.email.valid) {
      const data = {
        email: this.email.value,
      };
      this.authService.forgotPassword(data).subscribe({
        next: (res) => {
          if (res.statusMsg === 'success') {
            this.step.set(2);
          }
        },
      });
    }
  }

  CodeSubmit(e: SubmitEvent): void {
    e.preventDefault();
    if (this.code.valid) {
      const data = {
        resetCode: this.code.value,
      };
      this.authService.verifyResetCode(data).subscribe({
        next: (res) => {
          if (res.status === 'Success') {
            this.step.set(3);
          }
        },
      });
    }
  }

  passwordSubmit(e: SubmitEvent): void {
    e.preventDefault();
    if (this.newPassword.valid) {
      const data = {
        email: this.email.value,
        newPassword: this.newPassword.value,
      };
      this.authService.resetPassword(data).subscribe({
        next: (res) => {
          if (res.token) {
            this.router.navigate(['/login']);
          }
        },
      });
    }
  }

  changeEmail(): void {
    this.step.set(1);
    this.email.reset();
  }
}
