import { APP_BASE_HREF, PlatformLocation } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('Hosted plugin', () => {
  it('redirects to the test route under the host base path without a local profile', async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: APP_BASE_HREF, useValue: '/console/plugins/sales/simple-plugin-example/' },
      ],
    });
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    await fixture.whenStable();
    expect(router.url).toBe('/test');
    expect(TestBed.inject(PlatformLocation).pathname).toBe('/console/plugins/sales/simple-plugin-example/test');
    expect(fixture.nativeElement.textContent.trim()).toBe('test works!');
  });
});
