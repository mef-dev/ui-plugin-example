import { APP_BASE_HREF } from '@angular/common';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { PlatformHelper } from '@natec/mef-dev-platform-connector';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    { provide: APP_BASE_HREF, useFactory: PlatformHelper.getAppBasePath },
  ],
}).then(app => {
  // The console calls destroy() on this runtime when it removes the plugin.
  Object.assign(window, { 'main_pluginRuntime_simple-plugin-example': app });
}).catch(error => console.error('Plugin startup failed', error));
