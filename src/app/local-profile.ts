import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { inject } from '@angular/core';
import { loadUiProfile } from '@natec/mef-dev-platform-connector/plugin-context';
import { apiKeyInterceptor } from '@natec/mef-dev-platform-connector/standalone';
import { catchError, map, of, startWith } from 'rxjs';
import { LOCAL_PROFILE_STATUS } from './test/test.component';

interface LocalConfig {
  apiUrl: string;
  alias: string;
  apiKey: string;
}

export function provideLocalProfile({ apiUrl, alias, apiKey }: LocalConfig) {
  const origin = new URL(apiUrl).origin;
  if (!origin.startsWith('https://') || !alias.trim() || !apiKey.trim()) {
    throw new Error('Check local/config.json');
  }
  const plugin = { apiUrl: origin, alias: alias.trim(), pluginName: 'simple-plugin-example' };
  return [
    provideHttpClient(withInterceptors([apiKeyInterceptor({ apiUrl: origin, apiKey })])),
    {
      provide: LOCAL_PROFILE_STATUS,
      useFactory: () => loadUiProfile(inject(HttpClient), plugin).pipe(
        map(profile => 'Namespace: ' + profile.alias),
        startWith('Loading UI profile…'),
        catchError(() => of('Profile unavailable. Check the installation, API key and Sources.')),
      ),
    },
  ];
}
