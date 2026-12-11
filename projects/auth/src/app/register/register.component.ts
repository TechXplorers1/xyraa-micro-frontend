import { Component, signal, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from 'shared-ui';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  auth = inject(AuthService);
  router = inject(Router);
  form = { firstName: '', lastName: '', email: '', phone: '', password: '', confirm: '', agreed: false };
  error = signal('');
  loading = signal(false);

  handleSubmit(e: Event) {
    e.preventDefault();
    if (!this.form.firstName || !this.form.email) { this.error.set('Please fill in all required fields.'); return; }
    if (this.form.password !== this.form.confirm) { this.error.set('Passwords do not match.'); return; }
    if (!this.form.agreed) { this.error.set('Please accept the Terms of Service to continue.'); return; }
    this.loading.set(true);
    setTimeout(() => {
      const fullName = `${this.form.firstName} ${this.form.lastName}`.trim();
      this.auth.register(this.form.email, fullName, this.form.password);
      this.router.navigate(['/account']);
      this.loading.set(false);
    }, 900);
  }
}
