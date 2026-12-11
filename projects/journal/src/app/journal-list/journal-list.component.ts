import { Component, OnInit, signal, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { JournalService, JournalArticle } from 'shared-ui';

@Component({
  selector: 'app-journal-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './journal-list.component.html',
  styleUrl: './journal-list.component.css',
})
export class JournalListComponent implements OnInit {
  journalService = inject(JournalService);

  allArticles = signal<JournalArticle[]>([]);
  featured = signal<JournalArticle | null>(null);
  activeCategory = signal('All Articles');
  searchQ = signal('');

  readonly categoryOptions = ['All Articles', 'Personal Wellness', 'Personal Hygiene', 'Safe Intimacy', 'Product Guides', 'Relationship Wellness', 'Expert Articles'];

  visibleArticles = computed(() => {
    let list = this.allArticles().filter(a => a.slug !== this.featured()?.slug);
    if (this.activeCategory() !== 'All Articles') {
      list = list.filter(a => a.category === this.activeCategory());
    }
    const q = this.searchQ().trim().toLowerCase();
    if (q) {
      list = list.filter(a =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    }
    return list;
  });

  ngOnInit() {
    this.allArticles.set(this.journalService.getPublished());
    this.featured.set(this.journalService.getFeatured());
  }

  setCategory(cat: string) {
    this.activeCategory.set(cat);
    this.searchQ.set('');
  }

  onSearch(e: Event) {
    this.searchQ.set((e.target as HTMLInputElement).value);
    this.activeCategory.set('All Articles');
  }

  resetFilters() {
    this.activeCategory.set('All Articles');
    this.searchQ.set('');
  }

  formatDate(d: string) {
    return new Date(d).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' });
  }
}
