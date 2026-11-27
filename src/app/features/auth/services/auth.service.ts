import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Router } from '@angular/router';

@Service()
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly router = inject(Router);

  isLogged = signal(false);

  signUp(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/signup`, data);
  }

  signIn(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/signin`, data);
  }

  forgotPassword(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/forgotPasswords`, data);
  }

  verifyResetCode(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `auth/verifyResetCode`, data);
  }

  resetPassword(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `auth/resetPassword`, data);
  }

  signOut(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
    this.isLogged.set(false);
  }

  changePassword(data: object): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `users/changeMyPassword`, data);
  }
}
