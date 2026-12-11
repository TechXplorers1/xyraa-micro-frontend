import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-remote-fallback',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-[60vh] flex items-center justify-center px-4 py-16 bg-cream/40">
      <div class="max-w-md w-full bg-white rounded-2xl border border-stone-200/80 shadow-lg p-8 text-center">
        <div class="w-16 h-16 mx-auto mb-5 rounded-2xl bg-burgundy/10 flex items-center justify-center text-burgundy">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>

        <span class="inline-block text-xs font-semibold uppercase tracking-widest text-amber-700 bg-amber-50 px-3 py-1 rounded-full mb-3">
          Micro-Frontend Service
        </span>

        <h3 class="text-2xl font-serif font-semibold text-stone-900 mb-2">
          {{ title || 'Module Connecting' }}
        </h3>

        <p class="text-sm text-stone-600 mb-6 leading-relaxed">
          {{ message || 'This section is hosted as an independent micro-frontend remote. Ensure all remotes are running via the multi-app launcher.' }}
        </p>

        <div class="bg-stone-50 border border-stone-200/60 rounded-xl p-3 mb-6 text-left">
          <p class="text-xs font-mono text-stone-700">
            <span class="text-stone-400">$</span> npm run start:all
          </p>
        </div>

        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <button (click)="retry()" class="px-5 py-2.5 bg-burgundy text-white text-sm font-medium rounded-xl hover:bg-burgundy/90 transition shadow-sm">
            Retry Connection
          </button>
          <a routerLink="/" class="px-5 py-2.5 border border-stone-300 text-stone-700 text-sm font-medium rounded-xl hover:bg-stone-50 transition">
            Return Home
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
    }
    .bg-burgundy { background-color: #5B1B29; }
    .text-burgundy { color: #5B1B29; }
    .bg-cream { background-color: #FAF8F5; }
  `]
})
export class RemoteFallbackComponent {
  @Input() title = 'Micro-Frontend Connecting';
  @Input() message = 'This section is provided by an independent micro-frontend remote. If running in standalone mode, launch all remotes with `npm run start:all`.';

  private router = inject(Router);

  retry() {
    window.location.reload();
  }
}
