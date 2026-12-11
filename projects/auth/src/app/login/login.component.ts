import { Component, signal, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from 'shared-ui';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  auth = inject(AuthService);
  router = inject(Router);

  form = { email: '', phone: '', password: '' };
  authMethod: 'email' | 'phone' = 'email';
  error = signal('');
  loading = signal(false);
  showPassword = false;
  demoHint = signal('');

  fillDemo(type: 'customer' | 'admin') {
    if (type === 'admin') {
      this.form.email = 'admin@xyraa.ng';
      this.form.password = 'demo1234';
      this.demoHint.set('Administrator credentials loaded. Click "Sign in" to access the Admin Dashboard.');
    } else {
      this.form.email = 'customer@xyraa.ng';
      this.form.password = 'demo1234';
      this.demoHint.set('Customer credentials loaded. Click "Sign in" to access your account.');
    }
    this.error.set('');
  }

  setMethod(method: 'email' | 'phone') {
    this.authMethod = method;
    this.error.set('');
  }

  handleSubmit(e: Event) {
    e.preventDefault();
    const identifier = this.authMethod === 'email' ? this.form.email.trim() : this.form.phone.trim();
    if (!identifier) {
      this.error.set(`Please enter your ${this.authMethod === 'email' ? 'email address' : 'phone number'}.`);
      return;
    }
    if (!this.form.password) { this.error.set('Please enter your password.'); return; }
    this.loading.set(true);
    this.error.set('');
    this.demoHint.set('');
    setTimeout(() => {
      const ok = this.auth.login(identifier, this.form.password);
      if (ok) {
        const user = this.auth.getUser();
        this.router.navigate([user?.role === 'admin' ? '/admin' : '/']);
      } else {
        this.error.set('Invalid credentials. Please try again.');
      }
      this.loading.set(false);
    }, 900);
  }
}
