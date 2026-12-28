import { Injectable } from '@angular/core';

import { HEALTH_ARTICLES, SITE_PAGES } from '../data/site-content.data';
import { HealthArticle, SitePage, SitePageKey } from '../models/site-content.model';

@Injectable({ providedIn: 'root' })
export class SiteContentService {
  getPage(key: SitePageKey): SitePage {
    return SITE_PAGES[key];
  }

  getArticle(slug: string): HealthArticle | undefined {
    return HEALTH_ARTICLES.find((article) => article.slug === slug);
  }
}
