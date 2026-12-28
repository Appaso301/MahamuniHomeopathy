import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ContentPageComponent } from './content-page.component';

describe('ContentPageComponent', () => {
  let routeStub: {
    snapshot: {
      data: Record<string, unknown>;
      paramMap: ReturnType<typeof convertToParamMap>;
    };
  };

  beforeEach(() => {
    routeStub = {
      snapshot: {
        data: { pageKey: 'about' },
        paramMap: convertToParamMap({})
      }
    };

    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [ContentPageComponent],
      providers: [{ provide: ActivatedRoute, useValue: routeStub }]
    });
  });

  it('renders the page content from the typed local content source', () => {
    const fixture = TestBed.createComponent(ContentPageComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('A closer introduction');
    expect(element.textContent).toContain('Address pending');
  });

  it('renders patient information with its review status for a known article slug', () => {
    routeStub.snapshot.data = { pageKey: 'articleDetail' };
    routeStub.snapshot.paramMap = convertToParamMap({ slug: 'preparing-for-a-healthcare-consultation' });

    const fixture = TestBed.createComponent(ContentPageComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('h1')?.textContent).toContain('Preparing for a healthcare consultation');
    expect(element.textContent).toContain('clinical review pending');
    expect(element.textContent).toContain('Do not stop or change prescribed medicines');
  });

  it('redirects when an article slug is not present in local content', () => {
    routeStub.snapshot.data = { pageKey: 'articleDetail' };
    routeStub.snapshot.paramMap = convertToParamMap({ slug: 'unknown-article' });
    const router = TestBed.inject(Router);
    const navigate = spyOn(router, 'navigateByUrl').and.returnValue(Promise.resolve(true));

    const fixture = TestBed.createComponent(ContentPageComponent);
    fixture.detectChanges();

    expect(navigate).toHaveBeenCalledWith('/not-found', { replaceUrl: true });
  });
});
