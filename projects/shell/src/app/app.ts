import { Component, signal, inject } from '@angular/core';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { ChatBotComponent } from './layout/chat-bot.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, ChatBotComponent],
  template: `
    @if (!isAdminRoute()) {
      <app-header />
    }
    <main [class.admin-main-wrapper]="isAdminRoute()">
      <router-outlet />
    </main>
    @if (!isAdminRoute()) {
      <app-footer />
      <app-chat-bot />
    }
  `,
  styles: [`
    main.admin-main-wrapper {
      margin: 0;
      padding: 0;
      width: 100%;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
  `]
})
export class AppComponent {
  private router = inject(Router);

  isAdminRoute = signal(
    typeof window !== 'undefined' &&
    (window.location.pathname.startsWith('/admin') || this.router.url.startsWith('/admin'))
  );

  constructor() {
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        const targetUrl = event.urlAfterRedirects || event.url || '';
        this.isAdminRoute.set(targetUrl.startsWith('/admin'));
      });
  }
}
