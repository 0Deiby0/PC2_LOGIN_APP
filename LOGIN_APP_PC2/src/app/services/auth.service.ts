import { Injectable } from '@angular/core';

import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() {}

  login(email: string, password: string): Observable<boolean> {

    let success = false;

    // ADMIN
    if (email === 'admin@test.com' && password === '123456') {

      localStorage.setItem(
        'user',
        JSON.stringify({
          role: 'admin',
          email: email
        })
      );

      success = true;
    }

    // EMPLEADO
    else if (email === 'empleado@test.com' && password === '123456') {

      localStorage.setItem(
        'user',
        JSON.stringify({
          role: 'empleado',
          email: email
        })
      );

      success = true;
    }

    // Simular API con delay
    return of(success).pipe(delay(2000));
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('user');
  }

  getRole(): string {

    const user = localStorage.getItem('user');

    if (!user) {
      return '';
    }

    return JSON.parse(user).role;
  }

  logout(): void {
    localStorage.removeItem('user');
  }

}