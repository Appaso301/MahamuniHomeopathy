import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { HealthArticle, SitePage, SitePageKey } from '../../models/site-content.model';
import { isSitePageKey } from '../../data/site-content.data';
import { SiteContentService } from '../../services/site-content.service';

@Component({
  selector: 'app-content-page',
  templateUrl: './content-page.component.html'
})
export class ContentPageComponent implements OnInit {
  page!: SitePage;
  currentPageKey!: SitePageKey;
  article?: HealthArticle;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly content: SiteContentService
  ) {}

  ngOnInit(): void {
    const pageKey: unknown = this.route.snapshot.data['pageKey'];
    if (!isSitePageKey(pageKey)) {
      throw new Error('The requested page does not have a valid content key.');
    }

    this.currentPageKey = pageKey;
    this.page = this.content.getPage(pageKey);

    if (pageKey === 'articleDetail') {
      const slug = this.route.snapshot.paramMap.get('slug');
      this.article = slug ? this.content.getArticle(slug) : undefined;
      if (!this.article) {
        void this.router.navigateByUrl('/not-found', { replaceUrl: true });
      }
    }
  }
}
