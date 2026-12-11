import { Injectable, signal } from '@angular/core';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'customer';
}

const DEMO_CUSTOMER: User = {
  id: 'cust-001',
  email: 'customer@xyraa.ng',
  name: 'Amara O.',
  role: 'customer',
};

const DEMO_ADMIN: User = {
  id: 'admin-001',
  email: 'admin@xyraa.ng',
  name: 'Admin User',
  role: 'admin',
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private user = signal<User | null>(this.loadUser());

  constructor() {
    if (typeof window !== 'undefined') {
      const syncUser = () => {
        const u = this.loadUser();
        this.user.set(u);
      };
      window.addEventListener('storage', syncUser);
      window.addEventListener('xyraa-auth-updated', syncUser);
    }
  }

  private loadUser(): User | null {
    try {
      const raw =
        localStorage.getItem('xyraa_authenticated_user') ||
        sessionStorage.getItem('xyraa_authenticated_user') ||
        localStorage.getItem('xyraa_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  getUser() {
    return this.user();
  }

  isLoggedIn() {
    return this.user() !== null;
  }

  isAdmin() {
    return this.user()?.role === 'admin';
  }

  login(email: string, _password?: string): boolean {
    let u: User | null = null;
    const clean = email.trim().toLowerCase();
    if (clean === DEMO_ADMIN.email.toLowerCase() || clean === 'admin@xyraa.com') {
      u = DEMO_ADMIN;
    } else if (
      clean === DEMO_CUSTOMER.email.toLowerCase() ||
      clean === 'customer@xyraa.com' ||
      clean === 'user@nigson.com'
    ) {
      u = DEMO_CUSTOMER;
    } else {
      u = {
        id: `usr_${Date.now()}`,
        email: clean,
        name: email.split('@')[0],
        role: 'customer',
      };
    }
    this.user.set(u);
    try {
      const serialized = JSON.stringify(u);
      localStorage.setItem('xyraa_user', serialized);
      localStorage.setItem('xyraa_authenticated_user', serialized);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('xyraa-auth-updated'));
      }
    } catch {}
    return true;
  }

  register(email: string, name: string, _password?: string): boolean {
    const u: User = { id: `usr_${Date.now()}`, email, name, role: 'customer' };
    this.user.set(u);
    try {
      const serialized = JSON.stringify(u);
      localStorage.setItem('xyraa_user', serialized);
      localStorage.setItem('xyraa_authenticated_user', serialized);
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('xyraa-auth-updated'));
      }
    } catch {}
    return true;
  }

  logout() {
    this.user.set(null);
    try {
      localStorage.removeItem('xyraa_user');
      localStorage.removeItem('xyraa_authenticated_user');
      sessionStorage.removeItem('xyraa_authenticated_user');
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('xyraa-auth-updated'));
      }
    } catch {}
  }
}
