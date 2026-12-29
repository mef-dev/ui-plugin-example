import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { provideLocalProfile } from './app/local-profile';

async function start() {
  const response = await fetch('/local/config.json', { cache: 'no-store' });
  if (!response.ok) throw new Error('Missing local configuration');
  const config = await response.json();
  await bootstrapApplication(AppComponent, {
    providers: [provideRouter(routes), ...provideLocalProfile(config)],
  });
}

start().catch(() => {
  const root = document.querySelector('simple-plugin-example');
  if (root) root.textContent = 'Cannot start. Check apiUrl, alias and apiKey in local/config.json.';
});
