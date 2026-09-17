import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class DeviceGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const isLaptop = window.innerWidth > 1024 && !/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

    if (!isLaptop) {
      this.router.navigate(['/not-supported']);
      return false;
    }
    return true;
  }
}
