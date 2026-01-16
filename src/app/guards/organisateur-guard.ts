import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class OrganisateurGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return false;
    }

    const user = this.auth.getUserFromToken();
    if (!user) {
      this.router.navigate(['/login']);
      return false;
    }

    const role = user?.role || ''; // Correctly get role from token
    
    if (role === 'ROLE_ORGANISATEUR') { // Exact match for role
      return true;
    }

    alert('Accès réservé aux organisateurs');
    this.router.navigate(['/']);
    return false;
  }
}