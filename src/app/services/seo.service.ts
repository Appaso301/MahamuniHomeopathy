import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { SiteContentService } from './site-content.service';

interface PageSeo {
  description: string;
  noindex?: boolean;
}

function isPageSeo(value: unknown): value is PageSeo {
  return typeof value === 'object'
    && value !== null
    && 'description' in value
    && typeof value.description === 'string';
}

@Injectable({ providedIn: 'root' })
export class SeoService {
  private started = false;

  constructor(
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly title: Title,
    private readonly meta: Meta,
    private readonly content: SiteContentService,
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) private readonly platformId: object
  ) {}

  start(): void {
    if (this.started) {
      return;
    }

    this.started = true;
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => this.update(event.urlAfterRedirects));
    this.update(this.router.url);
  }

  private update(url: string): void {
    let route = this.activatedRoute;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const routeData: unknown = route.snapshot.data['seo'];
    const pageSeo = isPageSeo(routeData) ? routeData : undefined;
    const slug = route.snapshot.paramMap.get('slug');
    const article = route.snapshot.data['pageKey'] === 'articleDetail' && slug
      ? this.content.getArticle(slug)
      : undefined;
    const pageTitle = article
      ? `${article.title} | Mahamuni Homeopathy Hospital`
      : route.snapshot.title ?? 'Mahamuni Homeopathy Hospital';
    const description = article?.summary
      ?? pageSeo?.description
      ?? 'Patient information from Mahamuni Homeopathy Hospital, Maharashtra, India.';

    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: pageSeo?.noindex ? 'noindex,follow' : 'index,follow' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:type', content: article ? 'article' : 'website' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });

    if (isPlatformBrowser(this.platformId)) {
      this.updateCanonical(url);
    }
  }

  private updateCanonical(url: string): void {
    const configuredOrigin = this.document
      .querySelector('meta[name="site-origin"]')
      ?.getAttribute('content');
    const origin = configuredOrigin || this.document.location?.origin;

    if (!origin) {
      return;
    }

    const pathname = new URL(url, origin).pathname.replace(/\/+$/, '') || '/';
    const canonicalUrl = new URL(pathname, origin).href;
    let canonicalLink = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!canonicalLink) {
      canonicalLink = this.document.createElement('link');
      canonicalLink.rel = 'canonical';
      this.document.head.appendChild(canonicalLink);
    }

    canonicalLink.href = canonicalUrl;
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
  }
}
