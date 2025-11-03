import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRole = route.data['role']; // ✅ Declare with const
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (!user || user.role !== expectedRole) {
      this.router.navigate(['/login']);
      return false;
    }

    return true;
  }
}
