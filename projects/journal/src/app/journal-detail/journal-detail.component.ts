import { Component, OnInit, signal, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { JournalService, JournalArticle } from 'shared-ui';

@Component({
  selector: "app-journal-detail",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./journal-detail.component.html",
})
export class JournalDetailComponent implements OnInit {
  journalService = inject(JournalService);
  route = inject(ActivatedRoute);
  article = signal<JournalArticle | null>(null);
  ngOnInit() {
    this.route.paramMap.subscribe(p => {
      this.article.set(this.journalService.getBySlug(p.get("slug") || "") || null);
    });
  }
  formatDate(d: string) { return new Date(d).toLocaleDateString("en-NG",{year:"numeric",month:"long",day:"numeric"}); }
}
