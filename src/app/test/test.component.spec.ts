import { HttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideLocalProfile } from '../local-profile';
import { TestComponent } from './test.component';

describe('Local profile', () => {
  const config = { alias: 'sales', apiUrl: 'https://api.example.com', apiKey: 'dummy-test-key' };
  const profile = config.apiUrl + '/api/v2/plugins/sales/simple-plugin-example/ui-profile';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [...provideLocalProfile(config), provideHttpClientTesting()],
    });
  });

  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('shows the namespace returned by the authenticated profile request', async () => {
    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    const request = TestBed.inject(HttpTestingController).expectOne(profile);
    expect(request.request.method).toBe('GET');
    expect(request.request.headers.get('ApiKey')).toBe(config.apiKey);
    expect(request.request.headers.has('Authorization')).toBe(false);
    expect(request.request.withCredentials).toBe(false);
    request.flush({ alias: 'sales' });
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Namespace: sales');
  });

  it('does not send the key to assets or other origins', () => {
    const http = TestBed.inject(HttpClient);
    const backend = TestBed.inject(HttpTestingController);
    for (const url of [config.apiUrl + '/assets/icon.svg', 'https://other.example.com/api/data']) {
      http.get(url).subscribe();
      const request = backend.expectOne(url);
      expect(request.request.headers.has('ApiKey')).toBe(false);
      request.flush({});
    }
  });

  it('reports a rejected key without retrying or displaying credentials', async () => {
    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    TestBed.inject(HttpTestingController).expectOne(profile)
      .flush({}, { status: 401, statusText: 'Unauthorized' });
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Profile unavailable');
    expect(fixture.nativeElement.textContent).not.toContain(config.apiKey);
  });

  it('rejects an empty key or namespace before making any requests', () => {
    expect(() => provideLocalProfile({ ...config, apiKey: ' ' })).toThrow();
    expect(() => provideLocalProfile({ ...config, alias: ' ' })).toThrow();
  });
});
